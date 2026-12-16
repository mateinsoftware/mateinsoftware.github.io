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
<nav aria-label="${esc(p.name)}"><a href="#overview">${t("p.overview")}</a>${p.video ? `<a href="#video">${t("p.video")}</a>` : ""}<a href="#highlights">${t("p.highlights")}</a><a href="#features">${t("p.features")}</a><a href="#specs">${t("p.specs")}</a><a href="#get">${t("nav.download")}</a><a href="#faq">${t("p.questions")}</a></nav>
<a class="pill blue sm" href="#get">${t("nav.download")}</a></div>`;
document.querySelector(".gnav").after(lnav);

const regions = [[180, 80, 760, 330], [180, 190, 760, 330], [400, 200, 540, 330], [0, 0, 760, 330]];
const reqRows = [[t("p.os"), ...p.platforms.map(x => tr(x.req))], ...(p.requirements || window.M.D.requirements).map(r => [tr(r[0]), ...p.platforms.map((x, i) => r[i + 1] ? tr(r[i + 1]) : "—")])];

main.innerHTML = `
<section class="hero" id="overview"><div class="wrap">
  <div style="display:flex;justify-content:center;margin-bottom:18px">${tile(p, "lg")}</div>
  ${p.isNew ? `<span class="new">${t("card.new")}</span>` : ""}
  <p class="kicker">${esc(p.name)}</p>
  <h1 class="display">${esc(p.headline)}</h1>
  <p class="lead">${esc(p.description)}</p>
  <div class="actions"><a class="pill blue" href="#get">${t(p.soon ? (p.paused ? "paused" : "soon") : "p.trial")}</a><a class="pill line" href="#specs">${t("p.specs")}</a></div>
  <p class="meta">${p.soon ? `${t(p.paused ? "paused" : "soon")} · ${esc(oses)}` : `${t("p.version")} ${esc(p.version)} · ${esc(oses)} · ${t("p.released")} ${esc(date)}`}</p>
  <div class="stage">${window.device(p)}</div>
</div></section>
${p.video ? `
<section class="band" id="video"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(p.video.title))}</h2><p class="sub">${esc(tr(p.video.sub))}</p></div></div>
  <div class="vbox pvid"><video controls playsinline preload="none" poster="${ROOT}${esc(p.video.poster)}" src="${ROOT}${esc(p.video.src)}"></video></div>
</div></section>` : ""}

<section class="band alt" id="highlights"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.hl")}</h2><a class="more" href="#features">${t("p.allfeat")}</a></div>
  <div class="rail" id="rail" tabindex="0" aria-label="${t("p.highlights")}">${p.highlights.map((h, i) => `<article class="slide"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p><div class="shot">${h.img ? `<img src="${ROOT}${esc(h.img)}" alt="${esc(h.title)}" loading="lazy">` : window.shot(p, regions[i % regions.length])}</div></article>`).join("")}</div>
  <div class="ctrls"><button id="prev" aria-label="${t("p.prev")}">${icon("left")}</button><button id="next" aria-label="${t("p.next")}">${icon("right")}</button></div>
</div></section>

<section class="band" id="features"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.everything", { name: p.name }))}</h2><p class="sub">${esc(p.tagline)}</p></div></div>
  <div class="feats four" style="--c:${p.color}">${p.features.map(f => `<div class="feat">${icon(f.icon)}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>
</div></section>

<section class="band alt" id="specs"><div class="wrap">
  <div class="head"><div><h2 class="h2">${t("p.specs")}</h2><p class="sub">${esc(t("p.req.sub", { name: p.name, v: p.version }).replace(" .", "."))}</p></div></div>
  <div class="panel scroll"><table class="stack req">
    <thead><tr><th></th>${p.platforms.map(x => `<th>${esc(plabel(x))}</th>`).join("")}</tr></thead>
    <tbody>${reqRows.map(r => `<tr><td class="pc"><b>${esc(r[0])}</b></td>${r.slice(1).map((v, i) => `<td data-l="${esc(plabel(p.platforms[i]))}:">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>
</div></section>

<section class="band" id="get"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.dl.title", { name: p.name }))}</h2><p class="sub">${t("p.dl.sub")}</p></div></div>
  <div class="plats">${p.platforms.map(x => `<div class="plat" style="background:var(--alt)">
    <h3>${esc(plabel(x))}</h3><p class="muted small">${esc(tr(x.req))}</p>
    ${x.file ? `<dl>${(x.version ?? p.version) ? `<dt>${t("p.version")}</dt><dd>${esc(x.version ?? p.version)}</dd>` : ""}<dt>${t("p.filesize")}</dt><dd dir="ltr">${esc(x.size)}</dd>${(x.released ? fmtDate(x.released) : date) ? `<dt>${t("p.released")}</dt><dd>${esc(x.released ? fmtDate(x.released) : date)}</dd>` : ""}</dl>${(x.notes || []).map(n => `<p class="muted small">${esc(tr(n))}</p>`).join("")}
    <a class="pill blue" href="${esc(dl(x))}" download${x.os === "Android" ? ' type="application/vnd.android.package-archive"' : ""}>${icon("down").replace("<svg", '<svg width="18" height="18"')} ${esc(t("p.dlfor", { os: x.os === "Android" ? "Android" : plabel(x) }))}</a>`
    : `<p><b>${t(p.paused ? "paused" : "soon")}</b></p><p class="muted">${t(p.paused ? "p.paused.x" : "p.soon.x")}</p>${mail}`}
  </div>`).join("")}</div>
  ${p.soon ? "" : `<div class="notes"><details><summary>${esc(t("p.new", { v: p.version }))}</summary><div><ul>${(p.notes ? p.notes.map(tr) : [t("note.1"), t("note.2")]).map(n => `<li>${esc(n)}</li>`).join("")}</ul></div></details></div>`}
</div></section>

<section class="band alt" id="faq"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.faq")}</h2></div>
  <div class="panel" style="padding:0 28px">${[[t("faq.trial.q"), t("faq.trial.a")], ...p.faq].map(q => `<details><summary>${esc(q[0])}</summary><div>${esc(q[1])}</div></details>`).join("")}</div>
</div></section>

<section class="band" id="more"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.more")}</h2><a class="more" href="${ROOT}index.html#products">${t("mega.allp")}</a></div>
  <div class="grid three">${P.filter(x => x.id !== p.id).map(x => `<article class="card"><div class="top">${tile(x)}<span class="muted small">${esc(t("cat." + x.category))}</span></div><h3>${esc(x.name)}</h3><p>${esc(x.tagline)}</p><div class="row"><a class="more" href="${url(x)}">${t("card.learn")}</a></div><div class="shot">${window.shot(x, [0, 0, 960, 420])}</div></article>`).join("")}</div>
</div></section>`;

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
