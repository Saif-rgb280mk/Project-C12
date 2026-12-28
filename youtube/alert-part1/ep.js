// Emergency Alert, Part 1: every TV turns on at 2 AM, the alert, home alone, a text from mom, three knocks, "they are not your family".
window.EP = {
  title: "EMERGENCY ALERT  •  PART 1", renderScale: 0.62, vignette: 0.65, highlight: "#ff3b3b",
  captionY(name) { return name === "text" ? 0.27 : 0.64; },
  build() { HW.alertBuild(); S.mom.g.visible = false; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.3), "static"); ev(at("hook", 0.45), "sting_small");
    for (let k = 0; k < 3; k++) ev(at("alert", 0.02 + k * 0.12), "beep"); ev(at("alert", 0.1), "dread");
    ev(at("alone", 0.2), "creak"); ev(at("text", 0.1), "buzz");
    S.knocks = [at("knock", 0.45), at("knock", 0.45) + 0.42, at("knock", 0.45) + 0.84]; ev(S.knocks[0], "knock"); ev(at("knock", 0.3), "riser_short");
    for (let k = 0; k < 3; k++) ev(at("end", 0.05 + k * 0.1), "beep");
    if (x[2]) { ev(x[2].start - 0.05, "sting"); S.scareAt = x[2].end + 0.1; ev(S.scareAt, "boom"); }
    S.msgs = [{ from: "them", text: "we're home early sweetie. open the door 🙂", at: x[1] ? x[1].start : at("text", 0.5) }];
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.8;
    const on = t > at("hook", 0.3);
    const red = after(t, "end");
    if (on) HW.eas(S.tvTex.canvas.getContext("2d"), 512, 384, t, red ? ["IF THEY KNOCK,", "THEY ARE NOT", "YOUR FAMILY"] : ["THIS IS NOT A TEST", "STAY INSIDE", "LOCK YOUR DOORS"], { red, bars: t < at("hook", 0.45) });
    else { const g = S.tvTex.canvas.getContext("2d"); g.fillStyle = "#050505"; g.fillRect(0, 0, 512, 384); }
    S.tvTex.needsUpdate = true; S.tvLight.intensity = on ? 2.2 + Math.sin(t * 30) * 0.3 : 0; S.tvLight.color.set(red ? "#ff3040" : "#5a7aff");
    let kick = 0; for (const k of S.knocks) { const d = t - k; if (d > 0 && d < 0.15) kick = 1 - d / 0.15; }
    S.doorPivot.rotation.y = 0.015 * kick;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const eye = V(1.0, 0.82, -2.02);
    if (name === "hook") return { pos: eye, look: V(-1.6, 1.05, -0.55), fov: lerp(55, 40, ease(f)) };
    if (name === "alone") return { pos: V(0.6, 1.6, -0.6), look: V(-1.2, 1.2, 2.5), fov: 58 };
    if (name === "knock") return { pos: V(-1.0, 1.6, 1.2), look: V(-1.2, 1.2, 2.5), fov: lerp(58, 42, ease(f)) };
    if (name === "end") return { pos: V(-0.2, 1.15, -0.55), look: V(-1.6, 1.04, -0.55), fov: 50 };
    return { pos: eye, look: V(-1.6, 1.05, -0.55), fov: 46 };
  },
  shake(name) { return name === "knock" ? 0.004 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "alert") {   // full-screen broadcast, pushed below the series label so the banner and crawl stay clear of the captions
      ctx.fillStyle = "#00125a"; ctx.fillRect(0, 0, W, H * 0.86);
      ctx.save(); ctx.translate(0, H * 0.14); HW.eas(ctx, W, H * 0.72, t, ["THIS IS NOT A TEST", "STAY INSIDE", "LOCK YOUR DOORS"]); ctx.restore();
    }
    if (name === "text") HW.drawChat(t, S.msgs, { header: "Mom ❤" });
    if (name === "knock") { let k2 = 0; for (const k of S.knocks) if (t > k && t < k + 0.1) k2 = 1; if (k2) tint("#000", 0.3); }
    if (name === "end") edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt && t > S.scareAt) { darkness(0.82); stamp("PART 2", t, S.scareAt + 0.1, H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: (name === "hook" && f > 0.28 && f < 0.48) || (name === "end" && f < 0.1) ? 1 : 0, grade: "#1a2a5a" });
  }
};
