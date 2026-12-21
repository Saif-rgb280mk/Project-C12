// "Floor 13" world: an elevator cabin with a mirror on the back wall, a floor display, a button panel and sliding doors,
// plus the floors outside: floor 13 (dark, red emergency light), floor 20 (doorways with people facing the wall), the lobby.
// Uses helpers from horror.js (HW.person, HW.figure, HW.canvasTex, HW.post, HW.jumpScare, HW.faceTexture).
"use strict";
const EL = {};
EL.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.6; renderer.shadowMap.type = THREE.PCFShadowMap;
  camera.near = 0.02; camera.far = 60; camera.layers.set(0); scene.add(camera);
  setSky("#000000", "#000000"); scene.fog = new THREE.FogExp2("#040406", 0.09);
  S.hemi.color.set("#c8d0e0"); S.hemi.groundColor.set("#101014"); S.hemi.intensity = 0.15; S.sun.intensity = 0; S.fill.intensity = 0;
  const steel = HW.canvasTex(256, 512, (g, w, h) => { g.fillStyle = "#8a8e94"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x++) { g.fillStyle = `rgba(${rnd(x) > 0.5 ? 255 : 0},${rnd(x) > 0.5 ? 255 : 0},${rnd(x) > 0.5 ? 255 : 0},${rnd(x, 2) * 0.08})`; g.fillRect(x, 0, 1, h); } for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(40,30,20,${rnd(k, 3) * 0.12})`; g.beginPath(); g.arc(rnd(k, 4) * w, rnd(k, 5) * h, 6 + rnd(k, 6) * 30, 0, 7); g.fill(); } });
  const steelM = new THREE.MeshStandardMaterial({ map: steel, metalness: 0.35, roughness: 0.45 });
  const plate = HW.canvasTex(256, 256, (g) => { g.fillStyle = "#2a2b2e"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#3a3c40"; for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 * 16; x < 256; x += 32) { g.save(); g.translate(x + 8, y + 8); g.rotate(0.8); g.fillRect(-9, -2, 18, 4); g.restore(); } }, [3, 3]);
  const W2 = 0.8, D2 = 0.8, Hh = 2.4;
  const m = (geo, mat, x, y, z, ry = 0, rx = 0) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); o.receiveShadow = o.castShadow = true; scene.add(o); return o; };
  m(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ map: plate, roughness: 0.6, metalness: 0.3 }), 0, 0, 0, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ color: "#1a1b1e" }), 0, Hh, 0, 0, Math.PI / 2);
  m(new THREE.PlaneGeometry(1.6, Hh), steelM, -W2, Hh / 2, 0, Math.PI / 2);
  m(new THREE.PlaneGeometry(1.6, Hh), steelM, W2, Hh / 2, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(1.6, Hh), steelM, 0, Hh / 2, -D2, 0);
  // front wall around the door opening (opening 0.9 wide, 2.1 tall, at z=+0.8)
  m(new THREE.PlaneGeometry(0.35, Hh), steelM, -0.625, Hh / 2, D2, Math.PI); m(new THREE.PlaneGeometry(0.35, Hh), steelM, 0.625, Hh / 2, D2, Math.PI);
  m(new THREE.PlaneGeometry(0.9, 0.3), steelM, 0, 2.25, D2, Math.PI);
  // outside face of the front wall (seen from the hallway)
  const outM = new THREE.MeshStandardMaterial({ color: "#5a5c60", metalness: 0.5, roughness: 0.4 });
  m(new THREE.PlaneGeometry(0.35, Hh), outM, -0.625, Hh / 2, D2 + 0.04); m(new THREE.PlaneGeometry(0.35, Hh), outM, 0.625, Hh / 2, D2 + 0.04); m(new THREE.PlaneGeometry(0.9, 0.3), outM, 0, 2.25, D2 + 0.04);
  for (const x of [-1.4, 1.4]) m(new THREE.PlaneGeometry(1.2, Hh + 0.2), new THREE.MeshStandardMaterial({ color: "#241a1a" }), x * 0.95, 1.3, D2 + 0.04);
  // handrail
  const rail = new THREE.MeshStandardMaterial({ color: "#c9ccd2", metalness: 0.8, roughness: 0.25 });
  for (const [x, z, ry] of [[-0.74, 0, Math.PI / 2], [0.74, 0, Math.PI / 2], [0, -0.74, 0]]) { const r = m(new THREE.CylinderGeometry(0.018, 0.018, 1.4, 10), rail, x, 0.95, z); r.rotation.set(0, ry, Math.PI / 2); }
  // ceiling light panel
  S.panelM = new THREE.MeshBasicMaterial({ color: "#e8f0ff" }); m(new THREE.PlaneGeometry(1.1, 1.1), S.panelM, 0, Hh - 0.01, 0, 0, Math.PI / 2);
  S.light = new THREE.PointLight("#dfe8ff", 3.0, 6, 1.6); S.light.position.set(0, 2.2, 0); S.light.castShadow = true; S.light.shadow.mapSize.set(256, 256); scene.add(S.light);
  // mirror on the back wall
  S.glass = new Reflector(new THREE.PlaneGeometry(1.2, 1.5), { textureWidth: 400, textureHeight: 500, color: 0xa7b0b4, clipBias: 0.003 }); S.glass.position.set(0, 1.35, -D2 + 0.01); scene.add(S.glass);
  const smudge = HW.canvasTex(256, 320, (g, w, h) => { for (let k = 0; k < 50; k++) { g.fillStyle = `rgba(220,220,210,${rnd(k) * 0.05})`; g.beginPath(); g.arc(rnd(k, 1) * w, rnd(k, 2) * h, 5 + rnd(k, 3) * 25, 0, 7); g.fill(); } g.strokeStyle = "rgba(40,40,40,0.6)"; g.lineWidth = 6; g.strokeRect(0, 0, w, h); });
  m(new THREE.PlaneGeometry(1.2, 1.5), new THREE.MeshBasicMaterial({ map: smudge, transparent: true, depthWrite: false }), 0, 1.35, -D2 + 0.012);
  // doors (two panels that slide apart)
  const doorM = new THREE.MeshStandardMaterial({ map: steel, metalness: 0.4, roughness: 0.35, color: "#b8bcc2" });
  S.doorL = m(new THREE.BoxGeometry(0.45, 2.1, 0.03), doorM, -0.225, 1.05, D2 + 0.02); S.doorR = m(new THREE.BoxGeometry(0.45, 2.1, 0.03), doorM, 0.225, 1.05, D2 + 0.02);
  // floor display above the door (inside)
  S.dispTex = HW.canvasTex(256, 128, () => {}); m(new THREE.PlaneGeometry(0.32, 0.16), new THREE.MeshBasicMaterial({ map: S.dispTex, toneMapped: false }), 0, 2.27, D2 - 0.005, Math.PI);
  m(new THREE.PlaneGeometry(0.32, 0.16), new THREE.MeshBasicMaterial({ map: S.dispTex, toneMapped: false }), 0, 2.27, D2 + 0.05);  // the same display, outside
  EL.display("12");
  // button panel on the right wall
  S.btnTex = HW.canvasTex(256, 640, () => {}); m(new THREE.PlaneGeometry(0.16, 0.4), new THREE.MeshStandardMaterial({ map: S.btnTex, metalness: 0.4, roughness: 0.4, emissive: "#ffffff", emissiveMap: S.btnTex, emissiveIntensity: 0.35 }), 0.795, 1.2, 0.55, -Math.PI / 2);
  EL.buttons(null);
  // ---- floors outside the doors
  const hall = (name, wallColor, light, lightColor) => {
    const g = new THREE.Group(); scene.add(g); const wm = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.9 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 14), new THREE.MeshStandardMaterial({ color: "#2a2422", roughness: 0.8 })); f.rotation.x = -Math.PI / 2; f.position.set(0, 0, 8); f.receiveShadow = true; g.add(f);
    const c = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 14), wm); c.rotation.x = Math.PI / 2; c.position.set(0, 2.6, 8); g.add(c);
    for (const x of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.6), wm); w.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2; w.position.set(x, 1.3, 8); g.add(w); }
    const e = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.6), wm); e.position.set(0, 1.3, 15); e.rotation.y = Math.PI; g.add(e);
    const l = new THREE.PointLight(lightColor, light, 7, 1.6); l.position.set(0, 2.3, 3.5); g.add(l);
    g.userData.light = l; g.visible = false; S[name] = g; return g;
  };
  hall("hall13", "#241a1a", 2.0, "#ff2a1a");
  const h13sign = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshBasicMaterial({ map: textTexture("13", 256, 128, "#ff3322", "#ff0000"), transparent: true })); h13sign.position.set(0.99, 1.7, 2.0); h13sign.rotation.y = -Math.PI / 2; S.hall13.add(h13sign);
  hall("hall20", "#3a3428", 1.6, "#ffcf8a");
  S.doorFolk = [];
  for (let i = 0; i < 8; i++) {   // doorways on both sides, someone standing in each, facing the wall
    const side = i % 2 ? 1 : -1, z = 2.2 + Math.floor(i / 2) * 2.6;
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.1), new THREE.MeshBasicMaterial({ color: "#050505" })); fr.position.set(side * 0.995, 1.05, z); fr.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; S.hall20.add(fr);
    const p = HW.person({ shirt: "#2b2f3a" }); scene.remove(p.g); S.hall20.add(p.g); p.g.position.set(side * 0.82, 0, z); p.baseYaw = side < 0 ? Math.PI / 2 : -Math.PI / 2; p.g.rotation.y = p.baseYaw; S.doorFolk.push(p);
  }
  hall("lobby", "#d8d2c4", 6.0, "#fff4e0");
  // the figure that only exists in the mirror, and "the other me"
  S.fig = HW.figure(); S.fig.g.traverse(o => o.layers.set(1)); S.fig.g.visible = false; S.fig.g.scale.setScalar(0.95);
  S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(21) })); S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace); S.figFace.layers.set(1);
  S.me = HW.person(); S.me.g.traverse(o => o.layers.set(1));
  S.other = HW.person(); S.other.g.visible = false;
};
EL.display = (txt, red) => {
  const g = S.dispTex.canvas.getContext("2d"); g.fillStyle = "#070303"; g.fillRect(0, 0, 256, 128);
  g.font = "700 86px DejaVu Sans Mono"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff2010"; g.shadowBlur = 14; g.fillStyle = red === false ? "#401008" : "#ff3322"; g.fillText(txt, 128, 68);
  S.dispTex.needsUpdate = true;
};
EL.buttons = (lit) => {
  const g = S.btnTex.canvas.getContext("2d"); g.fillStyle = "#6c7076"; g.fillRect(0, 0, 256, 640);
  const nums = [11, 12, 9, 10, 7, 8, 5, 6, 3, 4, 1, 2];
  nums.forEach((n, i) => { const x = 70 + (i % 2) * 116, y = 70 + Math.floor(i / 2) * 84; g.beginPath(); g.arc(x, y, 30, 0, 7); g.fillStyle = n === lit ? "#ffcf5a" : "#2c2e32"; g.fill(); g.lineWidth = 5; g.strokeStyle = "#a9adb3"; g.stroke(); g.fillStyle = n === lit ? "#3a2a00" : "#e8e8e8"; g.font = "700 28px DejaVu Sans"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), x, y + 1); });
  g.fillStyle = "#2c2e32"; g.beginPath(); g.arc(70, 590, 28, 0, 7); g.arc(186, 590, 28, 0, 7); g.fill(); g.fillStyle = "#e8e8e8"; g.font = "700 24px DejaVu Sans"; g.textAlign = "center"; g.fillText("◀▶", 70, 592); g.fillText("▶◀", 186, 592);
  S.btnTex.needsUpdate = true;
};
EL.doors = (open) => { S.doorL.position.x = -0.225 - 0.44 * open; S.doorR.position.x = 0.225 + 0.44 * open; };
EL.floor = (name) => { for (const k of ["hall13", "hall20", "lobby"]) S[k].visible = k === name; };
// place "me" (only in the mirror) where the camera stands, facing the way the camera looks
EL.placeMe = (pos, look) => { S.me.g.visible = true; S.me.g.position.set(pos.x, 0, pos.z); S.me.pose("standing"); S.me.g.rotation.y = Math.atan2(-(look.x - pos.x), -(look.z - pos.z)); };
// ---- "The Elevator Game" helpers ---------------------------------------------------------------
// the woman from floor 5: red dress, long black hair, no face (layer 0, or layer 1 = only in the mirror)
EL.woman = () => {
  const p = HW.person({ shirt: "#5a1418", pants: "#3a0c10", skin: "#d8c8bc" });
  const hairM = new THREE.MeshStandardMaterial({ color: "#050505", roughness: 1 });
  for (let i = 0; i < 11; i++) { const a = -1.5 + i * 0.3; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.03), hairM); h2.position.set(Math.sin(a) * 0.125, -0.25, Math.cos(a) * 0.11 + 0.03); h2.rotation.y = a; p.head.add(h2); }
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.75, 16, 1, true), new THREE.MeshStandardMaterial({ color: "#5a1418", side: THREE.DoubleSide })); skirt.position.y = -0.3; p.torso.add(skirt);
  p.drawFace(0, false); p.g.visible = false; return p;
};
// the game's rules, big on screen
EL.rules = (t, shown, hi, lines, title) => {
  const x0 = 80, y0 = 440, w = W - 160, h = 980;
  ctx.save(); ctx.fillStyle = "rgba(8,8,10,0.94)"; ctx.shadowColor = "#000"; ctx.shadowBlur = 40; ctx.fillRect(x0, y0, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = "#ff3322"; ctx.lineWidth = 6; ctx.strokeRect(x0 + 14, y0 + 14, w - 28, h - 28);
  ctx.fillStyle = "#ff3322"; ctx.font = "900 62px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText(title || "THE ELEVATOR GAME", W / 2, y0 + 110); ctx.textAlign = "left";
  ctx.font = "700 60px DejaVu Sans"; let y = y0 + 240;
  lines.forEach((r, i) => { if (i >= shown) return; const words = r.split(" "); let line = "", out = []; for (const wd of words) { const tst = line ? line + " " + wd : wd; if (ctx.measureText(tst).width > w - 140) { out.push(line); line = wd; } else line = tst; } out.push(line);
    if (i === hi) { ctx.fillStyle = "rgba(255,40,40,0.22)"; ctx.fillRect(x0 + 40, y - 62, w - 80, out.length * 74 + 30); }
    ctx.fillStyle = i === hi ? "#ff5040" : "#f2f2f2"; out.forEach((l, k) => ctx.fillText(l, x0 + 70, y + k * 74)); y += out.length * 74 + 56; });
  ctx.restore();
};
