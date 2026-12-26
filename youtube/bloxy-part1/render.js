// Step 2: render the animation to video. Usage:
//   node render.js            -> video_silent.mp4 + events.json
//   node render.js --stills 1.5,9,20   -> still_<t>.jpg previews
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
(async () => {
  const dir = __dirname, timeline = JSON.parse(fs.readFileSync(path.join(dir, "timeline.json")));
  const stillsArg = process.argv.indexOf("--stills");
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errors = []; page.on("pageerror", e => errors.push(e.message)); page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("file://" + path.join(dir, "story.html"));
  const info = await page.evaluate(tl => setup(tl), timeline);
  const FPS = 30, n = info.frames;
  if (stillsArg > 0) {
    const ts = process.argv[stillsArg + 1].split(",").map(Number);
    let i = 0;
    for (let f = 0; f < n && i < ts.length; f++) {
      const t = f / FPS, want = Math.abs(t - ts[i]) < 0.5 / FPS;
      const url = await page.evaluate(([t, w]) => { const u = frame(t); return w ? u : null; }, [t, want]);
      if (want) { fs.writeFileSync(path.join(dir, `still_${ts[i]}.jpg`), Buffer.from(url.split(",")[1], "base64")); i++; }
    }
    console.log("stills done; errors:", errors);
    await browser.close(); return;
  }
  const ff = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", path.join(dir, "video_silent.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
  const t0 = Date.now();
  for (let f = 0; f < n; f++) {
    const url = await page.evaluate(t => frame(t), f / FPS);
    const ok = ff.stdin.write(Buffer.from(url.split(",")[1], "base64"));
    if (!ok) await new Promise(r => ff.stdin.once("drain", r));
    if (f % 60 === 0) console.log(`frame ${f}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on("close", r));
  fs.writeFileSync(path.join(dir, "events.json"), JSON.stringify(await page.evaluate(() => events()), null, 0));
  console.log("done", n, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s; errors:", errors);
  await browser.close();
})();
