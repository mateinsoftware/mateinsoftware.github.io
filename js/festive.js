/* Christmas and New Year look: greeting texts, snow, lights, tree and gifts over the normal pages.
   It switches itself off at END; nothing else has to be undone. To stop it earlier, set ON to false.
   ?festive=1 in the address shows it at any time, ?festive=0 hides it (tools/prerender.js uses that).
   Loaded between i18n.js and site.js so the greeting texts are in place before the page is drawn. */
{
const ON = true, END = new Date(2027, 0, 8);   /* last day: 7 January 2027 */
let q = null; try { q = new URLSearchParams(location.search).get("festive"); } catch (e) {}
if (q === "1" || (q !== "0" && ON && new Date() < END)) {
  const T = {
    ar: { "hero.title": "عام جديد، وبرامج تُدير أعمالك.", "close.title": "ابدأ 2027 بالأداة المناسبة لفريقك.", "close.lead": "كل عام وأنتم بخير. جرّب أي برنامج من Matein مجاناً لمدة 30 يوماً.", g: "ميلاد مجيد وسنة 2027 سعيدة", f: "شكراً لثقتكم. ميلاد مجيد وسنة جديدة سعيدة من Matein." },
    en: { "hero.title": "A new year, and software that runs your business.", "close.title": "Start 2027 with the right tool for your team.", "close.lead": "Happy holidays. Try any Matein app free for 30 days.", g: "Merry Christmas and a happy 2027", f: "Thank you for your trust. Merry Christmas and a happy new year from Matein." },
    he: { "hero.title": "שנה חדשה, ותוכנה שמנהלת את העסק שלך.", "close.title": "התחילו את 2027 עם הכלי המתאים לצוות שלכם.", "close.lead": "חג שמח. נסו כל תוכנה של Matein בחינם למשך 30 יום.", g: "חג מולד שמח ושנת 2027 טובה", f: "תודה על האמון. חג מולד שמח ושנה אזרחית טובה מ-Matein." }
  };
  const ui = window.MATEIN_I18N.ui;
  for (const l in T) for (const k in T[l]) if (k.includes(".")) ui[l][k] = T[l][k];
  document.documentElement.classList.add("festive");

  document.addEventListener("DOMContentLoaded", () => {
    const x = T[document.documentElement.lang] || T.ar, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = (cls, html) => { const d = document.createElement("div"); d.className = cls; d.setAttribute("aria-hidden", "true"); d.innerHTML = html; return d; };
    let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;   /* fixed seed: the same drawing each time */

    /* drawings */
    const hat = `<path d="M8 74C16 34 46 6 84 12c22 4 34 24 40 46-10-8-20-10-28-8 6 8 10 16 11 26z" fill="url(#fRed)"/><path d="M40 40c10-14 26-22 42-20" stroke="#ff8a8a" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/><rect x="0" y="66" width="116" height="25" rx="12.5" fill="url(#fFur)"/><circle cx="126" cy="64" r="14" fill="url(#fFur)"/>`;
    const defs = `<defs><linearGradient id="fRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0383f"/><stop offset="1" stop-color="#a20f1e"/></linearGradient><linearGradient id="fFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfdceb"/></linearGradient>
      <linearGradient id="fTree" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2fa67c"/><stop offset=".5" stop-color="#146b52"/><stop offset="1" stop-color="#0a3d33"/></linearGradient><linearGradient id="fSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#b9cfe6"/></linearGradient>
      <linearGradient id="fGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e0a020"/></linearGradient><linearGradient id="fTeal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#25cdb9"/><stop offset="1" stop-color="#0c6f68"/></linearGradient><radialGradient id="fGlow"><stop offset="0" stop-color="#ffd76a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd76a" stop-opacity="0"/></radialGradient></defs>`;
    const tree = () => {   /* 300 wide, 860 high, origin at the top of the trunk line */
      let o = `<rect x="-24" y="740" width="48" height="110" rx="6" fill="#5b3a24"/>`;
      const tiers = [[560, 770, 215], [410, 625, 178], [265, 475, 138], [120, 320, 94], [20, 175, 54]];
      tiers.forEach(([top, bot, w], i) => {
        const n = 7; let low = "", snow = `M${-w} ${bot}`;
        for (let k = 0; k < n; k++) { const a = w - 2 * w * k / n, b = w - 2 * w * (k + 1) / n, m = (a + b) / 2, sag = 16 * (1 - (m / w) ** 2); low += `Q${m} ${bot + 34 + sag} ${b} ${bot + (k === n - 1 ? 0 : sag)}`; }
        o += `<path d="M0 ${top}Q${w * .3} ${bot - 60} ${w} ${bot}${low}Q${-w * .3} ${bot - 60} 0 ${top}Z" fill="url(#fTree)" stroke="#08332b" stroke-opacity=".5" stroke-width="3"/>`;
        o += `<path d="M${-w} ${bot}Q${-w * .3} ${bot - 60} ${-w * .06} ${top + 30}Q${-w * .18} ${bot - 44} ${-w * .52} ${bot - 12}T${-w} ${bot}Z" fill="url(#fSnow)" opacity=".9"/>`;
        const c = ["#ff4d4f", "#ffd54a", "#25e0cb", "#ffffff"];
        for (let k = 0; k < 5 - (i > 2 ? 2 : 0); k++) { const px = (k / (4 - (i > 2 ? 2 : 0)) - .5) * w * 1.35, py = bot - 18 + 24 * (1 - (px / w) ** 2); o += `<circle cx="${px}" cy="${py}" r="26" fill="url(#fGlow)" class="tw" style="animation-delay:${(rnd() * 2.4).toFixed(2)}s"/><circle cx="${px}" cy="${py}" r="10" fill="${c[(k + i) % 4]}"/><circle cx="${px - 3}" cy="${py - 4}" r="3" fill="#fff" opacity=".8"/>`; }
      });
      let s = ""; for (let k = 0; k < 10; k++) { const r = k % 2 ? 17 : 42, a = -Math.PI / 2 + k * Math.PI / 5; s += `${k ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(10 + r * Math.sin(a)).toFixed(1)}`; }
      return o + `<circle cy="10" r="95" fill="url(#fGlow)" class="tw"/><path d="${s}Z" fill="url(#fGold)" stroke="#fff3c9" stroke-width="2" stroke-linejoin="round"/>`;
    };
    const gift = (px, py, w, h, box, band) => `<g transform="translate(${px} ${py})"><ellipse cx="${w / 2}" cy="${h}" rx="${w * .6}" ry="12" fill="#04101c" opacity=".45"/><rect y="${h * .24}" width="${w}" height="${h * .76}" rx="7" fill="url(#${box})"/><rect x="${-w * .05}" width="${w * 1.1}" height="${h * .28}" rx="7" fill="url(#${box})"/><rect x="${-w * .05}" y="${h * .25}" width="${w * 1.1}" height="${h * .05}" fill="#04101c" opacity=".22"/><rect x="${w * .41}" width="${w * .18}" height="${h}" fill="url(#${band})"/><path d="M${w / 2} 2C${w * .36} ${-h * .36} ${w * .02} ${-h * .3} ${w * .14} ${-h * .08}Q${w * .24} 2 ${w / 2} 2C${w * .64} ${-h * .36} ${w * .98} ${-h * .3} ${w * .86} ${-h * .08}Q${w * .76} 2 ${w / 2} 2Z" fill="url(#${band})" stroke="#04101c" stroke-opacity=".18" stroke-width="2"/><circle cx="${w / 2}" cy="0" r="${w * .075}" fill="url(#${band})"/></g>`;
    /* snow lying along an edge from (x1,y1) to (x2,y2) */
    const cap = (x1, y1, x2, y2, h) => {
      const n = Math.round((x2 - x1) / 46), P = [...Array(n + 1)].map((_, i) => [x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n]);
      let d = `M${x1} ${y1 + 4}`;
      P.forEach((p, i) => { if (!i) return; const e = Math.min(1, i / 2.2, (n - i + .6) / 2.2), v = p[1] - h * e * (.62 + rnd() * .38); d += i === n ? `Q${p[0]} ${p[1] - h * .4} ${p[0]} ${p[1] + 4}` : `S${p[0] - 14} ${v} ${p[0]} ${v}`; });
      for (let i = n; i > 0; i--) { const a = P[i], b = P[i - 1]; d += `Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 6 + rnd() * 13} ${b[0]} ${b[1] + 5}`; }
      return `<path d="${d}Z" fill="url(#fSnow)"/>`;
    };

    /* decorate the picture of the laptop; two layouts: with a phone beside it, and without */
    document.querySelectorAll(".device").forEach(d => {
      const phone = /(dentacare|maternity)-/.test(d.querySelector("img").src);
      const svg = b => `<svg viewBox="0 0 1920 1180" direction="ltr">${defs}${b}</svg>`;
      d.append(el("fv-back", svg(`<g transform="translate(${phone ? "1470 95" : "1672 95"})">${tree()}</g>`)));
      d.append(el("fv-front", svg(phone
        ? cap(282, 114, 1322, 114, 34) + cap(1602, 427, 1832, 429, 26) + `<g transform="translate(196 -4) rotate(-14 60 80) scale(1.45)">${hat}</g>` + gift(28, 900, 150, 140, "fRed", "fGold") + gift(118, 1010, 118, 104, "fTeal", "fFur") + gift(1496, 1062, 122, 92, "fGold", "fRed")
        : cap(318, 41, 1512, 41, 34) + `<g transform="translate(228 -78) rotate(-14 60 80) scale(1.45)">${hat}</g>` + gift(20, 880, 150, 140, "fRed", "fGold") + gift(108, 1006, 118, 104, "fTeal", "fFur"))));
    });

    /* hat on the site's mark */
    const br = document.querySelector(".gnav .brand"); if (br) br.append(el("fv-hat", `<svg viewBox="0 0 142 94">${defs}${hat}</svg>`));

    /* hero: string of lights, falling snow, snow on the ground, greeting */
    const hero = document.querySelector(".hero");
    if (hero) {
      const col = ["#ff5a5f", "#ffd54a", "#25e0cb", "#ffffff"], curve = u => 6 + 22 * 4 * u * (1 - u);
      const seg = `<svg viewBox="0 0 280 60" width="280" height="60"><path d="M0 6Q140 50 280 6" fill="none" stroke="#6b8299" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6].map(i => { const u = (i + .5) / 7, px = 280 * u, py = curve(u); return `<g class="tw" style="animation-delay:${i * .37 % 2.2}s"><circle cx="${px}" cy="${py + 13}" r="13" fill="${col[i % 4]}" opacity=".22"/><ellipse cx="${px}" cy="${py + 13}" rx="5" ry="7.5" fill="${col[i % 4]}"/></g><rect x="${px - 3}" y="${py}" width="6" height="7" rx="1.5" fill="#30475d"/>`; }).join("")}</svg>`;
      hero.prepend(el("fv-lights", seg.repeat(12)));
      hero.append(el("fv-ground", `<svg viewBox="0 0 1440 110" preserveAspectRatio="none"><path d="M0 62C180 12 360 20 560 52S980 92 1180 44 1380 26 1440 38V110H0Z" fill="#7f9dbd" opacity=".55"/><path d="M0 84C220 44 420 90 700 74S1160 50 1440 80V110H0Z" fill="#dbe8f5"/></svg>`));
      const k = hero.querySelector(".kicker"); if (k && document.body.dataset.page === "home") { k.textContent = x.g; k.classList.add("fv-greet"); }
      if (!calm) {
        const c = document.createElement("canvas"); c.className = "fv-snow"; c.setAttribute("aria-hidden", "true"); hero.prepend(c);
        const g = c.getContext("2d"); let W, H, F = [], B = [], vis = true, last = 0;
        /* a flake beside an Arabic letter reads as one of its dots: keep the snow away from the words */
        const clear = (px, py) => { let a = 1; for (const b of B) { const dx = Math.max(b[0] - px, px - b[2], 0), dy = Math.max(b[1] - py, py - b[3], 0); a = Math.min(a, Math.max(0, (Math.hypot(dx, dy) - 14) / 40)); } return a; };
        const words = () => { const o = hero.getBoundingClientRect(), rg = document.createRange(); B = []; hero.querySelectorAll(".kicker,.display,.lead,.meta,.actions,.new,.hq").forEach(e => { rg.selectNodeContents(e); const r = rg.getBoundingClientRect(); if (r.width) B.push([r.left - o.left, r.top - o.top, r.right - o.left, r.bottom - o.top]); }); };
        const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = hero.clientWidth; H = hero.clientHeight; c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); const n = Math.min(110, Math.round(W * H / 9500)); F = [...Array(n)].map(() => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.4, p: Math.random() * 6.3 })); words(); };
        const step = now => { if (!vis || document.hidden) { last = 0; return; } const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; g.clearRect(0, 0, W, H); g.fillStyle = "#fff"; for (const f of F) { f.y += (14 + f.r * 15) * dt; f.p += dt; if (f.y > H) { f.y = -5; f.x = Math.random() * W; } const fx = f.x + Math.sin(f.p) * 9, a = clear(fx, f.y); if (!a) continue; g.globalAlpha = (.25 + f.r * .2) * a; g.beginPath(); g.arc(fx, f.y, f.r, 0, 6.3); g.fill(); } raf = requestAnimationFrame(step); };
        let raf = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(step); };
        size(); go(); setTimeout(words, 1500); new ResizeObserver(size).observe(hero);
        new IntersectionObserver(e => { vis = e[0].isIntersecting; if (vis) go(); }).observe(hero);
        document.addEventListener("visibilitychange", go);
      }
    }
    const foot = document.querySelector("body > footer, footer");
    if (foot) { const p = document.createElement("p"); p.className = "fv-foot"; p.textContent = x.f; foot.prepend(p); }
  });
}
}
