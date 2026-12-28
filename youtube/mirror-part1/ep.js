// The $1 Mirror, Part 1: ordering it, the tiny box, the note, hanging it, 3:03 AM, the reflection sits up and speaks.
window.EP = {
  title: "THE $1 MIRROR  •  PART 1", renderScale: 0.62, vignette: 0.8, highlight: "#ff3b3b",
  build() {
    HW.build();
    S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0.62, -1.3); S.me.pose("bed", 0);
  },
  route() {
    ev(at("hook", 0.08), "click"); ev(at("hook", 0.7), "click"); ev(at("hook", 0.72), "sting_small");
    ev(at("box", 0.1), "box"); ev(at("note", 0.05), "paper"); ev(at("note", 0.45), "riser_short");
    ev(at("hang", 0.15), "thud"); ev(at("night", 0.02), "lamp_off"); ev(at("night", 0.5), "sting_small");
    ev(at("look", 0.1), "creak"); ev(at("reflect", 0.0), "riser"); ev(at("reflect", 0.35), "sting");
    ev(at("turn", 0.3), "heartbeat"); ev(at("turn", 0.85), "riser");
    const x = TL.extras && TL.extras[0]; if (x) { ev(x.start - 0.05, "sting"); ev(x.start, "whisper"); S.scareAt = x.end + 0.05; ev(S.scareAt, "scare"); }
    ev(at("end", 0.0), "dark"); ev(at("end", 0.9), "boom");
  },
  update(t, name, f) {
    // lights per scene
    const night = after(t, "night");
    S.lamp.intensity = night ? 0 : 4.5; S.moon.intensity = night ? 5 : 2;
    S.phone.visible = name === "hook"; S.phoneLight.intensity = name === "hook" ? 0.9 : 0;
    if (name === "hook") HW.screen("product", { bought: f > 0.7 });
    // box + note
    const open = after(t, "note") ? ease(local(t, "note") * 3) : 0;
    S.flapA.rotation.x = -2.2 * open; S.flapB.rotation.x = 2.2 * open;
    S.box.visible = !after(t, "hang"); S.note.visible = name === "note"; S.note.position.y = 0.79 + 0.12 * ease(local(t, "note") * 2);
    // reflection of "me": standing in front of the mirror while hanging it, then in bed
    const inBed = after(t, "night");
    if (!inBed) { S.me.g.visible = name === "hang"; S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0, 0.7); S.me.pose("standing"); S.me.drawFace(0, false); }
    else {
      S.me.g.visible = true; S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0.62, -1.3);
      const sit = after(t, "reflect") ? ease(local(t, "reflect") * 1.6) : 0; S.me.pose("bed", sit);
      const tf = after(t, "turn") ? 1 : 0, look = after(t, "turn") ? ease(local(t, "turn") * 1.5) : 0;
      S.me.head.rotation.z = Math.sin(t * 1.3) * 0.05 * sit; S.me.head.rotation.x = -0.15 * look;
      S.me.drawFace(after(t, "turn") ? Math.min(1, local(t, "turn") * 1.4) : 0, after(t, "turn"));
      if (after(t, "end")) S.me.g.visible = false;
    }
    HW.setClock("3:03", name === "night" && Math.floor(t * 2) % 2 === 1);
    return V(1, 1, 0);
  },
  shot(name, f, t) {
    const bedEye = V(1.0, 0.82, -2.02), mirror = V(1.0, 1.35, 2.47);
    switch (name) {
      case "hook": return { pos: V(0.4, 1.0, -0.2), look: V(0.4, 0.85, -0.9), fov: 50 };
      case "box": return { pos: V(lerp(0.3, 0.55, f), lerp(1.5, 1.35, f), -0.05), look: V(1.05, 0.68, -0.6), fov: 50 };
      case "note": return { pos: V(1.05, lerp(1.45, 1.35, f), -0.2), look: V(1.05, 0.85, -0.6), fov: 46 };
      case "hang": return { pos: V(1.0, 1.6, lerp(0.3, 0.7, f)), look: V(1.0, 1.4, 2.47), fov: 55 };
      case "night": return { pos: bedEye, look: f < 0.45 ? V(1.0, 2.6, -1.4) : V(-0.05, 0.55, -2.1), fov: 55 };
      case "look": return { pos: bedEye, look: mirror, fov: 55 };
      case "reflect": return { pos: bedEye, look: mirror.clone().add(V(0, -0.3, 0)), fov: lerp(40, 11, ease(f * 1.3)) };
      case "turn": return { pos: bedEye, look: mirror.clone().add(V(0, -0.2, 0)), fov: lerp(11, 7, ease(f)) };
      case "end": return { pos: bedEye, look: mirror, fov: 40, snap: true };
    }
  },
  shake(name, f) { return name === "reflect" ? 0.002 + 0.004 * f : name === "turn" ? 0.006 : name === "hook" || name === "box" || name === "note" ? 0.0025 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras && TL.extras[0], speaking = x && t >= x.start && t < x.end;
    if (name === "night") stamp("3:03 AM", t, at("night", 0.5), H * 0.25, "#ff2a1a", 130, 0);
    if (name === "hook") stamp("$1.00", t, at("hook", 0.72), H * 0.25, "#ff6a00", 140, -0.05);
    if (name === "reflect" || name === "turn") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 3);
    if (name === "end") { darkness(0.82); stamp("PART 2", t, at("end", 0.35), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: (name === "reflect" && Math.abs(f - 0.35) < 0.05) || speaking ? 1 : 0 });
  }
};
