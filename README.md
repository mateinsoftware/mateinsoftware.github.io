# Matein Software Systems — website

A static site (HTML, CSS and JavaScript, no build step) for downloading Matein's programs.
Its structure follows Autodesk (product catalog, mega menu, download center, support).
Its look follows the Apple style downloaded from styles.refero.design (files in `design/`).

## Files
- `index.html` — home page
- `products/<id>.html` — one page per program (all generated from the data)
- `js/products.js` — **edit this**: names, descriptions, versions, file names, features, FAQ
- `css/style.css` — design (tokens from `design/*.json`)
- `downloads/` — put your installers here
- `design/` — the Refero styles: Apple iPhone Duo (light) and iPhone 18 Pro (dark)

## Languages
English, Arabic and Hebrew. English text is in `index.html` and `js/products.js`;
Arabic and Hebrew are in `js/i18n.js`. Arabic and Hebrew pages read right to left.
A link can open in a language: `index.html?lang=ar` or `?lang=he`.

## Add a new program
1. Copy one object in `js/products.js` and change its `id` and fields.
2. Copy `products/dentacare.html` to `products/<id>.html` and set `data-product="<id>"`.

Also add its Arabic and Hebrew text under `products.ar` and `products.he` in `js/i18n.js`.

## Motion and video
- `js/motion.js` animates sections as they scroll into view and brings the app screens to life.
  Visitors who turn on "reduce motion" on their device see a still page.
- `video/matein-tour-ar.mp4`: the tour video in Arabic, shown on the home page in every language (no sound).
- To re-make the videos after changing names or text: run `python3 -m http.server 8765` in this folder,
  then `node video/render.js ar`. Needs Node with Playwright and ffmpeg.

## Publish on GitHub Pages
1. Create a repository and upload all of these files (keep `.nojekyll`).
2. Settings › Pages › Source: *Deploy from a branch* › `main` / root.
3. The site goes live at `https://<user>.github.io/<repo>/`.

Files over 100 MB cannot go in the repo: upload them to a GitHub Release and put
the release-asset URL in the `file` field in `js/products.js`.

---
## بالعربي
- عدّل بيانات برامجك من ملف `js/products.js` فقط (الاسم، الوصف، الإصدار، روابط التحميل).
- ضع ملفات التثبيت داخل مجلد `downloads/` أو ارفعها في GitHub Releases.
- لكل برنامج صفحة في `products/`؛ لإضافة برنامج انسخ `dentacare.html` وغيّر `data-product`.
- للنشر: Settings › Pages › Deploy from a branch › main.
- اللغات: الإنجليزية والعربية والعبرية. النصوص العربية والعبرية في ملف `js/i18n.js`.
- الفيديو التوضيحي بالعربية في مجلد `video/`، ويمكن إعادة إنتاجه بعد تعديل النصوص (انظر Motion and video أعلاه).

## Text for search engines
Each product page (and the home product list) holds a plain Arabic copy of its content inside `<main>`,
so search engines that don't run JavaScript can read it. The page script replaces it when the page loads.
After changing a program's text in `js/products.js` or `js/i18n.js`, refresh it:
run `python3 -m http.server 8766` in this folder, then `node tools/prerender.js`.
Help centre: text in `js/help-data.js`, page layout in `js/help.js`. After adding or renaming an article run
`python3 tools/help-pages.py`, then the same `node tools/prerender.js`.

## Christmas and New Year look
`js/festive.js` adds the greeting texts, snow, lights, tree and gifts. It stops by itself after 7 January 2027 (`END`);
set `ON = false` to stop it earlier. `?festive=0` or `?festive=1` in the address previews either look.
