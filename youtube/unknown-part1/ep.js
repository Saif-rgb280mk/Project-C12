// Unknown Number, Part 1 (screenlife): "are you awake?", "look at your door", typing..., a knock from inside the closet.
window.EP = {
  title: "UNKNOWN NUMBER  •  PART 1", renderScale: 0.6, vignette: 0.6, highlight: "#ff3b3b", hideExtraCaptions: true,
  chatBeats: ["hook", "who", "typing", "end"],
  captionY(name) { return this.chatBeats.includes(name) ? 0.27 : 0.64; },
  build() { HW.cctvBuild(); S.kid.g.visible = false; renderer.toneMappingExposure = 2.1; },
  route() {
    const x = TL.extras || [];
    S.msgs = [{ from: "them", text: "are you awake?", at: x[0] ? x[0].start : 2 }, { from: "me", text: "who is this?", at: at("who", 0.1), read: true },
              { from: "them", text: "look at your door.", at: x[1] ? x[1].start : 6 }, { from: "them", text: "don't open it. i'm not in the hallway.", at: x[2] ? x[2].start : 12 },
              { from: "them", text: "open it.", at: at("end", 0.45) }];
    for (const m of S.msgs) ev(m.at, m.from === "me" ? "click" : "buzz");
    ev(at("hook", 0.05), "dread"); ev(at("door", 0.1), "riser_short"); ev(at("door", 0.6), "sting_small"); ev(at("typing", 0.05), "tremolo");
    S.knocks = [at("closet", 0.35), at("closet", 0.35) + 0.42, at("closet", 0.35) + 0.84]; ev(S.knocks[0], "knock"); ev(at("closet", 0.3), "sting");
    ev(at("end", 0.75), "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.6;
    let kick = 0; for (const k of S.knocks) { const d = t - k; if (d > 0 && d < 0.2) kick = 1 - d / 0.2; }
    S.closetDoor.rotation.y = -0.04 * kick;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const eye = V(1.0, 0.82, -2.02);
    if (name === "door") return { pos: eye, look: V(-1.2, 1.1, 2.5), fov: lerp(55, 30, ease(f)) };
    if (name === "closet") return { pos: eye, look: V(1.5, 1.1, 0.9), fov: lerp(50, 32, ease(f)) };
    return { pos: eye, look: V(1.0, 0.9, 0), fov: 55 };
  },
  shake(name) { return name === "closet" || name === "door" ? 0.003 : 0.001; },
  overlay(t, name, f) {
    const chat = this.chatBeats.includes(name);
    if (chat) HW.drawChat(t, S.msgs, { typing: name === "typing" && t < S.msgs[3].at });
    if (name === "door") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (name === "closet") { let kick = 0; for (const k of S.knocks) { const d = t - k; if (d > 0 && d < 0.12) kick = 1; } if (kick) tint("#000", 0.3); }
    if (name === "end" && f > 0.75) { darkness(Math.min(0.85, (f - 0.75) * 4)); stamp("PART 2", t, at("end", 0.82), H * 0.42, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: (name === "closet" && Math.abs(f - 0.35) < 0.03) ? 1 : 0, grade: chat ? "#202028" : "#1a3a5a" });
  }
};
