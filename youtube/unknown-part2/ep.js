// Unknown Number, Part 2: blocked, a new number, a photo of me taken from inside the closet, the call, my own voice.
window.EP = {
  title: "UNKNOWN NUMBER  •  PART 2", renderScale: 0.6, vignette: 0.6, highlight: "#ff3b3b", hideExtraCaptions: true,
  chatBeats: ["hook", "block", "photo"],
  captionY(name) { return ["hook", "block", "photo", "call", "end"].includes(name) ? 0.27 : 0.64; },
  build() {
    HW.cctvBuild(); S.kid.g.visible = false; renderer.toneMappingExposure = 2.1;
    S.me.g.visible = true; S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0.62, -1.6); S.me.pose("bed", 0.85); S.me.armL.rotation.x = S.me.armR.rotation.x = -1.2;
    S.meGlow = new THREE.PointLight("#bcd0ff", 1.2, 1.5, 2); S.meGlow.position.set(1.0, 1.25, -1.2); scene.add(S.meGlow);
    S.eyes = makeEyes(); S.eyes.g.position.set(1.42, 1.62, 0.36); S.eyes.g.rotation.y = -Math.PI / 2; S.eyes.g.scale.setScalar(0.5);
  },
  route() {
    const x = TL.extras || [];
    S.msgs = [{ from: "them", text: "are you awake?", at: -5 }, { from: "me", text: "who is this?", at: -4 }, { from: "them", text: "look at your door.", at: -3 },
              { from: "them", text: "don't open it. i'm not in the hallway.", at: -2 }, { from: "them", text: "open it.", at: -1 }];
    S.msgs2 = [{ from: "them", text: "blocking me won't help.", at: x[0] ? x[0].start : 8 }, { from: "them", img: true, at: at("photo", 0.15) }];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.4), "knock"); ev(at("block", 0.1), "click"); ev(S.msgs2[0].at, "buzz"); ev(S.msgs2[1].at, "buzz"); ev(S.msgs2[1].at + 0.2, "sting");
    ev(at("angle", 0.1), "breath"); ev(at("angle", 0.6), "sting_small"); ev(at("call", 0.05), "doorbell"); ev(at("call", 0.55), "doorbell");
    if (x[1]) { ev(x[1].start - 0.05, "sting"); ev(x[1].start, "whisper"); }
    ev(at("end", 0.0), "click"); S.endScare = (x[1] ? x[1].end : at("end", 0.8)) + 0.1; ev(S.endScare, "scare"); ev(S.endScare + 0.6, "ring");
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.6;
    S.closetDoor.rotation.y = -0.22;  // a gap in the closet door
    S.eyes.set(name === "angle" && f > 0.55 ? 0.9 : 0);
    if (name === "photo") { HW.snapshot(V(1.42, 1.55, 0.4), V(1.0, 1.0, -1.5), 55); S.photoCanvas = HW.rtCanvas(); }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const eye = V(1.0, 1.25, -1.75);
    if (name === "angle") return { pos: eye, look: V(1.45, 1.4, 0.5), fov: lerp(50, 22, ease(f)) };
    return { pos: eye, look: V(1.0, 1.0, 0), fov: 55 };
  },
  shake(name) { return name === "angle" ? 0.003 : 0.001; },
  overlay(t, name, f) {
    const x = TL.extras || [];
    if (name === "hook") HW.drawChat(t, S.msgs, {});
    if (name === "block" || name === "photo") {
      const m2 = S.msgs2.map(m => m.img ? Object.assign({}, m, { img: S.photoCanvas }) : m).filter(m => !m.img || m.img);
      HW.drawChat(t, m2, { header: "Unknown (2)", banner: t < at("block", 0.1) + 1.4 && t > at("block", 0.1) ? "Number blocked" : null });
    }
    if (name === "call") HW.drawCall(t, {});
    if (name === "end") HW.drawCall(t, { connected: true, sec: t - at("end") });
    if (name === "angle") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 41);
    if (name === "end" && t > S.endScare + 0.6) { darkness(0.85); stamp("PART 3", t, S.endScare + 0.7, H * 0.42, "#ff2a2a", 130, 0); }
    const speaking = x.some(e => t >= e.start && t < e.end);
    HW.post(t, { glitch: speaking && name === "end" ? 1 : 0, grade: name === "angle" ? "#1a3a5a" : "#202028" });
  }
};
