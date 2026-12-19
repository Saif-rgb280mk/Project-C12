// Part 3: The Other Bloxy. A faceless copy mirrors him, refuses to wave, grows a smile, walks over the void. Bloxy jumps into the dark.
window.EP = {
  title: "RAINBOW OBBY  •  PART 3", vignette: 0.6, highlight: "#ff5a5a",
  build() {
    darkWorld();
    const ZS = [0, -5.5, -11];
    S.rowL = ZS.map(z => darkPlatform(-2.6, 0, z, 3, 3.4));
    S.rowR = ZS.map(z => darkPlatform(2.6, 0, z, 3, 3.4));
    S.bloxy = makeBloxy({ at: V(-2.6, 0, 0) });
    S.copy = makeBloxy({ at: V(2.6, 0, 0), skin: "#c9c3b8", shirt: "#3a3a48", pants: "#2a2a36", face: "none", sfx: false });
    // the soft, warm thing far below: a huge dark-red glowing dome
    S.dome = new THREE.Mesh(new THREE.SphereGeometry(5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#5a0a12", emissive: "#ff1a2a", emissiveIntensity: 0.25, roughness: 0.35 }));
    S.dome.scale.set(1, 0.35, 1); S.dome.position.set(-8, -16, -11); scene.add(S.dome);
    S.domeLight = new THREE.PointLight("#ff2a3a", 0, 16); S.domeLight.position.set(-8, -12, -11); scene.add(S.domeLight);
  },
  route() {
    const b = S.bloxy, c = S.copy;
    // the copy does the same moves a hair later
    const both = (name, toB, toC, opts = {}) => { seq(b, name, [{ to: toB, ...opts }], opts.pin ?? 0.1, opts.pout ?? 0.35); seq(c, name, [{ to: toC, ...opts }], (opts.pin ?? 0.1) + 0.03, (opts.pout ?? 0.35) - 0.03); };
    both("jump", V(-2.6, 0, -5.5), V(2.6, 0, -5.5));
    both("stop", V(-2.6, 0, -11), V(2.6, 0, -11), { pin: 0.05, pout: 0.55 });
    seq(c, "walk", [{ to: V(-0.4, 0, -11), type: "float", w: 1, p: 0 }], 0.05, 0.05);
    seq(b, "walk", [{ to: V(-3.7, 0, -11), type: "walk", w: 1, p: 0.6 }], 0.25, 0.05);
    seq(b, "fall", [{ to: V(-8, -14.25, -11), h: 2.2, w: 1, p: 0.05 }], 0.08, 0.02);
    ev(at("hook", 0.5), "sting"); ev(at("nowave", 0.4), "sting"); ev(at("smile", 0.8), "sting");
    for (let t = at("walk", 0.05); t < at("walk", 0.95); t += 0.5) ev(t, "step");
    ev(at("land", 0.05), "boom"); for (let t = at("land", 0.2); t < TL.total; t += 0.85) ev(t, "step");
  },
  update(t, name, f) {
    const b = S.bloxy, c = S.copy;
    const faceEach = name === "wave" || name === "nowave" || name === "smile" || name === "walk";
    const rb = poseRig(b, t, { yaw: faceEach ? -Math.PI / 2 : name === "hook" || name === "copy" ? 0 : null });
    poseRig(c, t, { yaw: faceEach ? Math.PI / 2 : name === "hook" || name === "copy" ? 0 : null, walkSpeed: 6 });
    // copy mirrors head turns while "copying"
    if (name === "copy") { const y = Math.sin(f * Math.PI * 3) * 0.6; b.head.rotation.y = y; c.head.rotation.y = y; }
    if (name === "hook") { c.head.rotation.y = Math.sin(t * 0.7) * 0.05; }
    // wave: Bloxy waves, copy stays still
    if (name === "wave") { b.armR.rotation.z = -2.6 + Math.sin(t * 14) * 0.35; }
    if (name === "nowave") { c.armL.rotation.z = c.armR.rotation.z = 0; c.head.rotation.z = Math.sin(f * Math.PI) * 0.25; }
    if (name === "walk") { c.armL.rotation.x = c.armR.rotation.x = -1.4; c.legL.rotation.x = Math.sin(t * 6) * 0.3; c.legR.rotation.x = -Math.sin(t * 6) * 0.3; }
    // the smile slowly appears, then stays
    const smile = after(t, "smile") ? ease(local(t, "smile") * 1.15) : 0;
    drawFace(c, smile > 0 ? "creep" : "none", smile);
    drawFace(b, { hook: "scared", copy: "scared", jump: "determined", stop: "smirk", wave: "smile", nowave: "scared", smile: "shock", walk: "scared", fall: "shock", land: "shock", end: "scared" }[name]);
    // the dome breathes like something alive
    const live = after(t, "land") ? 1 : 0, beat = Math.pow(Math.max(0, Math.sin(t * 7.4)), 8);
    S.dome.scale.set(1 + beat * 0.03 * live, 0.35 + beat * 0.04 * live, 1 + beat * 0.03 * live);
    S.dome.material.emissiveIntensity = 0.25 + live * (0.35 + beat * 0.5); S.domeLight.intensity = live * (2 + beat * 2);
    S.dust.rotation.y = t * 0.01; S.stars.rotation.y = t * 0.004;
    S.rowL.concat(S.rowR).forEach((p, i) => p.g.position.y = p.top + Math.sin(t * 1.1 + i) * 0.05 - (i === 0 || i === 3 ? 0 : 0));
    // camera focus point
    if (name === "fall" || name === "land" || name === "end") return rb.p;
    return V(0, 0, rb.p.z);
  },
  shot(name, f, t, fp) {
    const z = fp.z;
    switch (name) {
      case "hook": return { pos: V(lerp(1.4, 0.8, f), 2.4, -5.8 + lerp(0, 0.8, f)), look: V(2.6, 1.8, 0), fov: 46 };
      case "copy": return { pos: V(0, 3, z - 8), look: V(0, 1.4, z), fov: 55 };
      case "jump": return { pos: V(9, 4, z + 1), look: V(0, 1.2, z - 1), fov: 55 };
      case "stop": return { pos: V(0, 3.2, z - 8.5), look: V(0, 1.2, z), fov: 50 };
      case "wave": return { pos: V(-2.6 + 1.6, 2.1, -11 - 2.8), look: V(-2.6, 1.9, -11), fov: 48 };
      case "nowave": return { pos: V(2.6 - 1.4, 2.1, -11 - 2.6), look: V(2.6, 1.9, -11), fov: 44 };
      case "smile": return { pos: V(lerp(1.4, 1.75, f), 1.95, lerp(-13.4, -12.2, f)), look: V(2.6, 1.85, -11), fov: 40 };
      case "walk": return { pos: V(-6.5, 3.2, -14), look: V(0, 1.4, -11), fov: 55 };
      case "fall": return { pos: V(-3, 3.5, -8), look: fp.clone().add(V(0, 0.5, 0)), fov: 58 };
      case "land": return { pos: V(-4, -11.5, -6.5), look: V(-8, -13.5, -11), fov: 55, snap: true };
      case "end": return { pos: V(lerp(-2, 0, ease(f)), lerp(-10, -4, ease(f)), lerp(-3, 2, ease(f))), look: V(-8, -14, -11), fov: 55, snap: true };
    }
  },
  shake(name, f) { return name === "land" ? 0.15 * Math.max(0, 1 - f * 3) : name === "smile" && f > 0.8 ? 0.05 : 0; },
  overlay(t, name, f) {
    if (name === "hook") stamp("NO FACE?!", t, at("hook", 0.7), H * 0.28, "#ff4d5a", 120, -0.05);
    if (name === "nowave") edgeGlow("rgba(0,0,0,0.95)", 0.5);
    if (name === "smile") edgeGlow("rgba(255,0,20,0.9)", ease(f) * 0.6);
    if (name === "fall") darkness(ease((f - 0.5) * 2) * 0.6);
    if (name === "land" || name === "end") edgeGlow("rgba(255,0,20,0.9)", 0.3 + Math.pow(Math.max(0, Math.sin(t * 7.4)), 8) * 0.4);
    if (name === "end") { stamp("WHAT IS IT?", t, at("end", 0.4), H * 0.27, "#ffffff", 110, -0.03); stamp("COMMENT YOUR GUESS", t, at("end", 0.6), H * 0.27 + 130, "#ff4d5a", 60, -0.03); }
  }
};
