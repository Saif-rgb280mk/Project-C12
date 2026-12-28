// Camera 4, Part 2: the camera turned to face me, the recording, something standing over my bed for three hours, "who is the tall lady?"
window.EP = {
  title: "CAMERA 4  •  PART 2", renderScale: 0.6, vignette: 0.7, highlight: "#ff3b3b",
  build() { HW.cctvBuild(); },
  cctvBeats: ["hook", "nobody", "tall", "hours"],
  route() {
    ev(at("hook", 0.1), "static"); ev(at("hook", 0.5), "sting_small"); ev(at("nobody", 0.2), "creak"); ev(at("review", 0.2), "click");
    ev(at("tall", 0.05), "static"); ev(at("tall", 0.3), "sting"); ev(at("tall", 0.3), "dread"); ev(at("hours", 0.1), "tremolo");
    for (let k = 0; k < 4; k++) ev(at("hours", 0.1 + k * 0.22), "static");
    ev(at("morning", 0.1), "birds");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "riser_short"); S.kidAt = x[0].end + 0.1; ev(S.kidAt, "sting"); }
    ev(at("end", 0.3), "beep"); ev(at("end", 0.7), "boom");
  },
  update(t, name, f) {
    const cctv = this.cctvBeats.includes(name), morning = name === "morning" || (TL.extras && TL.extras[0] && t >= TL.extras[0].start && !after(t, "end"));
    S.lamp.intensity = 0; S.moon.intensity = morning ? 0 : 2.5; S.ir.intensity = cctv ? 2.6 : 0;
    S.sun.intensity = morning ? 3 : 0; S.sun.color.set("#ffe2b8"); S.hemi.intensity = morning ? 0.9 : 0.22; renderer.toneMappingExposure = morning ? 1.3 : 2.4;
    // "my room": the same bed, an older sleeper; the kid is in his own room in the morning scene
    S.kid.g.visible = morning; if (morning) { S.kid.g.rotation.y = 0; S.kid.pose("standing"); S.kid.g.position.set(-0.2, 0, 0.6); S.kid.drawFace(0, true); S.kid.head.rotation.x = -0.25; }
    S.sleeper = S.sleeper || (() => { const p = HW.person(); p.g.rotation.y = Math.PI; p.g.position.set(1.0, 0.62, -1.3); p.pose("bed", 0); return p; })();
    S.sleeper.g.visible = !morning;
    // me, standing in the doorway, seen by the camera that turned around
    S.watcher = S.watcher || (() => { const p = HW.person(); p.g.position.set(-1.2, 0, 2.15); p.g.rotation.y = Math.atan2(-(1.4 + 1.2), -(0.2 - 2.15)); p.drawFace(0, true); return p; })();
    S.watcher.g.visible = name === "hook" || name === "nobody"; S.doorPivot.rotation.y = S.watcher.g.visible ? 1.2 : 0;
    const cam = name === "hook" || name === "nobody" ? { pos: V(1.4, 2.0, 0.2), look: V(-1.4, 1.5, 2.2), fov: 70 } : HW.CAMS.bed;
    S.ir.position.copy(cam.pos);
    // the lady standing over my bed in the recording
    const show = name === "tall" || name === "hours";
    S.lady.g.visible = show; S.lady.g.position.set(1.0 - 0.75, 0, -1.35); S.lady.g.rotation.set(0.25, -Math.PI / 2, 0);
    S.phone.visible = name === "review" || name === "end"; S.phoneLight.intensity = S.phone.visible ? 0.8 : 0;
    if (S.phone.visible) { S.lady.g.visible = name === "review"; HW.snapshot(HW.CAMS.bed.pos, HW.CAMS.bed.look, 78); HW.cameraScreen(true, Math.floor(t) % 10); } else HW.cameraScreen(false);
    S.windowM.map = morning ? (S.dayWin = S.dayWin || HW.canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#9cc7ff"); gr.addColorStop(1, "#fff1d6"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); })) : (S.nightWin = S.nightWin || S.windowM.map);
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "nobody") return { pos: V(1.4, 2.0, 0.2), look: V(-1.4, 1.5, 2.2), fov: 70, snap: true };
    if (name === "tall" || name === "hours") return Object.assign({ snap: true }, HW.CAMS.bed, { fov: name === "hours" ? lerp(78, 55, f) : 78 });
    if (name === "review" || name === "end") return { pos: V(-1.2, 1.5, 1.2), look: V(-1.2, 1.25, 0.4), fov: name === "end" ? lerp(55, 40, f) : 55 };
    return { pos: V(-0.9, 1.6, 1.6), look: V(-0.2, 1.0, 0.6), fov: 55 };
  },
  filter(t, name) { return this.cctvBeats.includes(name) ? "grayscale(1) contrast(1.35) brightness(1.15)" : "none"; },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end), cctv = this.cctvBeats.includes(name);
    if (cctv) HW.cctvOverlay(t, name === "hook" || name === "nobody" ? "CAM 4 - FACING YOU" : "CAM 4 - PLAYBACK", name === "hours" ? HW.clock(2 * 3600 + 14 * 60 + Math.floor(f * 10800), 0) : HW.clock(2 * 3600 + 14 * 60, t - at(name)));
    if (name === "hours") stamp("3 HOURS", t, at("hours", 0.3), H * 0.27, "#ff2a2a", 110, 0);
    if (S.kidAt && t > S.kidAt && t < S.kidAt + 1.6) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (name === "end" && f > 0.8) { darkness(Math.min(0.85, (f - 0.8) * 5)); stamp("PART 3", t, at("end", 0.86), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: (name === "tall" && f > 0.28 && f < 0.36) || (cctv && Math.floor(t * 4) % 13 === 0) ? 1 : 0, grade: cctv ? "#203020" : "#1a3a5a" });
  }
};
