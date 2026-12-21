// Only on Camera, Part 3 (final): the phone in the drawer keeps clicking, the screen says recording, it shows me
// holding the phone... and it, behind me. "Turn around." It leans closer to the screen. I never turned around.
window.EP = {
  title: "ONLY ON CAMERA  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.6, highlight: "#ffd23f",
  build() {
    HW.build(); S.mirror.visible = false; S.patch.visible = false; S.box.visible = false; S.me.g.visible = false;
    S.fig.g.visible = true; S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(117) })); S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
    // the desk drawer with the phone glowing inside
    S.drawer = new THREE.Group(); S.drawer.position.set(-1.68, 0.62, -0.6); scene.add(S.drawer);
    const dm = new THREE.MeshStandardMaterial({ color: "#3b2a20" }); const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.5), dm); S.drawer.add(box);
    const front = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.52), dm); front.position.x = 0.26; S.drawer.add(front);
    S.dScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.075), new THREE.MeshBasicMaterial({ map: textTexture("\u25CF REC", 256, 128, "#ff3030", "#000"), toneMapped: false })); S.dScreen.rotation.x = -Math.PI / 2; S.dScreen.position.set(0, 0.065, 0); S.drawer.add(S.dScreen);
    S.dLight = new THREE.PointLight("#ffffff", 0, 2, 2); S.dLight.position.set(-1.4, 0.75, -0.6); scene.add(S.dLight);
    S.self = HW.person({ shirt: "#3d5a80" }); S.self.g.visible = false;
  },
  route() {
    const x = TL.extras || [];
    for (let k = 0; k < 3; k++) ev(at("hook", 0.2 + k * 0.25), "click"); for (let k = 0; k < 4; k++) ev(at("click", 0.1 + k * 0.22), "click");
    ev(at("open", 0.1), "creak"); ev(at("open", 0.5), "sting_small"); ev(at("screen", 0.4), "sting"); ev(at("screen", 0.45), "heartbeat");
    if (x[0]) { ev(x[0].start, "whisper"); } ev(at("still", 0.2), "breath"); ev(at("still", 0.5), "tremolo");
    S.scareAt = at("end", 0.55); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 1.4; S.moon.intensity = 1.8;
    const clk = name === "hook" || name === "click"; const flick = clk && (((t * 4.3) % 1) < 0.08);
    S.dLight.intensity = flick ? 3 : name === "open" ? 1.2 : 0;
    S.drawer.position.x = name === "open" || name === "screen" || name === "still" || name === "end" ? -1.68 + 0.3 * ease(name === "open" ? f * 2 : 1) : -1.68;
    const onScreen = name === "screen" || name === "still"; if (onScreen) camera.layers.enable(1); else camera.layers.disable(1);
    const me = S.self; me.g.visible = onScreen; if (onScreen) { me.pose("standing"); me.g.position.set(-1.0, 0, -0.6); me.g.rotation.y = Math.PI / 2; me.armR.rotation.x = -1.0; me.armL.rotation.x = -1.0; }
    const fg = S.fig.g; fg.position.set(lerp(-0.4, -0.55, name === "still" ? ease(f) : 0), 0, -0.6); fg.rotation.set(0, Math.PI / 2 + 0.25, 0); fg.rotation.order = "YXZ"; fg.rotation.x = name === "still" ? 0.25 * ease(f) : 0;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "click") return { pos: V(-0.8, 1.2, -0.3), look: V(-1.6, 0.62, -0.6), fov: name === "click" ? lerp(50, 36, ease(f)) : 56 };
    if (name === "open") return { pos: V(-1.2, 1.25, -0.5), look: V(-1.4, 0.62, -0.6), fov: lerp(56, 36, ease(f)) };
    if (name === "screen" || name === "still") return { pos: V(1.6, 1.7, -0.3), look: V(-0.8, 1.4, -0.6), fov: name === "still" ? lerp(50, 34, ease(f)) : 56 };
    return { pos: V(-1.15, 1.3, -0.55), look: V(-1.4, 0.62, -0.6), fov: lerp(36, 24, ease(f)) };
  },
  shake(name) { return name === "still" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("CLICK", t, at("hook", 0.2), H * 0.24, "#ffffff", 130, -0.03);
    if (name === "open" && f > 0.5) stamp("RECORDING", t, at("open", 0.52), H * 0.24, "#ff2a2a", 110, 0);
    if (name === "screen" || name === "still") { HW.camUI(t, { mode: "VIDEO", sec: t - at("screen") }); if (name === "screen" && f > 0.4) stamp("BEHIND ME", t, at("screen", 0.42), H * 0.2, "#ff2a2a", 110, 0); }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (name === "end" && f < 0.55) stamp("DON'T TURN AROUND", t, at("end", 0.05), H * 0.24, "#ff2a2a", 76, 0);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 119);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("WOULD YOU?", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 110, 0); }
    HW.post(t, { glitch: speaking ? 0.7 : 0, grade: "#1a2440" });
  }
};
