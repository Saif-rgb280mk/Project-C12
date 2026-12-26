// The New Kid, Part 3 (final): the new kid in the dark hallway, "Look at the last page.", a map of the school,
// an X under the gym stage. They found his backpack and an old camera. The last photo: me, taken in 1999.
window.EP = {
  title: "THE NEW KID  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.5, highlight: "#4aa8ff",
  captionY(name) { return ["map", "x"].includes(name) ? 0.86 : 0.64; },
  build() { SC.build({ night: true }); S.kid = SC.student({ shirt: "#f2f2f2", skin: "#d8c4b4" }); S.kid.drawFace(0, true);
    S.me = SC.student({ shirt: "#f2f2f2", skin: "#c9a68a" }); S.me.g.visible = false; },
  filter(t, name, f) { return name === "end" ? "sepia(0.85) contrast(1.15) brightness(1.1)" : "none"; },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.3), "steps"); if (x[0]) ev(x[0].start, "whisper");
    ev(at("map", 0.1), "paper"); ev(at("x", 0.2), "sting"); ev(at("found", 0.2), "dread"); ev(at("found", 0.6), "click");
    ev(at("end", 0.05), "click"); ev(at("end", 0.1), "sting"); ev(at("end", 0.15), "shepard"); ev(at("end", 0.8), "boom");
  },
  update(t, name, f) {
    const hall = name === "hook" || name === "ask";
    S.kid.g.visible = hall; if (hall) { S.kid.pose("standing"); S.kid.g.position.set(0, 0, -24); S.kid.g.rotation.y = Math.PI; S.kid.drawFace(0, true); S.kid.armR.rotation.x = name === "ask" ? -1.2 * ease(f) : 0; }
    // the 1999 photo: me at my desk, seen from his seat, daylight
    const photo = name === "end"; S.me.g.visible = photo; if (photo) { SC.sit(S.me, 4.35, -2.6); S.me.drawFace(0, true); }
    S.roomLight.intensity = photo ? 2.4 : 0; S.moonC.intensity = photo ? 0 : 2.2;
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0, 1.6, lerp(-6, -14, ease(f))), look: V(0, 1.4, -24), fov: 50 };
    if (name === "ask") return { pos: V(0, 1.6, -18), look: V(0, 1.5, -24), fov: lerp(45, 28, ease(f)) };
    if (name === "end") return { pos: V(4.35, 1.3, -1.0), look: V(4.35, 1.2, -2.6), fov: 50 };
    return { pos: V(0, 1.6, -18), look: V(0, 1.5, -24), fov: 28 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.3) stamp("HE WAS WAITING", t, at("hook", 0.32), H * 0.24, "#4aa8ff", 86, 0);
    if (name === "map") { tint("#000", 0.7); SC.map(ease(f * 4), 0); }
    if (name === "x") { tint("#000", 0.7); SC.map(1, ease(f * 1.5)); }
    if (name === "found") {
      ctx.fillStyle = "#0c0c10"; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 860); ctx.rotate(-0.06);
      ctx.fillStyle = "#2a2a2e"; ctx.fillRect(-260, -150, 520, 300); ctx.fillStyle = "#444"; ctx.fillRect(-260, -150, 520, 60); ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(0, 30, 95, 0, 7); ctx.fill(); ctx.fillStyle = "#3a5a8a"; ctx.beginPath(); ctx.arc(0, 30, 55, 0, 7); ctx.fill(); ctx.fillStyle = "#e8e8e8"; ctx.fillRect(150, -130, 70, 40);
      ctx.fillStyle = "#fff"; ctx.font = "800 40px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("FOUND UNDER THE STAGE", 0, 260); ctx.restore();
      if (f > 0.5) stamp("1 PHOTO LEFT", t, at("found", 0.55), H * 0.24, "#4aa8ff", 80, 0);
    }
    if (name === "end") { SC.polaroid("me.  '99"); if (f > 0.55) { stamp("TAKEN IN 1999", t, at("end", 0.57), H * 0.22, "#ff2a2a", 86, 0); } }
    if (speaking) edgeGlow("rgba(60,140,255,0.8)", 0.5);
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 194);
    HW.post(t, { glitch: speaking ? 0.4 : 0, grade: "#2a3040" });
  }
};
