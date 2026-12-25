/* Help centre: help/index.html and help/<id>.html are drawn from HELP in js/help-data.js.
   Every text is [Arabic, English, Hebrew]. After a change, run tools/prerender.js (see README). */
{
const { P, esc, icon, tile, ROOT, t, lang, url } = window.M, H = window.HELP;
const L = { ar: 0, en: 1, he: 2 }[lang], x = v => Array.isArray(v) ? v[L] ?? v[0] : v;
/* **bold** marks a button or screen name; `code` is typed text */
const name = k => { const b = H.B[k]; if (!b) throw new Error("help: no button " + k); return lang === "ar" ? `<b>«${esc(b[0])}»</b>` : `<b>${esc(b[L])}</b> (<bdi lang="ar">${esc(b[0])}</bdi>)`; };
const rich = v => esc(x(v)).replace(/ &gt; /g, lang === "en" ? " → " : " ← ").replace(/\{(\w+)\}/g, (m, k) => name(k)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/`(.+?)`/g, '<code dir="ltr">$1</code>');
const U = H.ui, main = document.querySelector("main"), id = document.body.dataset.article;
const link = a => `${ROOT}help/${a.id}.html`;
const wa = m => `https://wa.me/972569934309?text=${encodeURIComponent(m)}`;
const prog = i => P.find(p => p.id === i);
const steps = s => `<ol class="hs">${s.map(i => `<li><div>${rich(i)}</div></li>`).join("")}</ol>`;
const win = (more) => `<figure class="ss" role="img" aria-label="${esc(x(U.ssAlt))}"><div class="ss-w" aria-hidden="true"><b>${esc(x(U.ssT))}</b><p>${esc(x(U.ssP))}</p>${more ? `<p class="ss-m">${esc(x(U.ssApp))}<br>${esc(x(U.ssPub))}</p><div class="ss-b"><i class="on">${esc(x(U.ssRun))}</i><i>${esc(x(U.ssNo))}</i></div>` : `<u>${esc(x(U.ssMore))}</u><div class="ss-b"><i>${esc(x(U.ssNo))}</i></div>`}</div><figcaption>${esc(x(more ? U.ssC2 : U.ssC1))}</figcaption></figure>`;
const block = b => (b.h ? `<h2 class="hh">${rich(b.h)}</h2>` : "") + (b.p ? `<p>${rich(b.p)}</p>` : "") + (b.s ? steps(b.s) : "") + (b.ul ? `<ul class="hu">${b.ul.map(i => `<li>${rich(i)}</li>`).join("")}</ul>` : "") +
  (b.ss ? `<div class="ss-row">${win(false)}${win(true)}</div>` : "") + (b.warn ? `<p class="hn w">${icon("bell")}<span>${rich(b.warn)}</span></p>` : "") + (b.note ? `<p class="hn">${icon("help")}<span>${rich(b.note)}</span></p>` : "");
const contact = m => `<div class="help-card"><div class="help-ic">${icon("mail").replace("<svg", '<svg width="28" height="28"')}</div><div class="help-txt"><h3>${esc(x(U.stuck))}</h3><p>${esc(x(U.stuckX))}</p></div><a class="pill blue" href="${wa(m)}" target="_blank" rel="noopener">${esc(t("p.wa"))}</a></div>`;
const cards = as => `<div class="hc">${as.map(a => `<a class="sup hcard" href="${link(a)}">${icon(a.icon)}<h3>${esc(x(a.t))}</h3><p>${esc(x(a.d))}</p></a>`).join("")}</div>`;
const A = H.articles.find(a => a.id === id);
if (!A) {
  document.title = x(U.title) + " | Matein";
  main.innerHTML = `<section class="hero hhero"><div class="wrap"><p class="kicker">Matein</p><h1 class="display">${window.M.mark(x(U.title))}</h1><p class="lead">${esc(x(U.lead))}</p>
  <div class="hq"><input id="hq" type="search" placeholder="${esc(x(U.ph))}" aria-label="${esc(x(U.ph))}" autocomplete="off"></div></div></section>
  <section class="band"><div class="wrap"><div id="hr" class="h3c" aria-live="polite">${cards(H.articles)}</div></div></section>
  <section class="band alt"><div class="wrap"><div class="head"><h2 class="h2">${esc(x(U.byProg))}</h2></div><div class="hp">${H.programs.map(i => { const p = prog(i); return `<div class="sup"><a class="hp-n" href="${url(p)}">${tile(p)}<b>${esc(p.name)}</b></a><ul>${H.articles.filter(a => !a.progs || a.id === "install" || a.progs.some(g => g.id === i)).map(a => `<li><a href="${link(a)}${a.progs && a.progs.some(g => g.id === i) ? "#" + i : ""}">${esc(x(a.short || a.t))}</a></li>`).join("")}</ul>${H.articles.some(a => a.progs && a.progs.some(g => g.id === i)) ? "" : `<p>${esc(x(U.ask))}</p>`}</div>`; }).join("")}</div></div></section>
  <section class="band"><div class="wrap">${contact(x(U.waMsg))}</div></section>`;
  /* search: every word must appear in the article, in any language; Arabic letter forms are treated alike */
  const norm = s => s.toLowerCase().replace(/[\u064b-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  const names = a => (a.progs || []).map(g => prog(g.id).name + " " + g.id).join(" ");
  const idx = H.articles.map(a => [a, norm(JSON.stringify(a).replace(/\{(\w+)\}/g, (m, k) => (H.B[k] || [m]).join(" ")) + names(a))]);
  const q = document.getElementById("hq"), r = document.getElementById("hr");
  q.addEventListener("input", () => { const ws = norm(q.value).split(/\s+/).filter(Boolean), f = idx.filter(i => ws.every(w => i[1].includes(w))).map(i => i[0]); r.innerHTML = f.length ? cards(f) : `<p class="sub">${esc(x(U.none))}</p>`; });
} else {
  document.title = x(A.t) + " | Matein";
  const gs = A.progs || [];
  main.innerHTML = `<section class="hero hhero sm"><div class="wrap"><p class="kicker"><a href="${ROOT}help/index.html">${esc(x(U.title))}</a></p><h1 class="display">${esc(x(A.t))}</h1><p class="lead">${esc(x(A.d))}</p>
  ${gs.length > 1 ? `<div class="actions hj">${gs.map(g => `<a class="pill line sm" href="#${g.id}">${esc(prog(g.id).name)}</a>`).join("")}</div>` : ""}</div></section>
  <section class="band"><div class="wrap ha">${(A.blocks || []).map(block).join("")}
  ${gs.map(g => `<section class="hg" id="${g.id}" style="--pc:${prog(g.id).color}"><h2 class="hh">${tile(prog(g.id))}<span>${esc(prog(g.id).name)}</span></h2>${g.b.map(block).join("")}</section>`).join("")}
  ${(A.after || []).map(block).join("")}${contact(x(U.waMsg2).replace("{t}", x(A.t)))}</div></section>
  <section class="band alt"><div class="wrap"><div class="head"><h2 class="h2">${esc(x(U.more))}</h2><a class="more" href="${ROOT}help/index.html">${esc(x(U.all))}</a></div>${cards(H.articles.filter(a => a !== A).slice(0, 4))}</div></section>`;
  if (location.hash) { const e = document.getElementById(location.hash.slice(1)); if (e) e.scrollIntoView(); }
}
const md = document.querySelector('meta[name="description"]'); if (md) md.content = x(A ? A.d : U.lead);
}
