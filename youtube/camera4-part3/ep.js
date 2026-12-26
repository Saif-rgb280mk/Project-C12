// Camera 4, Part 3: every camera at 2:14 (front door unlocks, footsteps, empty bed, her over me), wake up, motion detected, "Goodnight".
window.EP = {
  title: "CAMERA 4  •  PART 3 (FINAL)", renderScale: 0.6, vignette: 0.7, highlight: "#ff3b3b",
  build() { HW.cctvBuild(); S.sleeper = HW.person(); S.sleeper.g.rotation.y = Math.PI; S.sleeper.g.position.set(1.0, 0.62, -1.3); S.sleeper.pose("bed", 0); },
  cctvBeats: ["hook", "cam1", "cam2", "cam3", "cam4"],
  route() {
    ev(at("hook", 0.05), "dread"); for (const b of ["cam1", "cam2", "cam3", "cam4"]) ev(at(b, 0.02), "static");
    ev(at("cam1", 0.4), "unlock"); ev(at("cam1", 0.6), "creak"); ev(at("cam2", 0.15), "steps"); ev(at("cam3", 0.3), "sting_small"); ev(at("cam4", 0.4), "sting");
    ev(at("woke", 0.1), "breath"); ev(at("buzz", 0.15), "buzz"); ev(at("buzz", 0.4), "beep"); ev(at("screen", 0.0), "riser");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.6), "tremolo");
  },
  update(t, name, f) {
    const cctv = this.cctvBeats.includes(name);
    S.lamp.intensity = 0; S.moon.intensity = 2.5;
    const cam = name === "cam1" ? HW.CAMS.door : name === "cam2" ? HW.CAMS.hall : HW.CAMS.bed; S.ir.intensity = cctv ? 2.6 : 0; S.ir.position.copy(cam.pos);
    S.doorPivot.rotation.y = name === "cam1" ? 0.6 * ease((f - 0.55) * 2) : 0; S.hallLight.intensity = name === "cam2" ? (Math.sin(t * 29) > 0.3 ? 0.5 : 0.05) : 0;
    S.kid.g.visible = name !== "cam3" && name !== "cam4" && name !== "woke" && name !== "buzz" && name !== "screen"; S.kid.g.position.set(1.0, 0.62, -1.55);
    S.sleeper.g.visible = name === "cam4" || name === "screen" || name === "hook";
    if (S.sleeper.g.visible && name !== "hook") S.kid.g.visible = false;
    // her: over me on camera 4, then only on the phone
    const onPhone = name === "screen" || (TL.extras && TL.extras[0] && t >= TL.extras[0].start && t < TL.extras[0].end + 0.05);
    S.lady.g.visible = name === "cam4" || name === "hook" || onPhone; S.lady.g.position.set(0.25, 0, -1.35); S.lady.g.rotation.set(0.25, -Math.PI / 2, 0);
    if (onPhone) { S.lady.g.position.set(0.15, 0, -1.9); S.lady.g.rotation.set(0.1, -2.3, 0); }
    S.lady.g.traverse(o => o.layers.set(onPhone ? 1 : 0));
    S.phone.visible = name === "buzz" || onPhone; S.phoneLight.intensity = S.phone.visible ? 0.8 : 0;
    if (S.phone.visible) { S.sleeper.g.traverse(o => o.layers.set(1)); HW.snapshot(HW.CAMS.bed.pos, V(0.6, 0.8, -1.7), 60); HW.cameraScreen(true, Math.floor(t) % 10); } else { S.sleeper.g.traverse(o => o.layers.set(0)); HW.cameraScreen(false); }
    HW.setClock("2:14");
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "cam1") return Object.assign({ snap: true }, HW.CAMS.door);
    if (name === "cam2") return Object.assign({ snap: true }, HW.CAMS.hall);
    if (["hook", "cam3", "cam4"].includes(name)) return Object.assign({ snap: true }, HW.CAMS.bed);
    const eye = V(1.0, 0.82, -2.02);
    if (name === "woke") return { pos: eye, look: V(lerp(1.0, -1.6, ease(f)), 1.9, lerp(1.0, 2.2, ease(f))), fov: 55 };
    return { pos: eye, look: V(1.0, 0.75, -1.0), fov: name === "screen" ? lerp(55, 38, ease(f)) : 55 };
  },
  filter(t, name) { return this.cctvBeats.includes(name) ? "grayscale(1) contrast(1.35) brightness(1.15)" : "none"; },
  shake(name) { return name === "woke" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end), cctv = this.cctvBeats.includes(name);
    const labels = { hook: "CAM 4", cam1: "CAM 1 - FRONT DOOR", cam2: "CAM 2 - STAIRS", cam3: "CAM 3 - BROTHER", cam4: "CAM 4 - MY ROOM" };
    if (cctv) HW.cctvOverlay(t, labels[name], HW.clock(2 * 3600 + 14 * 60, t - at(name)), { motion: name === "cam2" && Math.floor(t * 3) % 2 === 0 ? [380, 900, 320, 520] : null });
    if (name === "buzz") stamp("MOTION: CAM 4", t, at("buzz", 0.35), H * 0.24, "#ff2a2a", 90, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 33);
    if (name === "end") { edgeGlow("rgba(0,0,0,1)", 0.5); stamp("KEEP THEM ON?", t, at("end", 0.7), H * 0.26, "#ffffff", 100, -0.03); }
    HW.post(t, { glitch: speaking || (cctv && f < 0.08) ? 1 : 0, grade: cctv ? "#203020" : "#1a3a5a" });
  }
};
