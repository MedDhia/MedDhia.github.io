"""Keep the abstracts in assets/js/data.js identical to the abstracts in the PDFs.

Usage (from the site folder):   python3 tools/sync_abstracts.py           # report differences
                                python3 tools/sync_abstracts.py --write   # update data.js
Then run `node tools/build.js`. Needs pdftotext (poppler-utils).
The PDF for each paper page is listed in tools/pdf-sources.json; the PDFs are not linked from the site."""
import json, re, subprocess, sys, tempfile, unicodedata, urllib.request, difflib, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "assets", "js", "data.js")
SOURCES = json.load(open(os.path.join(ROOT, "tools", "pdf-sources.json")))

def pdf_abstract(url):
    with tempfile.TemporaryDirectory() as d:
        pdf = os.path.join(d, "p.pdf")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (abstract-sync)"})
        with urllib.request.urlopen(req) as r, open(pdf, "wb") as f:
            f.write(r.read())
        text = subprocess.run(["pdftotext", "-l", "3", pdf, "-"], capture_output=True, text=True, check=True).stdout
    text = unicodedata.normalize("NFKC", text)
    m = re.search(r"\bAbstract\b\s*(.+?)\s*\n\s*Keywords?\s*:", text, re.S)
    if not m:
        raise ValueError("no Abstract … Keywords block found")
    body = m.group(1)
    body = re.split(r"\n\s*∗", body)[0]                  # drop a title footnote printed before the keywords
    body = re.sub(r"(\w)-\n(?=[a-z])", r"\1", body)      # words broken across lines
    return re.sub(r"\s+", " ", body).strip()

def main(write):
    src = open(DATA, encoding="utf-8").read()
    changed = 0
    for page, url in SOURCES.items():
        m = re.search(r'(page: "%s",(?:\n    [a-z]+: .*)*?\n    abstract: )"((?:[^"\\]|\\.)*)"' % re.escape(page), src)
        if not m:
            print(f"!! {page}: not found in data.js"); continue
        old = json.loads('"' + m.group(2) + '"')
        try:
            new = pdf_abstract(url)
        except Exception as e:
            print(f"!! {page}: {e}"); continue
        if old == new:
            print(f"ok {page}"); continue
        changed += 1
        print(f"-- {page}: differs ({difflib.SequenceMatcher(None, old, new).ratio():.0%} similar)")
        if write:
            src = src[:m.start(2)] + json.dumps(new, ensure_ascii=False)[1:-1] + src[m.end(2):]
    if write and changed:
        open(DATA, "w", encoding="utf-8").write(src)
        print(f"Updated {changed} abstract(s). Now run: node tools/build.js")
    elif changed:
        print(f"{changed} abstract(s) differ. Run with --write to update.")

if __name__ == "__main__":
    main("--write" in sys.argv)
