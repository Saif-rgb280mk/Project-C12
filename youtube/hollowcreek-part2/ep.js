// Hollow Creek, Part 2: the call is a 1952 town meeting recording; it reads our names; dad starts the car;
// "You have arrived."; every road leads back to the sign; population three.
window.EP = {
  title: "HOLLOW CREEK  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#6ad0a0",
  captionY(name) { return name === "voice" || name === "names" ? 0.86 : 0.64; },
  build() { WD.build({ car: true }); S.dad.g.visible = true; renderer.toneMappingExposure = 2.4; S.head1.distance = S.head2.distance = 80; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "click"); ev(at("hook", 0.2), "static"); ev(at("voice", 0.1), "static"); ev(at("names", 0.6), "sting"); ev(at("names", 0.65), "heartbeat");
    ev(at("car", 0.2), "whoosh"); if (x[0]) ev(x[0].end + 0.1, "sting_small");
    for (let k = 0; k < 3; k++) ev(at("loop", 0.12 + k * 0.3), "whoosh"); ev(at("end", 0.1), "sting"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    WD.signText(name === "end" ? 3 : 0); WD.carClock("3:17"); S.dad.drawFace(0, true);
    if (name === "loop") { const k = (f * 3) % 1; WD.drive(lerp(-15, -39, k)); } else WD.drive(name === "end" ? -32 : -20);
    WD.gps(t, name === "car" ? "You have arrived" : name === "loop" ? "Hollow Creek" : "Hollow Creek", { red: name === "car" });
    return V(40, 1, 0);
  },
  shot(name, f, t) {
    const c = S.car.position, me = V(c.x + 0.4, 1.38, c.z + 0.1);
    if (name === "car") return { pos: me, look: V(c.x + 0.1, 1.15, c.z - 0.62), fov: lerp(60, 34, ease(f)) };
    if (name === "loop") return { pos: me, look: V(lerp(c.x + 2, 44.2, ease((f * 3) % 1)), 1.8, -40), fov: 58 };
    if (name === "end") return { pos: me, look: V(44.2, 2.1, -40), fov: lerp(40, 22, ease(f)) };
    return { pos: me, look: V(c.x - 0.4, 1.3, c.z), fov: 55 };
  },
  shake(name) { return 0.0022; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") HW.drawCall(t, { name: "Hollow Creek", connected: true, sec: (t - at("hook")) });
    if (name === "voice") { HW.drawCall(t, { name: "Hollow Creek", connected: true, sec: 4 + f * 5 }); ctx.save(); ctx.fillStyle = "rgba(20,16,10,0.9)"; ctx.beginPath(); ctx.roundRect(60, 1080, W - 120, 260, 30); ctx.fill(); ctx.fillStyle = "#e9dfc4"; ctx.font = "700 40px DejaVu Sans Mono"; ctx.textAlign = "center"; ctx.fillText("RECORDING", W / 2, 1150); ctx.fillText("TOWN MEETING - 1952", W / 2, 1210); ctx.restore(); for (let i = 0; i < 40; i++) { ctx.fillStyle = "#6ad0a0"; const a = 20 + 60 * Math.abs(Math.sin(t * 9 + i * 0.7)) * Math.abs(Math.sin(i * 0.3)); ctx.fillRect(130 + i * 21, 1290 - a / 2, 14, a); } }
    if (name === "names") WD.roster(f * 1.4, f > 0.6);
    if (name === "car" && f > 0.55) stamp("YOU HAVE ARRIVED", t, at("car", 0.57), H * 0.24, "#ff3030", 80, 0);
    if (name === "loop") stamp(["AGAIN", "AND AGAIN", "AND AGAIN"][Math.min(2, Math.floor(f * 3))], t, at("loop", Math.floor(f * 3) / 3), H * 0.24, "#ffffff", 110, 0);
    if (name === "end" && f > 0.1) stamp("POPULATION 3", t, at("end", 0.12), H * 0.24, "#ff3030", 110, 0);
    if (speaking) edgeGlow("rgba(60,200,140,0.7)", 0.5);
    if (name === "end" && f > 0.6) { darkness(Math.min(0.85, (f - 0.6) * 3)); stamp("PART 3", t, at("end", 0.63), H * 0.32, "#6ad0a0", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#14241c" });
  }
};
