// The $1 Mirror, Part 3: the order history ("Return processed: 1 person"), 10,000 reviews at 3:03, the doorbell, the photo.
window.EP = {
  title: "THE $1 MIRROR  •  PART 3", renderScale: 0.62, vignette: 0.8, highlight: "#ff3b3b",
  build() {
    HW.build();
    S.box.visible = false;
    S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0.62, -1.3); S.me.pose("bed", 0);
    S.fig.g.position.set(-0.6, 0, 0.9); S.fig.g.rotation.y = -2.4;
    S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(8) }));
    S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
  },
  route() {
    ev(at("hook", 0.1), "click"); ev(at("app", 0.1), "click"); ev(at("returned", 0.2), "sting"); ev(at("reviews", 0.05), "click");
    ev(at("said", 0.1), "whisper"); ev(at("said", 0.5), "riser_short"); ev(at("bell", 0.15), "doorbell"); ev(at("bell", 0.15), "sting_small");
    ev(at("box2", 0.05), "creak"); ev(at("photo", 0.1), "paper"); ev(at("photo", 0.4), "heartbeat");
    const x = TL.extras || [];
    if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.0), "dark"); ev(at("end", 0.7), "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.0;
    const phonePages = ["hook", "app", "returned", "reviews", "said"];
    S.phone.visible = phonePages.includes(name); S.phoneLight.intensity = S.phone.visible ? 1.0 : 0;
    S.phone.position.set(0, -0.03, name === "hook" ? -0.3 : -0.2);
    if (name === "hook" || name === "app") HW.screen("orders", {});
    if (name === "returned") HW.screen("orders", { returned: Math.round(ease(f * 2.5) * 10) / 10 });
    if (name === "reviews") HW.screen("reviews", { scroll: Math.round(f * 600) });
    if (name === "said") HW.screen("reviews", { scroll: 600, red: true });
    // doorbell, door, the second box
    const open = after(t, "box2") ? ease(local(t, "box2") * 2) : 0;
    S.doorPivot.rotation.y = 1.35 * open; S.box2.visible = after(t, "box2");
    S.hallLight.intensity = after(t, "box2") ? (Math.sin(t * 37) > -0.6 ? 1.2 : 0.1) : 0;
    // the photo: the bed seen from inside the mirror, with me asleep in it
    S.photo.visible = name === "photo";
    S.me.g.visible = true; S.me.drawFace(0, false);
    if (S.photo.visible) HW.snapshot(V(1.0, 1.35, 2.4), V(1.0, 0.7, -1.4), 48);
    S.fig.g.visible = after(t, "end");
    HW.setClock("3:03");
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const bedEye = V(1.0, 0.82, -2.02);
    switch (name) {
      case "hook": return { pos: bedEye, look: V(1.0, 0.75, -1.0), fov: 55 };
      case "app": case "returned": return { pos: bedEye, look: V(1.0, 0.72, -1.0), fov: lerp(55, 46, f) };
      case "reviews": case "said": return { pos: bedEye, look: V(1.0, 0.72, -1.0), fov: name === "said" ? lerp(46, 34, f) : 46 };
      case "bell": return { pos: V(0.9, 1.2, -1.6), look: V(-1.2, 1.1, 2.5), fov: 55 };
      case "box2": return { pos: V(-1.2, 1.55, lerp(1.0, 2.0, ease(f))), look: V(-1.2, lerp(1.1, 0.2, ease(f)), 3.4), fov: 55 };
      case "photo": return { pos: V(-1.2, 1.5, 2.1), look: V(-1.2, 1.1, 1.2), fov: 50 };
      case "end": return { pos: V(-1.1, 1.55, 2.05), look: V(1.0, 1.35, 2.47), fov: lerp(55, 35, ease(f)), snap: true };
    }
  },
  shake(name, f) { return name === "box2" || name === "photo" ? 0.004 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "returned" && f > 0.3) stamp("1 × PERSON", t, at("returned", 0.35), H * 0.22, "#ff2a2a", 110, -0.04);
    if (name === "reviews") stamp("10,000 REVIEWS", t, at("reviews", 0.3), H * 0.22, "#ffffff", 90, 0);
    if (name === "said") edgeGlow("rgba(200,0,10,0.9)", 0.4);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 8);
    if (name === "end") { darkness(Math.min(0.75, f)); stamp("PART 4", t, at("end", 0.6), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "returned" && Math.abs(f - 0.35) < 0.05) ? 1 : 0 });
  }
};
