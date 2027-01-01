/* Product page: built from the entry in js/products.js whose id matches <body data-product="...">. */
{
const { P, esc, url, icon, tile, ROOT, t, tr, dir, fmtDate, list } = window.M;
const p = P.find(x => x.id === document.body.dataset.product) || P[0];
document.title = p.name + (p.titleTag ? " | " + tr(p.titleTag) : " | Matein");
const main = document.querySelector("main");
const dl = x => /^https?:/.test(x.file) ? x.file : ROOT + x.file;
const oses = list([...new Set(p.platforms.map(x => x.os))]);
const date = fmtDate(p.released);
const plabel = x => x.label ? tr(x.label) : x.os;
const W = p.soon ? null : (p.whatsapp || { number: "972569934309", shown: "+972 56-993-4309", text: "Hello, I'd like to know more about {name}" });
const waIcon = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg>';
const waUrl = W ? `https://wa.me/${W.number}?text=${encodeURIComponent(tr(W.text).replace("{name}", p.name))}` : "";
const waBtn = (cls = "pill wa") => W ? `<a class="${cls}" href="${esc(waUrl)}" target="_blank" rel="noopener">${waIcon} ${esc(t("p.wa"))}</a>` : "";
const waNum = W ? `<a class="wa-num" dir="ltr" href="${esc(waUrl)}" target="_blank" rel="noopener">${esc(W.shown)}</a>` : "";
const HK = p.help === "demo" ? "demo" : "install";
const HL = W ? { t: `help.${HK}.t`, x: `help.${HK}.x`, b: `help.${HK}.b`, m: `help.${HK}.m` } : null;
const help = HL ? `<div class="help-card"><div class="help-ic">${waIcon.replace('width="18" height="18"', 'width="30" height="30"')}</div><div class="help-txt"><h3>${esc(t(HL.t, { name: p.name }))}</h3><p>${esc(t(HL.x, { name: p.name }))}</p></div><a class="pill wa" href="https://wa.me/${W.number}?text=${encodeURIComponent(t(HL.m, { name: p.name }))}" target="_blank" rel="noopener">${waIcon} ${esc(t(HL.b))}</a></div>` : "";
const L = p.licence;
const CHK = '<svg class="chk" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".14"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BR = p.brochure;
const broch = BR ? `<div class="broch"><a class="pill line" href="${ROOT}${esc(BR.file)}" target="_blank" rel="noopener">${icon("doc").replace("<svg", '<svg width="18" height="18"')} ${esc(tr(BR.label))}</a><span class="muted small">${esc(tr(BR.meta))}</span></div>` : "";
const steps = (list, cls = "") => `<div class="steps ${cls}">${list.map(x => `<div class="step">${icon(x[0])}<h3>${esc(tr(x[1]))}</h3><p>${esc(tr(x[2]))}</p></div>`).join("")}</div>`;
/* vertical reel: under the how-to video, or alone in #video when there is none */
const reel = h => p.reel ? `
  <figure class="reel"><${h} class="reel-t">${esc(tr(p.reel.title))}</${h}><div class="vbox"><video controls playsinline preload="none" width="1080" height="1920" aria-label="${esc(tr(p.reel.title))}" data-poster="${ROOT}${esc(p.reel.poster)}" src="${ROOT}${esc(p.reel.src)}"></video></div><figcaption class="muted">${esc(tr(p.reel.note))}</figcaption></figure>` : "";
const SH = p.shots;
const WN = p.whatsnew;
const MS = p.messages;
const CQ = p.cheques;
const mail = `<a class="pill line" dir="ltr" href="mailto:${esc(window.M.D.email)}">${esc(window.M.D.email)}</a>`;

/* local product navigation, under the global bar */
const lnav = document.createElement("div");
lnav.className = "lnav";
lnav.innerHTML = `<div class="wrap"><span class="name">${esc(p.name)}</span>
<nav aria-label="${esc(p.name)}"><a href="#overview">${t("p.overview")}</a>${WN ? `<a href="#new">${esc(tr(WN.nav))}</a>` : ""}${p.video || p.reel ? `<a href="#video">${t("p.video")}</a>` : ""}<a href="#highlights">${t("p.highlights")}</a>${SH ? `<a href="#shots">${t("p.shots")}</a>` : ""}${p.app ? `<a href="#app">${esc(tr("Phone app"))}</a>` : ""}${MS ? `<a href="#messages">${esc(tr("Messages"))}</a>` : ""}${CQ ? `<a href="#cheques">${esc(tr("Cheques"))}</a>` : ""}<a href="#features">${t("p.features")}</a><a href="#specs">${t("p.specs")}</a>${L ? `<a href="#licence">${L.pricing ? esc(tr("Prices")) : t("p.licence")}</a>` : ""}<a href="#get">${t("nav.download")}</a><a href="#faq">${t("p.questions")}</a></nav>
<a class="pill blue sm" href="#get">${t("nav.download")}</a></div>`;
document.querySelector(".gnav").after(lnav);

const regions = [[180, 80, 760, 330], [180, 190, 760, 330], [400, 200, 540, 330], [0, 0, 760, 330]];
const reqRows = [[t("p.os"), ...p.platforms.map(x => tr(x.req))], ...(p.requirements || window.M.D.requirements).map(r => [tr(r[0]), ...p.platforms.map((x, i) => r[i + 1] ? tr(r[i + 1]) : "—")])];

main.innerHTML = `
<section class="hero" id="overview"><div class="wrap">
  <div style="display:flex;justify-content:center;margin-bottom:18px">${tile(p, "lg")}</div>
  ${p.isNew ? `<span class="new">${t("card.new")}</span>` : ""}
  <p class="kicker">${esc(p.name)}</p>
  <h1 class="display">${window.M.mark(p.headline)}</h1>
  <p class="lead">${esc(p.description)}</p>
  ${MS || CQ ? `<p class="msgline">${MS ? `<a href="#messages">${icon("mail")}<span>${esc(tr(MS.line))}</span></a>` : ""}${CQ ? `<a href="#cheques">${icon("bell")}<span>${esc(tr(CQ.line))}</span></a>` : ""}</p>` : ""}
  <div class="actions"><a class="pill blue" href="#get">${t(p.soon ? (p.paused ? "paused" : "soon") : "p.trial")}</a><a class="pill line" href="#specs">${t("p.specs")}</a>${waBtn()}</div>
  ${L && L.pricing ? `<p class="price-line"><a href="#licence">${esc(tr(L.pricing.line))}</a></p>` : ""}
  <p class="meta">${p.soon ? `${t(p.paused ? "paused" : "soon")} · ${esc(oses)}` : `${t("p.version")} ${esc(p.version)} · ${esc(oses)} · <span class="nw">${t("p.released")} ${esc(date)}</span>`}</p>
  <div class="stage">${window.device(p)}</div>
</div></section>
${p.video ? `
<section class="band" id="video"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(p.video.title))}</h2><p class="sub">${esc(tr(p.video.sub))}</p></div></div>
  <div class="vbox pvid"><video controls playsinline preload="none" poster="${ROOT}${esc(p.video.poster)}" src="${ROOT}${esc(p.video.src)}"></video></div>${broch}${reel("h3")}
</div></section>` : p.reel ? `
<section class="band" id="video"><div class="wrap">${reel("h2")}
</div></section>` : ""}

${WN ? `<section class="band wn" id="new"><div class="wrap">
  <div class="head"><h2 class="h2">${esc(tr(WN.title))}</h2></div>
  <div class="wn-list">${WN.items.map(x => `<article class="wn-item${x.img ? "" : " solo"}">${x.img ? `<a class="wn-img" href="${ROOT}${esc(x.img)}" target="_blank" rel="noopener"><img src="${ROOT}${esc(x.img)}" width="1600" height="900" alt="${esc(tr(x.alt))}" loading="lazy" decoding="async"></a>` : icon(x.icon)}<div class="wn-txt">${x.v ? `<p class="wn-v">${esc(tr(x.v))}</p>` : ""}<h3>${esc(tr(x.title))}</h3><p>${esc(tr(x.text))}</p>${x.note ? `<p class="wn-note">${esc(tr(x.note))}</p>` : ""}</div></article>`).join("")}</div>
</div></section>` : ""}

<section class="band alt" id="highlights"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.hl")}</h2><a class="more" href="#features">${t("p.allfeat")}</a></div>
  <div class="rail" id="rail" tabindex="0" aria-label="${t("p.highlights")}">${p.highlights.map((h, i) => `<article class="slide"><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p><div class="shot">${h.img ? `<img src="${ROOT}${esc(h.img)}" alt="${esc(h.title)}" loading="lazy">` : window.shot(p, regions[i % regions.length])}</div></article>`).join("")}</div>
  <div class="ctrls"><button id="prev" aria-label="${t("p.prev")}">${icon("left")}</button><button id="next" aria-label="${t("p.next")}">${icon("right")}</button></div>
</div></section>

${SH ? `<section class="band" id="shots"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(SH.title))}</h2><p class="sub">${esc(tr(SH.note))}</p></div></div>
  <div class="shots">${SH.items.map(it => `<figure class="sh${it.wide ? " wide" : ""}${it.phones ? " phones" : ""}"><div class="pair">${it.img.map((src, i) => `<a href="${ROOT}${esc(src)}" target="_blank" rel="noopener"><img src="${ROOT}${esc(src)}" width="${it.size[i][0]}" height="${it.size[i][1]}" alt="${esc(tr(it.alt[i]))}" loading="lazy" decoding="async"></a>`).join("")}</div><figcaption>${esc(tr(it.cap))}</figcaption></figure>`).join("")}</div>
</div></section>` : ""}
${p.app ? `<section class="band" id="app"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(p.app.title))}</h2><p class="sub">${esc(tr(p.app.lead))}</p></div></div>
  <div class="appsec">
    <figure class="sh"><a href="${ROOT}${esc(p.app.img)}" target="_blank" rel="noopener"><img src="${ROOT}${esc(p.app.img)}" width="${p.app.size[0]}" height="${p.app.size[1]}" alt="${esc(tr(p.app.alt))}" loading="lazy" decoding="async"></a><figcaption>${esc(tr(p.app.cap))}</figcaption></figure>
    <div class="appinfo"><dl>${p.app.items.map(x => `<dt>${esc(tr(x[0]))}</dt><dd>${esc(tr(x[1]))}</dd>`).join("")}</dl>
      <p class="muted small">${esc(tr(p.app.security))}</p>
      <p class="needs">${icon("lock")}<b>${esc(tr(p.app.needs))}</b></p></div>
  </div>
</div></section>` : ""}
${p.day ? `<section class="band" id="day"><div class="wrap">
  <div class="head"><h2 class="h2">${esc(tr(p.day.title))}</h2></div>
  ${steps(p.day.steps, "four")}
</div></section>` : ""}
${MS ? `<section class="band msgs" id="messages"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(MS.title))}</h2><p class="sub">${esc(tr(MS.lead))}</p></div></div>
  <div class="msg-shots">${MS.imgs.map(m => `<figure><a href="${ROOT}${esc(m[0])}" target="_blank" rel="noopener"><img src="${ROOT}${esc(m[0])}" width="${m[1][0]}" height="${m[1][1]}" alt="${esc(tr(m[2]))}" loading="lazy" decoding="async"></a><figcaption>${esc(tr(m[2]))}</figcaption></figure>`).join("")}</div>
  <h3 class="h3 msg-t">${esc(tr(MS.sendT))}</h3>
  <div class="msg-items">${MS.items.map(x => `<div class="msg-item">${icon(x[0])}<div><h4>${esc(tr(x[1]))}</h4><p>${esc(tr(x[2]))}</p></div></div>`).join("")}</div>
  <h3 class="h3 msg-t">${esc(tr(MS.whyT))}</h3>
  ${steps(MS.why, "four")}
  <p class="lic-note msg-note">${esc(tr(MS.note))}</p>
</div></section>` : ""}
${CQ ? `<section class="band alt msgs" id="cheques"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(tr(CQ.title))}</h2><p class="sub">${esc(tr(CQ.lead))}</p></div></div>
  <div class="msg-items two">${CQ.items.map(x => `<div class="msg-item">${icon(x[0])}<div><h4>${esc(tr(x[1]))}</h4><p>${esc(tr(x[2]))}</p></div></div>`).join("")}</div>
</div></section>` : ""}
<section class="band" id="features"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.everything", { name: p.name }))}</h2><p class="sub">${esc(p.tagline)}</p></div></div>
  <div class="feats four" style="--c:${p.color}">${p.features.map(f => `<div class="feat">${icon(f.icon)}<h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}</div>
</div></section>

${p.data ? `<section class="band" id="data"><div class="wrap">
  <div class="head"><h2 class="h2">${esc(tr(p.data.title))}</h2></div>
  ${steps(p.data.cards)}
</div></section>` : ""}
<section class="band alt" id="specs"><div class="wrap">
  <div class="head"><div><h2 class="h2">${t("p.specs")}</h2><p class="sub">${esc(t("p.req.sub", { name: p.name, v: p.version }).replace(" .", "."))}</p></div></div>
  <div class="panel scroll"><table class="stack req">
    <thead><tr><th></th>${p.platforms.map(x => `<th>${esc(plabel(x))}</th>`).join("")}</tr></thead>
    <tbody>${reqRows.map(r => `<tr><td class="pc"><b>${esc(r[0])}</b></td>${r.slice(1).map((v, i) => `<td data-l="${esc(plabel(p.platforms[i]))}:">${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table></div>
</div></section>

${L ? `<section class="band" id="licence"><div class="wrap">
  <div class="head"><h2 class="h2">${esc(tr(L.title))}</h2></div>
  ${L.pricing ? `<p class="sub price-sub">${esc(tr(L.pricing.sub))}</p>
  <div class="prices">${L.pricing.plans.map(x => `<div class="plan${x.featured ? " featured" : ""}">
    ${x.badge ? `<span class="plan-badge">${esc(tr(x.badge))}</span>` : ""}
    <h3>${esc(tr(x.name))}</h3>
    <p class="plan-price"><span dir="ltr"><span class="cur">$</span>${x.price}</span><span class="term">${esc(tr(x.term))}</span></p>
    <p class="plan-per">${esc(tr(x.per))}${x.save ? ` <span class="plan-save">${esc(tr(x.save))}</span>` : ""}</p>
    <ul>${x.items.map(i => `<li>${CHK}${esc(tr(i))}</li>`).join("")}</ul>
    ${W ? `<a class="pill ${x.featured ? "blue" : "line"} plan-cta" href="https://wa.me/${W.number}?text=${encodeURIComponent(tr(L.pricing.wa).replace("{plan}", tr(x.name)).replace("{price}", x.price))}" target="_blank" rel="noopener">${waIcon} ${esc(tr(L.pricing.cta))}</a>` : ""}
  </div>`).join("")}</div>` : `<div class="lic">${L.cards.map((c, i) => `<div class="lic-card" style="background:var(--alt)">${icon(i ? "key" : "cal")}<h3>${esc(tr(c[0]))}</h3><p>${esc(tr(c[1]))}</p></div>`).join("")}</div>
  ${L.shared ? `<p class="lic-note">${esc(tr(L.shared))}</p>` : ""}`}<p class="lic-note">${esc(tr(L.note))}</p>
  <div class="wa-row">${waBtn()}${waNum}</div>
</div></section>
` : ""}<section class="band" id="get"><div class="wrap">
  <div class="head"><div><h2 class="h2">${esc(t("p.dl.title", { name: p.name }))}</h2><p class="sub">${p.dlSub ? esc(tr(p.dlSub)) : t("p.dl.sub")}</p></div></div>
  ${help}
  ${p.start ? `<h3 class="h3 start-t">${esc(tr(p.start.title))}</h3>${steps(p.start.steps, "start")}` : ""}
  <div class="plats">${p.platforms.map(x => `<div class="plat" style="background:var(--alt)">
    <h3>${esc(plabel(x))}</h3><p class="muted small">${esc(tr(x.req))}</p>
    ${x.file ? `<dl>${(x.version ?? p.version) ? `<dt>${t("p.version")}</dt><dd>${esc(x.version ?? p.version)}</dd>` : ""}<dt>${t("p.filesize")}</dt><dd dir="ltr">${esc(x.size)}</dd>${(x.released ? fmtDate(x.released) : date) ? `<dt>${t("p.released")}</dt><dd><span class="nw">${esc(x.released ? fmtDate(x.released) : date)}</span></dd>` : ""}</dl>${(x.notes || []).map(n => `<p class="muted small">${esc(tr(n))}</p>`).join("")}
    <a class="pill blue" href="${esc(dl(x))}" download${x.os === "Android" ? ' type="application/vnd.android.package-archive"' : ""}>${icon("down").replace("<svg", '<svg width="18" height="18"')} ${esc(t("p.dlfor", { os: x.os === "Android" ? "Android" : plabel(x) }))}</a>${x.verify ? `<details class="sha"><summary>${esc(tr(x.verify.title))}</summary><p class="muted small">${esc(tr(x.verify.note)).replace("SHA-256", '<bdi style="white-space:nowrap">SHA-256</bdi>')}</p><code dir="ltr">${esc(x.verify.value)}</code></details>` : ""}${x.sha256 ? `<details class="sha"><summary>${esc(t("p.winwarn"))}</summary><p class="muted small">${esc(tr(x.shaNote)).replace("SHA-256", '<bdi style="white-space:nowrap">SHA-256</bdi>')}</p><code dir="ltr">${esc(x.sha256)}</code></details>` : ""}`
    : `<p><b>${t(p.paused ? "paused" : "soon")}</b></p><p class="muted">${t(p.paused ? "p.paused.x" : "p.soon.x")}</p>${mail}`}
  </div>`).join("")}</div>
  ${p.soon ? "" : `<div class="notes"><details><summary>${esc(t("p.new", { v: p.version }))}</summary><div><ul>${(p.notes ? p.notes.map(tr) : [t("note.1"), t("note.2")]).map(n => `<li>${esc(n)}</li>`).join("")}</ul></div></details>${[].concat(p.notesPrev || []).map(o => `<details><summary>${esc(t("p.new", { v: o.v }))}</summary><div><ul>${o.notes.map(n => `<li>${esc(tr(n))}</li>`).join("")}</ul></div></details>`).join("")}</div>`}
${broch}${W ? `<div class="wa-row">${waBtn()}${waNum}</div>` : ""}${p.contact ? `<div class="wa-row">${mail}</div>` : ""}
</div></section>

<section class="band alt" id="faq"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.faq")}</h2><a class="more" href="${ROOT}help/index.html">${t("foot.help")}</a></div>
  <div class="panel" style="padding:0 28px">${[[t("faq.trial.q"), p.trialA ? tr(p.trialA) : t("faq.trial.a")], ...(L && L.pricing ? [L.pricing.faq.map(tr)] : []), ...p.faq].map(q => `<details><summary>${esc(q[0])}</summary><div>${esc(q[1])}</div></details>`).join("")}</div>
</div></section>

<section class="band" id="more"><div class="wrap">
  <div class="head"><h2 class="h2">${t("p.more")}</h2><a class="more" href="${ROOT}index.html#products">${t("mega.allp")}</a></div>
  <div class="grid three">${P.filter(x => x.id !== p.id).map(x => `<article class="card"><div class="top">${tile(x)}<span class="muted small">${esc(t("cat." + x.category))}</span></div><h3>${esc(x.name)}</h3><p>${esc(x.tagline)}</p><div class="row"><a class="more" href="${url(x)}">${t("card.learn")}</a></div><div class="shot">${window.shot(x, [0, 0, 960, 420])}</div></article>`).join("")}</div>
</div></section>`;

/* carousel: the buttons move toward the reading start or end; arrow keys move physically */
/* pages with the longer layout: alternate the band backgrounds in order */
if (SH) [...main.querySelectorAll(":scope > section.band")].forEach((el, i) => el.classList.toggle("alt", i % 2 === 1));
/* 60/30/10: navy support bands per page length, one accent band for the download */
(p.navy || []).forEach(id => { const el = document.getElementById(id); if (el) { el.classList.remove("alt"); el.classList.add("navy"); } });
document.getElementById("get").classList.replace("alt", "act") || document.getElementById("get").classList.add("act");
const rail = document.getElementById("rail");
const w = () => rail.querySelector(".slide").offsetWidth + 20;
const flip = dir === "rtl" ? -1 : 1;
document.getElementById("prev").addEventListener("click", () => rail.scrollBy({ left: -w() * flip, behavior: "smooth" }));
document.getElementById("next").addEventListener("click", () => rail.scrollBy({ left: w() * flip, behavior: "smooth" }));
rail.addEventListener("keydown", e => { if (e.key === "ArrowLeft") rail.scrollBy({ left: -w(), behavior: "smooth" }); if (e.key === "ArrowRight") rail.scrollBy({ left: w(), behavior: "smooth" }); });

/* hash from another page: scroll once content exists */
if (location.hash) { const target = document.querySelector(location.hash); if (target) target.scrollIntoView(); }
}
/* the reel's cover loads only when it comes near the screen */
document.querySelectorAll("video[data-poster]").forEach(v => {
  const load = () => { v.poster = v.dataset.poster; };
  if (!("IntersectionObserver" in window)) return load();
  const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: "600px" });
  o.observe(v);
});
