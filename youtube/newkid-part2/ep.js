// The New Kid, Part 2: inside locker 217, a backpack, a notebook, a 1999 yearbook; page 13 is him. MISSING.
// He went missing on a Friday... this Friday's date. The hallway lights go out. "You found it."
window.EP = {
  title: "THE NEW KID  •  PART 2", renderScale: 0.62, vignette: 0.5, highlight: "#4aa8ff",
  captionY(name) { return ["photo", "missing", "friday"].includes(name) ? 0.86 : 0.64; },
  build() { SC.build(); S.kid = SC.student({ shirt: "#f2f2f2", skin: "#d8c4b4" }); S.kid.drawFace(0, true); S.kid.g.visible = false; },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "unlock"); ev(at("hook", 0.15), "creak"); ev(at("bag", 0.3), "paper"); ev(at("photo", 0.1), "paper"); ev(at("photo", 0.5), "sting_small");
    ev(at("missing", 0.2), "sting"); ev(at("friday", 0.5), "sting"); ev(at("friday", 0.55), "heartbeat");
    ev(at("end", 0.1), "lamp_off"); ev(at("end", 0.12), "dark");
    if (x[0]) { ev(x[0].start, "whisper"); ev(x[0].end + 0.1, "boom"); S.lastAt = x[0].end + 0.1; }
  },
  update(t, name, f) {
    S.l217door.rotation.y = -1.3;
    const dark = name === "end"; S.hallLights.forEach(l => l.intensity = dark ? 0 : 1.4); S.strips.forEach(s => s.material.color.set(dark ? "#222428" : "#f4f6ff")); S.exitL.intensity = dark ? 1.8 : 0;
    S.kid.g.visible = dark && f > 0.3; if (S.kid.g.visible) { S.kid.pose("standing"); S.kid.g.position.set(0, 0, -24); S.kid.g.rotation.y = Math.PI; S.kid.drawFace(0, true); }
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "bag") return { pos: V(-0.6, 1.3, -11.3), look: V(-1.5, 1.2, -11.8), fov: name === "bag" ? lerp(46, 30, ease(f)) : 56 };
    if (name === "end") return { pos: V(0, 1.6, -9), look: V(0, 1.4, -24), fov: lerp(60, 40, ease(f)) };
    return { pos: V(-0.6, 1.3, -11.3), look: V(-1.5, 1.2, -11.8), fov: 30 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "bag" && f > 0.4) stamp("1999", t, at("bag", 0.45), H * 0.24, "#4aa8ff", 150, 0);
    if (name === "photo") { tint("#000", 0.6); SC.yearbook(ease(f * 4), ease((f - 0.4) * 2)); }
    if (name === "missing") { tint("#000", 0.6); SC.yearbook(1, 1, { missing: true }); }
    if (name === "friday") {
      tint("#000", 0.85); ctx.save(); ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.font = "800 60px DejaVu Sans"; ctx.fillText("MISSING SINCE", W / 2, 620); ctx.fillStyle = "#ff4040"; ctx.font = "900 96px DejaVu Sans"; ctx.fillText("FRIDAY THE 13TH", W / 2, 740);
      if (f > 0.45) { ctx.fillStyle = "#fff"; ctx.font = "800 60px DejaVu Sans"; ctx.fillText("THIS FRIDAY IS...", W / 2, 920); ctx.fillStyle = "#ff4040"; ctx.font = "900 110px DejaVu Sans"; ctx.fillText("THE 13TH", W / 2, 1050); }
      ctx.restore();
    }
    if (speaking) edgeGlow("rgba(60,140,255,0.8)", 0.5);
    if (S.lastAt && t > S.lastAt + 0.3) { darkness(Math.min(0.85, (t - S.lastAt) * 2)); stamp("PART 3", t, S.lastAt + 0.4, H * 0.3, "#4aa8ff", 130, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 191);
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#2a3040" });
  }
};
