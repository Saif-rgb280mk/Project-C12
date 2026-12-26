// The Elevator Game, Part 2: I looked. No face. Pressed 1: it went up. Floor 10: red, empty, every door open. "Wrong floor."
window.EP = {
  title: "THE ELEVATOR GAME  •  PART 2", renderScale: 0.62, vignette: 0.6, highlight: "#ff4433",
  build() { EL.build(); S.wom = EL.woman(); EL.floor("hall13"); S.redL = new THREE.PointLight("#ff2a1a", 0, 14, 1.2); S.redL.position.set(0, 2.1, 4.5); scene.add(S.redL); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "heartbeat"); ev(at("face", 0.1), "sting"); ev(at("face", 0.12), "tremolo");
    ev(at("down", 0.1), "click"); for (let i = 0; i < 4; i++) ev(at("down", 0.3 + i * 0.16), "beep");
    ev(at("ten", 0.05), "ding"); ev(at("ten", 0.12), "doors"); ev(at("ten", 0.3), "shepard"); ev(at("doors", 0.2), "dread");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    let disp = "5"; if (name === "down") disp = String(Math.min(9, 5 + Math.floor(f * 5))); if (name === "ten" || name === "doors" || name === "end") disp = "10";
    EL.display(disp); EL.buttons(name === "down" ? 1 : 0);
    EL.doors(name === "ten" ? ease((f - 0.12) / 0.4) : name === "doors" || name === "end" ? 1 : 0);
    const w = S.wom; w.g.visible = true; w.pose("standing"); w.g.position.set(-0.3, 0, 0.25); w.g.rotation.y = name === "hook" || name === "face" ? -2.4 : 0;
    w.head.rotation.z = name === "face" ? 0.25 * ease(f) : 0;
    S.redL.intensity = name === "ten" || name === "doors" || name === "end" ? 6 : 0; S.light.color.set(name === "ten" || name === "doors" || name === "end" ? "#ff5a4a" : "#dfe8ff");
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0.45, 1.6, -0.45), look: V(lerp(0.6, -0.3, ease(f)), lerp(1.0, 1.75, ease(f)), lerp(-0.2, 0.25, ease(f))), fov: 58 };
    if (name === "face") return { pos: V(0.1, 1.72, -0.25), look: V(-0.3, 1.74, 0.25), fov: lerp(40, 22, ease(f)) };
    if (name === "down") return { pos: V(0.35, 1.45, 0.25), look: V(0.8, 1.15, 0.55), fov: 44 };
    if (name === "ten") return { pos: V(0.3, 1.6, -0.5), look: V(0, 2.1, 0.8), fov: lerp(50, 60, ease(f)) };
    return { pos: V(0.2, 1.6, lerp(0.0, 0.5, ease(f))), look: V(0, 1.35, 8), fov: 60 };
  },
  shake(name) { return name === "face" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("I LOOKED", t, at("hook", 0.3), H * 0.24, "#ff2a2a", 120, -0.03);
    if (name === "face" && f > 0.1) { tint("#ff0000", 0.08 + 0.06 * Math.sin(t * 20)); stamp("NO FACE", t, at("face", 0.12), H * 0.24, "#ffffff", 130, 0); }
    if (name === "down" && f > 0.3) stamp("\u25B2 UP", t, at("down", 0.32), H * 0.24, "#ff2a2a", 120, 0);
    if (name === "ten" && f > 0.3) stamp("FLOOR 10", t, at("ten", 0.3), H * 0.24, "#ff2a2a", 110, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 101);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ff4433", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "face" && f > 0.1 && f < 0.2) ? 1 : 0, grade: "#3a1010" });
  }
};
