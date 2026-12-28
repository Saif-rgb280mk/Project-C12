// "Level 0" world: the Backrooms. Endless yellow rooms, buzzing fluorescent panels, damp carpet, filmed like a 90s camcorder.
// Also a small office (where you fall through the wall) and an exit-sign door. Uses helpers from horror.js.
"use strict";
const BR = {};
BR.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.25; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 80; camera.layers.set(0); scene.add(camera);
  setSky("#2a2410", "#2a2410"); scene.fog = new THREE.FogExp2("#b8a35a", 0.055);
  S.hemi.color.set("#fff4c0"); S.hemi.groundColor.set("#6a5a2a"); S.hemi.intensity = 1.1; S.sun.intensity = 0; S.fill.intensity = 0;
  const paper = HW.canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#c9b45e"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) { g.fillStyle = "rgba(120,100,30,0.18)"; g.fillRect(x, 0, 3, h); for (let y = 0; y < h; y += 32) { g.fillStyle = "rgba(255,240,170,0.15)"; g.fillRect(x + 6, y + (x % 32 ? 16 : 0), 4, 8); } }
    for (let k = 0; k < 18; k++) { const rg = g.createRadialGradient(rnd(k) * w, rnd(k, 2) * h * 0.3 + h * 0.6, 2, rnd(k) * w, rnd(k, 2) * h * 0.3 + h * 0.6, 20 + rnd(k, 3) * 50); rg.addColorStop(0, "rgba(90,70,20,0.25)"); rg.addColorStop(1, "rgba(90,70,20,0)"); g.fillStyle = rg; g.fillRect(0, 0, w, h); }
  }, [2, 1]);
  const carpet = HW.canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#8f7b3e"; g.fillRect(0, 0, w, h); for (let k = 0; k < 4000; k++) { g.fillStyle = `rgba(${rnd(k) > 0.5 ? 60 : 160},${rnd(k) > 0.5 ? 50 : 140},20,0.12)`; g.fillRect(rnd(k, 1) * w, rnd(k, 2) * h, 2, 2); } for (let k = 0; k < 6; k++) { const rg = g.createRadialGradient(rnd(k, 5) * w, rnd(k, 6) * h, 4, rnd(k, 5) * w, rnd(k, 6) * h, 60); rg.addColorStop(0, "rgba(50,40,15,0.35)"); rg.addColorStop(1, "rgba(50,40,15,0)"); g.fillStyle = rg; g.fillRect(0, 0, w, h); } }, [20, 20]);
  const tiles = HW.canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e9e2c4"; g.fillRect(0, 0, w, h); g.strokeStyle = "#9c9478"; g.lineWidth = 4; for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } for (let k = 0; k < 300; k++) { g.fillStyle = "rgba(120,110,80,0.25)"; g.fillRect(rnd(k) * w, rnd(k, 1) * h, 2, 2); } }, [30, 30]);
  const wallM = new THREE.MeshStandardMaterial({ map: paper, roughness: 0.95 }), Hh = 2.7;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: carpet, roughness: 1 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.9 })); ceil.rotation.x = Math.PI / 2; ceil.position.y = Hh; scene.add(ceil);
  // walls on a 4 m grid with random gaps; the main corridor along z (x = 0) is kept open, and side rooms open off it
  const seg = new THREE.BoxGeometry(4, Hh, 0.18), segZ = new THREE.BoxGeometry(0.18, Hh, 4);
  const walls = new THREE.Group(); scene.add(walls);
  for (let gx = -6; gx <= 6; gx++) for (let gz = -14; gz <= 3; gz++) {
    const x = gx * 4, z = gz * 4, k = (gx + 7) * 31 + gz * 17;
    if (rnd(k, 1) > 0.42 && !(gx === 0 || gx === -1 && false)) { const w = new THREE.Mesh(seg, wallM); w.position.set(x + 2, Hh / 2, z); if (!(Math.abs(x + 2) < 2.2)) walls.add(w); }
    if (rnd(k, 2) > 0.45 && Math.abs(x) > 1.5) { const w = new THREE.Mesh(segZ, wallM); w.position.set(x, Hh / 2, z + 2); walls.add(w); }
  }
  // the corridor's own side walls, with doorways every so often
  for (let gz = -14; gz <= 3; gz++) for (const side of [-1, 1]) { if (rnd(gz + 40, side + 3) > 0.7) continue; const w = new THREE.Mesh(segZ, wallM); w.position.set(side * 1.6, Hh / 2, gz * 4 + 2); walls.add(w); }
  // fluorescent panels down the corridor and scattered around
  S.panels = [];
  const panelGeo = new THREE.PlaneGeometry(1.2, 0.6);
  for (let gz = -14; gz <= 3; gz++) for (let gx = -4; gx <= 4; gx++) {
    if (gx !== 0 && rnd(gx * 7 + gz, 9) > 0.35) continue;
    const m = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: "#fffbe0" })); m.rotation.x = Math.PI / 2; m.position.set(gx * 4, Hh - 0.01, gz * 4); scene.add(m); S.panels.push(m);
  }
  S.lamp = new THREE.PointLight("#fff3c0", 1.4, 9, 1.4); scene.add(S.lamp); S.lamp2 = new THREE.PointLight("#fff3c0", 1.0, 9, 1.4); scene.add(S.lamp2);
  // the thing at the end of the hall
  S.fig = HW.figure(); S.fig.g.visible = false;
  S.figFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(51) })); S.figFace.position.set(0, 2.28, -0.118); S.figFace.rotation.y = Math.PI; S.fig.g.add(S.figFace);
  // a camcorder lying on the carpet
  S.cam = new THREE.Group(); scene.add(S.cam); S.cam.visible = false;
  const camM = new THREE.MeshStandardMaterial({ color: "#1a1a1c", roughness: 0.5 });
  const cb = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.25), camM); cb.position.y = 0.05; S.cam.add(cb);
  const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.08, 16), new THREE.MeshStandardMaterial({ color: "#333", metalness: 0.6 })); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.06, -0.15); S.cam.add(lens);
  S.recDot = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: "#ff2020" })); S.recDot.position.set(0.04, 0.105, 0.05); S.cam.add(S.recDot);
  // exit sign + door at the end of the corridor
  S.exitDoor = new THREE.Group(); scene.add(S.exitDoor); S.exitDoor.position.set(0, 0, -50);
  const dm = new THREE.MeshStandardMaterial({ color: "#7a6a40", roughness: 0.7 });
  S.exitLeaf = new THREE.Group(); S.exitLeaf.position.set(-0.45, 0, 0); S.exitDoor.add(S.exitLeaf);
  const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.05), dm); leaf.position.set(0.45, 1.05, 0); S.exitLeaf.add(leaf);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4, Hh), wallM); back.position.set(0, Hh / 2, -0.05); S.exitDoor.add(back);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.22), new THREE.MeshBasicMaterial({ map: textTexture("EXIT", 256, 96, "#ff3a2a", "#ff0000"), toneMapped: false })); sign.position.set(0, 2.35, 0.01); S.exitDoor.add(sign);
  S.exitLight = new THREE.PointLight("#ff2a1a", 1.2, 5, 1.6); S.exitLight.position.set(0, 2.2, 0.6); S.exitDoor.add(S.exitLight);
  // the old man sitting in the corner (a second room, far away)
  S.oldman = HW.person({ shirt: "#4a4436", pants: "#3a3428", skin: "#b89a7e" }); S.oldman.g.position.set(30.8, 0.0, -50.8); S.oldman.g.rotation.y = -Math.PI * 0.75; S.oldman.pose("bed", 1); S.oldman.g.visible = false;
  // the office you came from (far away, its own little set)
  S.office = new THREE.Group(); scene.add(S.office); S.office.position.set(-60, 0, 0); S.office.visible = false;
  const om = new THREE.MeshStandardMaterial({ color: "#8a8f96", roughness: 0.8 }), cub = new THREE.MeshStandardMaterial({ color: "#5c6570", roughness: 0.9 });
  const of = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ color: "#4a4f58" })); of.rotation.x = -Math.PI / 2; S.office.add(of);
  for (const [x, z, w, d] of [[0, -3, 10, 0.1], [-5, 0, 0.1, 6], [5, 0, 0.1, 6]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 2.7, d), om); b.position.set(x, 1.35, z); S.office.add(b); }
  S.coworkers = [];
  for (let i = 0; i < 5; i++) {
    const x = -3.5 + (i % 3) * 3.2, z = -1.6 + Math.floor(i / 3) * 2.6;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.75, 0.7), cub); desk.position.set(x, 0.375, z); S.office.add(desk);
    const mon = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.05), new THREE.MeshBasicMaterial({ color: "#a8c8ff" })); mon.position.set(x, 0.95, z - 0.2); S.office.add(mon);
    if (i === 4) continue;  // my desk
    const p = HW.person({ shirt: ["#3a4a6a", "#6a3a3a", "#3a5a4a", "#555"][i % 4] }); scene.remove(p.g); S.office.add(p.g); p.g.position.set(x, 0, z + 0.65); p.baseYaw = 0; S.coworkers.push(p);
  }
  S.officeLight = new THREE.PointLight("#e8f0ff", 0, 14, 1.2); S.officeLight.position.set(-60, 2.5, 0); scene.add(S.officeLight);
};
// light follows the camera so the corridor is always lit; panels can switch off behind you
BR.lights = (pos, on = 1) => { S.lamp.position.set(pos.x, 2.4, pos.z - 2); S.lamp2.position.set(pos.x, 2.4, pos.z + 3); S.lamp.intensity = 1.4 * on; S.lamp2.intensity = 1.0 * on; S.hemi.intensity = 1.1 * on + 0.04; };
// the 90s camcorder overlay
BR.vhs = (t, o = {}) => {
  // chromatic fringe: red and blue copies slightly offset
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.globalAlpha = 0.12; ctx.drawImage(out, 6, 0); ctx.drawImage(out, -6, 0); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = "#e8dcc0"; ctx.fillRect(0, 0, W, H); ctx.restore();
  // tracking line rolling down
  const y = ((t * 220) % (H + 200)) - 100; ctx.fillStyle = "rgba(255,255,255,0.08)"; ctx.fillRect(0, y, W, 26); ctx.fillStyle = "rgba(0,0,0,0.12)"; ctx.fillRect(0, y + 26, W, 8);
  ctx.save(); ctx.font = "700 46px DejaVu Sans Mono"; ctx.fillStyle = "#f4f4f4"; ctx.shadowColor = "#000"; ctx.shadowBlur = 4;
  ctx.fillText(o.play ? "PLAY ▶" : "REC", 70, 330); if (!o.play && Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = "#ff2222"; ctx.beginPath(); ctx.arc(220, 314, 16, 0, 7); ctx.fill(); ctx.fillStyle = "#f4f4f4"; }
  ctx.textAlign = "right"; ctx.fillText("SP", W - 70, 330);
  ctx.textAlign = "left"; ctx.font = "700 40px DejaVu Sans Mono"; ctx.fillText(o.date || "JAN 01 1996", 70, H - 470);
  const s = Math.floor((o.base || 3 * 3600 + 14 * 60) + t); ctx.fillText(`${Math.floor(s / 3600) % 12 || 12}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")} AM`, 70, H - 420);
  ctx.strokeStyle = "#f4f4f4"; ctx.lineWidth = 4; ctx.strokeRect(W - 190, 290, 100, 44); ctx.fillStyle = "#f4f4f4"; ctx.fillRect(W - 86, 302, 8, 20); ctx.fillRect(W - 182, 298, 40, 28);
  ctx.restore();
};
