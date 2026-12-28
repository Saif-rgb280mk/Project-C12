// Part 4: The Last Checkpoint. The button, the world turns rainbow, the copy shatters, a path of light home... then "STAGE 1 - WELCOME BACK".
window.EP = {
  title: "RAINBOW OBBY  •  PART 4 (FINAL)", vignette: 0.5, highlight: "#ffe14a",
  build() {
    darkWorld();
    // the button Bloxy landed on
    S.pad = darkPlatform(0, -0.6, 0, 9, 9);
    S.btnMat = new THREE.MeshStandardMaterial({ color: "#8a0f1c", emissive: "#ff1a2a", emissiveIntensity: 0.4, roughness: 0.3 });
    S.btn = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 1.0, 40), S.btnMat); S.btn.position.set(0, -0.1, 0); S.btn.castShadow = S.btn.receiveShadow = true; scene.add(S.btn);
    S.btnLight = new THREE.PointLight("#ff2a3a", 1.5, 14); S.btnLight.position.set(0, 3, 0); scene.add(S.btnLight);
    // Stage 11 platforms floating above; they turn rainbow
    const RAIN = ["#ff5d5d", "#ffa03b", "#ffd84a", "#4fd16a", "#37c5ff", "#7a6bff", "#ff6bd6"];
    S.floaters = [[-7, 5, -3], [7, 6, -5], [-5, 8, 4], [6, 4, 5], [0, 9, -8], [-9, 3, -9], [9, 7, -10]].map(([x, y, z], i) => { const p = darkPlatform(x, y, z, 3, 3); p.rain = new THREE.Color(RAIN[i % 7]); return p; });
    S.copy = makeBloxy({ at: V(7, 6, -5), skin: "#c9c3b8", shirt: "#3a3a48", pants: "#2a2a36", face: "creep", sfx: false });
    drawFace(S.copy, "creep", 1);
    S.shards = makeShards(70, "#3a3a48");
    // the path of light home
    S.tiles = []; for (let i = 0; i < 12; i++) { const p = platform(Math.sin(i * 0.8) * 1.6, 0.4 + i * 0.45, -6 - i * 4.4, 3, 3, RAIN[i % 7], { emissive: "#ffffff", ei: 0.6 }); p.g.scale.setScalar(0.001); S.tiles.push(p); }
    S.lavaStrip = box(3, 0.4, 0.9, "#ff5a1f", { emissive: "#ff3b00", emissiveIntensity: 1.5 }); S.lavaStrip.castShadow = false;
    const t4 = S.tiles[4]; S.lavaStrip.position.set(t4.x, t4.top + 0.2, t4.z);
    const t8 = S.tiles[8]; S.bar = box(4.6, 0.35, 0.4, "#ff5a1f", { emissive: "#ff3b00", emissiveIntensity: 1.5 }); S.bar.position.set(t8.x, t8.top + 0.55, t8.z);
    // finish + trophy + sign
    const last = S.tiles[11]; S.finish = platform(0, last.top + 0.5, last.z - 7, 6, 6, "#ffcf3f", { emissive: "#8a6a00", ei: 0.35 });
    const gold = new THREE.MeshStandardMaterial({ color: "#ffd23f", metalness: 0.7, roughness: 0.25, emissive: "#b07d00", emissiveIntensity: 0.6 });
    S.trophy = new THREE.Group();
    [[new THREE.BoxGeometry(1.2, 0.4, 1.2), 0.2], [new THREE.CylinderGeometry(0.18, 0.28, 1.0, 16), 0.9], [new THREE.CylinderGeometry(0.75, 0.35, 1.1, 24, 1, true), 1.95], [new THREE.SphereGeometry(0.36, 16, 10), 1.42]].forEach(([g, y]) => { const m = new THREE.Mesh(g, gold); m.position.y = y; m.castShadow = true; S.trophy.add(m); });
    S.trophy.position.set(0, S.finish.top, S.finish.z - 1.6); scene.add(S.trophy);
    S.signA = new THREE.MeshBasicMaterial({ map: textTexture("FINISH", 512, 128, "#ffe14a", "#ff9d00"), transparent: true });
    S.signB = new THREE.MeshBasicMaterial({ map: textTexture("WELCOME BACK", 512, 128, "#ff4d5a", "#ff0010"), transparent: true });
    S.signTop = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.2), new THREE.MeshBasicMaterial({ map: textTexture("STAGE 1", 512, 128, "#ffffff", "#ff2030"), transparent: true }));
    S.sign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.2), S.signA); S.sign.position.set(0, S.finish.top + 4.4, S.finish.z - 1.6); scene.add(S.sign);
    S.signTop.position.set(0, S.finish.top + 5.6, S.finish.z - 1.6); S.signTop.visible = false; scene.add(S.signTop);
    S.bloxy = makeBloxy({ at: V(0, 0.4, 0.8) });
  },
  route() {
    const b = S.bloxy, on = p => V(p.x, p.top, p.z);
    seq(b, "button", [{ to: V(0, 0.4, 0.4), h: 1.4, p: 0.5 }], 0.1, 0.1);
    seq(b, "path", [{ to: on(S.tiles[0]), p: 0.1 }, { to: on(S.tiles[1]), p: 0.1 }], 0.45, 0.05);
    seq(b, "run", S.tiles.slice(2).map((p, i) => ({ to: on(p), p: 0.04, h: i === 2 || i === 6 ? 1.9 : undefined })), 0.02, 0.03);
    seq(b, "safe", [{ to: V(0, S.finish.top, S.finish.z + 1.8), p: 0.1 }, { to: V(0, S.finish.top, S.finish.z - 0.4), type: "walk", w: 0.6, p: 0.5 }], 0.03, 0.1);
    ev(at("button", 0.35), "boom"); ev(at("shake"), "rumble"); ev(at("shatter", 0.2), "shatter"); ev(at("shatter", 0.2), "boom");
    ev(at("safe", 0.6), "ding"); ev(at("touch", 0.5), "ding"); ev(at("sign", 0.4), "sting"); ev(at("end", 0.1), "boom");
  },
  update(t, name, f) {
    const b = S.bloxy;
    let yaw = null; if (name === "hook" || name === "button" || name === "shake" || name === "rainbow" || name === "shatter") yaw = Math.sin(t * 0.6) * 0.3;
    if (name === "end") yaw = lerp(0, -2.5, ease((f - 0.15) * 3));
    const r = poseRig(b, t, { yaw });
    if (name === "touch") { b.armR.rotation.x = -1.5 * ease(f * 3); }
    if (name === "shake") { b.armL.rotation.z = 0.8; b.armR.rotation.z = -0.8; }
    drawFace(b, { hook: "scared", button: "shock", shake: "scared", rainbow: "smile", shatter: "shock", path: "smile", run: "determined", safe: "smile", touch: "smile", sign: "shock", end: "shock" }[name]);
    // button press + glow
    const press = after(t, "button", 0.35) ? 1 : 0, glow = after(t, "button", 0.35) ? 1.6 + Math.sin(t * 9) * 0.4 : 0.4;
    S.btn.position.y = -0.1 - press * 0.35; S.btnMat.emissiveIntensity = glow; S.btnLight.intensity = 1.5 + press * 3;
    if (!after(t, "path", 0.45)) b.av.position.y -= press * 0.35; // stand on the pressed-down button
    // world turns rainbow and day
    const rf = after(t, "rainbow") ? ease(local(t, "rainbow") * 1.3) : 0;
    const night = after(t, "sign") ? ease(local(t, "sign") * 1.5) : 0;
    S.floaters.forEach((p, i) => { p.mat.color.copy(p.base).lerp(p.rain, rf); p.mat.emissive.set(DARK.emissive).lerp(p.rain, rf); p.mat.emissiveIntensity = lerp(DARK.ei, 0.35, rf); p.g.position.y = p.top + Math.sin(t * 1.3 + i) * 0.1 + (name === "shake" ? Math.sin(t * 40 + i) * 0.08 : 0); });
    const top = mixColor(mixColor("#04020a", "#4aa8ff", rf), "#2a0610", night), bot = mixColor(mixColor("#1a0d33", "#ffd9b8", rf), "#5a1020", night);
    setSky(top, bot, lerp(6, 40, rf * (1 - night)), lerp(44, 140, rf * (1 - night)));
    S.hemi.intensity = lerp(0.38, 0.8, rf) * (1 - night * 0.4); S.sun.intensity = lerp(0.5, 1.2, rf) * (1 - night * 0.5);
    S.sun.color.set(mixColor("#b9a8ff", "#fff3dc", rf)); S.stars.material.opacity = 0.7 * (1 - rf) + night * 0.7; S.dust.material.opacity = 0.8 * (1 - rf);
    // the copy shatters
    const breakT = at("shatter", 0.2);
    poseRig(S.copy, t, { yaw: Math.atan2(7, 5) }); S.copy.av.visible = t < breakT;
    if (t < breakT) { S.copy.av.position.x += Math.sin(t * 50) * 0.03 * (after(t, "shatter") ? 1 : 0); }
    S.shards.update(V(7, 7, -5), t - breakT);
    // path of light appears tile by tile
    S.tiles.forEach((p, i) => { const ap = at("path", 0.05) + i * 0.09; const s = t < ap ? 0.001 : Math.min(1, 0.001 + ease((t - ap) / 0.25)); p.g.scale.setScalar(s); p.mat.emissiveIntensity = 0.25 + 0.35 * Math.max(0, 1 - (t - ap) / 0.6); });
    S.lavaStrip.visible = after(t, "path", 0.4); S.bar.visible = after(t, "path", 0.8); S.bar.rotation.y = t * 3;
    // trophy flash + sign change
    S.trophy.rotation.y = t * 0.8; S.sign.material = after(t, "sign", 0.35) ? S.signB : S.signA; S.signTop.visible = after(t, "sign", 0.35);
    S.dust.rotation.y = t * 0.01;
    return r.p;
  },
  shot(name, f, t, bp) {
    const fin = V(0, S.finish.top, S.finish.z);
    switch (name) {
      case "hook": return { pos: V(Math.sin(t * 0.25) * 11, 7, Math.cos(t * 0.25) * 11), look: V(0, 1, 0), fov: 55 };
      case "button": return { pos: V(3.6, 3.4, 7.2), look: V(0, 1.3, 0), fov: 52 };
      case "shake": return { pos: V(0, 1.6, 6.5), look: V(0, 4.5, -2), fov: 60 };
      case "rainbow": return { pos: V(lerp(-6, 6, f), 5.5, 10), look: V(0, 4, -3), fov: 60 };
      case "shatter": return { pos: V(2, 6.5, 1), look: V(7, 7, -5), fov: 50 };
      case "path": return { pos: V(0, 4.5, 6), look: V(0, 2.5, -20), fov: 55 };
      case "run": return { pos: bp.clone().add(V(1.6, 2.4, 5)), look: bp.clone().add(V(0, 1.2, -6)), fov: 62 };
      case "safe": return { pos: bp.clone().add(V(2.4, 3.2, 5.5)), look: fin.clone().add(V(0, 2, -1.5)), fov: 55 };
      case "touch": return { pos: fin.clone().add(V(4.2, 3.4, 3.6)), look: fin.clone().add(V(0, 1.8, -0.8)), fov: 50 };
      case "sign": return { pos: fin.clone().add(V(0.5, 3.6, 7.5)), look: fin.clone().add(V(0, 4.2, -1.6)), fov: 55 };
      case "end": return { pos: fin.clone().add(V(lerp(1.5, 0.9, ease(f)), lerp(3, 2.3, ease(f)), lerp(4, 1.5, ease(f)))), look: bp.clone().add(V(0, 1.85, 0)), fov: 46, snap: true };
    }
  },
  shake(name, f) { return name === "shake" ? 0.22 : name === "button" && f > 0.35 ? 0.1 * Math.max(0, 1 - (f - 0.35) * 3) : name === "shatter" && f > 0.2 ? 0.1 * Math.max(0, 1 - (f - 0.2) * 3) : name === "run" ? 0.06 : 0; },
  overlay(t, name, f) {
    if (name === "hook") stamp("FINAL PART", t, at("hook", 0.2), H * 0.28, "#ffe14a", 120, -0.04);
    if (name === "shatter" && f > 0.2) tint("#ffffff", Math.max(0, 0.7 - (f - 0.2) * 4));
    if (name === "touch" && f > 0.5) tint("#ffffff", Math.max(0, 0.6 - (f - 0.5) * 3));
    if (name === "sign" || name === "end") edgeGlow("rgba(255,0,20,0.9)", 0.45);
    if (name === "end") { stamp("SEASON 2?", t, at("end", 0.45), H * 0.27, "#ffffff", 120, -0.03); stamp("COMMENT YES OR NO", t, at("end", 0.65), H * 0.27 + 130, "#ffe14a", 60, -0.03); }
  }
};
