"""Group the papers by their words alone, for the second map on the home page.

Reads papers.yaml (written by tools/build.js) and writes themes-auto.yaml, which build.py then draws.
Method: the same TF-IDF vectors research-map uses for its links (titles and abstracts), cosine
similarity between papers, then average-linkage agglomerative clustering. The number of groups (2 to 5)
is the one with the highest mean silhouette, among splits where every group has at least two papers.
Each group is named after the words that set it apart: among words used by at least two of its papers,
the highest mean weight inside the group minus mean weight outside it.

Usage: python3 cluster.py papers.yaml themes.yaml themes-auto.yaml"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402  (research-map's build.py: tfidf, plain, read_yaml)

COLORS = ["#1f5f8b", "#a0522d", "#5f7f3a", "#6a5a9a", "#8a6d1e"]


def cos(a, b):
    if len(a) > len(b):
        a, b = b, a
    return sum(x * b[t] for t, x in a.items() if t in b)


def agglomerate(S, k):
    """Average linkage on similarity S until k groups remain."""
    groups = [[i] for i in range(len(S))]
    while len(groups) > k:
        best, pair = -2.0, None
        for a in range(len(groups)):
            for b in range(a + 1, len(groups)):
                s = sum(S[i][j] for i in groups[a] for j in groups[b]) / (len(groups[a]) * len(groups[b]))
                if s > best:
                    best, pair = s, (a, b)
        a, b = pair
        groups[a] += groups.pop(b)
    return [sorted(g) for g in groups]


def silhouette(S, groups):
    D = [[1 - x for x in row] for row in S]
    where = {i: g for g, members in enumerate(groups) for i in members}
    total = 0.0
    for i in range(len(S)):
        own = [j for j in groups[where[i]] if j != i]
        if not own:
            continue
        a = sum(D[i][j] for j in own) / len(own)
        b = min(sum(D[i][j] for j in g) / len(g) for n, g in enumerate(groups) if n != where[i])
        total += (b - a) / max(a, b) if max(a, b) else 0
    return total / len(S)


def label(V, members, n):
    inside = {}
    for i in members:
        for t, x in V[i].items():
            inside[t] = inside.get(t, 0) + x / len(members)
    rest = [i for i in range(n) if i not in members]
    outside = {}
    for i in rest:
        for t, x in V[i].items():
            outside[t] = outside.get(t, 0) + x / max(len(rest), 1)
    shared = {t for t in inside if sum(t in V[i] for i in members) >= min(2, len(members))}  # words the group shares
    ranked = sorted(shared, key=lambda t: (-round(inside[t] - outside.get(t, 0), 9), t))
    words = []
    for t in ranked:  # skip a word already inside a chosen phrase, and the reverse
        if any(t in w.split() or w in t.split() for w in words):
            continue
        words.append(t)
        if len(words) == 3:
            break
    return ", ".join(words).capitalize()


def main(papers_path, themes_path, out_path):
    pdoc, tdoc = build.read_yaml(papers_path), build.read_yaml(themes_path)
    papers = pdoc["papers"]
    ignore = {str(w).lower() for w in tdoc.get("ignore_words") or []}
    docs = [f"{build.plain(p['title'])}. {build.plain(p['title'])}. {build.plain(p.get('abstract'))}" for p in papers]
    V = build.tfidf(docs, ignore)
    n = len(papers)
    S = [[1.0 if i == j else cos(V[i], V[j]) for j in range(n)] for i in range(n)]
    best = None
    for k in range(2, min(5, n - 1) + 1):
        groups = agglomerate(S, k)
        if min(len(g) for g in groups) < 2:
            continue
        score = silhouette(S, groups)
        if best is None or score > best[0]:
            best = (score, groups)
    if best is None:
        best = (0.0, agglomerate(S, 2))
    score, groups = best
    groups.sort(key=lambda g: (-len(g), g))
    lines = ["# Written by cluster.py from papers.yaml: groups found from the words of the titles and abstracts.",
             f"# {len(groups)} groups, mean silhouette {score:.2f}. Do not edit; edit themes.yaml for the hand-made map.",
             "layout: bubbles", "timeline: switch", "", "themes:"]
    for g, members in enumerate(groups):
        keys = ", ".join(papers[i]["key"] for i in members)
        lines += [f"  - name: \"{label(V, members, n)}\"", f"    color: '{COLORS[g % len(COLORS)]}'", f"    papers: [{keys}]"]
    if tdoc.get("add"):
        lines += ["", "add:"] + [f"  - [{a}, {b}, \"{why}\"]" for a, b, *rest in tdoc["add"] for why in [rest[0] if rest else ""]]
    lines += ["", "ignore_words: [" + ", ".join(sorted(ignore)) + "]", ""]
    Path(out_path).write_text("\n".join(lines), encoding="utf-8")
    print(f"{len(groups)} groups (silhouette {score:.2f}): " +
          " | ".join(f"{label(V, m, n)}: {len(m)}" for m in groups))


if __name__ == "__main__":
    main(*sys.argv[1:4])
