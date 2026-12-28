// Night Shift Rules, Part 3: rule four on the back, the clock stops at 3:03, morning never comes, the store burned down in 2003.
window.EP = {
  title: "NIGHT SHIFT RULES  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#ff3b3b",
  captionY(name) { return name === "hook" || name === "rule4" ? 0.84 : name === "call" ? 0.27 : 0.64; },
  build() { ST.build(); S.news = null; },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.3), "paper"); ev(at("rule4", 0.4), "sting");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); }
    ev(at("clock", 0.2), "tremolo"); ev(at("black", 0.2), "dread"); ev(at("call", 0.05), "doorbell"); ev(at("call", 0.5), "doorbell");
    ev(at("fire", 0.1), "riser"); ev(at("fire", 0.6), "sting"); ev(at("end", 0.3), "heartbeat"); ev(at("end", 0.4), "knock");
  },
  update(t, name, f) {
    ST.clock(3, 3);
    S.glass.visible = !(name === "black" || name === "end");  // see straight out into the dark
    const crowd = name === "end"; S.outside.forEach((p, i) => { p.g.visible = crowd; p.pose("standing"); p.drawFace(0.9, true); p.g.position.z = 5.25 + (i % 2) * 0.4; }); S.outLight.intensity = crowd ? 1.6 : 0;
    const burnt = name === "fire"; S.l1.color.set(burnt ? "#ff7a2a" : "#f0f4ff"); S.l2.color.set(burnt ? "#ff5a1a" : "#f0f4ff");
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    if (name === "clock") return { pos: V(0, 2.0, -2.5), look: V(0, 2.55, -5), fov: lerp(50, 28, ease(f)) };
    if (name === "black" || name === "end") return { pos: V(-1.0, 1.6, lerp(2.2, 3.2, ease(f))), look: V(-1.0, 1.5, 6), fov: 58 };
    if (name === "fire") return { pos: V(5, 2.6, 4.4), look: V(-1, 1.0, -3), fov: 70 };
    return { pos: V(4.0, 1.6, 4.2), look: V(0, 1.2, -2), fov: 60 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" || name === "rule4") ST.rules(t, name === "hook" ? 0 : 1, name === "rule4" ? 0 : -1, { title: "(BACK OF PAGE)", rules: ["4. If you break a rule, you work here forever."] });
    if (name === "call") HW.drawCall(t, { name: "Manager", connected: f > 0.35, sec: (f - 0.35) * 8 });
    if (name === "fire") {
      // an old newspaper clipping over a burnt-orange shot of the store
      tint("#401000", 0.45); ctx.save(); ctx.translate(W / 2, H * 0.47); ctx.rotate(-0.04); ctx.fillStyle = "#e8dfc6"; ctx.shadowColor = "#000"; ctx.shadowBlur = 30; ctx.fillRect(-440, -300, 880, 600); ctx.shadowBlur = 0;
      ctx.fillStyle = "#111"; ctx.textAlign = "center"; ctx.font = "900 34px DejaVu Serif"; ctx.fillText("THE DAILY GAZETTE  —  MARCH 3, 2003", 0, -235);
      ctx.fillRect(-400, -215, 800, 4); ctx.font = "900 70px DejaVu Serif"; ctx.fillText("STORE DESTROYED", 0, -140); ctx.fillText("IN 3 AM FIRE", 0, -60);
      ctx.font = "italic 34px DejaVu Serif"; ctx.fillText("Night clerk never found. Clock stopped at 3:03.", 0, 10);
      ctx.fillStyle = "#3a2a20"; ctx.fillRect(-380, 50, 760, 210); ctx.fillStyle = "#c06020"; ctx.globalAlpha = 0.5; ctx.fillRect(-380, 180, 760, 80); ctx.globalAlpha = 1; ctx.restore(); ctx.textAlign = "left";
    }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (name === "end") { edgeGlow("rgba(0,0,0,1)", 0.5); stamp("COMMENT \"RULES\"", t, at("end", 0.65), H * 0.26, "#ffffff", 96, -0.03); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 201);
    HW.post(t, { glitch: speaking || (name === "rule4" && Math.abs(f - 0.4) < 0.04) ? 1 : 0, grade: name === "fire" ? "#5a2a10" : "#203038" });
  }
};
