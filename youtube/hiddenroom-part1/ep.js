// The Hidden Room, Part 1: my house is bigger outside than inside; 2 meters missing behind my closet; it sounds hollow;
// a tiny door under the wallpaper; light under the door... "Not yet." Then the light turns off.
window.EP = {
  title: "THE HIDDEN ROOM  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ffcf5a",
  captionY(name) { return name === "measure" ? 0.86 : 0.64; },
  build() { HR.build(); },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "sting_small"); ev(at("measure", 0.1), "paper"); ev(at("measure", 0.55), "sting");
    ev(at("knock", 0.3), "knock"); ev(at("knock", 0.7), "knock"); ev(at("door", 0.1), "paper"); ev(at("door", 0.5), "sting"); ev(at("light", 0.3), "tremolo");
    if (x[0]) ev(x[0].start, "whisper");
    ev(at("end", 0.1), "lamp_off"); ev(at("end", 0.15), "sting"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 1.0; S.moon.intensity = 1.2;
    const open = name !== "hook"; S.clDoorL.rotation.y = open ? 1.6 : 0; S.clDoorR.rotation.y = open ? -1.6 : 0;
    HR.wall(name === "door" ? ease(f * 1.5) : name === "light" || name === "end" ? 1 : 0);
    S.lightLine.visible = name === "light" || (name === "end" && f < 0.1);
    if (name === "light" || name === "end") S.lamp.intensity = 0.15;
    return V(1, 1, 1);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(-0.8, 1.6, -0.6), look: V(1.4, 1.2, 1.6), fov: lerp(60, 44, ease(f)) };
    if (name === "knock") return { pos: V(1.25, 1.35, 1.6), look: V(1.98, 1.0, 1.6), fov: 60 };
    return { pos: V(0.55, 0.95, 1.6), look: V(1.98, 0.6, 1.6), fov: name === "light" || name === "end" ? lerp(58, 44, ease(f)) : 58 };
  },
  shake(name) { return name === "knock" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.45) stamp("2 METERS MISSING", t, at("hook", 0.5), H * 0.22, "#ffcf5a", 80, -0.03);
    if (name === "measure") HR.blueprint(ease(f * 3) * (f > 0.5 ? 1 : 0.99) + (f > 0.5 ? 0 : 0));
    if (name === "knock") stamp("HOLLOW", t, at("knock", 0.32), H * 0.24, "#ffffff", 130, 0);
    if (name === "door" && f > 0.5) stamp("A TINY DOOR", t, at("door", 0.52), H * 0.24, "#ffcf5a", 100, 0);
    if (name === "light") stamp("SOMEONE'S IN THERE", t, at("light", 0.2), H * 0.24, "#ff3030", 72, 0);
    if (speaking) edgeGlow("rgba(255,200,80,0.7)", 0.5);
    if (name === "end" && f > 0.55) { darkness(Math.min(0.85, (f - 0.55) * 3)); stamp("PART 2", t, at("end", 0.58), H * 0.3, "#ffcf5a", 130, 0); stamp("WOULD YOU OPEN IT?", t, at("end", 0.64), H * 0.38, "#ffffff", 64, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 173);
    HW.post(t, { glitch: speaking ? 0.4 : 0, grade: "#2a2418" });
  }
};
