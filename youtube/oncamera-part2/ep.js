// Only on Camera, Part 2: camera pointed at the dark all night, 200 new photos, all of me sleeping from above my bed,
// the last one is a video: something leans down to my ear. "Wake up."
window.EP = {
  title: "ONLY ON CAMERA  •  PART 2", renderScale: 0.62, vignette: 0.6, highlight: "#ffd23f",
  captionY(name) { return name === "gallery" || name === "worse" ? 0.86 : 0.64; },
  filter(t, name, f) { return name === "video" || name === "end" || name === "hook" ? "grayscale(1) contrast(1.3) brightness(1.35)" : "none"; },
  build() {
    HW.build(); S.irL = new THREE.PointLight("#ffffff", 0, 6, 1.4); S.irL.position.set(-0.9, 1.3, -0.2); scene.add(S.irL); S.mirror.visible = false; S.patch.visible = false; S.box.visible = false; S.me.g.visible = false; camera.layers.enable(1);
    S.fig.g.visible = false; S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(113) })); S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
    S.sleeper = HW.person({ shirt: "#3d5a80" }); S.sleeper.g.rotation.y = Math.PI; S.sleeper.g.position.set(1.0, 0.62, -1.3); S.sleeper.pose("bed", 0); S.sleeper.g.visible = false;
  },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dark"); ev(at("hook", 0.4), "breath"); ev(at("gallery", 0.05), "ding"); ev(at("gallery", 0.4), "sting_small");
    ev(at("me", 0.2), "sting"); ev(at("worse", 0.4), "click"); ev(at("video", 0.1), "static"); ev(at("video", 0.3), "breath"); ev(at("video", 0.6), "tremolo");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.2; S.hallLight.intensity = 0; S.irL.intensity = name === "video" || name === "end" || name === "hook" ? 4 : 0;
    S.sleeper.g.visible = name === "me" || name === "video" || name === "end";
    const fg = S.fig.g; fg.visible = name === "video" || name === "end";
    if (fg.visible) { fg.position.set(0.15, 0, -1.9); fg.rotation.set(0.0, -Math.PI / 2, 0); const lean = name === "end" ? 1 : ease(f); fg.rotation.z = 0; fg.children.forEach(() => {}); fg.rotation.x = 0; fg.rotation.order = "YXZ"; fg.rotation.x = 0.45 * lean; }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(-1.6, 1.0, -0.6), look: V(1.4, 0.9, 1.2), fov: 62 };
    if (name === "me") return { pos: V(1.0, 2.5, -1.4), look: V(1.0, 0.0, -1.42), fov: lerp(70, 55, ease(f)) };
    return { pos: V(-0.9, 1.3, -0.2), look: V(0.3, 1.25, -1.85), fov: name === "end" ? lerp(52, 30, ease(f)) : 56 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") { HW.camUI(t, { mode: "PHOTO" }); stamp("ALL NIGHT", t, at("hook", 0.3), H * 0.2, "#ffd23f", 110, -0.03); }
    if (name === "gallery") { HW.gallery(t, ease(f * 2)); stamp("200 NEW PHOTOS", t, at("gallery", 0.4), H * 0.62, "#ff2a2a", 76, 0); }
    if (name === "me") { HW.camUI(t, { mode: "PHOTO" }); stamp("FROM ABOVE MY BED", t, at("me", 0.25), H * 0.2, "#ff2a2a", 76, 0); }
    if (name === "worse") { HW.gallery(t, 1, { video: true, hi: f > 0.4 }); }
    if (name === "video" || name === "end") HW.camUI(t, { mode: "VIDEO", sec: t - at("video") });
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 113);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.7 : 0, grade: "#1a2440" });
  }
};
