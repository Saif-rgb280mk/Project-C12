// NOVA, Part 1: the new smart speaker, setup, 3 AM the ring turns on by itself, "Someone else is breathing in your room.",
// checking the closet and the hall, then "Not there. Look down." and eyes under the bed.
window.EP = {
  title: "NOVA  •  PART 1", renderScale: 0.62, vignette: 0.6, highlight: "#5b8cff",
  captionY(name) { return name === "setup" ? 0.8 : 0.64; },
  build() { NV.build(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "ding"); ev(at("setup", 0.2), "click"); ev(at("setup", 0.5), "click");
    ev(at("night", 0.0), "dark"); ev(at("night", 0.42), "ding"); ev(at("night", 0.45), "dread");
    if (x[0]) { ev(x[0].start - 0.1, "static"); ev(x[0].end, "sting_small"); }
    ev(at("alone", 0.1), "steps"); ev(at("alone", 0.35), "creak");
    if (x[1]) { ev(x[1].start - 0.1, "static"); S.lookAt = x[1].end + 0.1; ev(S.lookAt, "riser_short"); ev(S.lookAt + 0.5, "sting"); S.scareAt = S.lookAt + 1.0; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    const x = TL.extras || [], talking = x.some(e => t >= e.start && t < e.end);
    const day = name === "hook" || name === "setup";
    S.lamp.intensity = day ? 1.6 : 0; S.moon.intensity = day ? 0.8 : 2.0;
    HW.setClock(day ? "8:41" : "3:00");
    const on = day || !(name === "night" && f < 0.42);
    NV.ring(day ? "#3a7bff" : "#3a7bff", on ? 1 : 0, t, talking);
    S.flash.intensity = name === "alone" ? 3.0 : 0;
    const look = S.lookAt && t > S.lookAt; S.under.visible = look; S.underFace.visible = false;
    return V(0, 1, -1);
  },
  shot(name, f, t) {
    const spk = V(-1.68, 0.88, -0.25), bed = V(1.0, 0.95, -1.7);
    if (name === "hook") return { pos: V(-1.15, 1.1, -0.75), look: spk, fov: lerp(44, 30, ease(f)) };
    if (name === "setup") return { pos: V(-0.8, 1.3, -0.9), look: spk, fov: 50 };
    if (name === "night") return f < 0.38 ? { pos: bed, look: V(-0.05, 0.56, -2.11), fov: lerp(50, 34, ease(f / 0.38)) } : { pos: bed, look: V(lerp(-0.05, -1.68, ease((f - 0.38) / 0.25)), lerp(0.56, 0.88, ease((f - 0.38) / 0.25)), lerp(-2.11, -0.25, ease((f - 0.38) / 0.25))), fov: 40 };
    if (name === "ask") return { pos: bed, look: spk, fov: lerp(30, 13, ease(f)) };
    if (name === "alone") { const k = ease(f); return { pos: V(0.2, 1.6, 0.3), look: k < 0.5 ? V(1.98, 1.1, 1.7) : V(-1.2, 1.1, 2.6), fov: 60 }; }
    if (S.lookAt && t > S.lookAt) return { pos: V(-0.45, 0.32, -1.05), look: V(0.6, 0.12, -1.28), fov: lerp(55, 32, ease((t - S.lookAt) / 0.9)) };
    return { pos: bed, look: spk, fov: 15 };
  },
  shake(name) { return name === "alone" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "setup") { tint("#000", 0.45); NV.app(t, "setup", { k: ease(f * 1.4), alpha: ease(f * 5) }); }
    if (name === "night" && f > 0.42) stamp("3:00 AM", t, at("night", 0.44), H * 0.24, "#5b8cff", 110, -0.03);
    if (speaking) edgeGlow("rgba(40,90,255,0.9)", 0.5);
    if (S.lookAt && t > S.lookAt && t < S.lookAt + 0.9) stamp("LOOK DOWN", t, S.lookAt + 0.05, H * 0.24, "#ff2a2a", 110, 0);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 77);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.82); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#5b8cff", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#14204a" });
  }
};
