// Render an episode to video.
//   node render.js ../bloxy-part2                -> video_silent.mp4 + events.json in that folder
//   node render.js ../bloxy-part2 --stills 2,9   -> still_<t>.jpg previews
const { chromium } = require("playwright");
const { spawn } = require("child_process");
const fs = require("fs"), path = require("path");
(async () => {
  const dir = path.resolve(process.argv[2]), timeline = JSON.parse(fs.readFileSync(path.join(dir, "timeline.json")));
  const si = process.argv.indexOf("--stills");
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage({ viewport: { width: 540, height: 960 } });
  const errors = []; page.on("pageerror", e => errors.push(e.message)); page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("file://" + path.join(__dirname, "engine.html"));
  const world = JSON.parse(fs.readFileSync(path.join(dir, "script.json"))).world;
  if (["horror", "cctv", "elevator", "backrooms", "alert", "store", "station", "nova", "woods", "town", "school", "hidden", "bus", "mall"].includes(world)) {
    await page.addScriptTag({ path: path.join(__dirname, "reflector.js") });
    await page.addScriptTag({ path: path.join(__dirname, "horror.js") });
  }
  if (["lost", "street"].includes(world)) { await page.addScriptTag({ path: path.join(__dirname, "kit2.js") }); await page.addScriptTag({ path: path.join(__dirname, world + ".js") }); if (world === "lost") await page.addScriptTag({ path: path.join(__dirname, "lost2.js") }); }
  if (world === "elevator") await page.addScriptTag({ path: path.join(__dirname, "elevator.js") });
  if (world === "backrooms") await page.addScriptTag({ path: path.join(__dirname, "backrooms.js") });
  if (world === "store") await page.addScriptTag({ path: path.join(__dirname, "store.js") });
  if (world === "station") await page.addScriptTag({ path: path.join(__dirname, "station.js") });
  if (world === "nova") await page.addScriptTag({ path: path.join(__dirname, "nova.js") });
  if (world === "woods" || world === "town") await page.addScriptTag({ path: path.join(__dirname, "woods.js") });
  if (world === "school") await page.addScriptTag({ path: path.join(__dirname, "school.js") });
  if (world === "hidden") { await page.addScriptTag({ path: path.join(__dirname, "nova.js") }); await page.addScriptTag({ path: path.join(__dirname, "hidden.js") }); }
  if (world === "bus") await page.addScriptTag({ path: path.join(__dirname, "bus.js") });
  if (world === "mall") { await page.addScriptTag({ path: path.join(__dirname, "school.js") }); await page.addScriptTag({ path: path.join(__dirname, "mall.js") }); }
  await page.addScriptTag({ path: path.join(dir, "ep.js") });
  const info = await page.evaluate(tl => setup(tl), timeline);
  const FPS = 30, n = info.frames;
  const sc = process.argv.indexOf("--scares");
  if (sc > 0) {   // render only the jump-scare windows (0.55 s each) as JPEG frames: <outdir>/s<k>_<frameIndex>.jpg + list.json
    const out = process.argv[sc + 1]; fs.mkdirSync(out, { recursive: true });
    const wins = await page.evaluate(() => [S.scareAt, S.scare2, S.endScare, S.turnAt].filter(v => typeof v === "number" && isFinite(v)));
    const list = [];
    for (let k = 0; k < wins.length; k++) {
      const i0 = Math.ceil(wins[k] * FPS), i1 = Math.floor((wins[k] + 0.55) * FPS);
      for (let i = i0 - 4; i < i0; i++) await page.evaluate(tt => frame(tt), Math.max(0, i / FPS));
      for (let i = i0; i <= i1; i++) { const url = await page.evaluate(tt => frame(tt), i / FPS); const f = path.join(out, `s${k}_${String(i).padStart(5, "0")}.jpg`); fs.writeFileSync(f, Buffer.from(url.split(",")[1], "base64")); list.push({ k, i, f }); }
    }
    fs.writeFileSync(path.join(out, "list.json"), JSON.stringify({ wins, list }));
    console.log("scares", wins, "frames", list.length, "errors:", errors); await browser.close(); process.exit(errors.length ? 1 : 0);
  }
  if (si > 0) {
    const ts = process.argv[si + 1].split(",").map(Number); let i = 0;
    if (process.argv.includes("--fast")) {  // only render a few frames before each still (camera settles), not the whole timeline
      for (const t of ts) {
        let url; for (const dt of [0.4, 0.3, 0.2, 0.1, 0]) url = await page.evaluate(tt => frame(tt), Math.max(0, t - dt));
        fs.writeFileSync(path.join(dir, `still_${t}.jpg`), Buffer.from(url.split(",")[1], "base64"));
      }
      console.log("stills done; errors:", errors); await browser.close(); process.exit(errors.length ? 1 : 0);
    }
    for (let f = 0; f < n && i < ts.length; f++) {
      const t = f / FPS, want = Math.abs(t - ts[i]) < 0.5 / FPS;
      const url = await page.evaluate(([t, w]) => { const u = frame(t); return w ? u : null; }, [t, want]);
      if (want) { fs.writeFileSync(path.join(dir, `still_${ts[i]}.jpg`), Buffer.from(url.split(",")[1], "base64")); i++; }
      if (errors.length) break;
    }
    console.log("stills done; errors:", errors); await browser.close(); process.exit(errors.length ? 1 : 0);
  }
  // --part k,n renders one of n equal segments to seg_<k>.mp4 (render_fast.sh runs them side by side and joins them)
  const pi = process.argv.indexOf("--part"), [pk, pn] = pi > 0 ? process.argv[pi + 1].split(",").map(Number) : [0, 1], fa = Math.floor(n * pk / pn), fb = Math.floor(n * (pk + 1) / pn);
  for (let f = Math.max(0, fa - 12); f < fa; f++) await page.evaluate(t => { frame(t); }, f / FPS);   // let the camera settle
  const ff = spawn("ffmpeg", ["-loglevel", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", path.join(dir, pi > 0 ? `seg_${pk}.mp4` : "video_silent.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
  const t0 = Date.now();
  for (let f = fa; f < fb; f++) {
    const url = await page.evaluate(t => frame(t), f / FPS);
    if (!ff.stdin.write(Buffer.from(url.split(",")[1], "base64"))) await new Promise(r => ff.stdin.once("drain", r));
    if (f % 150 === 0) console.log(`frame ${f}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on("close", r));
  fs.writeFileSync(path.join(dir, "events.json"), JSON.stringify(await page.evaluate(() => events())));
  console.log("done", n, "frames in", ((Date.now() - t0) / 1000).toFixed(0), "s; errors:", errors);
  await browser.close(); process.exit(errors.length ? 1 : 0);
})();
