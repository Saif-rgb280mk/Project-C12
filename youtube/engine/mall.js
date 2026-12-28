// "Closing Time" world: a shopping mall at 2 AM. Main hall (x -12..12, z 10..-46): glossy floor, storefronts with lit
// windows and mannequins, a fountain, a food court, escalators up to the roof, exit signs. Side sets: a changing room
// (x 40), the security office (x 60), the staff room full of mannequins with name tags (x 90), the roof at sunrise (y 30).
// Mannequins (MA.mannequin) are smooth, glossy and faceless; they only move between cuts (when nobody is looking).
"use strict";
const MA = {};
MA.mannequin = (o = {}) => {
  const p = HW.person({ shirt: "#e9e4da", pants: "#e9e4da", skin: "#ece7dd" });
  const gloss = new THREE.MeshStandardMaterial({ color: o.color || "#ece6da", roughness: 0.22, metalness: 0.05 });
  p.g.traverse(ob => { if (ob.isMesh && ob.material && ob.material.isMeshStandardMaterial) ob.material = gloss; });
  p.faceM.visible = false; p.head.children[1].visible = false;   // no face, no hair
  p.head.scale.set(0.95, 1.1, 0.95);
  if (o.clothes) { const shirt = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.42, 6, 12), new THREE.MeshStandardMaterial({ color: o.clothes, roughness: 0.9 })); shirt.position.y = 0.33; p.torso.add(shirt); }
  // a thin seam at the neck (Part 6 uses one on Leo)
  return p;
};
MA.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.4; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 120; camera.layers.set(0); scene.add(camera);
  setSky("#04050a", "#04050a"); scene.fog = new THREE.FogExp2("#05060c", 0.03);
  S.hemi.color.set("#5a6a90"); S.hemi.groundColor.set("#101010"); S.hemi.intensity = 0.3; S.sun.intensity = 0; S.fill.intensity = 0;
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const ob = new THREE.Mesh(geo, mt); ob.position.set(x, y, z); ob.rotation.set(rx, ry, 0); (parent || scene).add(ob); return ob; };
  const tiles = HW.canvasTex(256, 256, (g) => { for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { g.fillStyle = (x + y) % 2 ? "#d8d4cc" : "#c8c2b8"; g.fillRect(x * 128, y * 128, 128, 128); } g.strokeStyle = "#9a948a"; g.lineWidth = 3; g.strokeRect(0, 0, 256, 256); g.beginPath(); g.moveTo(128, 0); g.lineTo(128, 256); g.moveTo(0, 128); g.lineTo(256, 128); g.stroke(); }, [12, 28]);
  m(new THREE.PlaneGeometry(24, 56), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.15, metalness: 0.2 }), 0, 0, -18, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(24, 56), new THREE.MeshStandardMaterial({ color: "#2a2c34" }), 0, 8, -18, 0, Math.PI / 2);
  for (let i = 0; i < 6; i++) m(new THREE.PlaneGeometry(4, 6), new THREE.MeshBasicMaterial({ color: "#0a1430" }), 0, 7.98, -40 + i * 9, 0, Math.PI / 2);   // skylights (night)
  // storefronts on both sides: lit window boxes with mannequins, a name sign, a metal shutter half down
  const names = ["URBAN THREADS", "LUXE", "SPORT ZONE", "MODA", "KIDZ", "DENIM CO", "STYLE HOUSE", "NOVA FASHION"];
  S.stores = []; S.windowMannequins = [];
  for (let i = 0; i < 8; i++) {
    const side = i % 2 ? 1 : -1, z = -2 - Math.floor(i / 2) * 11, x = side * 12;
    const st = new THREE.Group(); st.position.set(x, 0, z); st.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; scene.add(st); S.stores.push(st);
    m(new THREE.BoxGeometry(9, 5, 0.3), new THREE.MeshStandardMaterial({ color: "#3a3c44" }), 0, 4.5, 0, 0, 0, st);
    m(new THREE.PlaneGeometry(8, 3), new THREE.MeshStandardMaterial({ color: "#141418" }), 0, 1.5, -3, 0, 0, st);
    m(new THREE.PlaneGeometry(8, 3), new THREE.MeshStandardMaterial({ color: "#2a2a30" }), 0, 0.01, -1.5, 0, -Math.PI / 2, st);
    const sign = m(new THREE.PlaneGeometry(4.2, 0.8), new THREE.MeshBasicMaterial({ map: textTexture(names[i], 512, 100, "#ffffff", "#000"), color: ["#ff6aa0", "#ffd27a", "#7ad0ff", "#ffffff"][i % 4] }), 0, 3.6, 0.17, 0, 0, st);
    const wl = new THREE.PointLight("#ffe8c8", 1.6, 7, 1.5); wl.position.set(0, 2.6, -1.2); st.add(wl); st.light = wl;
    m(new THREE.BoxGeometry(6, 0.3, 2), new THREE.MeshStandardMaterial({ color: "#e0dcd4" }), 0, 0.15, -1.4, 0, 0, st);
    for (let k = 0; k < 3; k++) { const mq = MA.mannequin({ clothes: ["#7a2a34", "#2a4a7a", "#2a2a2a", "#c89a3a"][(i + k) % 4] }); scene.remove(mq.g); st.add(mq.g); mq.g.position.set(-2 + k * 2, 0.3, -1.4); mq.g.rotation.y = Math.PI; mq.armR.rotation.z = -0.3; mq.home = { x: -2 + k * 2, z: -1.4 }; mq.store = st; S.windowMannequins.push(mq); }
  }
  // fountain
  const ft = new THREE.Group(); ft.position.set(0, 0, -12); scene.add(ft); S.fountain = ft;
  m(new THREE.CylinderGeometry(2.6, 2.8, 0.6, 32), new THREE.MeshStandardMaterial({ color: "#bdb6aa" }), 0, 0.3, 0, 0, 0, ft);
  m(new THREE.CircleGeometry(2.4, 32), new THREE.MeshStandardMaterial({ color: "#1a3a5a", roughness: 0.05, metalness: 0.6 }), 0, 0.55, 0, 0, -Math.PI / 2, ft);
  m(new THREE.CylinderGeometry(0.25, 0.4, 2, 12), new THREE.MeshStandardMaterial({ color: "#bdb6aa" }), 0, 1.3, 0, 0, 0, ft);
  // food court tables
  for (let i = 0; i < 6; i++) { const tx = -4 + (i % 3) * 4, tz = -26 - Math.floor(i / 3) * 4; m(new THREE.CylinderGeometry(0.6, 0.6, 0.05, 16), new THREE.MeshStandardMaterial({ color: "#d8d0c0" }), tx, 0.75, tz); m(new THREE.CylinderGeometry(0.06, 0.06, 0.75, 8), new THREE.MeshStandardMaterial({ color: "#555" }), tx, 0.37, tz); for (let c = 0; c < 4; c++) m(new THREE.BoxGeometry(0.4, 0.45, 0.4), new THREE.MeshStandardMaterial({ color: "#c84a3a" }), tx + Math.cos(c * 1.57) * 0.9, 0.22, tz + Math.sin(c * 1.57) * 0.9); }
  // escalators at the far end, going up toward the roof
  S.esc = new THREE.Group(); S.esc.position.set(0, 0, -42); scene.add(S.esc);
  const stepT = HW.canvasTex(64, 256, (g) => { g.fillStyle = "#3a3c40"; g.fillRect(0, 0, 64, 256); g.fillStyle = "#e0c030"; for (let y = 0; y < 256; y += 32) g.fillRect(0, y, 64, 4); }, [1, 6]); S.stepT = stepT;
  const ramp = m(new THREE.PlaneGeometry(1.6, 12), new THREE.MeshStandardMaterial({ map: stepT }), 0, 4, -5, 0, -Math.PI / 2 + 0.72, S.esc);
  for (const sx of [-0.95, 0.95]) m(new THREE.BoxGeometry(0.12, 1.0, 12.4), new THREE.MeshStandardMaterial({ color: "#20242a", metalness: 0.6 }), sx, 4.5, -5, 0, 0.72, S.esc);
  // walls at the ends + exit signs + emergency lights
  m(new THREE.PlaneGeometry(24, 8), new THREE.MeshStandardMaterial({ color: "#2a2c34" }), 0, 4, -46); m(new THREE.PlaneGeometry(24, 8), new THREE.MeshStandardMaterial({ color: "#2a2c34" }), 0, 4, 10, Math.PI);
  for (const z of [-44, 8]) { m(new THREE.PlaneGeometry(1.2, 0.4), new THREE.MeshBasicMaterial({ map: textTexture("EXIT", 256, 90, "#30ff60", "#00ff40"), toneMapped: false }), 0, 6.5, z > 0 ? 9.95 : -45.95, z > 0 ? Math.PI : 0); }
  S.emLights = []; for (let i = 0; i < 5; i++) { const l = new THREE.PointLight("#8aa0ff", 1.8, 14, 1.4); l.position.set(i % 2 ? 6 : -6, 6.5, 4 - i * 11); scene.add(l); S.emLights.push(l); }
  // main entrance doors (z = 9.9): glass, chained, and the missing posters board
  S.doors = new THREE.Group(); S.doors.position.set(0, 0, 9.9); S.doors.rotation.y = Math.PI; scene.add(S.doors);
  for (const x of [-1.6, 1.6]) m(new THREE.PlaneGeometry(3, 3.2), new THREE.MeshStandardMaterial({ color: "#0c1420", metalness: 0.8, roughness: 0.1 }), x, 1.6, 0, 0, 0, S.doors);
  S.chain = new THREE.Group(); S.doors.add(S.chain); for (let i = 0; i < 16; i++) m(new THREE.TorusGeometry(0.06, 0.018, 6, 12), new THREE.MeshStandardMaterial({ color: "#9a9a9a", metalness: 0.9, roughness: 0.3 }), -0.55 + i * 0.07, 1.4 + Math.sin(i * 0.4) * 0.05, -0.08, i % 2 ? Math.PI / 2 : 0, 0, S.chain);
  m(new THREE.BoxGeometry(0.25, 0.3, 0.1), new THREE.MeshStandardMaterial({ color: "#c8a030", metalness: 0.8 }), 0, 1.25, -0.1, 0, 0, S.doors);
  // the changing room (x 40)
  S.change = new THREE.Group(); S.change.position.set(40, 0, 0); scene.add(S.change);
  m(new THREE.PlaneGeometry(2, 2.6), new THREE.MeshStandardMaterial({ color: "#d8d0c0" }), 0, 1.3, -1, 0, 0, S.change); m(new THREE.PlaneGeometry(2, 2.6), new THREE.MeshStandardMaterial({ color: "#d8d0c0" }), -1, 1.3, 0, Math.PI / 2, 0, S.change); m(new THREE.PlaneGeometry(2, 2.6), new THREE.MeshStandardMaterial({ color: "#d8d0c0" }), 1, 1.3, 0, -Math.PI / 2, 0, S.change);
  m(new THREE.PlaneGeometry(2, 2), new THREE.MeshStandardMaterial({ color: "#4a4038" }), 0, 0, 0, 0, -Math.PI / 2, S.change);
  S.curtain = m(new THREE.PlaneGeometry(2, 2.4, 20, 1), new THREE.MeshStandardMaterial({ color: "#6a1a2a", side: THREE.DoubleSide, roughness: 1 }), 0, 1.3, 1, 0, 0, S.change);
  m(new THREE.BoxGeometry(0.8, 0.4, 0.4), new THREE.MeshStandardMaterial({ color: "#8a6a4a" }), 0, 0.2, -0.7, 0, 0, S.change);
  S.changeL = new THREE.PointLight("#ffe0c0", 0.9, 4, 1.5); S.changeL.position.set(40, 2.4, 0); scene.add(S.changeL);
  // the security office (x 60): a desk and a wall of monitors (drawn by MA.monitors on the 2D layer)
  S.office = new THREE.Group(); S.office.position.set(60, 0, 0); scene.add(S.office);
  m(new THREE.PlaneGeometry(6, 3), new THREE.MeshStandardMaterial({ color: "#2a2c30" }), 0, 1.5, -2, 0, 0, S.office); m(new THREE.PlaneGeometry(6, 6), new THREE.MeshStandardMaterial({ color: "#1e2024" }), 0, 0, 0, 0, -Math.PI / 2, S.office);
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { m(new THREE.BoxGeometry(1.2, 0.8, 0.1), new THREE.MeshStandardMaterial({ color: "#111" }), -1.3 + c * 1.3, 1.4 + r * 0.9, -1.9, 0, 0, S.office); m(new THREE.PlaneGeometry(1.1, 0.7), new THREE.MeshBasicMaterial({ color: "#2a3a30" }), -1.3 + c * 1.3, 1.4 + r * 0.9, -1.84, 0, 0, S.office); }
  m(new THREE.BoxGeometry(4, 0.8, 1), new THREE.MeshStandardMaterial({ color: "#3a3a40" }), 0, 0.4, -1.2, 0, 0, S.office);
  S.officeL = new THREE.PointLight("#9affc8", 1.4, 6, 1.5); S.officeL.position.set(60, 2, 0); scene.add(S.officeL);
  // the staff room (x 90): rows of mannequins with name tags, and Leo at the end
  S.staff = new THREE.Group(); S.staff.position.set(90, 0, 0); scene.add(S.staff); S.staffQ = [];
  m(new THREE.PlaneGeometry(8, 30), new THREE.MeshStandardMaterial({ color: "#2a2826" }), 0, 0, -12, 0, -Math.PI / 2, S.staff); m(new THREE.PlaneGeometry(8, 30), new THREE.MeshStandardMaterial({ color: "#1a1a1a" }), 0, 3.2, -12, 0, Math.PI / 2, S.staff);
  for (const sx of [-4, 4]) m(new THREE.PlaneGeometry(30, 3.2), new THREE.MeshStandardMaterial({ color: "#3a3632" }), sx, 1.6, -12, -Math.sign(sx) * Math.PI / 2, 0, S.staff);
  const tagNames = ["EMMA R.", "JAKE T.", "SOFIA M.", "LIAM K.", "AVA P.", "NOAH S.", "MIA L.", "ETHAN W.", "ZOE H.", "LUCAS B.", "ELLA J.", "OWEN D."];
  for (let r = 0; r < 12; r++) for (const sx of [-2.2, -0.9, 0.9, 2.2]) {
    const mq = MA.mannequin(); scene.remove(mq.g); S.staff.add(mq.g); mq.g.position.set(sx, 0, -2 - r * 2.2); mq.g.rotation.y = sx < 0 ? -Math.PI / 2 : Math.PI / 2;
    const tg = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.06), new THREE.MeshBasicMaterial({ map: textTexture(tagNames[(r * 4 + (sx + 3) | 0) % 12], 192, 64, "#111", "#f2efe6") })); tg.position.set(0.08, 0.5, -0.2); tg.rotation.y = Math.PI; mq.torso.add(tg); S.staffQ.push(mq);
  }
  S.staffL = []; for (let i = 0; i < 4; i++) { const l = new THREE.PointLight("#ffe8c8", 1.3, 8, 1.4); l.position.set(90, 2.9, -3 - i * 7); scene.add(l); S.staffL.push(l); }
  S.leo = HW.person({ shirt: "#3a6a8a", pants: "#2a2a30", skin: "#c9a68a" }); S.leo.g.visible = false;
  // the roof (y 30) at sunrise
  S.roof = new THREE.Group(); S.roof.position.set(0, 30, 0); scene.add(S.roof); S.roof.visible = false;
  m(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: "#5a5a5e" }), 0, 0, 0, 0, -Math.PI / 2, S.roof);
  for (let i = 0; i < 6; i++) m(new THREE.BoxGeometry(1.9, 1.2, 4.2), new THREE.MeshStandardMaterial({ color: ["#6a1a1a", "#1a3a5a", "#4a4a4a"][i % 3], metalness: 0.5 }), -10 + i * 4, 0.6, -10);
  S.flash = new THREE.SpotLight("#f4f6ff", 0, 25, 0.55, 0.6, 1.2); camera.add(S.flash); camera.add(S.flash.target); S.flash.position.set(0.1, -0.1, 0); S.flash.target.position.set(0, -0.1, -3);
};
// the phone battery + flashlight indicator (top left)
MA.hud = (pct, light) => {
  ctx.save(); const x = 50, y = 250;
  ctx.fillStyle = "rgba(10,10,14,0.85)"; ctx.beginPath(); ctx.roundRect(x, y, 330, 110, 20); ctx.fill();
  const col = pct <= 10 ? "#ff3030" : pct <= 20 ? "#ffb020" : "#40e070";
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 5; ctx.strokeRect(x + 22, y + 32, 110, 50); ctx.fillStyle = "#fff"; ctx.fillRect(x + 132, y + 46, 8, 22);
  ctx.fillStyle = col; ctx.fillRect(x + 27, y + 37, 100 * pct / 100, 40);
  ctx.fillStyle = col; ctx.font = "900 50px DejaVu Sans"; ctx.textAlign = "left"; ctx.fillText(pct + "%", x + 160, y + 75);
  if (light) { ctx.fillStyle = "#ffd23f"; ctx.font = "700 34px DejaVu Sans"; ctx.fillText("\uD83D\uDD26", x + 270, y + 72); }
  ctx.restore();
};
// missing posters board (2D)
MA.posters = (k, hi) => {
  ctx.fillStyle = "#14110e"; ctx.fillRect(0, 0, W, H);
  const names = ["EMMA R.", "JAKE T.", "SOFIA M.", "LIAM K.", "AVA P.", "NOAH S."];
  for (let i = 0; i < 6; i++) { if (i >= Math.ceil(k * 6)) break; const x = 80 + (i % 2) * 480, y = 360 + Math.floor(i / 2) * 400;
    ctx.save(); ctx.translate(x + 200, y + 180); ctx.rotate((rnd(i, 3) - 0.5) * 0.08); ctx.fillStyle = "#f2efe6"; ctx.fillRect(-200, -180, 400, 360);
    ctx.fillStyle = "#b00010"; ctx.font = "900 52px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("MISSING", 0, -120);
    ctx.fillStyle = "#c9a68a"; ctx.beginPath(); ctx.arc(0, -20, 60, 0, 7); ctx.fill(); ctx.fillStyle = "#3a2a1a"; ctx.beginPath(); ctx.arc(0, -50, 62, Math.PI, 0); ctx.fill();
    ctx.fillStyle = hi === i ? "#b00010" : "#222"; ctx.font = "800 40px DejaVu Sans"; ctx.fillText(names[i], 0, 100); ctx.font = "500 26px DejaVu Sans"; ctx.fillStyle = "#444"; ctx.fillText("last seen: this mall", 0, 145); ctx.restore(); }
};
// security monitor wall (2D): 4 feeds rendered from fixed cameras, grayscale
MA.monitors = (t, cams, hiIdx) => {
  if (!S.mcamM) S.mcamM = new THREE.PerspectiveCamera(70, 1, 0.05, 80);
  ctx.fillStyle = "#050505"; ctx.fillRect(0, 0, W, H);
  const cw = (W - 60) / 2, ch = cw * 0.9;
  cams.forEach((c, i) => {
    const cam = S.mcamM, src = renderer.domElement; cam.aspect = src.width / src.height; cam.fov = 80; cam.position.copy(c.pos); cam.lookAt(c.look); cam.updateProjectionMatrix();
    renderer.render(scene, cam);
    const x = 20 + (i % 2) * (cw + 20), y = 330 + Math.floor(i / 2) * (ch + 20);
    ctx.save(); ctx.filter = "grayscale(1) contrast(1.3) brightness(1.2)"; const sh = src.width / (cw / ch); ctx.drawImage(src, 0, (src.height - sh) / 2, src.width, sh, x, y, cw, ch); ctx.restore();
    ctx.strokeStyle = i === hiIdx ? "#ff3030" : "#444"; ctx.lineWidth = i === hiIdx ? 8 : 4; ctx.strokeRect(x, y, cw, ch);
    ctx.fillStyle = "#fff"; ctx.font = "700 30px DejaVu Sans Mono"; ctx.fillText("CAM " + (i + 1), x + 14, y + 40); ctx.fillText("02:1" + i + " AM", x + cw - 190, y + 40);
  });
};
// cast: mannequins loose in the hall, Leo, the guard; a staff-only door at the far end
MA.cast = () => {
  S.hallQ = []; for (let i = 0; i < 10; i++) { const q = MA.mannequin({ clothes: ["#7a2a34", "#2a4a7a", "#2a2a2a"][i % 3] }); q.g.visible = false; S.hallQ.push(q); }
  const L = S.leo; L.g.visible = false; L.drawFace(0, true);
  S.seam = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.006, 6, 24), new THREE.MeshBasicMaterial({ color: "#3a2a2a" })); S.seam.rotation.x = Math.PI / 2; S.seam.position.y = 0.66; L.torso.add(S.seam); S.seam.visible = false;
  S.guard = HW.person({ shirt: "#1e2a44", pants: "#1a1a22", skin: "#a87a58" }); S.guard.g.visible = false; S.guard.drawFace(0, true);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.4), new THREE.MeshStandardMaterial({ color: "#5a5e66" })); door.position.set(7, 1.2, -45.95); scene.add(door);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.5), new THREE.MeshBasicMaterial({ map: textTexture("STAFF ONLY", 256, 90, "#ffffff", "#b00010") })); sg.position.set(7, 2.7, -45.94); scene.add(sg);
};
MA.place = (q, x, z, yaw, pose) => { q.g.visible = true; q.pose("standing"); q.g.position.set(x, 0, z); q.g.rotation.y = yaw; if (pose === "reach") { q.armL.rotation.x = q.armR.rotation.x = -1.3; } };
MA.lightsOut = (k) => { S.emLights.forEach(l => l.intensity = 1.8 * k); S.stores.forEach(s => s.light.intensity = 1.6 * k); };
// the phone camera flash strobe: returns true on the flash frames
MA.strobe = (t, period = 0.8) => ((t % period) / period) < 0.12;
