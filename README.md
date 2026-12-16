# Mohamed Dhia Hammami — academic website

A plain static site with six pages (About me, Papers, Dissertation, Data, Public engagement, News). It needs no build step.

## Editing
- **Text, papers, chapters, packages, datasets and media appearances:** `assets/js/data.js`. Add a paper by copying a block in `PAPERS`; add a press article, video or interview in `ENGAGE`; add a conference or event in `NEWS` (photos go in `assets/img/news/`).
- **New video:** add its YouTube id to `ENGAGE.videos` and save its thumbnail as `assets/img/video/<id>.jpg` (from `https://i.ytimg.com/vi/<id>/hqdefault.jpg`).
- **Bio paragraph:** `index.html`.
- **Dissertation introduction:** `dissertation.html`.
- **Images:** `assets/img/`.
- **Colours and fonts:** the top of `assets/css/style.css`.

## Publishing on GitHub Pages
The site is published from the `main` branch of `MedDhia/MedDhia.github.io` at https://mohameddhiahammami.com (https://meddhia.github.io redirects there). The `CNAME` file holds the custom domain; do not delete it. The PDF links point to `papers.mohameddhiahammami.com`, which has its own DNS record and keeps working as it is.

## Preview locally
```bash
python3 -m http.server 8000
```
