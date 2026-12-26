// Night Shift Rules, Part 2: the woman on camera, the empty aisle, the customer with no reflection, "and your name".
window.EP = {
  title: "NIGHT SHIFT RULES  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ff3b3b",
  build() { ST.build(); },
  route() {
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.4), "static"); ev(at("cam", 0.3), "sting_small"); ev(at("cam", 0.5), "heartbeat");
    ev(at("empty", 0.1), "dread"); ev(at("bell", 0.15), "ding"); ev(at("bell", 0.3), "steps"); ev(at("glass", 0.4), "sting");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.5), "boom");
  },
  update(t, name, f) {
    S.woman.g.visible = true;   // she is on layer 1: only the monitor sees her
    S.woman.g.rotation.y = name === "cam" && f > 0.8 ? -Math.PI / 2 + 0.6 : -Math.PI / 2;
    if (name === "hook" || name === "cam") ST.monitor(t);
    // the customer walks in through the door and to the counter
    const c = S.customer, inStore = after(t, "bell", 0.15) && !after(t, "end");
    c.g.visible = inStore; c.pose("standing");
    const k = name === "bell" ? ease((f - 0.15) / 0.85) : 1; c.g.position.set(lerp(-1.0, 2.9, k), 0, lerp(6.0, 2.35, k)); c.g.rotation.y = name === "counter" ? Math.PI : Math.atan2(-(2.9 + 1.0), -(2.35 - 6.0));
    c.drawFace(name === "counter" ? 0.9 : 0.2, true);
    if (name === "bell" && f < 0.95) { c.legL.rotation.x = Math.sin(t * 7) * 0.4; c.legR.rotation.x = -Math.sin(t * 7) * 0.4; }
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "cam") return { pos: V(3.7, 1.35, 3.6), look: V(4.3, 1.22, 3.0), fov: name === "cam" ? lerp(32, 18, ease(f)) : lerp(55, 32, ease(f)) };
    if (name === "empty") return { pos: V(1.8, 1.6, 2.6), look: V(1.8, 1.3, -4), fov: 60 };
    if (name === "bell") return { pos: V(4.0, 1.6, 4.0), look: V(lerp(-1, 2.5, ease(f)), 1.5, 5), fov: 62 };
    if (name === "glass") return { pos: V(2.2, 1.6, 3.4), look: V(-0.6, 1.4, 5.0), fov: 58 };
    if (name === "counter") return { pos: V(3.0, 1.65, 4.0), look: V(2.9, 1.7, 2.35), fov: lerp(55, 32, ease(f)) };
    return { pos: V(4.0, 1.6, 4.2), look: V(0, 1.3, -2), fov: 60 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("RULE 1: BROKEN", t, at("hook", 0.4), H * 0.24, "#ff2a2a", 96, -0.03);
    if (name === "glass") stamp("NO REFLECTION", t, at("glass", 0.45), H * 0.24, "#ffffff", 96, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 73);
    if (name === "end" && f > 0.4) { darkness(Math.min(0.85, (f - 0.4) * 2)); stamp("PART 3", t, at("end", 0.5), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "cam" && f > 0.78 && f < 0.85) ? 1 : 0, grade: "#203038" });
  }
};
