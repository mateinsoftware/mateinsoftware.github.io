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

## DentaCare: live demo, screens and 3D viewer

- `demo/dentacare.html` runs DentaCare's screens in the browser on made-up data (logins `admin / admin123` and `reception / 1234`). The product page embeds it, and it also opens on its own.
- `img/dentacare/` holds screenshots taken from that demo. They are used in the hero, the highlights and the screens gallery.
- `js/tooth3d.js` draws the 3D molar in the DICOM / STL section. It loads `vendor/three.min.js` (three.js r128, MIT license in `vendor/three-LICENSE.txt`) only when the section comes into view.
- Optional fields in `js/products.js` turn these sections on for any product: `hero`, `demo`, `logins`, `viewer3d`, `gallery`, `stats`, `pricing`, `trial`, `whatsapp`, and `img` on a highlight. Their Arabic and Hebrew text goes in the seventh item of the product's entry in `js/i18n.js`.

## ديمو DentaCare والواجهات والعارض ثلاثي الأبعاد

- `demo/dentacare.html` نسخة تعمل في المتصفح ببيانات وهمية، مدمجة في صفحة البرنامج ويمكن فتحها وحدها.
- `img/dentacare/` صور الواجهات مأخوذة من هذه النسخة.
- لتفعيل نفس الأقسام لبرنامج آخر أضف له الحقول الاختيارية المذكورة أعلاه في `js/products.js`.
