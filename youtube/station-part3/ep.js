// Station Zero, Part 3 (final): lap 8, everything checks out, the walker is wearing my clothes and has my face,
// "You're the anomaly now.", the exit door, and a platform full of people with my face. "How many did you spot?"
window.EP = {
  title: "STATION ZERO  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() { SZ.build(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.02), "dread"); ev(at("hook", 0.4), "ding"); ev(at("check", 0.1), "steps");
    ev(at("walker", 0.1), "steps"); ev(at("walker", 0.6), "sting_small"); ev(at("face", 0.15), "sting"); ev(at("face", 0.2), "heartbeat");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    ev(at("exit", 0.05), "steps"); ev(at("exit", 0.5), "riser"); ev(at("exit", 0.8), "unlock"); ev(at("exit", 0.85), "whoosh");
    ev(at("outside", 0.35), "tremolo"); ev(at("outside", 0.45), "sting"); ev(at("end", 0.1), "boom");
  },
  update(t, name, f) {
    S.train.position.z = -60; SZ.flicker(t, 0.3);
    SZ.number(8); SZ.exitSign(name === "exit" ? "EXIT 0  \u2192  HERE" : "\u2192  EXIT 0  (NOT HERE)", name === "exit" ? "#22dd55" : "#22dd55");
    S.exitDoor.visible = name === "exit"; S.exitDoor.rotation.y = name === "exit" ? -ease((f - 0.78) / 0.15) * 1.6 : 0; S.exitGlow.visible = name === "exit" && f > 0.78;
    // the walker with my clothes and my face
    const me = S.me;
    if (name === "walker") { SZ.walk(me, 0.8, -17, -9, f, t); me.head.rotation.x = lerp(0.4, 0, ease((f - 0.5) * 2)); me.drawFace(0, f > 0.6); }
    else if (name === "face") { me.g.visible = true; me.pose("standing"); me.g.position.set(0.8, 0, -9); me.g.rotation.y = Math.PI; me.drawFace(0.25 + 0.5 * ease(f), true); me.head.rotation.z = -0.1 * ease(f); }
    else me.g.visible = false;
    // the platform crowd turns around
    const out = name === "outside" || name === "end";
    S.crowd.forEach((p, i) => { p.g.visible = out; const turn = name === "end" ? 1 : ease((f - 0.3 - i * 0.015) / 0.2); p.g.rotation.y = lerp(0, Math.PI, turn); p.drawFace(turn > 0.5 ? 0.6 : 0, turn > 0.5); });
    return V(0, 1, -8);
  },
  shot(name, f, t) {
    const bob = Math.sin(t * 7) * 0.025;
    if (name === "hook") return { pos: V(0, 1.65, 0.6), look: V(1.585, 1.9, -1.6), fov: lerp(55, 38, ease(f)) };
    if (name === "check") { const yaw = Math.sin(f * Math.PI * 2) * 1.0; return { pos: V(0, 1.6 + bob, lerp(0.5, -5, f)), look: V(Math.sin(yaw) * 5, f > 0.8 ? 2.6 : 1.5, lerp(0.5, -5, f) - Math.cos(yaw) * 5), fov: 62 }; }
    if (name === "walker") return { pos: V(-0.3, 1.6 + bob, lerp(-5, -7, f)), look: V(0.7, 1.6, -12), fov: lerp(60, 44, ease(f)) };
    if (name === "face") return { pos: V(0.55, 1.75, -7.6), look: V(0.8, 1.74, -9), fov: lerp(32, 20, ease(f)) };
    if (name === "exit") return { pos: V(lerp(-0.2, -0.1, f), 1.6 + Math.sin(t * 13) * 0.05, lerp(-9, -20.6, ease(Math.min(1, f / 0.8)))), look: V(-0.1, 1.4, -22.5), fov: lerp(64, 50, f) };
    return { pos: V(40, 1.65, 1.5), look: V(40.2, 1.5, -5), fov: name === "end" ? 40 : lerp(56, 42, ease(f)) };
  },
  shake(name) { return name === "exit" ? 0.006 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name !== "outside" && name !== "end") SZ.hud(8);
    if (name === "hook") stamp("LAP 8", t, at("hook", 0.4), H * 0.24, "#ffd23f", 120, -0.03);
    if (name === "check") stamp("ALL NORMAL?", t, at("check", 0.3), H * 0.24, "#ffffff", 90, 0);
    if (name === "exit" && f > 0.82) tint("#fff", (f - 0.82) / 0.18);
    if (name === "outside" && f < 0.15) tint("#fff", 1 - f / 0.15);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 97);
    if (name === "end") { darkness(Math.min(0.78, f * 2)); stamp("5 STRANGE THINGS", t, at("end", 0.12), H * 0.25, "#ffd23f", 92, 0); if (f > 0.35) stamp("HOW MANY DID YOU SPOT?", t, at("end", 0.4), H * 0.32, "#ffffff", 62, 0); }
    HW.post(t, { glitch: speaking || (name === "outside" && f > 0.43 && f < 0.5) ? 1 : 0, grade: "#1c2430" });
  }
};
