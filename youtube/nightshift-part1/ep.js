// Night Shift Rules, Part 1: the list of rules, a quiet first night, the freezer knocks at 3 AM, someone inside the aisle 4 camera.
window.EP = {
  title: "NIGHT SHIFT RULES  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ff3b3b",
  ruleBeats: ["rule1", "rule2", "rule3"],
  captionY(name) { return this.ruleBeats.includes(name) || name === "hook" ? 0.84 : 0.64; },
  build() { ST.build(); },
  route() {
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "paper"); for (const b of this.ruleBeats) ev(at(b, 0.05), "click");
    ev(at("rule3", 0.6), "sting_small"); ev(at("quiet", 0.2), "flicker"); ev(at("quiet", 0.5), "tremolo");
    S.knocks = []; for (const base of [at("knock", 0.3), at("knock", 0.75)]) { ev(base, "knock"); for (let j = 0; j < 3; j++) S.knocks.push(base + j * 0.42); }
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); }
    ev(at("end", 0.1), "static"); ev(at("end", 0.35), "riser"); S.scareAt = at("end", 0.7); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring");
  },
  update(t, name, f) {
    let kick = 0; for (const k of S.knocks) { const d = t - k; if (d > 0 && d < 0.18) kick = 1 - d / 0.18; }
    S.lid.rotation.x = -0.06 * kick;
    S.woman.g.visible = name === "end"; ST.clock(3, name === "quiet" ? 0 : 3);
    const flick = name === "quiet" && Math.sin(t * 31) > 0.9 ? 0.2 : 1; S.l1.intensity = 2 * flick; S.strips.forEach(s => s.material.color.setScalar(flick));
    if (name === "end" || name === "rule1") ST.monitor(t);
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    const counter = V(4.0, 1.6, 4.2);
    if (name === "quiet") return { pos: counter, look: V(lerp(-2, 2, f), 1.3, -3), fov: 62 };
    if (name === "knock") return { pos: V(3.2, 1.6, 1.0), look: V(5.0, 0.8, -2.0), fov: lerp(60, 42, ease(f)) };
    if (name === "end") return { pos: V(3.7, 1.35, 3.6), look: V(4.3, 1.22, 3.0), fov: lerp(55, 30, ease(f)) };
    return { pos: counter, look: V(0, 1.2, -2), fov: 60 };
  },
  shake(name) { return name === "knock" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.45) ST.rules(t, 0, -1);
    if (this.ruleBeats.includes(name)) ST.rules(t, this.ruleBeats.indexOf(name) + 1, this.ruleBeats.indexOf(name));
    if (name === "knock") { let k2 = 0; for (const k of S.knocks) if (t > k && t < k + 0.1) k2 = 1; if (k2) tint("#000", 0.3); }
    if (name === "quiet") stamp("2:59 AM", t, at("quiet", 0.3), H * 0.24, "#ffffff", 100, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 71);
    if (name === "end" && t > S.scareAt + 0.6) { darkness(0.82); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking ? 1 : 0, grade: "#203038" });
  }
};
