// The Hidden Room, Part 2: inside: a bed, a desk, a calendar crossed out up to today, photos of my family taken from inside
// the walls, a notebook in my handwriting. "You weren't supposed to find it yet."
window.EP = {
  title: "THE HIDDEN ROOM  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ffcf5a",
  captionY(name) { return ["calendar", "photos", "end"].includes(name) ? 0.86 : 0.64; },
  build() { HR.build(); S.tinyDoor.visible = true; S.back.visible = false; S.clDoorL.rotation.y = 1.6; S.clDoorR.rotation.y = -1.6;
    S.shadowP = HW.figure(); S.shadowP.g.visible = false; S.shadowP.g.scale.setScalar(0.82); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.1), "creak"); ev(at("hook", 0.5), "dread"); ev(at("room", 0.2), "sting_small"); ev(at("calendar", 0.85), "sting");
    ev(at("photos", 0.3), "sting"); ev(at("photos", 0.35), "heartbeat"); ev(at("desk", 0.5), "paper"); ev(at("end", 0.1), "sting");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    S.lamp.intensity = 0.4; S.roomLamp.intensity = 2.2;
    S.tinyDoor.rotation.y = name === "hook" ? -ease(f) * 1.6 : -1.6;
    S.shadowP.g.visible = name === "end" && f > 0.6; S.shadowP.g.position.set(2.4, 0, 2.5); S.shadowP.g.rotation.y = -2.4;
    return V(3, 1, 1.5);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(1.4, 0.7, 1.6), look: V(3.4, 0.7, 1.6), fov: 60 };
    if (name === "room") return { pos: V(lerp(1.7, 2.3, ease(f)), 1.1, 1.6), look: V(4.2, 0.9, lerp(1.0, 1.6, f)), fov: 66 };
    if (name === "desk") return { pos: V(2.8, 1.2, 0.95), look: V(3.0, 0.74, 0.55), fov: lerp(56, 34, ease(f)) };
    return { pos: V(2.3, 1.2, 1.4), look: V(3.6, 1.0, 0.8), fov: 60 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.5) stamp("IT OPENED", t, at("hook", 0.52), H * 0.24, "#ffcf5a", 110, 0);
    if (name === "calendar") { HR.calendar(f * 1.15); if (f > 0.85) stamp("UP TO TODAY", t, at("calendar", 0.86), H * 0.18, "#ff3030", 90, 0); }
    if (name === "photos") { HR.photos(f * 2); if (f > 0.5) stamp("FROM INSIDE THE WALLS", t, at("photos", 0.52), H * 0.16, "#ff3030", 64, 0); }
    if (name === "end") { HR.page(["Day 4,019.", "They still don't", "know I'm here.", "Tonight I'll", "watch them sleep."]); stamp("MY HANDWRITING", t, at("end", 0.1), H * 0.16, "#ff3030", 80, 0); }
    if (speaking) edgeGlow("rgba(255,60,60,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 121);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ffcf5a", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#2a2418" });
  }
};
