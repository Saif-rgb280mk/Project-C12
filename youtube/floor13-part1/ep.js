// Floor 13, Part 1: coming home late, the elevator stops on a floor that doesn't exist, someone in the mirror.
window.EP = {
  title: "FLOOR 13  •  PART 1", renderScale: 0.62, vignette: 0.75, highlight: "#ff3b3b",
  build() { EL.build(); },
  route() {
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.3), "flicker");
    ev(at("work", 0.05), "ding"); ev(at("work", 0.1), "doors");
    ev(at("press", 0.4), "click"); ev(at("stop", 0.0), "shepard"); ev(at("stop", 0.75), "thud"); ev(at("stop", 0.8), "sting_small"); ev(at("stop", 0.78), "flicker");
    ev(at("doors", 0.05), "ding"); ev(at("doors", 0.12), "doors"); ev(at("doors", 0.5), "dread");
    ev(at("mirror", 0.05), "breath"); ev(at("someone", 0.0), "riser");
    const x = TL.extras && TL.extras[0]; if (x) { ev(x.start - 0.05, "sting"); ev(x.start, "whisper"); S.scareAt = x.end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.1), "doors"); ev(at("end", 0.85), "boom");
  },
  update(t, name, f) {
    // which floor is outside, the doors, the display
    const doorsOpen = name === "hook" ? 0.15 : name === "work" ? 1 - ease(f * 2.5) : (after(t, "doors") && !after(t, "end", 0.3)) ? ease(local(t, "doors") * 2) : 0;
    EL.doors(name === "end" ? 1 - ease((f - 0.1) * 3) : doorsOpen);
    EL.floor(name === "work" ? "lobby" : "hall13");
    let disp = "1";
    if (name === "hook") disp = "13";
    else if (name === "stop") { const n = Math.floor(lerp(1, 13.99, Math.min(1, f * 1.3))); disp = n >= 13 ? "13" : String(n); }
    else if (after(t, "stop")) disp = "13";
    EL.display(disp, Math.floor(t * 8) % 7 === 0 && disp === "13" ? false : undefined);
    EL.buttons(after(t, "press", 0.4) ? 12 : null);
    // the light flickers when things go wrong
    const bad = name === "hook" || after(t, "stop", 0.75);
    const fl = bad && (Math.sin(t * 37) > 0.75 || Math.sin(t * 13.7) > 0.93) ? 0.15 : 1;
    S.light.intensity = 3.0 * fl * (after(t, "end", 0.6) ? 0.4 : 1); S.panelM.color.setScalar(fl * 0.9);
    // the reflection: me, and from "someone" on, the figure right behind me
    const pos = V(0, 1.6, 0.05), lookM = V(0, 1.4, -0.8);
    EL.placeMe(pos, after(t, "mirror") && !after(t, "end") ? lookM : V(0, 1.5, 0.8));
    S.fig.g.visible = after(t, "someone") && !after(t, "end");
    if (S.fig.g.visible) { S.fig.g.position.set(0.22, 0, 0.42); S.fig.g.rotation.set(0.12, 0.1, 0); S.fig.arms.forEach(a => a.rotation.x = -0.3); }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const pos = V(0, 1.6, 0.05);
    switch (name) {
      case "hook": return { pos: V(0, 1.75, 0.35), look: V(0, 2.27, 0.8), fov: lerp(40, 28, ease(f)) };
      case "work": return { pos: pos, look: V(0, 1.45, 0.8), fov: 60 };
      case "press": return { pos: V(0.35, 1.45, 0.3), look: V(0.8, 1.2, 0.55), fov: 40 };
      case "stop": return { pos: V(0, 1.65, 0.2), look: V(0, 2.25, 0.8), fov: 42 };
      case "doors": return { pos: V(0, 1.6, lerp(0.05, 0.25, f)), look: V(0, 1.4, 4), fov: 60 };
      case "mirror": return { pos: pos, look: V(lerp(0.8, 0, ease(f * 2)), 1.4, lerp(0.3, -0.8, ease(f * 2))), fov: 60 };
      case "someone": return { pos: pos, look: V(0.05, 1.55, -0.8), fov: lerp(60, 34, ease(f)) };
      case "end": return { pos: pos, look: V(0, 1.45, 0.8), fov: 60, snap: true };
    }
  },
  shake(name, f) { return name === "stop" && f > 0.75 ? 0.02 * (1 - (f - 0.75) * 4) : name === "someone" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("FLOOR 13?", t, at("hook", 0.45), H * 0.24, "#ff2a1a", 120, -0.04);
    if (name === "someone") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 21);
    if (name === "end" && f > 0.6) { darkness(Math.min(0.85, (f - 0.6) * 3)); stamp("PART 2", t, at("end", 0.75), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "stop" && Math.abs(f - 0.78) < 0.04) ? 1 : 0, grade: "#2a3040" });
  }
};
