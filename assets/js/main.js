{
  const S = window.SITE, $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  /* Shared header & footer */
  const PAGES = [["index.html","About me"],["papers.html","Papers"],["dissertation.html","Dissertation"],["data.html","Data"],["news.html","News"]];
  const here = location.pathname.split("/").pop() || "index.html";
  const pageUrl = p => `papers/${p.page}.html`;
  /* Pages are pre-rendered by tools/build.js; the header and footer are rebuilt each time so menu changes reach every page. */
  const oldSkip = $("#header") ? null : $(".skip"); if (oldSkip) oldSkip.remove();
  const hdr = $("#header") || $("header.site");
  if (hdr) hdr.outerHTML = `<a class="skip" href="#main">Skip to content</a>
  <header class="site"><div class="wrap">
    <a class="brand" href="index.html">${esc(S.name)}</a>
    <button class="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">☰</button>
    <nav class="main" id="nav">${PAGES.map(([h, t]) => `<a href="${h}"${h === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  </div></header>`;
  const ftr = $("#footer") || $("footer.site");
  if (ftr) ftr.outerHTML = `<footer class="site"><div class="wrap">
    <span>© ${new Date().getFullYear()} ${esc(S.name)}</span>
    <span><a href="mailto:${esc(S.email)}">${esc(S.emailShown)}</a> · ${esc(S.location)}</span>
  </div></footer>`;
  const btn = $(".menu"), nav = $("#nav");
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", nav.classList.toggle("open")));

  /* Simple drawings for the research tiles (used when a theme has no image) */
  const ART = {
    network() {
      let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      const p = Array.from({ length: 18 }, () => [20 + r() * 260, 15 + r() * 170]);
      let l = ""; p.forEach((a, i) => p.slice(i + 1).forEach(b => { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 80) l += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`; }));
      return `<g stroke="#a9bcc8">${l}</g>` + p.map((q, i) => `<circle cx="${q[0]}" cy="${q[1]}" r="${i % 5 ? 3.5 : 6}" fill="${i % 5 ? "#7d98aa" : "#1f5f8b"}"/>`).join("");
    },
    contours() {
      return Array.from({ length: 9 }, (_, i) => {
        const R = 14 + i * 15, d = Array.from({ length: 41 }, (_, k) => { const t = k / 40 * 6.283, w = 1 + .12 * Math.sin(3 * t + i * .5); return `${k ? "L" : "M"}${(170 + Math.cos(t) * R * 1.4 * w).toFixed(1)},${(100 + Math.sin(t) * R * w).toFixed(1)}`; }).join("") + "Z";
        return `<path d="${d}" fill="none" stroke="${i === 3 ? "#1f5f8b" : "#a9bcc8"}" stroke-width="${i === 3 ? 2 : 1}"/>`;
      }).join("");
    },
    series() {
      let a = "", b = "";
      for (let i = 0; i < 22; i++) { const x = 20 + i * 12.4, y = 120 - i * 1.5 + Math.sin(i * .7) * 8; a += `${i ? "L" : "M"}${x},${y}`; b += `${i ? "L" : "M"}${x},${i < 12 ? y + 6 : y - (i - 11) * 5}`; }
      return `<line x1="166" y1="20" x2="166" y2="180" stroke="#a9bcc8" stroke-dasharray="4 4"/><path d="${a}" fill="none" stroke="#7d98aa" stroke-width="2"/><path d="${b}" fill="none" stroke="#1f5f8b" stroke-width="2.5"/>`;
    }
  };
  const themeImg = t => t.image
    ? `<img src="${esc(t.image)}" alt="">`
    : `<svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="200" fill="#eef2f4"/>${ART[t.art] ? ART[t.art]() : ""}</svg>`;

  /* Home */
  fill("photo", S.photo
    ? `<img src="${esc(S.photo)}" alt="Portrait of ${esc(S.name)}">`
    : `<svg viewBox="0 0 100 100" role="img" aria-label="${esc(S.name)}"><rect width="100" height="100" fill="#eef2f4"/><text x="50" y="61" text-anchor="middle" font-family="Arial,sans-serif" font-size="26" fill="#1f5f8b">${esc(S.short)}</text></svg>`);
  fill("name", esc(S.name));
  fill("role", `${esc(S.role)}<br>${esc(S.affiliation)}`);
  fill("contact", [`<a href="mailto:${esc(S.email)}">Email</a>`, `<a href="${esc(S.jmp)}">Job market paper</a>`,
    ...Object.entries(S.links).map(([k, u]) => `<a href="${esc(u)}">${esc(k)}</a>`)].join(""));
  fill("address", S.address.map(esc).join("<br>") + `<br><a href="mailto:${esc(S.email)}">${esc(S.emailShown)}</a>`);
  fill("themes", THEMES.map(t => `<a class="theme" href="${esc(t.href)}"><div class="img">${themeImg(t)}</div><h3>${esc(t.title)}</h3><p>${esc(t.short)}</p></a>`).join(""));

  /* Papers & dissertation chapters */
  const paper = p => `<article class="paper">
    <h3>${p.page ? `<a href="${esc(pageUrl(p))}">${esc(p.title)}</a>` : p.pdf ? `<a href="${esc(p.pdf)}">${esc(p.title)}</a>` : esc(p.title)}</h3>
    ${p.presented ? `<p class="muted pres">Presented at: ${esc(p.presented)}</p>` : ""}
    <details><summary>Abstract</summary><p>${esc(p.abstract)}</p></details>
  </article>`;
  fill("papers", (window.PAPERS || []).map(paper).join(""));
  fill("publications", (window.PUBLICATIONS || []).map(p => `<article class="paper pub">
    <p>${esc(p.authors)}. ${esc(p.year)}. “${p.url ? `<a href="${esc(p.url)}">${esc(p.title)}</a>` : esc(p.title)}.” <i>${esc(p.venue)}</i>${p.details ? " " + esc(p.details) : ""}.</p>
    ${p.note ? `<p class="muted pres">${esc(p.note).replace(/\{(.+?)\}/, (_, t) => p.noteLink ? `“<a href="${esc(p.noteLink)}">${t}</a>”` : `“${t}”`)}</p>` : ""}
  </article>`).join(""));
  /* the dissertation's three papers, listed on the Papers page under their final titles */
  fill("diss-papers", (window.CHAPTERS || []).map(c => `<article class="paper">
    <h3><a href="${esc(c.page ? pageUrl(c) : "dissertation.html")}">${esc(c.title.replace(/^Paper One \(JMP\):\s*/, ""))}</a></h3>
    <p class="muted pres">${c.page ? "Job market paper · " : ""}Dissertation paper, <i>Revolution without Reallocation</i></p>
    ${c.presented ? `<p class="muted pres">Presented at: ${esc(c.presented)}</p>` : ""}
    <details><summary>Abstract</summary><p>${esc(c.abstract)}</p></details>
  </article>`).join(""));
  fill("chapters", (window.CHAPTERS || []).map(c => `<article class="paper">
    <h3>${c.page ? `<a href="${esc(pageUrl(c))}">${esc(c.title)}</a>` : c.pdf ? `<a href="${esc(c.pdf)}">${esc(c.title)}</a>` : esc(c.title)}</h3>
    ${c.presented ? `<p class="muted pres">Presented at: ${esc(c.presented)}</p>` : ""}
    ${c.extra ? `<p class="pres"><a href="${esc(c.extra.url)}">${esc(c.extra.label)}</a></p>` : ""}
    <p>${esc(c.abstract)}</p>
    ${c.figure ? `<figure class="chfig"><a href="${esc(c.figure.src)}"><img src="${esc(c.figure.src)}" alt="${esc(c.figure.caption)}" loading="lazy"></a><figcaption>${esc(c.figure.caption)}</figcaption></figure>` : ""}</article>`).join(""));

  /* Data */
  fill("packages", (window.PACKAGES || []).map(p => `<div class="item">${p.logo ? `<img class="logo" src="${esc(p.logo)}" alt="${esc(p.name)} logo">` : ""}<div><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></div></div>`).join(""));
  /* News */
  if (window.NEWS && document.getElementById("news-feed")) {
    const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const when = d => { const [y, m, day] = d.split("-"); return [day ? +day : "", m ? MON[+m - 1] : "", y].filter(Boolean).join(" "); };
    /* a paper's title links to its own page (or the dissertation page for a chapter without one);
       other links (workshop sites) are kept; "paper" names the page when the title differs */
    const pageOf = {};
    [...(window.PAPERS || []), ...(window.CHAPTERS || [])].forEach(p => {
      pageOf[p.title.replace(/^Paper One \(JMP\):\s*/, "").toLowerCase()] = p.page ? `papers/${p.page}.html` : "dissertation.html";
    });
    const linkFor = (t, n) => {
      if (n.paper) return `papers/${n.paper}.html`;
      if (n.link && n.link !== "papers.html") return n.link;
      return pageOf[String(t).replace(/\s*\(job market paper\)$/i, "").toLowerCase()] || "";
    };
    const dated = NEWS.filter(n => n.date).sort((a, b) => b.date.localeCompare(a.date));
    const undated = NEWS.filter(n => !n.date);
    const pics = n => n.photos && n.photos.length ? `<div class="pics n${n.photos.length === 4 ? 2 : Math.min(n.photos.length, 3)}">${n.photos.map((p, i) =>
      `<button type="button" class="pic" data-src="${esc(p.src)}" data-cap="${esc(p.caption || "")}" aria-label="Enlarge photo ${i + 1}"><img src="${esc(p.src)}" alt="${esc(p.caption || n.event)}" loading="lazy"${p.pos ? ` style="object-position:${esc(p.pos)}"` : ""}></button>`).join("")}</div>` : "";
    fill("news-feed", dated.map(n => `<article class="news-item">
      <div class="nmeta"><time>${esc(n.dateText || when(n.date))}</time>${n.place ? `<span>${esc(n.place)}</span>` : ""}</div>
      <div class="nbody">${n.title || n.titles ? `<p class="nevent">${esc(n.event)}</p>${(n.titles || [n.title]).map(t => { const u = linkFor(t, n); return `<h2>${u ? `<a href="${esc(u)}">${esc(t)}</a>` : esc(t)}</h2>`; }).join("")}` : `<h2>${esc(n.event)}</h2>`}
      ${n.text ? `<p>${esc(n.text)}</p>` : ""}${pics(n)}</div></article>`).join(""));
    fill("news-more", undated.length ? `<h2>Earlier presentations</h2><ul class="press">${undated.map(n =>
      `<li><time></time><span><b>${esc(n.event)}</b>${linkFor(n.title, n) ? `<a href="${esc(linkFor(n.title, n))}">${esc(n.title)}</a>` : esc(n.title)}</span></li>`).join("")}</ul>` : "");
    const dlg = document.getElementById("lightbox");
    document.addEventListener("click", e => {
      const b = e.target.closest(".pic"); if (!b || !dlg) return;
      dlg.querySelector("img").src = b.dataset.src; dlg.querySelector("figcaption").textContent = b.dataset.cap;
      dlg.showModal();
    });
    if (dlg) dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".close")) dlg.close(); });
  }

  /* Research map: APSA / JEL switch */
  const tabs = document.querySelectorAll(".map-switch [role=tab]");
  tabs.forEach(t => t.addEventListener("click", () => tabs.forEach(u => {
    const on = u === t;
    u.setAttribute("aria-selected", on);
    document.getElementById(u.getAttribute("aria-controls")).hidden = !on;
  })));

  fill("datasets", (window.DATASETS || []).map(d => `<div class="item">${d.image ? `<img class="thumb" src="${esc(d.image)}" alt="">` : ""}<div><h3><a href="${esc(d.url)}">${esc(d.name)}</a></h3><p>${esc(d.text)}</p></div></div>`).join(""));
  document.querySelectorAll("[data-email]").forEach(a => { a.href = "mailto:" + S.email; a.textContent = S.emailShown; });
}
