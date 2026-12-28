// Part 2: Inside Stage 11. Dark void, footsteps, lights out, red eyes, a red checkpoint, and statues of other Bloxys.
window.EP = {
  title: "RAINBOW OBBY  •  PART 2", vignette: 0.6, highlight: "#ff5a5a",
  build() {
    darkWorld();
    S.door = makeDoor(0, 0, 3.6);
    S.start = darkPlatform(0, 0, 0, 5, 6);
    S.P = [[0, 0.3, -6], [1, 0.6, -11], [-1, 0.9, -16], [0, 1.2, -21], [1.2, 1.5, -26], [-1, 1.8, -31], [0, 2.1, -36]].map(([x, y, z]) => darkPlatform(x, y, z));
    S.red = platform(0, 2.4, -42, 4.5, 4.5, "#6a0f18", { emissive: "#ff1a2a", ei: 0.25 });
    S.redLight = new THREE.PointLight("#ff2030", 0, 14); S.redLight.position.set(0, 4.5, -42); scene.add(S.redLight);
    S.eyes = makeEyes(); S.eyes.g.scale.setScalar(2.4);
    S.bloxy = makeBloxy({ at: V(0, 0, 2.4) });
    // other Bloxys frozen on floating platforms around the red checkpoint (grey, faceless)
    S.statues = [[-7, 3.5, -46, 0.6], [7, 4.5, -47, -0.6], [-9, 1.5, -38, 1.2], [9, 2.5, -39, -1.2], [-4, 6.5, -52, 0.3], [5, 7.5, -53, -0.3]].map(([x, y, z, r]) => {
      darkPlatform(x, y, z, 2.6, 2.6);
      const s = makeBloxy({ at: V(x, y, z), skin: "#8b8b96", shirt: "#5a5a66", pants: "#4a4a55", face: "none", sfx: false });
      s.av.rotation.y = r; s.fixedYaw = r; return s;
    });
  },
  route() {
    const b = S.bloxy, on = p => V(p.x, p.top, p.z);
    seq(b, "hook", [{ to: V(0, 0, 0.2), type: "walk", w: 1, p: 0.2 }], 0.25, 0.1);
    seq(b, "float", [{ to: on(S.P[0]) }, { to: on(S.P[1]) }], 0.08, 0.15);
    seq(b, "out", [{ to: on(S.P[2]), p: 0.6 }], 0.05, 0.05);
    seq(b, "run", S.P.slice(3).map(p => ({ to: on(p), p: 0.05 })), 0.02, 0.04);
    seq(b, "red", [{ to: on(S.red), p: 0.6 }], 0.05, 0.1);
    const land = b.segs.find(s => s.b.z === S.P[2].z);
    S.lightsOut = land.t1; ev(land.t1, "flicker"); ev(land.t1 + 0.05, "flicker");
    for (let t = at("steps", 0.05); t < at("steps", 0.95); t += 0.42) ev(t, "step");
    ev(at("eyes", 0.06), "sting"); ev(at("red", 0.45), "boom"); ev(at("whisper", 0.05), "sting"); ev(at("end", 0.3), "boom");
    for (let t = at("eyes"); t < at("eyes") + 0.25; t += 0.08) ev(t, "flicker");
  },
  update(t, name, f) {
    const b = S.bloxy;
    let yaw = null;
    if (name === "turn") yaw = lerp(0, Math.PI, ease(f * 2.5)) - lerp(0, Math.PI, ease((f - 0.65) * 3));
    if (name === "eyes") yaw = lerp(0, Math.PI, ease(f * 4));
    if (name === "whisper" || name === "end") yaw = 0;
    const r = poseRig(b, t, { yaw });
    if (name === "dark") b.head.rotation.y = Math.sin(f * Math.PI * 2) * 0.6;
    if (name === "steps") { b.head.rotation.y = Math.sin(f * 9) * 0.15; b.body.rotation.z = 0.04; }
    drawFace(b, { hook: "smile", dark: "scared", float: "determined", steps: "scared", turn: "scared", out: "shock", eyes: "shock", run: "determined", red: "scared", whisper: "shock", end: "shock" }[name]);
    S.statues.forEach(s => { poseRig(s, t, { yaw: s.fixedYaw }); s.armL.rotation.z = s.armR.rotation.z = 0; });
    // eyes: hidden in the dark behind him, then they chase
    let eo = 0;
    if (after(t, "eyes")) {
      const ep = after(t, "run") ? V(0, b.av.position.y + 1.8, b.av.position.z + lerp(9, 5, local(t, "run"))) : V(0, 2.6, -9.5);
      S.eyes.g.position.copy(ep); eo = after(t, "red") ? Math.max(0, 1 - local(t, "red") * 3) : 1;
    }
    S.eyes.set(eo * (0.85 + Math.sin(t * 13) * 0.15));
    S.red.mat.emissiveIntensity = after(t, "red", 0.4) ? 0.9 + Math.sin(t * 6) * 0.3 : 0.2; S.redLight.intensity = after(t, "red", 0.4) ? 3 : 0;
    S.door.tex.paint(t); S.P.forEach((p, i) => p.g.position.y = p.top + Math.sin(t * 1.2 + i) * 0.06);
    S.dust.rotation.y = t * 0.01; S.stars.rotation.y = t * 0.004;
    return r.p;
  },
  shot(name, f, t, bp) {
    switch (name) {
      case "hook": return { pos: V(1.4, 2.3, lerp(-5.5, -4.6, f)), look: V(0, 1.6, 1.2), fov: 52 };
      case "dark": return { pos: V(lerp(7, 5, f), lerp(6.5, 5.5, f), 7), look: V(0, 0.5, -10), fov: 55, snap: true };
      case "float": return { pos: bp.clone().add(V(2.4, 3, 6.5)), look: bp.clone().add(V(0, 1, -5)), fov: 55 };
      case "steps": return { pos: bp.clone().add(V(-1.3, 1.95, lerp(2.8, 2.2, f))), look: bp.clone().add(V(0, 1.6, -3)), fov: 50 };
      case "turn": return { pos: bp.clone().add(V(0.4, 2.0, 3.0)), look: bp.clone().add(V(0, 1.8, 0)), fov: 48 };
      case "out": return { pos: bp.clone().add(V(2.4, 3, 6.5)), look: bp.clone().add(V(0, 1, -4)), fov: 55 };
      case "eyes": return { pos: bp.clone().add(V(-1.3, 2.3, -4.3)), look: bp.clone().add(V(0, 1.6, 6)), fov: 55 };
      case "run": return { pos: V(7.5, bp.y + 2.8, bp.z + 3.5), look: bp.clone().add(V(0, 1.2, 0.5)), fov: 58 };
      case "red": return { pos: V(5, 6, -35), look: V(0, 3, -42), fov: 55 };
      case "whisper": return { pos: bp.clone().add(V(0.4, 2.0, lerp(-2.6, -2.0, f))), look: bp.clone().add(V(0, 1.85, 0)), fov: 46 };
      case "end": return { pos: V(0, lerp(5, 15, ease(f)), lerp(-35, -28, ease(f))), look: V(0, lerp(3, 3.5, f), -46), fov: 55, snap: true };
    }
  },
  shake(name, f) { return name === "eyes" ? 0.08 * Math.max(0, 1 - f * 2) : name === "run" ? 0.08 : name === "red" && f > 0.4 ? 0.06 : 0; },
  overlay(t, name, f) {
    // lights out: black with flickers, then back on as the eyes appear
    if (t >= S.lightsOut && t < at("eyes") + 0.3) {
      const k = t - at("eyes"), flick = k > 0 ? (Math.sin(k * 90) > 0 ? 0.25 : 0.9) : 0.96;
      darkness(k > 0.25 ? 0 : flick);
    }
    if (name === "whisper") { edgeGlow("rgba(255,0,20,0.9)", 0.5 + Math.sin(t * 8) * 0.2); stamp("\"YOU ARE NOT THE FIRST\"", t, at("whisper", 0.2), H * 0.27, "#ff4d5a", 60); }
    if (name === "red" && f > 0.4) edgeGlow("rgba(255,0,20,0.8)", 0.35);
    if (name === "hook") stamp("DON'T GO IN", t, at("hook", 0.55), H * 0.28, "#ff4d5a", 104, -0.04);
    if (name === "end") { stamp("WHO ARE THEY?", t, at("end", 0.35), H * 0.27, "#ffffff", 100, -0.03); stamp("FOLLOW FOR PART 3", t, at("end", 0.6), H * 0.27 + 120, "#ff4d5a", 60, -0.03); }
  }
};
