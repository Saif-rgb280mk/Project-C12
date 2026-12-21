// The Elevator Game, Part 1: the rules, 4-2-6-2-10, then 5: a woman steps in. Don't look. Don't talk. She says my name. "Look at me."
window.EP = {
  title: "THE ELEVATOR GAME  •  PART 1", renderScale: 0.62, vignette: 0.6, highlight: "#ff4433",
  captionY(name) { return name === "rules" ? 0.86 : 0.64; },
  build() { EL.build(); S.wom = EL.woman(); EL.floor("lobby"); },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "sting_small"); ev(at("rules", 0.1), "paper");
    S.seq = [4, 2, 6, 2, 10]; S.seq.forEach((n, i) => ev(at("floors", 0.1 + i * 0.17), "ding"));
    ev(at("five", 0.05), "ding"); ev(at("five", 0.15), "doors"); ev(at("five", 0.3), "steps"); ev(at("five", 0.5), "sting");
    ev(at("rule2", 0.1), "heartbeat"); ev(at("end", 0.2), "breath");
    if (x[0]) { ev(x[0].start, "whisper"); S.off = x[0].end + 0.1; ev(S.off, "lamp_off"); ev(S.off + 0.05, "boom"); }
  },
  update(t, name, f) {
    let disp = "1", lit = 0;
    if (name === "hook") { disp = "1"; lit = 4; }
    if (name === "floors") { const k = Math.min(4, Math.floor(Math.max(0, f - 0.1) / 0.17)); disp = String(S.seq[k]); lit = S.seq[k]; }
    if (name === "five" || name === "rule2" || name === "end") { disp = "5"; lit = 5; }
    EL.display(disp); EL.buttons(lit);
    const open = name === "five" ? (f < 0.12 ? ease(f / 0.12) : f > 0.7 ? 1 - ease((f - 0.7) / 0.2) : 1) : 0; EL.doors(open);
    EL.floor(name === "five" ? "hall20" : "lobby");
    const w = S.wom; w.g.visible = name === "five" && f > 0.2 || name === "rule2" || name === "end";
    if (w.g.visible) { w.pose("standing"); const k = name === "five" ? ease((f - 0.2) / 0.45) : 1; const close = name === "end" ? ease(f * 1.4) : 0; w.g.position.set(lerp(-0.05, -0.32, k) + close * 0.08, 0, lerp(1.8, 0.35, k) - close * 0.15); w.g.rotation.y = name === "end" ? -2.6 : 0; }
    const off = S.off && t > S.off; S.light.intensity = off ? 0 : 3; S.panelM.color.set(off ? "#000" : "#e8f0ff");
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0.3, 1.55, 0.1), look: V(0.8, 1.3, 0.55), fov: lerp(50, 30, ease(f)) };
    if (name === "floors") return { pos: V(0, 1.6, -0.3), look: V(0, 2.25, 0.8), fov: 44 };
    if (name === "five") return { pos: V(0.45, 1.6, -0.5), look: V(-0.1, 1.4, 1.5), fov: 62 };
    if (name === "rule2") return { pos: V(0.45, 1.6, -0.5), look: V(0.7, 0.9, -0.2), fov: 58 };
    return { pos: V(0.45, 1.6, -0.5), look: V(lerp(0.15, -0.2, ease(f)), 1.6, 0.3), fov: lerp(58, 44, ease(f)) };
  },
  shake(name) { return name === "end" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.4) stamp("DON'T PLAY THIS", t, at("hook", 0.45), H * 0.24, "#ff2a2a", 92, -0.03);
    if (name === "rules") EL.rules(t, 1 + Math.floor(f * 3.2), -1, ["1. Be alone. Midnight.", "2. Press 4, 2, 6, 2, 10.", "3. On floor 5, a woman gets in.", "Never look at her."]);
    if (name === "floors") { const k = Math.min(4, Math.floor(Math.max(0, f - 0.1) / 0.17)); stamp(String(S.seq[k]), t, at("floors", 0.1 + k * 0.17), H * 0.24, "#ff4433", 160, 0); }
    if (name === "rule2") stamp("DON'T LOOK", t, at("rule2", 0.1), H * 0.24, "#ff2a2a", 120, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.off && t > S.off) { darkness(0.9); stamp("PART 2", t, S.off + 0.2, H * 0.3, "#ff4433", 130, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 170);
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#2a1a1a" });
  }
};
