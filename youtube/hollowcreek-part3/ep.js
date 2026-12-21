// Hollow Creek, Part 3 (final): population three; the town history book; 1952, the whole town drove away and never came
// back; the last page: a photo of OUR car by the sign, dated 1952; GPS off, drive by the stars ("Recalculating."); sunrise;
// but the car clock still says 3:17.
window.EP = {
  title: "HOLLOW CREEK  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#6ad0a0",
  captionY(name) { return name === "library" || name === "page" ? 0.86 : 0.64; },
  build() { WD.build({ car: true }); S.dad.g.visible = true; renderer.toneMappingExposure = 2.4; S.head1.distance = S.head2.distance = 80; },
  filter(t, name, f) { return name === "photo" ? "sepia(1) contrast(1.2) brightness(1.15)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("library", 0.1), "creak"); ev(at("library", 0.5), "paper"); ev(at("page", 0.1), "paper"); ev(at("page", 0.7), "sting_small");
    ev(at("photo", 0.1), "paper"); ev(at("photo", 0.3), "sting"); ev(at("photo", 0.35), "heartbeat"); ev(at("stars", 0.1), "click"); if (x[0]) ev(x[0].start - 0.1, "static");
    ev(at("stars", 0.8), "birds"); ev(at("end", 0.3), "sting"); ev(at("end", 0.35), "tremolo"); ev(at("end", 0.75), "boom");
  },
  update(t, name, f) {
    WD.signText(3); WD.carClock("3:17"); S.dad.drawFace(0, true);
    const dawn = name === "stars" ? ease((f - 0.6) / 0.4) : name === "end" ? 1 : 0;
    setSky(dawn > 0 ? "#3a4a7a" : "#05070c", dawn > 0 ? "#ff9a5a" : "#0a0f18"); scene.fog.color.set(dawn > 0.5 ? "#6a5a6a" : "#0a0e16"); S.hemi.intensity = 0.6 + dawn * 0.8; S.stars.visible = dawn < 0.6;
    if (name === "photo") { S.car.visible = true; S.car.position.set(41.8, 0, -35); S.dad.g.visible = false; S.camFlash.position.set(45.5, 2.2, -29); S.camFlash.intensity = 4; S.camFlash.distance = 30; }
    else { S.camFlash.intensity = 0; S.dad.g.visible = true; WD.drive(name === "stars" ? lerp(-50, -120, f) : name === "end" ? -125 : -34); }
    WD.gps(t, name === "stars" ? "" : "Hollow Creek", {});
    if (name === "stars") { const g = S.gpsTex.canvas.getContext("2d"); g.fillStyle = "#000"; g.fillRect(0, 0, 320, 200); S.gpsTex.needsUpdate = true; }
    S.head1.intensity = S.head2.intensity = name === "photo" ? 0 : 6;
    return V(40, 1, 0);
  },
  shot(name, f, t) {
    const c = S.car.position, me = V(c.x + 0.4, 1.38, c.z + 0.1);
    if (name === "hook") return { pos: me, look: V(44.2, 2.1, -40), fov: 26 };
    if (name === "photo") return { pos: V(46, 1.6, -28), look: V(43, 1.4, -38), fov: 56 };
    if (name === "stars") return { pos: me, look: V(c.x + 0.1, lerp(6, 1.4, ease(f * 1.3)), c.z - 20), fov: 64 };
    if (name === "end") return { pos: V(c.x + 0.3, 1.2, c.z - 0.25), look: V(c.x + 0.32, 1.02, c.z - 0.5), fov: lerp(50, 22, ease(f)) };
    return { pos: me, look: V(44.2, 2.1, -40), fov: 30 };
  },
  shake(name) { return 0.0018; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.3) stamp("POPULATION 3", t, at("hook", 0.32), H * 0.24, "#ff3030", 110, -0.03);
    if (name === "library") WD.book(ease(f * 2), ["", "  One book was left", "  open on the table."], "TOWN LIBRARY");
    if (name === "page") WD.book(f * 1.3, ["March 17, 1952.", "", "At 3:17 in the morning,", "every family in Hollow", "Creek got in their cars", "and drove away.", "", { t: "None of them", red: true }, { t: "ever came back.", red: true }]);
    if (name === "photo") { WD.oldFrame("Hollow Creek, 1952"); if (f > 0.3) stamp("OUR CAR", t, at("photo", 0.32), H * 0.24, "#ff3030", 120, 0); }
    if (name === "stars" && f < 0.6) stamp("GPS OFF", t, at("stars", 0.05), H * 0.24, "#ffffff", 120, 0);
    if (speaking) edgeGlow("rgba(60,200,140,0.7)", 0.5);
    if (name === "end") { if (f > 0.3) stamp("STILL 3:17", t, at("end", 0.32), H * 0.24, "#ff3030", 120, 0); if (f > 0.75) { darkness(Math.min(0.8, (f - 0.75) * 4)); stamp("YOUR THEORY?", t, at("end", 0.78), H * 0.32, "#6ad0a0", 100, 0); } }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#14241c" });
  }
};
