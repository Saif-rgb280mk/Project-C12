// Closing Time, Part 5: total darkness, 9%; camera flash: every flash they're closer; I pull Leo out; the main doors are
// chained; Leo points up, the escalator to the roof is still running ("Go up. And don't stop."); my phone dies.
window.EP = {
  title: "CLOSING TIME  •  PART 5", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  build() { MA.build(); MA.cast(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dark"); ev(at("hook", 0.3), "heartbeat");
    for (let k = 0; k < 4; k++) ev(at("flash", 0.1 + k * 0.22), k === 3 ? "sting" : "click");
    ev(at("pull", 0.1), "steps"); ev(at("pull", 0.5), "breath"); ev(at("doors", 0.2), "knock"); ev(at("doors", 0.5), "sting_small");
    ev(at("roof", 0.1), "tremolo"); if (x[0]) ev(x[0].start - 0.1, "whoosh");
    ev(at("end", 0.15), "beep"); ev(at("end", 0.3), "lamp_off"); S.scareAt = at("end", 0.72); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    MA.lightsOut(name === "doors" || name === "roof" ? 0.35 : 0); S.staffL.forEach(l => l.intensity = 0); S.stepT.offset.y = -t * 0.6;
    const q = S.hallQ; q.forEach(m => m.g.visible = false);
    let fl = 0;
    if (name === "hook") fl = MA.strobe(t, 1.1) ? 6 : 0;
    if (name === "flash") { const k = Math.floor(f / 0.22), ph = (f - k * 0.22) / 0.22; fl = ph < 0.25 ? 7 : 0;
      for (let i = 0; i < 5; i++) MA.place(q[i], 90 + [-1.6, 1.4, -0.4, 1.9, -2.2][i], lerp(-16, -7.5, Math.min(1, k / 3)) - i * 1.4, Math.PI, k >= 2 ? "reach" : null); }
    if (name === "pull") { fl = 2.5; const L = S.leo; L.g.visible = true; L.pose("standing"); L.g.position.set(90.4, 0, lerp(-3.6, -1.6, ease(f))); L.g.rotation.y = 0; L.drawFace(0.2, true); L.legL.rotation.x = Math.sin(t * 5) * 0.25; }
    else S.leo.g.visible = name === "doors" || name === "roof";
    if (name === "doors") { fl = 3; const L = S.leo; L.pose("standing"); L.g.position.set(1.3, 0, 7.2); L.g.rotation.y = Math.PI - 0.3; L.drawFace(0.2, true); S.chain.rotation.z = Math.sin(t * 30) * 0.04 * (f > 0.2 && f < 0.6 ? 1 : 0); }
    if (name === "roof") { fl = 2; const L = S.leo; L.pose("standing"); L.g.position.set(1.0, 0, -36); L.g.rotation.y = Math.PI; L.armR.rotation.x = -2.6; L.drawFace(0.2, true);
      [[-4, -24], [4, -20], [-2, -16]].forEach(([x, z], i) => MA.place(q[i], x, z, Math.PI, "reach")); }
    if (name === "end") fl = f < 0.3 ? 2 : 0;
    S.flash.intensity = fl;
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(90, 1.6, -2), look: V(90, 1.4, -20), fov: 60 };
    if (name === "flash") return { pos: V(90, 1.6, -2), look: V(90, 1.3, -14), fov: 58 };
    if (name === "pull") return { pos: V(90, 1.6, 0.6), look: V(90.4, 1.3, -3), fov: 56 };
    if (name === "doors") return { pos: V(0, 1.6, 4), look: V(0, 1.4, 9.9), fov: lerp(60, 44, ease(f)) };
    if (name === "roof") return { pos: V(-1, 1.6, -30), look: V(0.5, 3.6, -44), fov: 62 };
    return { pos: V(0, 1.6, -38), look: V(0, 5, -46), fov: 60 };
  },
  shake(name) { return name === "pull" ? 0.006 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (!(name === "end" && f > 0.3)) MA.hud(name === "hook" ? 9 : name === "flash" ? 7 : name === "pull" ? 5 : name === "doors" ? 3 : 1, S.flash.intensity > 0);
    if (name === "hook" && f > 0.3) stamp("9%", t, at("hook", 0.32), H * 0.27, "#ff3030", 170, 0);
    if (name === "flash" && f > 0.66) stamp("CLOSER", t, at("flash", 0.67), H * 0.27, "#ff2a2a", 140, 0);
    if (name === "doors" && f > 0.4) stamp("CHAINED", t, at("doors", 0.42), H * 0.27, "#ffffff", 130, 0);
    if (name === "roof" && f > 0.3) stamp("THE ROOF", t, at("roof", 0.32), H * 0.27, "#ffd23f", 120, 0);
    if (name === "end" && f > 0.3) { darkness(1); if (f < 0.72) stamp("PHONE DIED", t, at("end", 0.32), H * 0.4, "#ff3030", 110, 0); }
    if (speaking) edgeGlow("rgba(255,106,160,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 149);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("FINAL PART", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 120, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a1a30" });
  }
};
