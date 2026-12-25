// Run from the site folder: python3 -m http.server 8766 (in one terminal), then node tools/prerender.js
// Builds plain, crawlable Arabic HTML for each product page (and the home product list) from the site's own data.
const { chromium } = require('playwright'); const fs = require('fs');
const R = require('path').resolve(__dirname, '..') + '/';
(async () => { const b = await chromium.launch(); const pg = await b.newPage();
 for (const id of ['dentacare','maternity','market','lab','municipality','cadcam']) {
  await pg.goto(`http://localhost:8766/products/${id}.html?lang=ar&festive=0`); await pg.waitForTimeout(400);
  const html = await pg.evaluate(id => {
   const { P, t, tr, esc, ROOT, fmtDate, list } = window.M; const p = P.find(x => x.id === id);
   const ul = (rows) => `<ul>${rows.map(r => `<li><strong>${esc(String(r[0]).replace(/[.。]$/, ''))}</strong>: ${esc(r[1])}</li>`).join('')}</ul>`;
   const sec = (h, body) => `<section><h2>${esc(h)}</h2>${body}</section>`;
   const oses = list([...new Set(p.platforms.map(x => x.os))]);
   let o = `<h1>${esc(p.name)}: ${esc(p.headline)}</h1><p>${esc(p.description)}</p>`;
   o += `<p>${p.soon ? esc(t(p.paused ? 'paused' : 'soon')) + ' · ' + esc(oses) : `${t('p.version')} ${esc(p.version)} · ${esc(oses)} · ${t('p.released')} ${esc(fmtDate(p.released))}`}</p>`;
   const W = p.whatsnew; if (W) o += sec(tr(W.title), ul(W.items.map(x => [tr(x.title), (x.v ? tr(x.v) + ' ' : '') + tr(x.text) + (x.note ? ' ' + tr(x.note) : '')])));
   o += sec(t('p.hl'), ul(p.highlights.map(h => [h.title, h.text])));
   if (p.day) o += sec(tr(p.day.title), ul(p.day.steps.map(s => [tr(s[1]), tr(s[2])])));
   const M = p.messages; if (M) o += sec(tr(M.title), `<p>${esc(tr(M.lead))}</p><h3>${esc(tr(M.sendT))}</h3>${ul(M.items.map(x => [tr(x[1]), tr(x[2])]))}<h3>${esc(tr(M.whyT))}</h3>${ul(M.why.map(x => [tr(x[1]), tr(x[2])]))}<p>${esc(tr(M.note))}</p>`);
   const C = p.cheques; if (C) o += sec(tr(C.title), `<p>${esc(tr(C.lead))}</p>${ul(C.items.map(x => [tr(x[1]), tr(x[2])]))}`);
   o += sec(t('p.everything', { name: p.name }), ul(p.features.map(f => [f.title, f.text])));
   const LP = p.licence && p.licence.pricing; if (LP) o += sec(tr('Prices'), `<p>${esc(tr(LP.sub))}</p><ul>${LP.plans.map(x => `<li><strong>${esc(tr(x.name))}</strong>: ${x.price}$ ${esc(tr(x.term))}. ${x.items.map(i => esc(tr(i))).join('، ')}.</li>`).join('')}</ul><p>${esc(tr(p.licence.note))}</p>`);
   if (p.data) o += sec(tr(p.data.title), ul(p.data.cards.map(x => [tr(x[1]), tr(x[2])])));
   if (p.app) o += sec(tr(p.app.title), `<p>${esc(tr(p.app.lead))}</p>${ul(p.app.items.map(x => [tr(x[0]), tr(x[1])]))}`);
   if (!p.soon) o += sec(t('p.dl.title', { name: p.name }), `<ul>${p.platforms.filter(x => x.file).map(x => { const href = /^https?:/.test(x.file) ? x.file : ROOT + x.file; return `<li><a href="${esc(href)}">${esc(x.label ? tr(x.label) : x.os)} ${esc(x.version || p.version)}</a> (${esc(x.size)}): ${esc(tr(x.req))}</li>`; }).join('')}</ul>`);
   const faq = [[t('faq.trial.q'), p.trialA ? tr(p.trialA) : t('faq.trial.a')], ...(LP ? [LP.faq.map(tr)] : []), ...p.faq];
   o += sec(t('p.faq'), `<dl>${faq.map(q => `<dt>${esc(q[0])}</dt><dd>${esc(q[1])}</dd>`).join('')}</dl>`);
   o += `<p><a href="${ROOT}index.html">Matein Software Systems</a></p>`;
   return o;
  }, id);
  const f = `${R}products/${id}.html`; let s = fs.readFileSync(f, 'utf8');
  const re = /<main>[\s\S]*?<\/main>/; if (!re.test(s)) throw new Error('no main ' + id);
  s = s.replace(re, `<main><article class="pre wrap">\n${html}\n</article></main>`);
  fs.writeFileSync(f, s); console.log(id, html.length);
 }
 // home: crawlable product list inside #cards (home.js replaces it)
 await pg.goto('http://localhost:8766/index.html?lang=ar&festive=0'); await pg.waitForTimeout(400);
 const cards = await pg.evaluate(() => { const { P, esc, url } = window.M; return P.map(p => `<article class="card pre"><h3><a href="${url(p)}">${esc(p.name)}</a></h3><p>${esc(p.tagline)}</p></article>`).join('\n'); });
 const f = `${R}index.html`; let s = fs.readFileSync(f, 'utf8');
 const re2 = /<div class="grid" id="cards">[\s\S]*?<\/div>/; if (!re2.test(s)) throw new Error('cards');
 s = s.replace(re2, `<div class="grid" id="cards">\n${cards}\n</div>`); fs.writeFileSync(f, s);
 // help centre: the rendered article as plain HTML, title and description from js/help-data.js
 for (const n of fs.readdirSync(R + 'help').filter(x => x.endsWith('.html'))) {
  await pg.goto(`http://localhost:8766/help/${n}?lang=ar&festive=0`); await pg.waitForTimeout(300);
  const html = await pg.evaluate(() => { const m = document.querySelector('main').cloneNode(true); m.querySelectorAll('svg,input,.help-ic,.tile,.ss-w').forEach(e => e.remove()); m.querySelectorAll('*').forEach(e => [...e.attributes].forEach(a => { if (!['href', 'id', 'dir', 'lang'].includes(a.name)) e.removeAttribute(a.name); })); return m.innerHTML.replace(/\n\s*/g, '\n').replace(/<(\/?)(div|span)>/g, ''); });
  const f = `${R}help/${n}`; fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/<main>[\s\S]*?<\/main>/, () => `<main><article class="pre wrap">\n${html}\n</article></main>`)); console.log(n, html.length);
 }
 await b.close(); })();
