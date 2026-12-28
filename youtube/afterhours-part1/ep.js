// After Hours, Part 1: asleep in class, wake at 3 AM, locked in, no signal, the speaker: "Will the student in room thirteen
// please stay in your seat." Every locker open. Someone walking toward me... wearing my uniform.
window.EP = {
  title: "AFTER HOURS  •  PART 1", renderScale: 0.62, vignette: 0.6, highlight: "#ff4a4a",
  build() { SC.build({ night: true }); SC.flashlight(); S.walker = SC.student({ shirt: "#e8e8ea" }); S.walker.g.visible = false; S.walker.g.scale.setScalar(1.0); },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.0), "dark"); ev(at("hook", 0.35), "sting_small"); ev(at("dark", 0.2), "unlock"); ev(at("dark", 0.5), "beep");
    ev(at("intercom", 0.2), "click"); ev(at("intercom", 0.25), "static"); if (x[0]) ev(x[0].end + 0.1, "dread");
    ev(at("hall", 0.1), "creak"); ev(at("hall", 0.4), "sting_small"); ev(at("walker", 0.1), "steps"); ev(at("walker", 0.5), "heartbeat");
    ev(at("end", 0.2), "sting"); ev(at("end", 0.55), "boom");
  },
  update(t, name, f) {
    SC.clock(3, name === "hook" ? 0 : 4);
    const hall = name === "hall" || name === "walker" || name === "end";
    for (const n in S.lockers) S.lockers[n].rotation.y = hall ? -1.3 - rnd(Number(n)) * 0.4 : 0;
    S.flash.intensity = hall || name === "dark" ? 3.2 : 0;
    const w = S.walker; w.g.visible = name === "walker" || name === "end";
    if (w.g.visible) { const k = name === "walker" ? f : 1 + f * 0.3; w.pose("standing"); w.g.position.set(0.1, 0, lerp(-26, -15, Math.min(1.3, k) / 1.3)); w.g.rotation.y = Math.PI; w.legL.rotation.x = Math.sin(t * 3) * 0.3; w.legR.rotation.x = -Math.sin(t * 3) * 0.3; w.drawFace(0, false); w.head.rotation.x = 0.35; }
    return V(0, 1, -5);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(4.35, lerp(0.95, 1.3, ease(f * 2)), -2.6), look: V(1.82, 2.4, -4.5), fov: lerp(50, 30, ease(f)) };
    if (name === "dark") return { pos: V(3.0, 1.6, -1.5), look: V(1.8, 1.3, -2.9), fov: 60 };
    if (name === "intercom") return { pos: V(3.2, 1.6, -0.9), look: V(1.86, 2.55, -0.6), fov: lerp(55, 30, ease(f)) };
    if (name === "hall") return { pos: V(0.3, 1.6, lerp(-3, -8, f)), look: V(lerp(-1.3, 0, ease(f)), 1.3, lerp(-6, -20, f)), fov: 60 };
    return { pos: V(0.2, 1.6, -8.5), look: V(0.1, 1.4, -20), fov: name === "end" ? lerp(55, 34, ease(f)) : 55 };
  },
  shake(name) { return name === "walker" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.3) stamp("3:00 AM", t, at("hook", 0.35), H * 0.24, "#ff4a4a", 130, -0.03);
    if (name === "dark") SC.noSignal(ease((f - 0.45) * 5));
    if (name === "hall" && f > 0.4) stamp("ALL OPEN", t, at("hall", 0.42), H * 0.24, "#ffffff", 110, 0);
    if (name === "end" && f > 0.2) stamp("MY UNIFORM", t, at("end", 0.22), H * 0.24, "#ff2a2a", 110, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.7)", 0.5);
    if (name === "end" && f > 0.55) { darkness(Math.min(0.88, (f - 0.55) * 4)); stamp("PART 2", t, at("end", 0.58), H * 0.3, "#ff4a4a", 130, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 176);
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#1a2030" });
  }
};
