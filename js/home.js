/* Home page: hero render, product catalog with industry filter, download center, install steps, support. */
{
const { D, P, esc, url, icon, tile, t, fmtDate, list } = window.M;
const $ = id => document.getElementById(id);
const first = P[0], phoneApp = P[1] || P[0];
document.querySelectorAll("[data-i18n-label]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));

/* a real screen when the first program has one, otherwise the drawn laptop and phone */
const img = (src, alt, lazy = true) => `<img src="${window.M.ROOT}${esc(src)}" alt="${esc(alt)}" width="1980" height="1200"${lazy ? ' loading="lazy"' : ""} decoding="async">`;
$("hero-device").innerHTML = first.hero ? `<div class="screen">${img(first.hero, first.name, false)}</div>` : window.device(first, phoneApp);
$("hero-callout").innerHTML = `<div><b dir="ltr">${esc(first.name)} ${esc(first.version)}</b><span>${esc(t("callout.sub"))}</span></div><a class="pill blue sm" href="${url(first)}#get">${t("card.download")}</a>`;

/* catalog */
$("cards").innerHTML = P.map(p => `<article class="card" data-cat="${esc(p.category)}">
<div class="top">${tile(p)}<div>${p.isNew ? `<span class="new">${t("card.new")}</span>` : ""}<span class="muted small">${esc(t("cat." + p.category))}</span></div></div>
<h3>${esc(p.name)}</h3>
<p>${esc(p.tagline)}</p>
<div class="row"><a class="more" href="${url(p)}">${t("card.learn")}</a>${p.soon ? `<span class="muted">${t("soon")}</span>` : `<a class="more" href="${url(p)}#get">${t("card.download")}</a>`}</div>
<div class="shot">${p.hero ? img(p.hero, p.name) : window.shot(p, [0, 0, 960, 420])}</div>
</article>`).join("");

const cats = ["All", ...D.categories];
let current = "All";
try { const saved = localStorage.getItem("matein-filter"); if (cats.includes(saved)) current = saved; } catch (e) {}
const chips = $("chips");
const paint = () => {
  chips.innerHTML = cats.map(c => `<button class="chip" aria-pressed="${c === current}" data-c="${esc(c)}">${esc(t("cat." + c))}</button>`).join("");
  document.querySelectorAll("#cards .card").forEach(el => { el.hidden = current !== "All" && el.dataset.cat !== current; });
};
chips.addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  current = b.dataset.c; paint();
  try { localStorage.setItem("matein-filter", current); } catch (err) {}
});
paint();

/* install steps */
$("steps").innerHTML = [["pick", 1], ["down", 2], ["key", 3]].map(s => `<div class="step">${icon(s[0])}<h3>${t(`step${s[1]}.t`)}</h3><p>${t(`step${s[1]}.x`)}</p></div>`).join("");

/* download center */
$("dl-rows").innerHTML = P.map(p => `<tr>
<td class="pc"><a class="prod" href="${url(p)}">${tile(p)}${esc(p.name)}</a></td>
<td data-l="${esc(t("th.version"))}">${esc(p.version || "—")}</td>
<td data-l="${esc(t("th.platforms"))}">${esc(list([...new Set(p.platforms.map(x => x.os))]))}</td>
<td class="n" data-l="${esc(t("th.size"))}"><span dir="ltr">${esc(p.soon ? "—" : p.platforms.map(x => x.size).join(" / "))}</span></td>
<td class="n" data-l="${esc(t("th.released"))}">${esc(fmtDate(p.released) || "—")}</td>
<td class="n dl">${p.soon ? `<span class="pill line sm">${t("soon")}</span>` : `<a class="pill blue sm" href="${url(p)}#get">${t("card.download")}</a>`}</td>
</tr>`).join("");

/* support */
const sup = [
  ["help", 1, `<a class="more" href="#install">${t("sup1.l")}</a>`],
  ["key", 2, `<a class="more" href="${url(first)}#faq">${t("sup2.l")}</a>`],
  ["list", 3, `<a class="more" href="#download-center">${t("sup3.l")}</a>`],
  ["mail", 4, `<a class="mail" dir="ltr" href="mailto:${esc(D.email)}">${esc(D.email)}</a>`]
];
$("support-cards").innerHTML = sup.map(s => `<div class="sup">${icon(s[0])}<h3>${t(`sup${s[1]}.t`)}</h3><p>${t(`sup${s[1]}.x`)}</p>${s[2]}</div>`).join("");

/* moving strip of products (the copy is only shown while it moves) */
const chip = (p, copy) => `<a class="${copy ? "copy" : ""}" href="${url(p)}"${copy ? ' aria-hidden="true" tabindex="-1"' : ""}>${tile(p)}${esc(p.name)}</a>`;
$("strip").innerHTML = `<div class="track">${P.map(p => chip(p, false)).join("")}${P.map(p => chip(p, true)).join("")}</div>`;

/* video tour: Arabic, sound-free */
const v = $("tour-video"), vp = $("vplay");
v.poster = window.M.ROOT + "video/poster-ar.jpg";   /* one Arabic video for every language */
v.src = window.M.ROOT + "video/matein-tour-ar.mp4";
vp.setAttribute("aria-label", t("video.play"));
vp.addEventListener("click", () => {
  vp.hidden = true; v.controls = true;
  const r = v.play(); if (r && r.catch) r.catch(() => {});
});
v.addEventListener("ended", () => { v.controls = false; vp.hidden = false; v.load(); });
}
