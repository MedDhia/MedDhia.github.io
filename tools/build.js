/* Builds the search-engine version of the site from assets/js/data.js.
   Run from the site folder after editing data.js:   node tools/build.js
   It (1) writes a page for each paper in papers/ (no PDF links and no Google Scholar tags),
   (2) refreshes the <head> of every page (description, link previews, structured data),
   (3) writes sitemap.xml and robots.txt, and
   (4) pre-renders every page so its content is in the HTML (needs Playwright). */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const BASE = "https://mohameddhiahammami.com/";
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "assets/js/data.js"), "utf8"), ctx);
const { SITE, PAPERS, CHAPTERS, PUBLICATIONS = [] } = ctx.window;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const json = o => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");
const IMAGE = BASE + SITE.photo;
const YEAR = "2026";
const person = { "@type": "Person", name: SITE.name, url: BASE };

const head = ({ title, desc, url, type = "website", extra = "", base = "" }) => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">${base ? `\n<base href="${base}">` : ""}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${IMAGE}">
<meta name="twitter:card" content="summary">
<link rel="stylesheet" href="assets/css/style.css">${extra}`;

const short = (t, n = 300) => { t = t.replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)) + "…"; };
const BIO = "Mohamed Dhia Hammami, PhD candidate in political science at the Maxwell School, Syracuse University. Research on the politics of inequality, elites and revolution, using social network analysis, (quasi-)experimental and qualitative methods.";

/* 1. Root pages */
const PAGES = {
  "index.html": { title: SITE.name, desc: BIO, extra: `\n<script type="application/ld+json">\n${json({
    "@context": "https://schema.org", ...person, image: IMAGE,
    jobTitle: "PhD Candidate in Political Science",
    affiliation: { "@type": "CollegeOrUniversity", name: "Syracuse University", department: "Maxwell School of Citizenship & Public Affairs" },
    address: { "@type": "PostalAddress", addressLocality: "Syracuse", addressRegion: "NY", addressCountry: "US" },
    knowsAbout: ["Comparative politics", "Security studies", "Inequality", "Political elites", "Revolution", "Social network analysis", "Tunisia", "Middle East and North Africa"],
    sameAs: Object.entries(SITE.links).filter(([k]) => !/maxwell/i.test(k)).map(([, u]) => u)
  })}\n</script>` },
  "papers.html": { title: `Papers · ${SITE.name}`, desc: `Working papers by ${SITE.name} on inequality, elites, revolution, political trust and elite networks, with abstracts.` },
  "dissertation.html": { title: `Dissertation · ${SITE.name}`, desc: `${SITE.name}'s dissertation: why revolutions that promise a more egalitarian order so often end in restored hierarchy, with evidence from Tunisia.` },
  "data.html": { title: `Data · ${SITE.name}`, desc: `Original datasets and R packages by ${SITE.name} on elites, censuses and subnational inequality.` },
  "news.html": { title: `News · ${SITE.name}`, desc: `Conferences, workshops and talks where ${SITE.name} presented research.` },
};
for (const [file, p] of Object.entries(PAGES)) {
  const f = path.join(ROOT, file), html = fs.readFileSync(f, "utf8");
  const url = file === "index.html" ? BASE : BASE + file;
  fs.writeFileSync(f, html.replace(/<head>[\s\S]*?<\/head>/, `<head>\n${head({ ...p, url })}\n</head>`));
}

/* 2. One page per paper */
const list = [...PAPERS, ...CHAPTERS.map(c => ({ ...c, jmp: /JMP/.test(c.title) }))].filter(p => p.page);
fs.mkdirSync(path.join(ROOT, "papers"), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, "papers"))) if (f.endsWith(".html")) fs.unlinkSync(path.join(ROOT, "papers", f));
for (const p of list) {
  const title = p.title.replace(/^Paper One \(JMP\):\s*/, ""), url = `${BASE}papers/${p.page}.html`;
  const ld = `\n<script type="application/ld+json">\n${json({
    "@context": "https://schema.org", "@type": "ScholarlyArticle", headline: title, name: title,
    author: person, datePublished: YEAR, abstract: p.abstract, url,
    sourceOrganization: { "@type": "CollegeOrUniversity", name: "Syracuse University" }
  })}\n</script>`;
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ title: `${title} · ${SITE.name}`, desc: short(p.abstract), url, type: "article", base: "../", extra: ld })}
</head>
<body>
<div id="header"></div>
<main id="main" class="wrap page paper-page">
<p class="back"><a href="${p.jmp ? "dissertation.html" : "papers.html"}">← ${p.jmp ? "Dissertation" : "All papers"}</a></p>
<h1>${esc(title)}</h1>
<p class="byline"><a href="index.html">${esc(SITE.name)}</a> · Syracuse University · ${p.jmp ? "Job market paper" : "Working paper"}, ${YEAR}</p>
${p.presented ? `<p class="muted">Presented at: ${esc(p.presented)}</p>\n` : ""}${p.note ? `<p class="muted">${esc(p.note)}</p>\n` : ""}${p.published ? `<p>${p.published.url ? `<a href="${esc(p.published.url)}">${esc(p.published.label)}</a>` : esc(p.published.label)}</p>\n` : ""}<h2>Abstract</h2>
<p class="abstract">${esc(p.abstract)}</p>
</main>
<div id="footer"></div>
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "papers", p.page + ".html"), html);
}

/* 3. Sitemap and robots.txt */
const today = new Date().toISOString().slice(0, 10);
const urls = [BASE, ...Object.keys(PAGES).filter(f => f !== "index.html").map(f => BASE + f), ...list.map(p => `${BASE}papers/${p.page}.html`)];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${BASE}sitemap.xml\n`);

/* Research map on the home page (https://github.com/xuyiqing/research-map, MIT licence):
   papers.yaml is written from data.js; tools/research-map/themes.yaml groups the papers. */
{
  const RM = path.join(ROOT, "tools", "research-map");
  const clean = t => t.replace(/^Paper One \(JMP\):\s*/, "");
  const item = (key, p, extra) => ({ key, title: clean(p.title), authors: [SITE.name], abstract: p.abstract, ...extra });
  const rmPapers = [
    ...PUBLICATIONS.map(p => ({ key: "qmmr2025-sampling", title: p.title, authors: [SITE.name], year: +p.year, status: "published",
      venue: `${p.venue} ${p.details || ""}`.trim(), url: p.url, abstract: p.note })),
    ...PAPERS.filter(p => p.page).map(p => item(p.page, p, { year: +YEAR, status: "working", venue: "Working paper", url: `papers/${p.page}.html` })),
    ...CHAPTERS.map(c => item(c.page || (/long run/i.test(c.title) ? "long-run" : "cost-inequality-persistence"), c,
      { year: +YEAR, status: "working", venue: /JMP/.test(c.title) ? "Job market paper" : "Dissertation chapter",
        url: c.page ? `papers/${c.page}.html` : "dissertation.html" }))
  ];
  if (PUBLICATIONS.length > 1) throw new Error("tools/build.js: give each publication its own key in the research map");
  fs.writeFileSync(path.join(RM, "papers.yaml"), "# Written by tools/build.js from assets/js/data.js. Do not edit.\n" +
    JSON.stringify({ name: SITE.name, papers: rmPapers }, null, 2) + "\n");
  const run = args => {
    const r = require("child_process").spawnSync("python3", args, { encoding: "utf8" });
    if (r.status !== 0) throw new Error("research map: " + (r.stdout + r.stderr).trim());
    return r.stdout.trim();
  };
  /* second map: groups found by clustering the words of the titles and abstracts (cluster.py) */
  const groups = run([path.join(RM, "cluster.py"), path.join(RM, "papers.yaml"), path.join(RM, "themes.yaml"), path.join(RM, "themes-auto.yaml")]);
  for (const [themes, out] of [["themes.yaml", "research-map.js"], ["themes-auto.yaml", "research-map-auto.js"]]) {
    const tmp = fs.mkdtempSync(path.join(require("os").tmpdir(), "rmap-"));
    const msg = run([path.join(RM, "build.py"), "--papers", path.join(RM, "papers.yaml"), "--themes", path.join(RM, themes), "--out", tmp]);
    fs.copyFileSync(path.join(tmp, "research-map.js"), path.join(ROOT, "assets", "js", out));
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`Research map (${themes}): ` + msg.split(" -> ")[0]);
  }
  console.log("Clusters: " + groups);
}

/* Version the CSS and JS links so browsers fetch the new files after each change */
const crypto = require("crypto");
const ver = f => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
const ASSETS = ["assets/js/data.js", "assets/js/main.js", "assets/js/research-map.js", "assets/js/research-map-auto.js", "assets/css/style.css"];
const stamp = file => {
  const f = path.join(ROOT, file); let html = fs.readFileSync(f, "utf8");
  for (const a of ASSETS) html = html.replace(new RegExp(`(["'])${a.replace(/[.]/g, "\\.")}(\\?v=[0-9a-f]+)?\\1`, "g"), `$1${a}?v=${ver(a)}$1`);
  fs.writeFileSync(f, html);
};

/* 4. Pre-render every page so crawlers see the content without running JavaScript */
(async () => {
  let chromium;
  try { ({ chromium } = require("playwright")); } catch { console.log("Playwright not found: pages were not pre-rendered."); return; }
  const browser = await chromium.launch(), page = await browser.newPage();
  const files = [...Object.keys(PAGES), ...list.map(p => `papers/${p.page}.html`)];
  for (const file of files) {
    stamp(file);
    const f = path.join(ROOT, file), errors = [];
    page.removeAllListeners("pageerror"); page.on("pageerror", e => errors.push(e.message));
    await page.goto("file://" + f, { waitUntil: "load" });
    if (errors.length) throw new Error(`${file}: ${errors.join("; ")}`);
    const out = (await page.evaluate(() => {
      /* the research map draws itself in the browser: save its empty slot, not the drawing */
      document.getElementById("rmap-style")?.remove();
      document.querySelectorAll("[data-research-map]").forEach(b => { b.innerHTML = ""; b.removeAttribute("data-rmap-done"); b.classList.remove("rmap"); if (!b.className) b.removeAttribute("class"); });
      return document.documentElement.outerHTML;
    })).replace(/\s+<\/body>/, "\n</body>").replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, "\n\n");
    fs.writeFileSync(f, "<!DOCTYPE html>\n" + out + "\n");
  }
  await browser.close();
  console.log(`Built ${files.length} pages and sitemap.xml (${urls.length} addresses).`);
})().catch(e => { console.error(e); process.exit(1); });
