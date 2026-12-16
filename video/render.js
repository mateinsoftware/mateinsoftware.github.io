/* Films video/scene.html frame by frame and encodes it to MP4 with ffmpeg (H.264, 1920×1080) with the music in video/music.m4a (made by video/music.py).
   Music: python3 video/music.py out.wav, then ffmpeg -i out.wav -af loudnorm=I=-18:TP=-1.5 -c:a aac -b:a 160k video/music.m4a
   Usage, from the site folder with a local server running on port 8765 (python3 -m http.server 8765):
     node video/render.js en    → video/matein-tour-en.mp4 and video/poster-en.jpg
   Repeat with ar and he. Needs Playwright and ffmpeg with libx264. */
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const path = require("path");

const lang = process.argv[2] || "en";
const fps = 30;
const base = process.env.SCENE_URL || "http://127.0.0.1:8765/video/scene.html";
const dir = __dirname;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 });
  await page.goto(`${base}?lang=${lang}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const total = Math.round(await page.evaluate(() => window.DURATION) * fps);

  const out = path.join(dir, `matein-tour-${lang}.mp4`);
  const ff = spawn("/usr/bin/ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
    "-i", path.join(dir, "music.m4a"), "-map", "0:v", "-map", "1:a", "-c:a", "copy", "-shortest",
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-profile:v", "high", "-preset", "slow", "-crf", "24", "-movflags", "+faststart", out], { stdio: ["pipe", "inherit", "inherit"] });
  const write = buf => new Promise(res => { if (ff.stdin.write(buf)) res(); else ff.stdin.once("drain", res); });

  for (let f = 0; f < total; f++) {
    await page.evaluate(s => window.render(s), f / fps);
    await write(await page.screenshot({ type: "jpeg", quality: 92 }));
    if (f % 150 === 0) process.stdout.write(`${lang} ${f}/${total}\n`);
  }
  ff.stdin.end();
  await new Promise(res => ff.on("close", res));

  await page.evaluate(s => window.render(s), 10.5);
  await page.screenshot({ path: path.join(dir, `poster-${lang}.jpg`), type: "jpeg", quality: 82 });
  await browser.close();
  console.log("wrote", out);
})();
