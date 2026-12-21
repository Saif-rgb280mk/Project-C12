// The Elevator Game, Part 3 (final): floor 10 is not our world. The way back: press them again. The lobby. Relief.
// Then the mirror: she is standing right behind me. "You forgot floor five."
window.EP = {
  title: "THE ELEVATOR GAME  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.6, highlight: "#ff4433",
  captionY(name) { return name === "rule3" ? 0.86 : 0.64; },
  build() { EL.build(); S.wom = EL.woman(); S.wom.g.traverse(o => o.layers.set(1)); S.redL = new THREE.PointLight("#ff2a1a", 0, 14, 1.2); S.redL.position.set(0, 2.1, 4.5); scene.add(S.redL); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "shepard"); ev(at("rule3", 0.1), "paper");
    S.seq = [4, 2, 6, 2, 10]; S.seq.forEach((n, i) => ev(at("order", 0.08 + i * 0.17), "ding")); ev(at("order", 0.1), "heartbeat");
    ev(at("lobby", 0.05), "ding"); ev(at("lobby", 0.1), "doors"); ev(at("mirror", 0.4), "sting"); ev(at("mirror", 0.45), "tremolo");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.15; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    let disp = "10"; if (name === "order") { const k = Math.min(4, Math.floor(Math.max(0, f - 0.08) / 0.17)); disp = String(S.seq[k]); } if (name === "lobby" || name === "mirror" || name === "end") disp = "1";
    EL.display(disp); EL.buttons(name === "order" ? Number(disp) : 0);
    EL.floor(name === "hook" ? "hall13" : "lobby"); EL.doors(name === "hook" ? 1 : name === "lobby" ? ease((f - 0.1) / 0.4) : 0);
    S.redL.intensity = name === "hook" ? 6 : 0; S.light.color.set(name === "hook" || name === "rule3" || name === "order" ? "#ff5a4a" : "#fff4e0");
    const mir = name === "mirror" || name === "end";
    const camPos = V(0.15, 1.6, 0.35); if (mir) EL.placeMe(camPos, V(0.15, 1.5, -0.8)); else S.me.g.visible = false;
    const w = S.wom; w.g.visible = mir && (name === "end" || f > 0.4); if (w.g.visible) { w.pose("standing"); w.g.position.set(-0.25, 0, 0.62); w.g.rotation.y = 0; w.head.rotation.z = name === "end" ? 0.3 * ease(f) : 0; }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0.2, 1.6, 0.4), look: V(0, 1.35, 8), fov: 58 };
    if (name === "order") return { pos: V(0, 1.6, -0.3), look: V(0, 2.25, 0.8), fov: 44 };
    if (name === "lobby") return { pos: V(0.1, 1.6, -0.3), look: V(0, 1.5, 6), fov: 60 };
    if (name === "mirror" || name === "end") return { pos: V(0.15, 1.6, 0.35), look: V(0.05, 1.55, -0.8), fov: name === "end" ? lerp(46, 30, ease(f)) : 50 };
    return { pos: V(0.2, 1.6, 0.4), look: V(0, 1.4, 6), fov: 58 };
  },
  shake(name) { return name === "order" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("NOT OUR WORLD", t, at("hook", 0.3), H * 0.24, "#ff2a2a", 96, -0.03);
    if (name === "rule3") EL.rules(t, 4, 3, ["1. Be alone. Midnight.", "2. Press 4, 2, 6, 2, 10.", "3. Never look at her.", "4. To get back: press them all again."]);
    if (name === "order") { const k = Math.min(4, Math.floor(Math.max(0, f - 0.08) / 0.17)); stamp(String(S.seq[k]), t, at("order", 0.08 + k * 0.17), H * 0.24, "#ff4433", 160, 0); }
    if (name === "lobby" && f > 0.4) stamp("SAFE?", t, at("lobby", 0.45), H * 0.24, "#ffffff", 120, 0);
    if (name === "mirror" && f > 0.4) stamp("BEHIND ME", t, at("mirror", 0.42), H * 0.24, "#ff2a2a", 110, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 103);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("WOULD YOU PLAY?", t, S.scareAt + 0.7, H * 0.3, "#ff4433", 90, 0); }
    HW.post(t, { glitch: speaking ? 0.8 : 0, grade: "#2a1a1a" });
  }
};
