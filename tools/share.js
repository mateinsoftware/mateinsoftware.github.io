/* Draws the 1200×630 pictures shown when a page is shared (img/share/*.jpg): navy, the program's own neon and its device render.
   Usage: python3 -m http.server 8766 in the site folder, then: node tools/share.js */
const { chromium } = require("playwright");
const path = require("path");
const R = "http://localhost:8766/";
const cards = [
  { out: "home", dev: "dentacare", logo: "logo/mark-1024.png", title: "Matein", sub: "برامج تُدير أعمالك", line: "للعيادات والمختبرات والمتاجر والبلديات", hot: "#1fe5d0" },
  { out: "dentacare", logo: "img/logos/dentacare.png", title: "DentaCare", sub: "إدارة عيادات الأسنان", line: "المواعيد والعلاجات والفواتير<br>Windows وAndroid", hot: "#1fe5d0" },
  { out: "maternity", logo: "img/logos/maternity.png", title: "مَتين للأمومة", sub: "إدارة مستشفيات الولادة", line: "من الاستقبال إلى غرفة الولادة<br>Windows وAndroid", hot: "#ff5c9d" },
  { out: "market", logo: "img/logos/market.png", title: "مَتين ماركت", sub: "سوبرماركت ونقطة بيع", line: "الباركود والمخزون والديون والتقارير<br>Windows", hot: "#2dd4bf" },
  { out: "lab", logo: "img/logos/mateinlap.svg", title: "MateinLap", sub: "إدارة مختبرات الأسنان", line: "الطلبيات والعيادات والحسابات<br>Windows وAndroid", hot: "#2fe6a8" },
  { out: "municipality", logo: "img/logos/municipality.png", title: "Matein Municipality", sub: "برامج للبلديات", line: "خدمات المواطنين والتراخيص والرسوم<br>Windows", hot: "#6f9bff" },
  { out: "cadcam", abbr: "Cc", color: "#e8590c", title: "Matein CAD&CAM", sub: "تصميم وتصنيع للورش", line: "قريباً<br>Windows", hot: "#ff8038" },
];
const html = c => `<!doctype html><html lang="ar"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700&family=Inter:wght@600;700&display=block">
<style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:Inter,"Noto Sans Arabic",sans-serif;color:#fff;position:relative;
background:radial-gradient(620px 520px at 12% 82%,color-mix(in srgb,${c.hot} 55%,transparent),transparent 72%),#0f2a43}
.t{position:absolute;right:60px;top:0;height:630px;width:480px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:20px}
.logo{width:104px;height:104px;border-radius:24px;object-fit:contain}.abbr{background:${c.color};display:grid;place-items:center;font:700 44px Inter}
h1{font-size:${c.title.length > 11 ? 45 : 66}px;line-height:1.2;font-weight:700;white-space:nowrap}
h2{font-size:35px;line-height:1.35;font-weight:700;background:${c.hot};color:#06182a;padding:4px 20px 10px;border-radius:14px;white-space:nowrap}
p{font-size:26px;line-height:1.55;color:#d3deea}
.d{position:absolute;left:-50px;top:86px;width:740px}</style></head><body>
<img class="d" src="${R}img/device/${c.dev || c.out}-1920.webp"><div class="t" dir="rtl">${c.logo ? `<img class="logo" src="${R}${c.logo}">` : `<div class="logo abbr">${c.abbr}</div>`}<h1><bdi>${c.title}</bdi></h1><h2>${c.sub}</h2><p>${c.line}</p></div></body></html>`;
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const c of cards) {
    await pg.setContent(html(c), { waitUntil: "networkidle" });
    await pg.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map(i => i.decode())]));
    await pg.screenshot({ path: path.join(__dirname, "..", "img", "share", c.out + ".jpg"), type: "jpeg", quality: 88 });
  }
  await b.close();
})();
