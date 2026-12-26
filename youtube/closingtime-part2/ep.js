// Closing Time, Part 2: they only move when you're not looking; I blink and one is closer; I run; Leo on the phone:
// "Don't look away from them."; the security office; every camera: mannequins facing the office; cam 4: one behind me.
window.EP = {
  title: "CLOSING TIME  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  build() { MA.build(); MA.cast(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("blink", 0.45), "sting"); ev(at("run", 0.05), "steps"); ev(at("run", 0.5), "whoosh");
    ev(at("call", 0.05), "ring"); if (x[0]) ev(x[0].start, "breath"); ev(at("office", 0.2), "creak"); ev(at("cams", 0.2), "static"); ev(at("cams", 0.6), "sting_small");
    ev(at("end", 0.3), "sting"); ev(at("end", 0.35), "heartbeat"); S.scareAt = at("end", 0.8); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    MA.lightsOut(1); S.stepT.offset.y = -t * 0.6;
    const q = S.hallQ;
    q.forEach(m => m.g.visible = false);
    if (name === "hook" || name === "blink") { const near = name === "blink" && f > 0.5; MA.place(q[0], 0.3, near ? -4.5 : -9, 0, near ? "reach" : null); }
    if (name === "cams" || name === "end") { [[2, -6], [-3, -14], [4, -22], [-2, -30], [3, -38], [-4, 0]].forEach(([x, z], i) => MA.place(q[i + 1], x, z, Math.PI / 2)); MA.place(q[0], 60.3, 1.4, Math.PI, "reach"); }
    S.officeL.intensity = 1.4;
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "blink") return { pos: V(0.3, 1.6, 2), look: V(0.3, 1.5, -9), fov: name === "blink" && f > 0.5 ? 48 : 52 };
    if (name === "run") return { pos: V(lerp(0.5, -1, f), 1.6 + Math.abs(Math.sin(t * 9)) * 0.07, lerp(0, -24, ease(f))), look: V(0, 1.4, -40), fov: 66 };
    if (name === "office" || name === "cams" || name === "end") return { pos: V(60, 1.6, 0.6), look: V(60, 1.5, -2), fov: 62 };
    return { pos: V(0, 1.6, -20), look: V(0, 1.4, -30), fov: 60 };
  },
  shake(name) { return name === "run" ? 0.008 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    MA.hud(48, false);
    if (name === "hook" && f > 0.3) stamp("THEY MOVE", t, at("hook", 0.32), H * 0.27, "#ff2a2a", 120, -0.03);
    if (name === "blink" && f > 0.4 && f < 0.52) darkness(1);
    if (name === "blink" && f > 0.52) stamp("CLOSER", t, at("blink", 0.53), H * 0.27, "#ff2a2a", 130, 0);
    if (name === "call") HW.drawCall(t, { name: "Leo", connected: true, sec: (t - at("call")) });
    if (name === "cams") MA.monitors(t, [{ pos: V(0, 6, 8), look: V(0, 0, -12) }, { pos: V(10, 5, -10), look: V(-4, 0, -26) }, { pos: V(-10, 5, -20), look: V(4, 0, -36) }, { pos: V(60, 2.8, 2.6), look: V(60, 0.8, -1) }], -1);
    if (name === "end") { MA.monitors(t, [{ pos: V(0, 6, 8), look: V(0, 0, -12) }, { pos: V(10, 5, -10), look: V(-4, 0, -26) }, { pos: V(-10, 5, -20), look: V(4, 0, -36) }, { pos: V(60, 2.8, 2.6), look: V(60, 0.8, -1) }], 3); if (f > 0.3 && f < 0.8) stamp("CAM 4: BEHIND ME", t, at("end", 0.32), H * 0.27, "#ff2a2a", 80, 0); }
    if (speaking) edgeGlow("rgba(255,106,160,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 143);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a1a30" });
  }
};
