/* Films video/scene.html frame by frame and encodes it to MP4 with ffmpeg (H.264, 1920×1080) with the music in video/music.m4a (made by video/music.py).
   Music: python3 video/music.py out.wav, then ffmpeg -i out.wav -af loudnorm=I=-18:TP=-1.5 -c:a aac -b:a 160k video/music.m4a
   Usage, from the site folder with a local server running on port 8765 (python3 -m http.server 8765):
     node video/render.js en    → video/matein-tour-en.mp4 and video/poster-en.jpg
   Repeat with ar and he. Needs Playwright and ffmpeg with libx264. */
const { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const lang = process.argv[2] || "en";
const fps = 30;
const base = process.env.SCENE_URL || "http://127.0.0.1:8765/video/scene.html";
const dir = __dirname;

(async () => {
  const browser = await chromium.launch();
  const open = async () => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
    await page.goto(`${base}?lang=${lang}`, { waitUntil: "networkidle" });
    await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.querySelectorAll("#stage img")].map(i => { i.loading = "eager"; return i.decode(); })]));
    return page;
  };
  /* four pages film a quarter each, as numbered pictures */
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "tour-"));
  const first = await open(), total = Math.round(await first.evaluate(() => window.DURATION) * fps);
  let next = 0;
  const film = async page => { for (let f; (f = next++) < total;) { await page.evaluate(s => window.render(s), f / fps); await page.screenshot({ path: path.join(tmp, `${String(f).padStart(5, "0")}.jpg`), type: "jpeg", quality: 92 }); } };
  await Promise.all([first, await open(), await open(), await open()].map(film));

  const out = path.join(dir, `matein-tour-${lang}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", String(fps), "-i", path.join(tmp, "%05d.jpg"),
    "-i", path.join(dir, "music.m4a"), "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "96k", "-shortest",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-profile:v", "high", "-preset", "slow", "-crf", "24", "-movflags", "+faststart", out], { stdio: "inherit" });
  fs.rmSync(tmp, { recursive: true });

  await first.evaluate(s => window.render(s), 10.5);
  await first.screenshot({ path: path.join(dir, `poster-${lang}.jpg`), type: "jpeg", quality: 82 });
  await browser.close();
  console.log("wrote", out);
})();
