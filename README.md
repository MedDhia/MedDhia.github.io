# Mohamed Dhia Hammami — academic website

A plain static site with five pages (About me, Papers, Dissertation, Data, News). It needs no build step.

## Editing
- **Text, papers, chapters, packages and datasets:** `assets/js/data.js`. Add a paper by copying a block in `PAPERS`; add a conference or event in `NEWS` (photos go in `assets/img/news/`).
- **Bio paragraph:** `index.html`.
- **Dissertation introduction:** `dissertation.html`.
- **Images:** `assets/img/`.
- **Colours and fonts:** the top of `assets/css/style.css`.

## After editing
Run `node tools/build.js` from this folder, then commit. It writes a page for each paper in `papers/` (without PDF links or Google Scholar tags), refreshes page descriptions and link previews, updates `sitemap.xml`, and pre-renders every page so search engines see the content. A paper gets its own page when it has a `page:` name in `data.js`. If you edit `data.js` directly on GitHub, visitors still see the change at once; the search-engine version updates the next time the build runs.

## Research map
The map on the home page is made with [research-map](https://github.com/xuyiqing/research-map) by Yiqing Xu (MIT licence; a copy is in `tools/research-map/`). `node tools/build.js` writes its list of papers from `data.js` and rebuilds `assets/js/research-map.js` (needs Python with `pyyaml`). To change the themes or which papers sit in two of them, edit `tools/research-map/themes.yaml`; a new paper must be added there too, or the build stops and says which paper has no theme. The second map, "Grouped by algorithm", needs no editing: `tools/research-map/cluster.py` groups the papers by the words of their titles and abstracts (TF-IDF, average-linkage clustering, 2 to 5 groups chosen by silhouette score) and names each group after its most distinctive shared words; it is redone at every build.

## Abstracts
The abstracts are copied from the PDFs on papers.mohameddhiahammami.com (listed in `tools/pdf-sources.json`, not linked from the site). A GitHub Action checks every Monday and updates the site when a PDF's abstract changes; you can also run it from the repository's Actions tab ("Sync abstracts with PDFs" → Run workflow), or locally with `python3 tools/sync_abstracts.py --write` followed by `node tools/build.js`. When you add a new paper, add its page name and PDF address to `tools/pdf-sources.json`.

## Publishing on GitHub Pages
The site is published from the `main` branch of `MedDhia/MedDhia.github.io` at https://mohameddhiahammami.com (https://meddhia.github.io redirects there). The `CNAME` file holds the custom domain; do not delete it. The PDF links point to `papers.mohameddhiahammami.com`, which has its own DNS record and keeps working as it is.

## Preview locally
```bash
python3 -m http.server 8000
```
