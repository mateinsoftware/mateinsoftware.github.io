/* Shared pieces for every page: navigation, mega menu, search, footer, icons and the drawn app renders. */
{
const D = window.MATEIN, I = window.MATEIN_I18N;
const ROOT = document.body.dataset.root || "";

/* ---------- language: ?lang=ar in the address, else the saved choice, else Arabic (the site's default) ---------- */
const codes = I.langs.map(l => l[0]);
let lang = "";
try { lang = new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
if (codes.includes(lang)) { try { localStorage.setItem("matein-lang", lang); } catch (e) {} }
else { try { lang = localStorage.getItem("matein-lang") || ""; } catch (e) {} }
if (!codes.includes(lang)) lang = "ar";
const dir = I.langs.find(l => l[0] === lang)[2];
document.documentElement.lang = lang;
document.documentElement.dir = dir;
if (lang !== "en" && !document.querySelector('link[href*="Noto+Sans+' + (lang === "ar" ? "Arabic" : "Hebrew") + '"]')) {
  const fl = document.createElement("link");
  fl.rel = "stylesheet";
  fl.href = "https://fonts.googleapis.com/css2?family=" + (lang === "ar" ? "Noto+Sans+Arabic" : "Noto+Sans+Hebrew") + ":wght@400;500;600;700&display=swap";
  document.head.append(fl);
}
const t = (k, v = {}) => (I.ui[lang][k] ?? I.ui.en[k] ?? k).replace(/\{(\w+)\}/g, (m, n) => v[n] ?? m);
const tr = x => (I.ph[lang] && I.ph[lang][x]) || x;
const locale = lang === "ar" ? "ar-u-nu-latn" : lang;
const fmtDate = iso => { if (!iso) return ""; const [y, m, d] = iso.split("-").map(Number); return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(new Date(y, m - 1, d)); };
const list = a => { try { return new Intl.ListFormat(locale, { type: "conjunction" }).format(a); } catch (e) { return a.join(", "); } };
/* switching keeps the visitor on the same page and section */
const setLang = c => {
  try { localStorage.setItem("matein-lang", c); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set("lang", c);
  if (!u.hash) { const sec = [...document.querySelectorAll("main section[id]")].filter(x => x.getBoundingClientRect().top < innerHeight * .4).pop(); if (sec && scrollY > 80) u.hash = sec.id; }
  location.href = u.toString();
};
const SHORT = { ar: "ع", en: "EN", he: "עב" };
/* products with this language's text laid over the English */
const P = D.products.map(p => {
  const o = I.products[lang] && I.products[lang][p.id];
  if (!o) return p;
  return { ...p, name: o[6] || p.name, tagline: o[0], headline: o[1], description: o[2],
    highlights: p.highlights.map((h, i) => o[3][i] ? { ...h, title: o[3][i][0], text: o[3][i][1] } : h),
    features: p.features.map((f, i) => o[4][i] ? { ...f, title: o[4][i][0], text: o[4][i][1] } : f),
    faq: o[5] || p.faq };
});
/* fixed text in the HTML: data-i18n="key" */
document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const url = p => ROOT + "products/" + p.id + ".html";

const ICONS = {
  doc: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h6M10 16h6"/>',
  bank: '<path d="M3 9l9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',
  cloud: '<path d="M7 18h10a4 4 0 00.6-7.95A6 6 0 006.2 9.1 4.5 4.5 0 007 18z"/>',
  box: '<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>',
  scan: '<path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M8 8v8M11 8v8M14 8v8M17 8v8"/>',
  cart: '<path d="M3 4h2.5l2.2 11h10.6L20 8H7"/><circle cx="9.5" cy="19" r="1.3"/><circle cx="17" cy="19" r="1.3"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  down: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  pick: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><path d="M16.5 13.5v6M13.5 16.5h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .6-1.5 1.2-1.5 2.5M12 17h.01"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  tooth: '<path d="M7 3c-2 0-3.5 1.8-3.5 4.2 0 2.6 1.2 4 1.8 6.3.6 2.4.8 7.5 2.7 7.5 1.7 0 1.6-5.5 4-5.5s2.3 5.5 4 5.5c1.9 0 2.1-5.1 2.7-7.5.6-2.3 1.8-3.7 1.8-6.3C20.5 4.8 19 3 17 3c-2 0-3 1.2-5 1.2S9 3 7 3z"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3M7 15h10"/>',
  ruler: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  path: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 19h6a3 3 0 000-6h-2a3 3 0 010-6h6"/>',
  code: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'
};
const icon = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const tile = (p, cls = "") => p.logo ? `<span class="tile logo ${cls}" aria-hidden="true"><img src="${ROOT}${esc(p.logo)}" alt="" loading="lazy"></span>` : `<span class="tile ${cls}" style="--c:${p.color}" aria-hidden="true">${esc(p.abbr)}</span>`;
const item = p => `<a class="mega-item" href="${url(p)}">${tile(p)}<div><b>${esc(p.name)}</b><span>${esc(p.tagline)}</span></div></a>`;

/* ---------- drawn app renders ---------- */
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const T = (x, y, s, w, t, fill = "var(--ink)") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${fill}" font-family="inherit">${esc(t)}</text>`;
const R = (x, y, w, h, r, f, a = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const D_ = ms => `style="animation-delay:${ms}ms"`;

function panel(p) {
  const c = p.color; seed = p.id.length * 977 + p.name.length * 13;
  let g = "";
  const mk = p.mock || {};
  if (p.kind === "ledger" || p.kind === "stock" || p.kind === "people") {
    const k = mk.kpis || { ledger: [["Revenue", "248,300"], ["Expenses", "131,950"], ["Profit", "116,350"]], stock: [["Items", "1,284"], ["Low stock", "36"], ["Open orders", "9"]], people: [["Employees", "142"], ["Present today", "131"], ["On leave", "7"]] }[p.kind];
    k.forEach((v, i) => { const x = 220 + i * 240; g += `<g class="pop" ${D_(i * 120)}>` + R(x, 92, 220, 92, 14, "var(--scr2)") + T(x + 18, 124, 14, 500, v[0], "var(--muted)") + T(x + 18, 162, 28, 700, v[1]) + "</g>"; });
  }
  if (p.kind === "ledger") {
    let d = "M220 380", pts = [];
    for (let i = 0; i <= 12; i++) { const x = 220 + i * 57, y = 360 - i * 9 - rnd() * 60; pts.push([x, y]); d += ` L${x} ${y.toFixed(1)}`; }
    g += R(220, 204, 700, 196, 14, "var(--scr2)") + T(240, 234, 15, 600, mk.chart || "Cash flow") + `<path class="fade" d="${d} L904 380 Z" fill="${c}" opacity=".16"/><path class="draw" pathLength="1" d="${d.replace("M220 380 L", "M")}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
    (mk.rows || ["INV-1042  Al Noor Trading", "INV-1041  Bayt Design", "INV-1040  Sahel Foods", "INV-1039  Qamar Clinics"]).forEach((t, i) => { const y = 430 + i * 40; g += T(236, y + 6, 15, 500, t) + R(760, y - 10, 70, 22, 11, i % 3 ? "var(--scr3)" : c) + T(782, y + 6, 12, 600, i % 3 ? (mk.status || ["Paid", "Due"])[1] : (mk.status || ["Paid", "Due"])[0], i % 3 ? "var(--muted)" : "#fff") + T(850, y + 6, 15, 600, (2400 + i * 715).toLocaleString("en-US")); });
  } else if (p.kind === "stock") {
    g += R(220, 204, 340, 356, 14, "var(--scr2)") + T(240, 234, 15, 600, mk.chart || "Sales this week");
    for (let i = 0; i < 7; i++) { const h = 60 + rnd() * 200; g += R(248 + i * 44, 530 - h, 26, h, 6, i === 6 ? c : "var(--scr3)", `class="grow" ${D_(200 + i * 80)}`); }
    (mk.rows || ["Olive oil 1L", "Basmati rice 5kg", "Dates 1kg", "Green tea 100", "Honey 500g", "Coffee 250g"]).forEach((t, i) => { const y = 236 + i * 52, w = 40 + rnd() * 110; g += T(584, y + 4, 15, 500, t) + R(584, y + 16, 150, 8, 4, "var(--scr3)") + R(584, y + 16, w, 8, 4, w < 70 ? "#e03131" : c, `class="grow-x" ${D_(400 + i * 90)}`) + T(860, y + 4, 15, 600, String(Math.round(w * 3))); });
  } else if (p.kind === "cad") {
    g += R(220, 92, 520, 468, 14, "var(--scr2)");
    for (let x = 240; x < 740; x += 26) g += `<path d="M${x} 104V548" stroke="var(--scr3)" stroke-width="1"/>`;
    for (let y = 110; y < 550; y += 26) g += `<path d="M232 ${y}H728" stroke="var(--scr3)" stroke-width="1"/>`;
    const box = (x, y, w, h, d) => `<path d="M${x} ${y}l${w} ${-w / 2}l${d} ${d / 2}l${-w} ${w / 2}z" fill="${c}" opacity=".22"/><path class="draw" pathLength="1" d="M${x} ${y}l${w} ${-w / 2}l${d} ${d / 2}l${-w} ${w / 2}zM${x} ${y}v${h}l${d} ${d / 2}v${-h}M${x + d} ${y + d / 2 + h}l${w} ${-w / 2}v${-h}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
    g += box(330, 300, 220, 120, 170) + `<circle cx="470" cy="300" r="34" fill="var(--scr2)" stroke="${c}" stroke-width="3"/>`;
    let zz = "M300 500"; for (let i = 0; i < 8; i++) zz += ` L${320 + i * 40} ${i % 2 ? 500 : 470}`;
    g += `<path class="march" d="${zz}" fill="none" stroke="#0a84ff" stroke-width="2.5" stroke-dasharray="6 5"/>` + T(240, 124, 13, 600, "Part-07 · mm", "var(--muted)");
    [["Width", "120.00"], ["Depth", "85.00"], ["Height", "40.00"], ["Tool", "Ø 6 mm"], ["Feed", "1,200"], ["Speed", "12,000"]].forEach((v, i) => { const y = 120 + i * 62; g += R(760, y - 26, 160, 50, 10, "var(--scr2)") + T(774, y - 6, 12, 500, v[0], "var(--muted)") + T(774, y + 14, 16, 700, v[1]); });
    g += R(760, 500, 160, 44, 22, c) + T(796, 528, 15, 700, "Generate", "#fff");
  } else if (p.kind === "clinic") {
    ["Sun", "Mon", "Tue", "Wed", "Thu"].forEach((t, i) => { g += T(250 + i * 140, 112, 14, 600, t, "var(--muted)"); });
    for (let r = 0; r < 9; r++) g += `<path d="M220 ${140 + r * 48}H920" stroke="var(--scr3)"/>` + T(186, 145 + r * 48, 11, 500, (8 + r) + ":00", "var(--muted)");
    for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { if (rnd() < .3) continue; const y = 146 + Math.floor(rnd() * 8) * 48; g += `<g class="pop" ${D_(150 + (i * 4 + j) * 70)}>` + R(232 + i * 140, y, 120, 40, 8, j % 2 ? "var(--scr2)" : c) + R(232 + i * 140, y, 4, 40, 2, c) + T(244 + i * 140, y + 25, 12, 600, (mk.rows || ["Follow-up", "New patient", "Checkup", "Lab results"])[j], j % 2 ? "var(--ink)" : "#fff") + "</g>"; }
  } else {
    (mk.rows || ["Huda Saleh", "Omar Khalil", "Lina Haddad", "Yousef Amer", "Rana Nasser", "Sami Odeh"]).forEach((t, i) => { const y = 214 + i * 56; g += `<circle cx="244" cy="${y + 16}" r="18" fill="${i % 2 ? "var(--scr3)" : c}" opacity="${i % 2 ? 1 : .85}"/>` + T(276, y + 21, 15, 600, t) + R(480, y + 10, 300, 12, 6, "var(--scr3)") + R(480, y + 10, 180 + rnd() * 120, 12, 6, c, `class="grow-x" ${D_(300 + i * 90)}`) + T(810, y + 21, 14, 500, i === 3 ? (mk.status || ["Present", "Leave"])[1] : (mk.status || ["Present", "Leave"])[0], i === 3 ? "#e8590c" : "var(--muted)"); });
  }
  return g;
}
function screen(p) {
  let side = R(0, 0, 170, 600, 0, "var(--scr2)") + `<g transform="translate(20 52)">${p.logo ? `<image href="${ROOT}${esc(p.logo)}" width="34" height="34"/>` : `<rect width="34" height="34" rx="9" fill="${p.color}"/>${T(8, 23, 14, 700, p.abbr, "#fff")}`}</g>` + T(64, 74, 14, 600, p.name.replace("Matein ", ""));
  ["Overview", "Reports", "Customers", "Items", "Settings"].forEach((t, i) => { const y = 120 + i * 40; if (!i) side += `<rect x="12" y="${y - 22}" width="146" height="32" rx="8" fill="${p.color}" opacity=".14"/>`; side += T(28, y, 13, i ? 400 : 600, t, i ? "var(--muted)" : p.color); });
  return R(0, 0, 960, 600, 0, "var(--scr)") + side + `<circle cx="22" cy="18" r="6" fill="#ff5f57"/><circle cx="42" cy="18" r="6" fill="#febc2e"/><circle cx="62" cy="18" r="6" fill="#28c840"/>` + T(220, 64, 24, 700, (p.mock && p.mock.title) || (p.kind === "cad" ? "Design" : "Overview")) + R(760, 42, 160, 32, 16, "var(--scr2)") + panel(p);
}
function phone(p) {
  seed = p.name.length * 311;
  let g = R(0, 0, 390, 800, 0, "var(--scr)") + T(36, 50, 16, 600, "9:41") + `<rect x="135" y="22" width="120" height="34" rx="17" fill="#000"/>` + (p.logo ? `<image href="${ROOT}${esc(p.logo)}" x="24" y="96" width="48" height="48"/>` : `<rect x="24" y="96" width="48" height="48" rx="12" fill="${p.color}"/>` + T(34, 128, 18, 700, p.abbr, "#fff")) + T(24, 196, 30, 700, p.name.replace("Matein ", "")) + R(24, 224, 342, 170, 22, "var(--scr2)");
  let d = "M44 360"; for (let i = 1; i <= 10; i++) d += ` L${44 + i * 30} ${(360 - i * 9 - rnd() * 40).toFixed(1)}`;
  g += `<path class="draw" pathLength="1" d="${d}" fill="none" stroke="${p.color}" stroke-width="4" stroke-linejoin="round"/>` + T(44, 262, 15, 500, "This month", "var(--muted)");
  for (let i = 0; i < 5; i++) { const y = 424 + i * 66; g += `<g class="pop" ${D_(600 + i * 110)}>` + R(24, y, 342, 54, 14, "var(--scr2)") + `<circle cx="54" cy="${y + 27}" r="12" fill="${p.color}" opacity="${.3 + i * .14}"/>` + R(78, y + 16, 150 + rnd() * 80, 9, 4.5, "var(--scr3)") + R(78, y + 32, 80, 7, 3.5, "var(--scr3)") + "</g>"; }
  return g;
}
/* full hardware render: laptop with the app, phone beside it */
window.device = (p, q = p) => `<svg viewBox="${q.noPhone ? "0 0 1120 720" : "0 0 1200 720"}" role="img" aria-label="${esc(p.name)} running on a laptop${q.noPhone ? "" : ` and ${esc(q.name)} on a phone`}">
<ellipse cx="560" cy="672" rx="520" ry="16" fill="var(--ink)" opacity=".07"/>
<rect x="150" y="20" width="820" height="560" rx="26" fill="var(--bezel)"/>
${p.screen ? `<image href="${ROOT}${esc(p.screen)}" x="168" y="38" width="784" height="490" preserveAspectRatio="xMidYMid slice"/>` : `<svg x="168" y="38" width="784" height="490" viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice">${screen(p)}</svg>`}
<rect x="168" y="528" width="784" height="34" fill="var(--bezel)"/>
<path d="M70 580h980v14c0 22-30 40-70 40H140c-40 0-70-18-70-40z" fill="var(--metal)"/>
<path d="M70 580h980v8H70z" fill="var(--metal2)"/>
<path d="M500 580h120v4a8 8 0 01-8 8H508a8 8 0 01-8-8z" fill="var(--metal2)"/>
${q.noPhone ? "" : `<rect x="938" y="232" width="232" height="460" rx="40" fill="var(--bezel)"/>
<svg x="950" y="244" width="208" height="436" viewBox="0 0 390 800" preserveAspectRatio="xMidYMid slice"><clipPath id="ph-${q.id}"><rect width="390" height="800" rx="56"/></clipPath><g clip-path="url(#ph-${q.id})">${q.phoneShot ? `<image href="${ROOT}${esc(q.phoneShot)}" width="390" height="800" preserveAspectRatio="xMidYMin slice"/>` : phone(q)}</g></svg>`}
</svg>`;
/* a cropped app window for cards and slides; region = [x,y,w,h] of the 960×600 screen */
window.shot = (p, region = [0, 0, 960, 520]) => `<svg viewBox="${region.join(" ")}" role="img" aria-label="${esc(p.name)} screen"><clipPath id="w-${p.id}-${region[0]}-${region[1]}"><rect x="${region[0]}" y="${region[1]}" width="${region[2]}" height="${region[3] + 40}" rx="22"/></clipPath><g clip-path="url(#w-${p.id}-${region[0]}-${region[1]})">${p.screen ? `<image href="${ROOT}${esc(p.screen)}" x="0" y="0" width="960" height="600" preserveAspectRatio="xMidYMin slice"/>` : screen(p)}</g><rect x="${region[0] + .5}" y="${region[1] + .5}" width="${region[2] - 1}" height="${region[3] + 40}" rx="22" fill="none" stroke="var(--line)"/></svg>`;

/* ---------- header ---------- */
const side = `<div class="mega-side"><h4>${t("mega.side")}</h4><a href="${ROOT}index.html#download-center">${t("mega.all")}</a><a href="${ROOT}index.html#install">${t("mega.how")}</a><a href="${ROOT}index.html#support">${t("nav.support")}</a><a href="${ROOT}index.html#products">${t("mega.allp")}</a></div>`;
const langBtns = `<div class="langs" role="group" aria-label="${t("nav.lang")}">${["ar", "en", "he"].map(c => I.langs.find(l => l[0] === c)).filter(Boolean).map(l => `<button type="button" data-lang="${l[0]}" lang="${l[0]}" aria-label="${l[1]}" title="${l[1]}" aria-pressed="${l[0] === lang}">${SHORT[l[0]] || l[0].toUpperCase()}</button>`).join("")}</div>`;
const header = document.createElement("header");
header.className = "gnav";
header.innerHTML = `<div class="wrap">
<a class="brand" href="${ROOT}index.html"><img class="mark" src="${ROOT}logo/mark.svg" alt="" width="30" height="30">Matein<small>Software Systems</small></a>
<nav class="links" aria-label="Main">
<button id="nav-products" aria-expanded="false" aria-controls="mega">${t("nav.products")} <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>
<div class="mega" id="mega"><div class="wrap"><div><h4>${t("nav.products")}</h4><div class="mega-grid">${P.map(item).join("")}</div></div>${side}</div></div>
<a href="${ROOT}index.html#download-center">${t("nav.downloads")}</a>
<a href="${ROOT}index.html#install">${t("nav.install")}</a>
<a href="${ROOT}index.html#support">${t("nav.support")}</a>
</nav>
${langBtns}
<button class="icon-btn" id="open-search" aria-label="${t("nav.search")}">${icon("search")}</button>
<button class="icon-btn" id="theme-btn" type="button"></button>
<button class="icon-btn menu-btn" id="open-menu" aria-label="${t("nav.menu")}" aria-expanded="false">${icon("menu")}</button>
<a class="pill blue sm" href="${ROOT}index.html#download-center">${t("nav.download")}</a>
</div>`;
document.body.prepend(header);
/* ambience: animated background, scroll progress, pointer glow on cards */
if (document.body.dataset.page !== "video") {
  const fx = document.createElement("div"); fx.className = "bgfx"; fx.setAttribute("aria-hidden", "true"); fx.innerHTML = "<i></i><i></i><i></i><i></i>";
  const prod = document.body.dataset.product && P.find(x => x.id === document.body.dataset.product);
  if (prod) document.documentElement.style.setProperty("--pc", prod.color);
  const bar = document.createElement("div"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
  document.body.prepend(fx, bar);
  let raf = 0;
  const prog = () => { raf = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0); };
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(prog); }, { passive: true });
  addEventListener("resize", prog); prog();
  /* a soft light that follows the pointer, eased */
  const orb = fx.lastElementChild;
  let tx = innerWidth * .6, ty = innerHeight * .35, cx = tx, cy = ty, moving = 0;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const step = () => { cx += (tx - cx) * .06; cy += (ty - cy) * .06; orb.style.setProperty("--fx", cx + "px"); orb.style.setProperty("--fy", cy + "px"); moving = Math.abs(tx - cx) + Math.abs(ty - cy) > .5 ? requestAnimationFrame(step) : 0; };
  step();
  if (!still) addEventListener("pointermove", e => { tx = e.clientX; ty = e.clientY; if (!moving) moving = requestAnimationFrame(step); }, { passive: true });
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(".card,.sup,.slide,.plat,.step,.feat");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });
}

/* light / dark: follows the device until the visitor picks one; the choice is kept in localStorage and a cookie,
   and re-read whenever a page is shown again (back/forward cache, another tab), so every page agrees */
const root = document.documentElement, tb = header.querySelector("#theme-btn");
const readTheme = () => { let m = ""; try { m = localStorage.getItem("matein-theme") || ""; } catch (e) {} if (!m) { const c = document.cookie.match(/(?:^|; )matein-theme=(light|dark)/); m = c ? c[1] : ""; } return m === "light" || m === "dark" ? m : ""; };
const saveTheme = m => { try { localStorage.setItem("matein-theme", m); } catch (e) {} document.cookie = "matein-theme=" + m + "; path=/; max-age=31536000; SameSite=Lax"; };
const isDark = () => (root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
const paintTheme = () => { const d = isDark(), l = t(d ? "theme.light" : "theme.dark"); tb.innerHTML = icon(d ? "sun" : "moon"); tb.setAttribute("aria-label", l); tb.title = l; };
const syncTheme = () => { const m = readTheme(); if (m) root.dataset.theme = m; else delete root.dataset.theme; paintTheme(); };
tb.addEventListener("click", () => { root.dataset.theme = isDark() ? "light" : "dark"; saveTheme(root.dataset.theme); paintTheme(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", paintTheme);
addEventListener("pageshow", syncTheme);
addEventListener("storage", e => { if (!e.key || e.key === "matein-theme") syncTheme(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) syncTheme(); });
syncTheme();

const mega = header.querySelector("#mega"), pb = header.querySelector("#nav-products"), mb = header.querySelector("#open-menu");
const setMega = o => { mega.classList.toggle("open", o); pb.setAttribute("aria-expanded", o); };
pb.addEventListener("click", e => { e.stopPropagation(); setMega(!mega.classList.contains("open")); });
mb.addEventListener("click", () => { const o = !header.classList.contains("nav-open"); header.classList.toggle("nav-open", o); mb.setAttribute("aria-expanded", o); mb.innerHTML = icon(o ? "close" : "menu"); });
document.addEventListener("click", e => { if (!header.contains(e.target)) setMega(false); });
header.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => { setMega(false); header.classList.remove("nav-open"); mb.innerHTML = icon("menu"); }));

/* ---------- search ---------- */
const s = document.createElement("div");
s.className = "search"; s.setAttribute("role", "dialog"); s.setAttribute("aria-label", t("nav.search"));
s.innerHTML = `<div class="sbox"><input id="search-input" type="search" placeholder="${esc(t("search.ph"))}" autocomplete="off"><div class="sres" id="search-results"></div></div>`;
document.body.append(s);
const si = s.querySelector("input"), sr = s.querySelector("#search-results");
const run = () => {
  const q = si.value.trim().toLowerCase();
  const en = D.products;
  const hits = P.filter((p, i) => !q || [p.name, p.tagline, p.description, t("cat." + p.category), ...p.features.map(f => f.title), en[i].tagline, en[i].category, ...en[i].features.map(f => f.title)].join(" ").toLowerCase().includes(q));
  sr.innerHTML = hits.length ? hits.map(item).join("") : `<p>${esc(t("search.none", { q: si.value }))}</p>`;
};
const openS = () => { s.classList.add("open"); si.value = ""; run(); si.focus(); };
const closeS = () => s.classList.remove("open");
header.querySelector("#open-search").addEventListener("click", openS);
si.addEventListener("input", run);
s.addEventListener("click", e => { if (e.target === s) closeS(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeS(); setMega(false); }
  if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openS(); }
});

/* ---------- footer ---------- */
const f = document.createElement("footer");
f.innerHTML = `<div class="wrap"><div class="fcols">
<div><h4>${t("nav.products")}</h4><ul>${P.map(p => `<li><a href="${url(p)}">${esc(p.name)}</a></li>`).join("")}</ul></div>
<div><h4>${t("nav.downloads")}</h4><ul><li><a href="${ROOT}index.html#download-center">${t("foot.center")}</a></li><li><a href="${ROOT}index.html#install">${t("mega.how")}</a></li>${P.map(p => `<li><a href="${url(p)}#get">${esc(t("foot.notes", { name: p.name.replace("Matein ", "") }))}</a></li>`).join("")}</ul></div>
<div><h4>${t("nav.support")}</h4><ul><li><a href="${ROOT}index.html#support">${t("foot.help")}</a></li><li><a href="${ROOT}index.html#support">${t("foot.license")}</a></li><li dir="ltr" style="text-align:start"><a href="mailto:${esc(D.email)}">${esc(D.email)}</a></li></ul></div>
<div><h4>${t("foot.company")}</h4><ul><li><a href="${ROOT}index.html">${esc(t("foot.about", { co: D.company }))}</a></li><li><a href="${ROOT}index.html#products">${t("mega.allp")}</a></li></ul></div>
</div><div class="fbot"><span>${esc(t("foot.rights", { y: D.year, co: D.company }))} · ${esc(D.tagline)}</span><span class="flangs">${I.langs.map(l => l[0] === lang ? `<b>${l[1]}</b>` : `<button type="button" data-lang="${l[0]}" lang="${l[0]}">${l[1]}</button>`).join("")}</span></div></div>`;
document.body.append(f);
f.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
header.querySelectorAll(".langs [data-lang]").forEach(b => b.addEventListener("click", () => { if (b.dataset.lang !== lang) setLang(b.dataset.lang); }));

/* if this browser cannot store the choice, carry ?lang= on links between pages */
let saved = false;
try { saved = localStorage.getItem("matein-lang") === lang; } catch (e) {}
if (!saved && lang !== "ar") document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('a[href*=".html"]').forEach(a => {
    const h = a.getAttribute("href"); if (/^https?:/.test(h) || h.includes("lang=")) return;
    const [p, hash] = h.split("#"); a.setAttribute("href", p + (p.includes("?") ? "&" : "?") + "lang=" + lang + (hash ? "#" + hash : ""));
  });
});

/* page title and description in the visitor's language; then show the page (hidden while switching from the Arabic markup) */
{
  const md = document.querySelector('meta[name="description"]');
  const pg = document.body.dataset.page, pr = document.body.dataset.product && P.find(x => x.id === document.body.dataset.product);
  if (pg === "home") { document.title = "Matein Software Systems | " + t("hero.title"); if (md) md.content = t("meta.desc"); }
  else if (pr && md) md.content = pr.metaDesc ? tr(pr.metaDesc) : pr.tagline;
  document.documentElement.classList.remove("i18n-wait");
}
window.M = { D, P, esc, url, icon, tile, ROOT, t, tr, lang, dir, fmtDate, list };
}

/* Visitor statistics (GoatCounter: no cookies, no personal data).
   Off until STATS_CODE is set to the site's GoatCounter code, e.g. "matein" for https://matein.goatcounter.com.
   Counts page views, and as events: installer/APK downloads, WhatsApp clicks and email clicks. */
(function () {
  const STATS_CODE = "matein";
  if (!STATS_CODE || location.hostname === "localhost" || location.protocol === "file:") return;
  window.goatcounter = { no_onload: false };
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${STATS_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
  const page = location.pathname.replace(/^.*\//, "").replace(/\.html$/, "") || "home";
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    const h = a.getAttribute("href"); let ev = "";
    if (/\.(exe|apk|msi|zip)(\?|$)/i.test(h)) ev = "download/" + h.split("/").pop().split("?")[0];
    else if (/^https:\/\/wa\.me\//.test(h)) ev = "whatsapp/" + page + (a.closest(".help-card") ? "/help" : a.closest(".plan") ? "/price" : "");
    else if (/^mailto:/.test(h)) ev = "email/" + page;
    if (ev && window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: ev, title: ev, event: true });
  }, true);
})();
