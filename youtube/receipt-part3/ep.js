// The Receipt From Tomorrow, Part 3 (final): the security footage, the scar on his left hand, the name tag (SAM, my name),
// the back of the receipt in my handwriting. "Keep the receipt." Did you catch the clue in Part 1?
window.EP = {
  title: "THE RECEIPT  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.5, highlight: "#ffd23f",
  captionY(name) { return ["back", "end"].includes(name) ? 0.86 : 0.64; },
  build() { ST.build(); S.old = ST.oldMan(); S.woman.g.visible = false; },
  filter(t, name, f) { return ["footage", "hand", "tag"].includes(name) ? "grayscale(1) contrast(1.25) brightness(1.1)" : "none"; },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("footage", 0.05), "static"); ev(at("footage", 0.1), "click");
    ev(at("hand", 0.35), "sting_small"); ev(at("tag", 0.3), "sting"); ev(at("tag", 0.35), "heartbeat");
    ev(at("back", 0.1), "paper"); if (x[0]) ev(x[0].start, "whisper");
    ev(at("end", 0.1), "shepard"); ev(at("end", 0.7), "boom");
  },
  update(t, name, f) {
    const o = S.old; o.g.visible = name !== "back"; o.pose("standing");
    if (name === "footage") { const k = ease(f); o.g.position.set(lerp(-1.0, 2.9, k), 0, lerp(6.0, 2.35, k)); o.g.rotation.y = Math.atan2(-(2.9 + 1.0), -(2.35 - 6.0)); o.legL.rotation.x = Math.sin(t * 6) * 0.4; o.legR.rotation.x = -Math.sin(t * 6) * 0.4; }
    else { o.g.position.set(2.9, 0, 2.35); o.g.rotation.y = Math.PI; o.armL.rotation.x = name === "hand" ? -0.9 : 0; }
    o.drawFace(0.15, true); ST.clock(7, 15);
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    if (name === "footage") return { pos: V(5.6, 2.85, 4.6), look: V(1, 0.8, 2), fov: 70 };
    if (name === "hand") return { pos: V(3.3, 1.4, 3.65), look: V(3.17, 1.16, 2.84), fov: lerp(44, 20, ease(f)) };
    if (name === "tag") return { pos: V(2.85, 1.47, 3.2), look: V(2.81, 1.45, 2.35), fov: lerp(36, 12, ease(f)) };
    if (name === "end") return { pos: V(2.85, 1.47, 3.2), look: V(2.81, 1.45, 2.35), fov: 12 };
    return { pos: V(3.0, 1.62, 4.05), look: V(2.9, 1.5, 2.35), fov: 46 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("WHO WAS HE?", t, at("hook", 0.3), H * 0.24, "#ffd23f", 100, 0);
    if (["footage", "tag"].includes(name)) HW.cctvOverlay(t, "CAM 2  REGISTER", "19:15:" + String(10 + Math.floor(f * 40)).padStart(2, "0"));
    if (name === "hand") {   // the zoomed, pixelated freeze frame of his left hand
      ctx.save(); ctx.fillStyle = "#1a1a1a"; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H * 0.5); ctx.scale(1 + f * 0.15, 1 + f * 0.15); ctx.rotate(-0.25);
      ctx.fillStyle = "#9a9a9a"; ctx.beginPath(); ctx.ellipse(0, 60, 170, 200, 0, 0, 7); ctx.fill();
      for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.roundRect(-150 + i * 78, -330 + Math.abs(i - 1.5) * 30, 62, 260, 31); ctx.fill(); }
      ctx.save(); ctx.rotate(-0.9); ctx.beginPath(); ctx.roundRect(-40, 60, 70, 230, 35); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#3a3a3a"; ctx.fillRect(-120, 300, 240, 400);
      if (f > 0.3) { ctx.strokeStyle = "#ff3030"; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-90, 20); ctx.lineTo(80, 110); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.25; for (let y = 0; y < H; y += 14) for (let x = 0; x < W; x += 14) if (rnd(x * 7 + y, 3) > 0.5) { ctx.fillStyle = "#000"; ctx.fillRect(x, y, 14, 14); } ctx.restore();
      HW.cctvOverlay(t, "CAM 2  ZOOM x8", "19:15:41");
      if (f > 0.35) stamp("SAME SCAR AS ME", t, at("hand", 0.4), H * 0.24, "#ff2a2a", 76, 0);
    }
    if (name === "tag" && f > 0.3) stamp("MY NAME", t, at("tag", 0.32), H * 0.24, "#ff2a2a", 120, 0);
    if (name === "back") { ST.receipt(1, [{ t: "You'll understand", hand: true, red: true }, { t: "when you're old.", hand: true, red: true }, { t: "        - S.", hand: true, red: true }], { date: "(BACK OF RECEIPT)", items: [] }); }
    if (speaking) edgeGlow("rgba(255,200,60,0.8)", 0.4);
    if (name === "end") { darkness(Math.min(0.6, f * 2)); stamp("THE CLUE WAS IN PART 1", t, at("end", 0.1), H * 0.24, "#ffd23f", 66, 0); if (f > 0.45) stamp("DID YOU CATCH IT?", t, at("end", 0.47), H * 0.32, "#ffffff", 78, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 185);
    HW.post(t, { glitch: 0, grade: "#2a2a20" });
  }
};
