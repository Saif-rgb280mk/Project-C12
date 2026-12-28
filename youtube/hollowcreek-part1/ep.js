// Hollow Creek, Part 1: the GPS takes us to a town that isn't on any map. "Turn left. Then stay." Population zero.
// Lights on, cars in driveways, nobody. Every clock says 3:17. Dad's phone rings: caller ID Hollow Creek.
window.EP = {
  title: "HOLLOW CREEK  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#6ad0a0",
  captionY(name) { return name === "clocks" ? 0.86 : 0.64; },
  build() { WD.build({ car: true }); S.dad.g.visible = true; renderer.toneMappingExposure = 2.4; S.head1.distance = S.head2.distance = 80; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "sting_small"); ev(at("road", 0.2), "beep"); if (x[0]) ev(x[0].end + 0.1, "sting_small");
    ev(at("sign", 0.45), "sting"); ev(at("town", 0.2), "dread"); ev(at("clocks", 0.1), "tremolo"); ev(at("clocks", 0.5), "sting");
    ev(at("end", 0.05), "ring"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    WD.signText(0); WD.carClock("3:17");
    if (name === "town") { S.car.visible = true; S.car.position.set(120.9, 0, lerp(20, 0, f)); }
    else WD.drive(name === "hook" ? 40 - f * 20 : name === "road" ? 20 - f * 20 : name === "sign" ? lerp(-25, -39, f) : 10);
    WD.gps(t, name === "road" || name === "hook" ? "Turn left" : name === "sign" || name === "town" ? "Hollow Creek ?" : "Arrived", { left: name === "road" || name === "hook" });
    S.dad.drawFace(0, true); S.head1.intensity = S.head2.intensity = 6;
    return V(40, 1, 0);
  },
  shot(name, f, t) {
    const c = S.car.position, me = V(c.x + 0.4, 1.38, c.z + 0.1);
    if (name === "sign") return { pos: me, look: V(lerp(c.x + 3, 44.2, ease(f)), 1.8, lerp(c.z - 10, -40, ease(f))), fov: 58 };
    if (name === "town") return { pos: me, look: V(c.x + lerp(-6, 6, ease(f)), 1.5, c.z - 12), fov: 64 };
    if (name === "end") return { pos: me, look: V(c.x - 0.4, 1.3, c.z), fov: 55 };
    return { pos: me, look: V(c.x + 0.1, 1.1, c.z - 20), fov: 60 };
  },
  shake(name) { return name === "end" ? 0.0015 : 0.0025; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.45) stamp("NOT ON ANY MAP", t, at("hook", 0.5), H * 0.24, "#6ad0a0", 92, -0.03);
    if (name === "sign" && f > 0.5) stamp("POPULATION 0", t, at("sign", 0.52), H * 0.24, "#ff3030", 100, 0);
    if (name === "town" && f > 0.4) stamp("NOBODY", t, at("town", 0.42), H * 0.24, "#ffffff", 130, 0);
    if (name === "clocks") { WD.clocks(f * 2); }
    if (name === "end") { HW.drawCall(t, { name: "Hollow Creek" }); if (f > 0.55) { darkness(Math.min(0.8, (f - 0.55) * 3)); stamp("PART 2", t, at("end", 0.58), H * 0.3, "#6ad0a0", 130, 0); stamp("WOULD YOU ANSWER?", t, at("end", 0.64), H * 0.38, "#ffffff", 66, 0); } }
    if (speaking) edgeGlow("rgba(60,200,140,0.7)", 0.5);
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#14241c" });
  }
};
