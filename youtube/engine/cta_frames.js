// Renders the subscribe prompt variants to transparent PNG sequences.
const { chromium } = require("playwright"); const fs = require("fs"), path = require("path");
const OUT = process.argv[2];
const variants = {
  mid_p2: ["mid", "Don't miss Part 2", 2.1], mid_p3: ["mid", "Don't miss Part 3", 2.1], mid_p4: ["mid", "Don't miss Part 4", 2.1], mid_p5: ["mid", "Don't miss Part 5", 2.1], mid_p6: ["mid", "Don't miss Part 6", 2.1], mid_final: ["mid", "More stories every day", 2.1],
  end_p2: ["end", ["SUBSCRIBE FOR", "PART 2"], 1.9], end_p3: ["end", ["SUBSCRIBE FOR", "PART 3"], 1.9], end_p4: ["end", ["SUBSCRIBE FOR", "PART 4"], 1.9], end_p5: ["end", ["SUBSCRIBE FOR", "PART 5"], 1.9], end_p6: ["end", ["SUBSCRIBE FOR", "THE FINALE"], 1.9], end_final: ["end", ["SUBSCRIBE FOR", "MORE STORIES"], 1.9],
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  await p.goto("file://" + path.join(__dirname, "cta.html"));
  for (const [name, [kind, text, dur]] of Object.entries(variants)) {
    if (process.argv[3] && !process.argv.slice(3).includes(name)) continue;
    const d = path.join(OUT, name); fs.mkdirSync(d, { recursive: true });
    for (let f = 0; f < Math.round(dur * 30); f++) {
      const url = await p.evaluate(([k, tx, t]) => frame(k, tx, t), [kind, text, f / 30]);
      fs.writeFileSync(path.join(d, String(f).padStart(3, "0") + ".png"), Buffer.from(url.split(",")[1], "base64"));
    }
    console.log(name, "done");
  }
  await b.close();
})();
