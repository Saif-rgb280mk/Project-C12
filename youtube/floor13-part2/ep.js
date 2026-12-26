// Floor 13, Part 2: don't turn around, breathing, the display counts past the top floor, floor 20 and the people in the doorways.
window.EP = {
  title: "FLOOR 13  •  PART 2", renderScale: 0.62, vignette: 0.75, highlight: "#ff3b3b",
  build() { EL.build(); },
  route() {
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "sting_small"); ev(at("dont", 0.1), "tremolo"); ev(at("breath", 0.05), "breath");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting_small"); ev(x[0].start, "whisper"); }
    ev(at("count", 0.0), "shepard"); ev(at("count", 0.1), "flicker"); ev(at("count", 0.6), "flicker"); ev(at("twelve", 0.3), "sting");
    ev(at("open", 0.4), "ding"); ev(at("open", 0.45), "doors"); ev(at("hall", 0.1), "dread"); ev(at("end", 0.0), "riser");
    S.turnAt = at("end", 0.4); ev(S.turnAt, "scare"); ev(S.turnAt + 0.6, "ring");
  },
  update(t, name, f) {
    const atTwenty = after(t, "open", 0.45);
    EL.floor(atTwenty ? "hall20" : "hall13"); EL.doors(atTwenty ? ease((t - at("open", 0.45)) / 0.8) : 0);
    let disp = "13";
    if (name === "count") disp = String(13 + Math.min(3, Math.floor(f * 4.2)));
    else if (name === "twelve") disp = String(17 + Math.min(2, Math.floor(f * 3)));
    else if (after(t, "open")) disp = String(Math.min(20, 19 + Math.floor(local(t, "open") * 3)));
    EL.display(disp); EL.buttons(12);
    const bad = name === "count" || name === "twelve" || name === "hook";
    const fl = bad && (Math.sin(t * 41) > 0.7 || Math.sin(t * 9.3) > 0.95) ? 0.12 : 1;
    S.light.intensity = 3.0 * fl; S.panelM.color.setScalar(fl * 0.9);
    const pos = V(0, 1.6, 0.05);
    EL.placeMe(pos, name === "hook" ? V(0, 1.4, -0.8) : V(0, 1.5, 0.8));
    S.fig.g.visible = name === "hook"; S.fig.g.position.set(0.22, 0, 0.42); S.fig.g.rotation.set(0.12, 0.1, 0);
    // the people in the doorways face the wall, then all turn around at once
    const turned = t >= S.turnAt;
    S.doorFolk.forEach((p, i) => { p.pose("standing"); p.g.rotation.y = turned ? 0 : p.baseYaw; /* 0 = facing the elevator */ p.drawFace(turned ? 1 : 0, turned); p.head.rotation.y = 0; });
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const pos = V(0, 1.6, 0.05);
    switch (name) {
      case "hook": return { pos: pos, look: V(0.05, 1.55, -0.8), fov: 40 };
      case "dont": case "breath": return { pos: pos, look: V(0, 0.0, 0.45), fov: 60 };
      case "count": return { pos: V(0, 1.65, 0.2), look: V(0, 2.25, 0.8), fov: 42 };
      case "twelve": return { pos: V(0.35, 1.45, 0.3), look: V(0.8, 1.25, 0.55), fov: 44 };
      case "open": return { pos: pos, look: V(0, 1.5, 4), fov: 60 };
      case "hall": return { pos: V(0, 1.6, lerp(0.05, 0.6, ease(f))), look: V(0, 1.3, 10), fov: 62 };
      case "end": return { pos: V(0, 1.6, 0.6), look: V(0, 1.4, 6), fov: lerp(62, 45, ease(f)) };
    }
  },
  shake(name, f) { return name === "breath" ? 0.004 : name === "end" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("TRAPPED", t, at("hook", 0.5), H * 0.24, "#ff2a1a", 120, -0.04);
    if (name === "twelve") stamp("12 FLOORS", t, at("twelve", 0.3), H * 0.24, "#ffffff", 110, 0);
    if (name === "breath" || name === "dont") edgeGlow("rgba(0,0,0,1)", 0.55);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.turnAt) HW.jumpScare((t - S.turnAt - 0.35) / 0.55, 23);
    if (name === "end" && f > 0.75) { darkness(Math.min(0.85, (f - 0.75) * 4)); stamp("PART 3", t, at("end", 0.85), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "twelve" && Math.abs(f - 0.3) < 0.05) ? 1 : 0, grade: "#2a3040" });
  }
};
