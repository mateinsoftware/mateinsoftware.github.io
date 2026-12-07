/* Product page: built from the entry in js/products.js whose id matches <body data-product="...">. */
{
const { P, esc, url, icon, tile, ROOT, t, tr, dir, fmtDate, list } = window.M;
const p = P.find(x => x.id === document.body.dataset.product) || P[0];
document.title = p.name + " | Matein";
const main = document.querySelector("main");
const dl = x => /^https?:/.test(x.file) ? x.file : ROOT + x.file;
const oses = list([...new Set(p.platforms.map(x => x.os))]);
const date = fmtDate(p.released);
const plabel = x => x.label ? tr(x.label) : x.os;
const mail = `<a class="pill line" dir="ltr" href="mailto:${esc(window.M.D.email)}">${esc(window.M.D.email)}</a>`;

/* local product navigation, under the global bar */
const lnav = document.createElement("div");
lnav.className = "lnav";
lnav.innerHTML = `<div class="wrap"><span class="name">${esc(p.name)}</span>
<nav aria-label="${esc(p.name)}"><a href="#overview">${t("p.overview")}</a><a href="#highlights">${t("p.highlights")}</a><a href="#features">${t("p.features")}</a>${p.demo ? `<a href="#demo">${t("p.demo")}</a>` : ""}<a href="#specs">${t("p.specs")}</a>${p.pricing ? `<a href="#pricing">${t("p.pricing")}</a>` : ""}<a href="#get">${t("nav.download")}</a><a href="#faq">${t("p.questions")}</a></nav>
<a class="pill blue sm" href="#get">${t("nav.download")}</a></div>`;
document.querySelector(".gnav").after(lnav);

const regions = [[180, 80, 760, 330], [180, 190, 760, 330], [400, 200, 540, 330], [0, 0, 760, 330]];
const reqRows = [[t("p.os"), ...p.platforms.map(x => tr(x.req))], ...(p.requirements || window.M.D.requirements).map(r => [tr(r[0]), ...r.slice(1, p.platforms.length + 1).map(tr)])];
const D = window.M.D;
/* a real screenshot when the product has one, otherwise the drawn screen */
const img = (src, alt, lazy = true) => `<img src="${ROOT}${esc(src)}" alt="${esc(alt)}" width="1980" height="1200"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
const wa = p.whatsapp ? `https://wa.me/${esc(p.whatsapp)}?text=${encodeURIComponent(t("wa.buy", { name: p.name }))}` : "";
const mailto = `mailto:${esc(D.email)}?subject=${encodeURIComponent(p.name)}`;

const sections = [];
sections.push(`
<section class="hero" id="overview"><div class="wrap">
  <div style="display:flex;justify-content:center;margin-bottom:18px">${tile(p, "lg")}</div>
  ${p.isNew ? `<span class="new">${t("card.new")}</span>` : ""}
  <p class="kicker">${esc(p.name)}</p>
  <h1 class="display">${esc(p.headline)}</h1>
  <p class="lead">${esc(p.description)}</p>
  <div class="actions"><a class="pill blue" href="#get">${t(p.soon ? "soon" : "p.trial")}</a>${p.demo ? `<a class="pill line" href="#demo">${t("p.demo")}</a>` : `<a class="pill line" href="#specs">${t("p.specs")}</a>`}</div>
  <p class="meta">${p.soon ? `${t("soon")} · ${esc(oses)}` : `${t("p.version")} ${esc(p.version)} · ${esc(oses)} · ${t("p.released")} ${esc(date)}`}</p>
  <div class="stage">${p.hero ? `<div class="screen">${img(p.hero, p.name, false)}</div>` : window.device(p)}</div>
</div></section>`);

if (p.stats) sections.push(`
<div class="wrap stats">${p.stats.map(s => `<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div>`);

sections.push(`
<section class="band alt" id="highlights"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.hl")}</h2><a class="more" href="#features">${t("p.allfeat")}</a></div>
  <div class="rail" id="rail" tabindex="0" aria-label="${t("p.highlights")}">${p.highlights.map((h, i) => `<article class="slide${h.img ? " real" : ""}"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p><div class="shot">${h.img ? img(h.img, h.title) : window.shot(p, regions[i % regions.length])}</div></article>`).join("")}</div>
  <div class="ctrls"><button id="prev" aria-label="${t("p.prev")}">${icon("left")}</button><button id="next" aria-label="${t("p.next")}">${icon("right")}</button></div>
</div></section>`);

sections.push(`
<section class="band" id="features"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.everything", { name: p.name }))}</h2><p class="sub">${esc(p.tagline)}</p></div></div>
  <div class="feats ${p.features.length === 4 ? "four" : ""}" style="--c:${p.color}">${p.features.map(f => `<div class="feat">${icon(f.icon)}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>
</div></section>`);

if (p.demo) sections.push(`
<section class="band alt" id="demo"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("demo.t", { name: p.name }))}</h2><p class="sub">${esc(t("demo.x"))}</p></div></div>
  <div class="dtools">${(p.logins || []).map(l => `<span class="login" dir="ltr"><b>${esc(l[0])}</b> / ${esc(l[1])} <small dir="auto">(${esc(t("demo." + l[2]))})</small></span>`).join("")}
    <a class="pill blue sm" href="${ROOT}${esc(p.demo)}" target="_blank" rel="noopener">${esc(t("demo.full"))}</a>
    <button class="pill line sm" id="dreset" type="button">${esc(t("demo.reset"))}</button></div>
  <div class="demo panel"><iframe id="demo-frame" src="${ROOT}${esc(p.demo)}" title="${esc(t("demo.frame", { name: p.name }))}" loading="lazy" allow="clipboard-write"></iframe></div>
  <p class="muted small dnote">${esc(t("demo.note"))}</p>
  ${p.viewer3d ? `<div class="v3 panel"><div class="v3box" id="t3box"></div><div><h3>${esc(t("v3.t"))}</h3><p class="muted">${esc(t("v3.x"))}</p>
    <input type="range" min="-180" max="180" value="30" id="t3range" aria-label="${esc(t("v3.rot"))}">
    <p class="v3info"><span>${esc(t("v3.tooth"))}</span><span>${esc(t("v3.layers"))}</span></p></div></div>` : ""}
</div></section>`);

if (p.gallery) sections.push(`
<section class="band" id="screens"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("screens.t", { name: p.name }))}</h2><p class="sub">${esc(t("screens.x"))}</p></div></div>
  <div class="gallery">${p.gallery.map(g => `<figure class="gshot"><button type="button" data-src="${ROOT}img/${esc(p.id)}/${esc(g[0])}.jpg" data-cap="${esc(g[1])}">${img(`img/${p.id}/${g[0]}.jpg`, g[1])}</button><figcaption>${esc(g[1])}</figcaption></figure>`).join("")}</div>
  <dialog class="lightbox" id="lightbox"><form method="dialog"><button class="pill line sm" aria-label="${esc(t("gal.close"))}">${esc(t("gal.close"))}</button></form><img alt=""><p></p></dialog>
</div></section>`);

sections.push(`
<section class="band alt" id="specs"><div class="wrap">
  <div class="head"><div><h2 class="h2">${t("p.specs")}</h2><p class="sub">${esc(t("p.req.sub", { name: p.name, v: p.version }).replace(" .", "."))}</p></div></div>
  <div class="panel scroll"><table class="stack req">
    <thead><tr><th></th>${p.platforms.map(x => `<th>${esc(plabel(x))}</th>`).join("")}</tr></thead>
    <tbody>${reqRows.map(r => `<tr><td class="pc"><b>${esc(r[0])}</b></td>${r.slice(1).map((v, i) => `<td data-l="${esc(plabel(p.platforms[i]))}:">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>
</div></section>`);

if (p.pricing) { const pr = p.pricing, c = pr.compare, max = Math.max(...c.rows.map(r => r[1]));
  const money = v => c.money.replace("{v}", v.toLocaleString("en"));
  sections.push(`
<section class="band" id="pricing"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("price.t"))}</h2><p class="sub">${esc(t("price.x", { name: p.name }))}</p></div></div>
  <div class="prices">
    <div class="card price"><h3>${esc(pr.trial.title)}</h3><p class="amount">${esc(pr.trial.price)} <small>${esc(pr.trial.per)}</small></p>
      <ul class="ticks">${pr.trial.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <div class="row"><a class="pill line" href="#get">${esc(t("price.dl"))}</a></div></div>
    <div class="card price full"><span class="badge">${esc(pr.full.badge)}</span><h3>${esc(pr.full.title)}</h3><p class="amount" dir="ltr">${esc(pr.full.price)}</p><p class="per">${esc(pr.full.per)}</p>
      <ul class="ticks two">${pr.full.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
      <div class="row">${wa ? `<a class="pill blue" href="${wa}" target="_blank" rel="noopener">${esc(t("price.buy"))}</a>` : ""}<a class="pill line" href="${mailto}">${esc(t("price.mail"))}</a></div></div>
  </div>
  <div class="panel compare"><h3>${esc(c.title)}</h3><p class="muted small">${esc(c.note)}</p>
    ${c.rows.map(r => `<div class="cb"><span>${esc(r[0])}</span><i style="--w:${(r[1] / max * 100).toFixed(1)}%"></i><b dir="ltr">${esc(money(r[1]))}</b></div><div class="cb ours"><span>${esc(p.name)}</span><i style="--w:${(c.price / max * 100).toFixed(1)}%"></i><b dir="ltr">${esc(money(c.price))}</b></div>`).join("")}
  </div>
</div></section>`); }

sections.push(`
<section class="band" id="get"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.dl.title", { name: p.name }))}</h2><p class="sub">${esc(p.trial || t("p.dl.sub"))}</p></div></div>
  <div class="plats">${p.platforms.map(x => `<div class="plat" style="background:var(--alt)">
    <h3>${esc(plabel(x))}</h3><p class="muted small">${esc(tr(x.req))}</p>
    ${x.file ? `<dl>${(x.version ?? p.version) ? `<dt>${t("p.version")}</dt><dd>${esc(x.version ?? p.version)}</dd>` : ""}<dt>${t("p.filesize")}</dt><dd dir="ltr">${esc(x.size)}</dd>${date ? `<dt>${t("p.released")}</dt><dd>${esc(date)}</dd>` : ""}</dl>
    <a class="pill blue" href="${esc(dl(x))}" download>${icon("down").replace("<svg", '<svg width="18" height="18"')} ${esc(t("p.dlfor", { os: plabel(x) }))}</a>`
    : `<p><b>${t("soon")}</b></p><p class="muted">${t("p.soon.x")}</p>${mail}`}
  </div>`).join("")}</div>
  ${p.soon ? "" : `<div class="notes"><details><summary>${esc(t("p.new", { v: p.version }))}</summary><div><ul>${(p.notes || [t("note.1"), t("note.2")]).map(n => `<li>${esc(n)}</li>`).join("")}</ul></div></details></div>`}
</div></section>`);

sections.push(`
<section class="band alt" id="faq"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.faq")}</h2></div>
  <div class="panel" style="padding:0 28px">${(p.trial ? p.faq : [[t("faq.trial.q"), t("faq.trial.a")], ...p.faq]).map(q => `<details><summary>${esc(q[0])}</summary><div>${esc(q[1])}</div></details>`).join("")}</div>
</div></section>`);

sections.push(`
<section class="band" id="more"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.more")}</h2><a class="more" href="${ROOT}index.html#products">${t("mega.allp")}</a></div>
  <div class="grid three">${P.filter(x => x.id !== p.id).map(x => `<article class="card"><div class="top">${tile(x)}<span class="muted small">${esc(t("cat." + x.category))}</span></div><h3>${esc(x.name)}</h3><p>${esc(x.tagline)}</p><div class="row"><a class="more" href="${url(x)}">${t("card.learn")}</a></div><div class="shot">${x.hero ? img(x.hero, x.name) : window.shot(x, [0, 0, 960, 420])}</div></article>`).join("")}</div>
</div></section>`);

main.innerHTML = sections.join("");

/* demo: reset its sample data; gallery: enlarge a screen; 3D molar */
const frame = document.getElementById("demo-frame");
if (frame) document.getElementById("dreset").addEventListener("click", () => { try { frame.contentWindow.resetDemo(); } catch (e) { frame.src = frame.src; } });
const lb = document.getElementById("lightbox");
if (lb) document.querySelector(".gallery").addEventListener("click", e => {
  const b = e.target.closest("button[data-src]"); if (!b) return;
  lb.querySelector("img").src = b.dataset.src; lb.querySelector("img").alt = b.dataset.cap; lb.querySelector("p").textContent = b.dataset.cap;
  if (lb.showModal) lb.showModal(); else window.open(b.dataset.src, "_blank");
});
if (lb) lb.addEventListener("click", e => { if (e.target === lb) lb.close(); });
if (p.viewer3d && window.tooth3d) window.tooth3d(document.getElementById("t3box"), document.getElementById("t3range"), esc(t("v3.fail")));

/* carousel: the buttons move toward the reading start or end; arrow keys move physically */
const rail = document.getElementById("rail");
const w = () => rail.querySelector(".slide").offsetWidth + 20;
const flip = dir === "rtl" ? -1 : 1;
document.getElementById("prev").addEventListener("click", () => rail.scrollBy({ left: -w() * flip, behavior: "smooth" }));
document.getElementById("next").addEventListener("click", () => rail.scrollBy({ left: w() * flip, behavior: "smooth" }));
rail.addEventListener("keydown", e => { if (e.key === "ArrowLeft") rail.scrollBy({ left: -w(), behavior: "smooth" }); if (e.key === "ArrowRight") rail.scrollBy({ left: w(), behavior: "smooth" }); });

/* hash from another page: scroll once content exists */
if (location.hash) { const target = document.querySelector(location.hash); if (target) target.scrollIntoView(); }
}
