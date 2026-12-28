// Floor 13, Part 4: back to floor 13, the other me, we switch places, it lives my life, I'm left on floor 13.
window.EP = {
  title: "FLOOR 13  •  PART 4 (FINAL)", renderScale: 0.62, vignette: 0.75, highlight: "#ff3b3b",
  build() { EL.build(); },
  route() {
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.4), "sting_small"); ev(at("why", 0.2), "tremolo");
    ev(at("ride", 0.1), "shepard"); ev(at("thirteen", 0.05), "ding"); ev(at("thirteen", 0.1), "doors"); ev(at("thirteen", 0.6), "sting");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("walk", 0.1), "steps"); ev(at("swap", 0.1), "riser"); ev(at("swap", 0.85), "doors"); ev(at("swap", 0.95), "boom");
    ev(at("life", 0.1), "buzz"); ev(at("end", 0.0), "dread"); ev(at("end", 0.7), "breath");
  },
  update(t, name, f) {
    EL.floor("hall13");
    // doors: open from "thirteen" until they close at the end of "swap"
    let doors = 0;
    if (name === "hook") doors = 1; else if (after(t, "thirteen", 0.1) && !after(t, "swap", 0.85)) doors = ease((t - at("thirteen", 0.1)) / 0.8); else if (name === "swap") doors = 1 - ease((f - 0.85) / 0.15);
    EL.doors(clamp(doors, 0, 1));
    EL.display(name === "ride" ? String(Math.min(13, 1 + Math.floor(f * 14))) : "13"); EL.buttons(null);
    S.light.intensity = (name === "ride" && Math.sin(t * 33) > 0.8) ? 0.3 : after(t, "life") ? 0 : 3.0;
    // the other me: in the hallway, then walks into the elevator
    const o = S.other; o.g.visible = after(t, "thirteen") && !after(t, "life"); o.pose("standing"); o.g.rotation.y = 0; o.drawFace(after(t, "other") ? 1 : 0.35, after(t, "other"));
    let oz = 3.0; if (name === "walk") oz = lerp(3.0, 1.6, ease(f)); else if (name === "swap") oz = lerp(1.6, 0.05, ease(f * 1.4)); else if (after(t, "swap")) oz = 0.05;
    o.g.position.set(name === "swap" ? lerp(0, -0.25, Math.min(1, f * 2)) * (1 - Math.max(0, f - 0.6) * 2.5) : 0, 0, oz); if (name === "walk" || (name === "swap" && f < 0.7)) { o.legL.rotation.x = Math.sin(t * 7) * 0.4; o.legR.rotation.x = -Math.sin(t * 7) * 0.4; }
    if (name === "swap") o.g.rotation.y = f > 0.65 ? Math.PI : 0;  // inside, it turns to face us as the doors close
    // reflection lag in "why"
    const pos = V(0, 1.6, 0.05);
    if (name === "why") { const yaw = Math.sin((t - 1.0) * 1.6) * 0.5; EL.placeMe(pos, V(0, 1.4, -0.8)); S.me.g.rotation.y = Math.PI + yaw; }
    else EL.placeMe(pos, V(0, 1.5, 0.8));
    S.me.g.visible = !after(t, "swap");
    return V(0, 1, 1);
  },
  shot(name, f, t) {
    const pos = V(0, 1.6, 0.05);
    switch (name) {
      case "hook": return { pos: pos, look: V(0, 1.4, 5), fov: lerp(60, 48, f) };
      case "why": { const yaw = Math.sin(t * 1.6) * 0.5; return { pos: pos, look: V(Math.sin(yaw), 1.45, -Math.cos(yaw) + 0.05), fov: 55 }; }
      case "ride": return { pos: V(0, 1.65, 0.2), look: V(0, 2.25, 0.8), fov: 42 };
      case "thirteen": return { pos: pos, look: V(0, 1.5, 4), fov: 60 };
      case "other": return { pos: pos, look: V(0, 1.72, 3.0), fov: lerp(50, 18, ease(f)) };
      case "walk": return { pos: pos, look: V(0, 1.6, 2), fov: 55 };
      case "swap": return { pos: V(lerp(0, 0.38, Math.min(1, f * 3)) * (1 - Math.max(0, f - 0.5) * 2), 1.6, lerp(0.05, 2.4, ease(f * 1.6))), look: V(0, 1.5, -0.8), fov: 58 };
      case "life": return { pos: V(0, 1.6, 2.4), look: V(0, 1.6, 0.8), fov: 58 };
      case "end": return { pos: V(0, 1.6, lerp(2.4, 1.5, ease(f))), look: V(0, 1.7, 0.8), fov: 55 };
    }
  },
  shake(name, f) { return name === "swap" ? 0.006 : name === "end" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("FINAL PART", t, at("hook", 0.4), H * 0.24, "#ff2a1a", 120, -0.04);
    if (name === "other") edgeGlow("rgba(0,0,0,1)", 0.5);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 27);
    if (name === "life") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (name === "end") { edgeGlow("rgba(150,0,0,0.9)", 0.5); stamp("LET ME IN", t, at("end", 0.7), H * 0.26, "#ff2a2a", 120, 0); }
    HW.post(t, { glitch: speaking || (name === "swap" && f > 0.85) ? 1 : 0, grade: "#3a2020" });
  }
};
