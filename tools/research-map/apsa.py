"""Group the papers into APSA divisions, for the second map on the home page.

Reads papers.yaml (written by tools/build.js) and writes themes-apsa.yaml, which build.py then draws.
Each division below has a short vocabulary (word stems). A paper's score for a division counts how often
its title (twice) and abstract use that vocabulary: 1 + log(count) for each stem used, divided by the
square root of the number of stems, so long lists do not win by length. Each paper goes to its
highest-scoring division. To keep the map to common themes, the division with the fewest papers (and
then the lowest score) is dropped and its papers reassigned, until at most five divisions remain and
each holds at least two papers. Division names are those of the 2025
APSA Annual Meeting; regional divisions (e.g. MENA Politics) are not used, since every paper would match.

Usage: python3 apsa.py papers.yaml themes.yaml themes-apsa.yaml"""
import math
import re
import sys
from collections import Counter
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402  (research-map's build.py: plain, read_yaml)

# division name -> stems (a word matches a stem if it starts with it)
DIVISIONS = {
    "Democracy & Autocracy": "democra autocra authoritar dictator regime revolution revolutionary transition "
                             "purge lustration old-regime successor collapse rupture uprising",
    "Class and Inequality": "inequalit unequal class upper-class wealth wealthy rich poor income distribut "
                            "redistribut hierarch privilege gap",
    "Political Networks": "network ties brokerage broker betweenness centralit community communities "
                          "connection prosopograph percolation",
    "Qualitative Methods": "qualitative interview fieldwork case-stud process-tracing multi-method sampl snowball referral",
    "Public Opinion": "opinion survey attitude trust respondent perception satisfaction barometer afrobarometer",
    "Elections and Voting Behavior": "election electoral vote voter voting ballot turnout",
    "Political Organizations and Parties": "party parties partisan",
    "Conflict Processes": "violence violent conflict civil-war war assassination killing lethal security-forces",
    "Women, Gender, and Politics Research": "gender women woman men quota parity",
    "Foreign Policy": "foreign international hegemon hegemony alignment multipolar",
    "Political Communication": "media journalist press propaganda propagandist news",
}
MAX = 5  # at most this many divisions on the map
COLORS = ["#1f5f8b", "#a0522d", "#5f7f3a", "#6a5a9a", "#8a6d1e", "#2f7f7a", "#9a3b5a"]
WORD = re.compile(r"[^\W\d_](?:[^\W\d_]|-)+")


def words(text):
    w = WORD.findall(text.lower())
    return w + [a + "-" + b for a, b in zip(w, w[1:])]  # two-word stems such as civil-war


def score(text, stems):
    tokens = words(text)
    used = Counter(s for t in tokens for s in stems if t.startswith(s))
    return sum(1 + math.log(c) for c in used.values()) / math.sqrt(len(stems))


def main(papers_path, themes_path, out_path):
    pdoc, tdoc = build.read_yaml(papers_path), build.read_yaml(themes_path)
    papers = pdoc["papers"]
    stems = {d: s.split() for d, s in DIVISIONS.items()}
    order = list(DIVISIONS)
    S = {p["key"]: {d: score(f"{build.plain(p['title'])}. {build.plain(p['title'])}. {build.plain(p.get('abstract'))}", s)
                    for d, s in stems.items()} for p in papers}
    live = list(order)
    while True:  # assign, then drop the weakest division until at most MAX remain, each with two papers or more
        groups = {d: [] for d in live}
        for p in papers:
            best = max(live, key=lambda d: (S[p["key"]][d], -order.index(d)))
            groups[best].append(p["key"])
        live = [d for d in live if groups[d]]
        small = [d for d in live if len(groups[d]) < 2]
        if len(live) <= MAX and not small:
            break
        weakest = min(small or live, key=lambda d: (len(groups[d]), sum(S[k][d] for k in groups[d]), -order.index(d)))
        live.remove(weakest)
    used = [(d, groups[d]) for d in live]
    used.sort(key=lambda x: -len(x[1]))
    lines = ["# Written by apsa.py from papers.yaml: each paper in the APSA division whose vocabulary it uses most.",
             "# Do not edit; change DIVISIONS in apsa.py, or edit themes.yaml for the hand-made map.",
             "layout: bubbles", "timeline: switch", "", "themes:"]
    for g, (d, keys) in enumerate(used):
        lines += [f"  - name: \"{d}\"", f"    color: '{COLORS[g % len(COLORS)]}'", f"    papers: [{', '.join(keys)}]"]
    if tdoc.get("add"):
        lines += ["", "add:"] + [f"  - [{a}, {b}, \"{rest[0] if rest else ''}\"]" for a, b, *rest in tdoc["add"]]
    ignore = sorted({str(w).lower() for w in tdoc.get("ignore_words") or []})
    lines += ["", "ignore_words: [" + ", ".join(ignore) + "]", ""]
    Path(out_path).write_text("\n".join(lines), encoding="utf-8")
    print(" | ".join(f"{d}: {', '.join(k)}" for d, k in used))


if __name__ == "__main__":
    main(*sys.argv[1:4])
