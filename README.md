# Mohamed Dhia Hammami — academic website

A plain static site with six pages (About me, Papers, Dissertation, Data, Public engagement, News). It needs no build step.

## Editing
- **Text, papers, chapters, packages, datasets and media appearances:** `assets/js/data.js`. Add a paper by copying a block in `PAPERS`; add a press article, video or interview in `ENGAGE`; add a conference or event in `NEWS` (photos go in `assets/img/news/`).
- **New video:** add its YouTube id to `ENGAGE.videos` and save its thumbnail as `assets/img/video/<id>.jpg` (from `https://i.ytimg.com/vi/<id>/hqdefault.jpg`).
- **Bio paragraph:** `index.html`.
- **Dissertation introduction:** `dissertation.html`.
- **Images:** `assets/img/`.
- **Colours and fonts:** the top of `assets/css/style.css`.

## After editing
Run `node tools/build.js` from this folder, then commit. It writes a page for each paper in `papers/` (without PDF links or Google Scholar tags), refreshes page descriptions and link previews, updates `sitemap.xml`, and pre-renders every page so search engines see the content. A paper gets its own page when it has a `page:` name in `data.js`. If you edit `data.js` directly on GitHub, visitors still see the change at once; the search-engine version updates the next time the build runs.

## Abstracts
The abstracts are copied from the PDFs on papers.mohameddhiahammami.com (listed in `tools/pdf-sources.json`, not linked from the site). A GitHub Action checks every Monday and updates the site when a PDF's abstract changes; you can also run it from the repository's Actions tab ("Sync abstracts with PDFs" → Run workflow), or locally with `python3 tools/sync_abstracts.py --write` followed by `node tools/build.js`. When you add a new paper, add its page name and PDF address to `tools/pdf-sources.json`.

## Publishing on GitHub Pages
The site is published from the `main` branch of `MedDhia/MedDhia.github.io` at https://mohameddhiahammami.com (https://meddhia.github.io redirects there). The `CNAME` file holds the custom domain; do not delete it. The PDF links point to `papers.mohameddhiahammami.com`, which has its own DNS record and keeps working as it is.

## Preview locally
```bash
python3 -m http.server 8000
```
