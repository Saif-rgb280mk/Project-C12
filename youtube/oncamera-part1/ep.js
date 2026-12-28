// Only on Camera, Part 1: the phone camera sees something my eyes can't. A tall shape in the doorway (only on camera),
// empty when I turn around, closer in the next photo, flash: right next to me. "I can see you too."
window.EP = {
  title: "ONLY ON CAMERA  •  PART 1", renderScale: 0.62, vignette: 0.6, highlight: "#ffd23f",
  build() {
    HW.build(); S.mirror.visible = false; S.patch.visible = false; S.box.visible = false; S.me.g.visible = false;
    S.fig.g.visible = true; S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(111) })); S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
    S.self = HW.person({ shirt: "#3d5a80" }); S.self.g.visible = false; S.doorPivot.rotation.y = -1.7;
  },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "click"); ev(at("hook", 0.4), "sting_small"); ev(at("selfie", 0.3), "click"); ev(at("selfie", 0.55), "sting");
    ev(at("turn", 0.1), "whoosh"); ev(at("turn", 0.4), "dread"); ev(at("again", 0.3), "click"); ev(at("again", 0.35), "sting"); ev(at("flash", 0.6), "click"); ev(at("flash", 0.62), "sting");
    ev(at("end", 0.1), "heartbeat"); if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    const phone = name !== "turn"; if (phone) camera.layers.enable(1); else camera.layers.disable(1);
    S.lamp.intensity = 0.9; S.hallLight.intensity = 6; S.hallLight.position.set(-1.2, 2.0, 4.0); S.moon.intensity = 1.6;
    const fg = S.fig.g; fg.rotation.y = 0.15;
    if (name === "hook" || name === "selfie" || name === "turn") fg.position.set(-1.2, 0, 2.75);
    if (name === "again") fg.position.set(-0.6, 0, 0.9);
    if (name === "flash" || name === "end") { fg.position.set(0.05, 0, -0.1); fg.rotation.y = 0.45; }
    const me = S.self; me.g.visible = name === "selfie"; if (me.g.visible) { me.pose("standing"); me.g.position.set(-0.2, 0, 0.55); me.g.rotation.y = 0; me.drawFace(0.3, true); me.armR.rotation.x = -1.4; }
    S.flash.intensity = (name === "flash" && f > 0.6) || name === "end" ? 4 : 0;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const eye = V(0.35, 1.55, -0.75);
    if (name === "hook") return { pos: eye, look: V(-1.2, 1.4, 2.6), fov: lerp(50, 32, ease(f)) };
    if (name === "selfie") return { pos: V(-0.15, 1.65, -0.35), look: V(-0.6, 1.5, 2.6), fov: 62 };
    if (name === "turn") return { pos: eye, look: V(-1.2, 1.4, 2.6), fov: 46 };
    if (name === "again") return { pos: eye, look: V(-0.6, 1.85, 0.9), fov: 56 };
    return { pos: eye, look: V(0.05, 2.0, -0.15), fov: name === "end" ? lerp(56, 40, ease(f)) : 56 };
  },
  shake(name) { return 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name !== "turn") HW.camUI(t, { mode: name === "selfie" ? "SELFIE" : "PHOTO", flash: name === "flash" || name === "end", press: (name === "again" && Math.abs(f - 0.3) < 0.04) || (name === "flash" && Math.abs(f - 0.6) < 0.04), focus: name === "hook" ? [W * 0.3, H * 0.42] : null });
    if ((name === "again" && f > 0.3 && f < 0.36) || (name === "flash" && f > 0.6 && f < 0.68)) tint("#fff", 0.8);
    if (name === "hook" && f > 0.4) stamp("ONLY ON CAMERA", t, at("hook", 0.42), H * 0.2, "#ffd23f", 90, -0.03);
    if (name === "turn" && f > 0.35) stamp("EMPTY", t, at("turn", 0.37), H * 0.24, "#ffffff", 130, 0);
    if (name === "again" && f > 0.35) stamp("CLOSER", t, at("again", 0.37), H * 0.2, "#ff2a2a", 120, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 111);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.7 : 0, grade: "#1a2440" });
  }
};
