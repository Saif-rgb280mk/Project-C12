// The Hidden Room, Part 3 (final): the diary of my life, even days that haven't happened; tomorrow's page; I do the
// opposite and nail the door shut ("That's what you always do."); in the morning, blank pages; behind the closet, writing.
window.EP = {
  title: "THE HIDDEN ROOM  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#ffcf5a",
  captionY(name) { return ["hook", "read", "tomorrow", "blank"].includes(name) ? 0.86 : 0.64; },
  build() { HR.build(); S.tinyDoor.visible = true; S.back.visible = false; S.clDoorL.rotation.y = 1.6; S.clDoorR.rotation.y = -1.6; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "paper"); ev(at("hook", 0.5), "dread");
    for (let k = 0; k < 4; k++) ev(at("read", 0.1 + k * 0.22), "paper"); ev(at("read", 0.8), "sting_small");
    ev(at("tomorrow", 0.3), "sting"); for (let k = 0; k < 5; k++) ev(at("choice", 0.15 + k * 0.14), "thud");
    if (x[0]) ev(x[0].start, "whisper");
    ev(at("blank", 0.1), "paper"); ev(at("blank", 0.4), "sting"); for (let k = 0; k < 8; k++) ev(at("end", 0.1 + k * 0.07), "paper");
    S.scareAt = at("end", 0.72); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    S.roomLamp.intensity = 0; S.tinyDoor.rotation.y = 0;
    S.boards.forEach((b, i) => b.visible = name === "end" || (name === "choice" && f > 0.15 + i * 0.25));
    S.hammer.visible = name === "choice"; if (S.hammer.visible) S.hammer.rotation.x = -0.6 + Math.max(0, Math.sin(t * 9)) * 1.1;
    S.lamp.intensity = name === "end" ? 0 : 0.8; S.moon.intensity = name === "end" ? 1.6 : 1.0;
    S.lightLine.visible = name === "end"; 
    return V(1, 1, 1.5);
  },
  shot(name, f, t) {
    if (name === "choice") return { pos: V(1.35, 1.1, 1.6), look: V(1.98, 0.75, 1.6), fov: 62 };
    return { pos: V(0.2, 1.3, 1.6), look: V(1.98, 0.7, 1.6), fov: lerp(56, 36, ease(f)) };
  },
  shake(name) { return name === "choice" ? 0.006 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") { HR.page(["DIARY", "", "do not read", "until you find", "the room."], { color: "#7a1010", rot: -0.03 }); }
    if (name === "read") { const k = Math.min(3, Math.floor(f * 4)); HR.page([["Monday.", "I lost my keys.", "Found them in", "the fridge."], ["Tuesday.", "Mom burned", "the toast again."], ["Next Friday.", "I break my", "phone screen."], ["Next year.", "I move out.", "I come back."]][k], { rot: 0.02 * (k % 2 ? -1 : 1) }); if (k >= 2) stamp("HASN'T HAPPENED YET", t, at("read", 0.5), H * 0.16, "#ff3030", 66, 0); }
    if (name === "tomorrow") { HR.page(["Tomorrow.", "I find the room.", "I read this.", "I close the door."], { color: "#7a1010" }); }
    if (name === "choice" && f > 0.2) stamp("NAILED SHUT", t, at("choice", 0.22), H * 0.24, "#ffcf5a", 110, 0);
    if (name === "blank") { HR.page(["", "", "", ""]); stamp("BLANK", t, at("blank", 0.4), H * 0.24, "#ff3030", 140, 0); }
    if (name === "end" && f < 0.72) stamp("SOMEONE IS WRITING", t, at("end", 0.08), H * 0.24, "#ff3030", 76, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 123);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("WHAT'S IN THERE?", t, S.scareAt + 0.7, H * 0.3, "#ffcf5a", 84, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#2a2418" });
  }
};
