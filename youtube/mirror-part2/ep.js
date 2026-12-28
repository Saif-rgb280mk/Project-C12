// The $1 Mirror, Part 2: the blanket, knocking from inside the glass, "Let me out", the empty bed, the tall figure.
window.EP = {
  title: "THE $1 MIRROR  •  PART 2", renderScale: 0.62, vignette: 0.8, highlight: "#ff3b3b",
  build() {
    HW.build();
    S.box.visible = false;
    S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0.62, -1.3); S.me.pose("bed", 0);
    S.fig.g.position.set(1.35, 0, -2.0); S.fig.g.rotation.y = Math.PI;
    S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(5) }));
    S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
  },
  route() {
    S.knocks = [];
    const k1 = at("knock", 0.55), k2 = at("three", 0.1);
    for (const base of [k1, k2]) { ev(base, "knock"); for (let j = 0; j < 3; j++) S.knocks.push(base + j * 0.42); }
    const x = TL.extras || [];
    if (x[0]) { ev(x[0].start - 0.05, "sting_small"); ev(x[0].start, "whisper"); for (let j = 0; j < 3; j++) S.knocks.push(x[0].end + 0.05 + j * 0.3); ev(x[0].end + 0.05, "knock"); }
    ev(at("hook", 0.6), "sting_small"); ev(at("sheet", 0.15), "paper"); ev(at("slide", 0.3), "riser_short"); ev(at("slide", 0.55), "paper");
    ev(at("empty", 0.1), "creak"); ev(at("gone", 0.0), "sting"); ev(at("behind", 0.0), "riser"); ev(at("behind", 0.5), "heartbeat");
    if (x[1]) { ev(x[1].start - 0.05, "sting"); ev(x[1].start, "whisper"); S.scareAt = x[1].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.0), "dark");
  },
  update(t, name, f) {
    S.lamp.intensity = name === "sheet" ? 1.3 : 0; S.moon.intensity = 2.4;
    // blanket on the mirror from the "sheet" beat until it slides off
    const slideT = at("slide", 0.5), covered = after(t, "sheet", 0.3);
    S.blanket.visible = covered && t < slideT + 0.9;
    if (S.blanket.visible) {
      const drop = after(t, "sheet", 0.3) ? ease((t - at("sheet", 0.3)) / 0.5) : 0;
      S.blanket.position.y = lerp(2.6, 1.3, drop) - (t > slideT ? Math.pow((t - slideT) / 0.9, 2) * 1.6 : 0);
      HW.blanket(t, S.knocks);
    }
    // reflection: me in bed (before), then the bed is empty and the figure stands by the bed
    S.me.g.visible = !after(t, "empty") && after(t, "knock");
    S.fig.g.visible = after(t, "behind") && !after(t, "end");
    if (S.fig.g.visible) { const lean = ease(local(t, "behind")); S.fig.g.rotation.x = -0.05 * lean; S.fig.arms.forEach((a, i) => a.rotation.x = -0.25 * lean); }
    HW.setClock("3:03");
    return V(1, 1, 0);
  },
  shot(name, f, t) {
    const bedEye = V(1.0, 0.82, -2.02), mirror = V(1.0, 1.35, 2.47);
    switch (name) {
      case "hook": return { pos: V(1.0, 1.55, lerp(0.2, 1.1, ease(f))), look: mirror, fov: 50 };
      case "sheet": return { pos: V(1.0, 1.6, 1.0), look: V(1.0, 1.3, 2.47), fov: 55 };
      case "knock": case "three": return { pos: bedEye, look: mirror, fov: lerp(40, 28, f) };
      case "slide": return { pos: bedEye, look: mirror.clone().add(V(0, -0.2, 0)), fov: 30 };
      case "empty": return { pos: bedEye, look: mirror, fov: lerp(30, 22, f) };
      case "gone": return { pos: bedEye, look: mirror.clone().add(V(0, -0.2, 0)), fov: 16 };
      case "behind": return { pos: bedEye, look: mirror, fov: lerp(16, 12, ease(f)) };
      case "end": return { pos: bedEye, look: V(lerp(1.0, 2.0, ease(f * 1.5)), 1.0, lerp(2.47, -1.5, ease(f * 1.5))), fov: 55, snap: true };
    }
  },
  shake(name, f) { return name === "behind" ? 0.006 : name === "knock" || name === "three" ? 0.003 : 0.0018; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    // the knocks shake the screen a little
    let kick = 0; for (const kt of S.knocks) { const d = t - kt; if (d > 0 && d < 0.12) kick = 1 - d / 0.12; }
    if (kick > 0) tint("#000000", 0.25 * kick);
    if (name === "three") stamp("3:03", t, at("three", 0.6), H * 0.25, "#ff2a1a", 130, 0);
    if (name === "gone") { edgeGlow("rgba(0,0,0,1)", 0.7); }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 5);
    if (name === "end") { darkness(Math.min(0.9, f * 1.4)); stamp("PART 3", t, at("end", 0.5), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "gone" && f < 0.15) ? 1 : 0 });
  }
};
