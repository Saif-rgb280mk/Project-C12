// NOVA, Part 3 (final): unplugged but still talking, the power goes out, blue then red, "She says you can stop pretending
// to sleep.", the flashlight under the bed... "Found you." "Nova was never talking to me. Would you look?"
window.EP = {
  title: "NOVA  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.6, highlight: "#5b8cff",
  build() { NV.build(); S.cable.visible = true; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.02), "dread"); ev(at("hook", 0.3), "static");
    ev(at("power", 0.3), "lamp_off"); ev(at("power", 0.32), "dark");
    ev(at("ring", 0.1), "ding"); ev(at("ring", 0.5), "sting_small"); ev(at("ring", 0.55), "tremolo");
    if (x[0]) ev(x[0].start - 0.1, "static");
    ev(at("look", 0.1), "creak"); ev(at("look", 0.5), "heartbeat"); ev(at("look", 0.72), "sting");
    if (x[1]) { ev(x[1].start, "whisper"); S.scareAt = x[1].end + 0.05; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    ev(at("end", 0.4), "boom");
  },
  update(t, name, f) {
    const x = TL.extras || [], talking = x.some(e => t >= e.start && t < e.end);
    const powered = name === "hook" || (name === "power" && f < 0.3);
    S.lamp.intensity = powered ? 1.4 : 0; S.moon.intensity = powered ? 1.0 : 1.4; HW.setClock(powered ? "3:13" : "");
    const red = (name === "ring" && f > 0.5) || name === "tired" || name === "look" || name === "end";
    NV.ring(red ? "#ff2020" : "#3a7bff", name === "power" && f > 0.3 ? 0 : 1, t, talking);
    S.flash.intensity = name === "look" || name === "end" ? 3.2 : 0;
    const lk = name === "look" ? f : name === "end" ? 1 : 0;
    S.under.visible = lk > 0.45; S.underFace.visible = lk > 0.72; S.underHand.visible = lk > 0.6;
    S.underHand.position.x = -0.3 - 0.25 * ease((lk - 0.6) / 0.3);
    S.underEyes.forEach(e => e.visible = !S.underFace.visible);
    return V(0, 1, -1);
  },
  shot(name, f, t) {
    const spk = V(-1.68, 0.88, -0.25), bed = V(1.0, 0.95, -1.7);
    if (name === "hook") return { pos: V(-1.15, 1.1, -0.65), look: V(-1.6, 0.82, -0.12), fov: lerp(46, 32, ease(f)) };
    if (name === "power") return { pos: V(-0.2, 1.5, 0.6), look: V(-1.0, 0.9, -1.2), fov: 60 };
    if (name === "ring") return { pos: bed, look: spk, fov: lerp(44, 28, ease(f)) };
    if (name === "tired") return { pos: bed, look: spk, fov: lerp(28, 18, ease(f)) };
    if (name === "look") { const k = ease(Math.min(1, f / 0.45)); return { pos: V(lerp(0.2, -0.45, k), lerp(0.95, 0.3, k), lerp(-1.0, -1.05, k)), look: V(lerp(-1, 0.6, k), lerp(0.6, 0.12, k), lerp(-0.4, -1.28, k)), fov: lerp(60, f > 0.72 ? 26 : 38, ease((f - 0.4) / 0.5)) }; }
    return { pos: V(-0.45, 0.3, -1.05), look: V(0.6, 0.12, -1.28), fov: 26 };
  },
  shake(name) { return name === "look" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("UNPLUGGED", t, at("hook", 0.3), H * 0.24, "#ff2a2a", 110, -0.03);
    if (name === "power" && f > 0.3) darkness(0.35);
    if (speaking) edgeGlow(name === "look" ? "rgba(200,0,10,0.9)" : "rgba(255,30,30,0.8)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 83);
    if (name === "end" && f > 0.3) { darkness(Math.min(0.82, (f - 0.3) * 2)); stamp("WOULD YOU LOOK?", t, at("end", 0.4), H * 0.3, "#ff2a2a", 100, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#2a0a14" });
  }
};
