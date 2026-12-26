// "School" world (The New Kid, After Hours): a long hallway of numbered lockers (201-216 + the painted-over 217),
// classroom 13 (desks, whiteboard, wall speaker, clock, windows), day or night lighting. Uses helpers from horror.js.
"use strict";
const SC = {};
SC.build = (o = {}) => {
  const night = !!o.night;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = night ? 1.5 : 1.15; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 60; camera.layers.set(0); scene.add(camera);
  setSky("#000", "#000"); scene.fog = new THREE.FogExp2(night ? "#05070c" : "#c8ccd0", night ? 0.06 : 0.012);
  S.hemi.color.set(night ? "#5a6a90" : "#fff8ee"); S.hemi.groundColor.set(night ? "#080808" : "#7a7468"); S.hemi.intensity = night ? 0.25 : 1.0; S.sun.intensity = 0; S.fill.intensity = 0;
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const ob = new THREE.Mesh(geo, mt); ob.position.set(x, y, z); ob.rotation.set(rx, ry, 0); (parent || scene).add(ob); return ob; };
  const tiles = HW.canvasTex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#d9d4c6" : "#8a8f96"; g.fillRect(x * 64, y * 64, 64, 64); } for (let k = 0; k < 500; k++) { g.fillStyle = "rgba(40,40,40,0.08)"; g.fillRect(rnd(k) * 256, rnd(k, 1) * 256, 3, 3); } }, [3, 16]);
  const wallM = new THREE.MeshStandardMaterial({ color: "#d8d0b8", roughness: 0.9 });
  // hallway x [-1.8, 1.8], z [4, -30]
  m(new THREE.PlaneGeometry(3.6, 34), new THREE.MeshStandardMaterial({ map: tiles, roughness: 0.35 }), 0, 0, -13, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(3.6, 34), new THREE.MeshStandardMaterial({ color: "#e8e6e0" }), 0, 3, -13, 0, Math.PI / 2);
  m(new THREE.PlaneGeometry(34, 3), wallM, -1.8, 1.5, -13, Math.PI / 2);
  m(new THREE.PlaneGeometry(26, 3), wallM, 1.8, 1.5, -17, -Math.PI / 2); m(new THREE.PlaneGeometry(4.5, 3), wallM, 1.8, 1.5, 1.75, -Math.PI / 2);   // gap for the classroom door at z [-4, -0.5]
  m(new THREE.PlaneGeometry(3.6, 3), wallM, 0, 1.5, -30); m(new THREE.PlaneGeometry(3.6, 3), wallM, 0, 1.5, 4, Math.PI);
  m(new THREE.PlaneGeometry(3.6, 0.8), wallM, 1.8, 2.6, -2.25, -Math.PI / 2).scale.set(1, 1, 1);
  S.strips = []; for (let i = 0; i < 9; i++) S.strips.push(m(new THREE.BoxGeometry(0.3, 0.05, 1.4), new THREE.MeshBasicMaterial({ color: night ? "#222428" : "#f4f6ff" }), 0, 2.97, 2 - i * 3.6));
  S.hallLights = []; for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(night ? "#9ab0ff" : "#fff4e0", night ? 0 : 1.4, 12, 1.3); l.position.set(0, 2.7, 1 - i * 8); scene.add(l); S.hallLights.push(l); }
  // exit sign (always lit)
  const ex = m(new THREE.PlaneGeometry(0.8, 0.28), new THREE.MeshBasicMaterial({ map: textTexture("EXIT", 256, 90, "#ff3030", "#ff0000"), toneMapped: false }), 0, 2.6, -29.95);
  S.exitL = new THREE.PointLight("#ff2020", night ? 1.6 : 0, 6, 1.5); S.exitL.position.set(0, 2.4, -29.3); scene.add(S.exitL);
  // lockers on the left wall: 201..216 (z from -4 to -11.7), then the painted-over 217
  S.lockers = {};
  const lockM = new THREE.MeshStandardMaterial({ color: "#2a5a9a", metalness: 0.4, roughness: 0.5 }), inM = new THREE.MeshStandardMaterial({ color: "#14161a" });
  for (let i = 0; i < 16; i++) {
    const n = 201 + i, z = -4 - i * 0.48;
    m(new THREE.BoxGeometry(0.5, 1.8, 0.46), inM, -1.55, 0.95, z);
    const pivot = new THREE.Group(); pivot.position.set(-1.3, 0, z + 0.23); scene.add(pivot);
    m(new THREE.BoxGeometry(0.02, 1.76, 0.45), lockM, 0, 0.95, -0.225, 0, 0, pivot);
    const num = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.09), new THREE.MeshBasicMaterial({ map: textTexture(String(n), 128, 56, "#ffffff", "#000") })); num.position.set(0.012, 1.6, -0.225); num.rotation.y = Math.PI / 2; pivot.add(num);
    for (let k = 0; k < 4; k++) m(new THREE.BoxGeometry(0.005, 0.02, 0.2), inM, 0.012, 1.3 + k * 0.05, -0.225, 0, 0, pivot);
    S.lockers[n] = pivot;
  }
  // 217: half height, painted the wall colour, with a padlock
  const z217 = -4 - 16 * 0.48 + 0.08;
  S.l217 = new THREE.Group(); S.l217.position.set(-1.3, 0, z217 + 0.15); scene.add(S.l217);
  m(new THREE.BoxGeometry(0.5, 1.0, 0.3), inM, -0.25, 1.3, -0.15);
  S.l217door = new THREE.Group(); S.l217.add(S.l217door);
  m(new THREE.BoxGeometry(0.02, 0.98, 0.3), new THREE.MeshStandardMaterial({ color: "#cfc7ae", roughness: 0.9 }), 0, 1.3, -0.15, 0, 0, S.l217door);
  m(new THREE.BoxGeometry(0.04, 0.07, 0.05), new THREE.MeshStandardMaterial({ color: "#b8b8b8", metalness: 0.9, roughness: 0.3 }), 0.03, 1.2, -0.27, 0, 0, S.l217door);
  const n217 = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.06), new THREE.MeshBasicMaterial({ map: textTexture("217", 128, 56, "#6a6250", "#cfc7ae") })); n217.position.set(0.012, 1.7, -0.15); n217.rotation.y = Math.PI / 2; S.l217door.add(n217);
  S.l217stuff = new THREE.Group(); scene.add(S.l217stuff); S.l217stuff.position.set(-1.45, 0, z217);
  m(new THREE.BoxGeometry(0.22, 0.28, 0.14), new THREE.MeshStandardMaterial({ color: "#6a2a2a" }), 0, 1.0, 0, 0, 0, S.l217stuff);
  m(new THREE.BoxGeometry(0.24, 0.32, 0.04), new THREE.MeshStandardMaterial({ color: "#1a2a4a" }), 0, 1.4, 0.04, 0, 0.2, S.l217stuff);
  // classroom 13: x [1.8, 9.8], z [-6, 2]
  const C = new THREE.Group(); scene.add(C); S.classroom = C;
  m(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: "#a89a80", roughness: 0.8 }), 5.8, 0.005, -2, 0, -Math.PI / 2, C);
  m(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: "#e8e6e0" }), 5.8, 3, -2, 0, Math.PI / 2, C);
  m(new THREE.PlaneGeometry(8, 3), wallM, 5.8, 1.5, 2, Math.PI, 0, C); m(new THREE.PlaneGeometry(8, 3), wallM, 9.8, 1.5, -2, -Math.PI / 2, 0, C);
  // window wall (z = -6) with night or day outside
  const win = HW.canvasTex(256, 128, (g) => { const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, night ? "#0a1428" : "#9fd0ff"); gr.addColorStop(1, night ? "#182a48" : "#dff0ff"); g.fillStyle = gr; g.fillRect(0, 0, 256, 128); g.fillStyle = "#333"; for (let x = 0; x < 256; x += 64) g.fillRect(x, 0, 4, 128); g.fillRect(0, 62, 256, 4); });
  m(new THREE.PlaneGeometry(8, 3), wallM, 5.8, 1.5, -6, 0, 0, C); m(new THREE.PlaneGeometry(6, 1.4), new THREE.MeshBasicMaterial({ map: win }), 5.8, 1.7, -5.99, 0, 0, C);
  S.moonC = new THREE.PointLight("#8aa0ff", night ? 2.2 : 0, 10, 1.4); S.moonC.position.set(5.8, 2.2, -5); scene.add(S.moonC);
  S.roomLight = new THREE.PointLight("#fff4e0", night ? 0 : 2.2, 12, 1.3); S.roomLight.position.set(5.8, 2.8, -2); scene.add(S.roomLight);
  // whiteboard on the far wall (x = 9.78), drawn by SC.board()
  S.boardTex = HW.canvasTex(1024, 512, () => {}); m(new THREE.PlaneGeometry(3.6, 1.6), new THREE.MeshBasicMaterial({ map: S.boardTex }), 9.77, 1.6, -2, -Math.PI / 2, 0, C);
  SC.board([]);
  // the wall speaker above the door (inside the room) and the clock
  S.speaker = m(new THREE.BoxGeometry(0.1, 0.4, 0.4), new THREE.MeshStandardMaterial({ color: "#d8d4c8" }), 1.86, 2.55, -0.6, 0, 0, C);
  for (let k = 0; k < 5; k++) m(new THREE.BoxGeometry(0.01, 0.02, 0.3), new THREE.MeshStandardMaterial({ color: "#555" }), 1.91, 2.45 + k * 0.05, -0.6, 0, 0, C);
  S.clockTex2 = HW.canvasTex(256, 256, () => {}); m(new THREE.CircleGeometry(0.3, 32), new THREE.MeshBasicMaterial({ map: S.clockTex2 }), 1.82, 2.4, -4.5, Math.PI / 2, 0, C);
  SC.clock(night ? 3 : 10, 0);
  // the classroom door (pivot at the hallway wall)
  S.cDoor = new THREE.Group(); S.cDoor.position.set(1.8, 0, -3.4); scene.add(S.cDoor);
  m(new THREE.BoxGeometry(0.05, 2.2, 1.0), new THREE.MeshStandardMaterial({ color: "#6a4a2a" }), 0, 1.1, 0.5, 0, 0, S.cDoor);
  m(new THREE.PlaneGeometry(0.3, 0.5), new THREE.MeshBasicMaterial({ color: night ? "#0a0c10" : "#cfe0ef" }), -0.03, 1.6, 0.5, -Math.PI / 2, 0, S.cDoor);
  const num13 = m(new THREE.PlaneGeometry(0.3, 0.15), new THREE.MeshBasicMaterial({ map: textTexture("13", 128, 64, "#111", "#fff") }), -0.03, 2.05, 0.5, -Math.PI / 2, 0, S.cDoor);
  // desks 3 x 4 (+ chairs)
  S.desks = [];
  const deskM = new THREE.MeshStandardMaterial({ color: "#b48a5a", roughness: 0.6 }), legM = new THREE.MeshStandardMaterial({ color: "#555", metalness: 0.6 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const x = 3.4 + r * 1.5, z = -4.2 + c * 1.6; const d = new THREE.Group(); d.position.set(x, 0, z); scene.add(d); S.desks.push(d);
    m(new THREE.BoxGeometry(0.6, 0.04, 0.9), deskM, 0, 0.75, 0, 0, 0, d); for (const [a, b] of [[-0.25, -0.4], [0.25, -0.4], [-0.25, 0.4], [0.25, 0.4]]) m(new THREE.BoxGeometry(0.03, 0.75, 0.03), legM, a, 0.375, b, 0, 0, d);
    m(new THREE.BoxGeometry(0.45, 0.04, 0.45), deskM, -0.55, 0.45, 0, 0, 0, d); m(new THREE.BoxGeometry(0.04, 0.45, 0.45), deskM, -0.78, 0.7, 0, 0, 0, d);
  }
  // teacher's desk
  m(new THREE.BoxGeometry(0.8, 0.8, 1.6), deskM, 8.9, 0.4, -2, 0, 0, C);
};
SC.board = (lines, o = {}) => {
  const g = S.boardTex.canvas.getContext("2d"); g.fillStyle = "#f4f4f0"; g.fillRect(0, 0, 1024, 512); g.strokeStyle = "#999"; g.lineWidth = 16; g.strokeRect(0, 0, 1024, 512);
  g.textAlign = "center"; let y = 90;
  lines.forEach((l) => { g.fillStyle = l.c || "#1a3a8a"; g.font = `700 ${l.size || 64}px DejaVu Sans`; g.fillText(l.t, 512, y); if (l.x) { const w = g.measureText(l.t).width; g.strokeStyle = "#c01010"; g.lineWidth = 7; g.beginPath(); g.moveTo(512 - w / 2 - 10, y - 18); g.lineTo(512 + w / 2 + 10, y - 18); g.stroke(); } y += l.gap || 80; });
  g.textAlign = "left"; S.boardTex.needsUpdate = true;
};
SC.clock = (hh, mm) => {
  const g = S.clockTex2.canvas.getContext("2d"); g.fillStyle = "#f4f4f0"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#222"; g.stroke();
  const ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2; g.lineCap = "round";
  g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 55, 128 - Math.cos(ha) * 55); g.stroke(); g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 90, 128 - Math.cos(ma) * 90); g.stroke();
  S.clockTex2.needsUpdate = true;
};
// a student (school uniform: white shirt, navy pants), seated or standing
SC.student = (o = {}) => {
  const p = HW.person({ shirt: o.shirt || "#e8e8ea", pants: o.pants || "#1e2a44", skin: o.skin || "#c9a68a" });
  const tie = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.26, 0.01), new THREE.MeshStandardMaterial({ color: "#7a1a2a" })); tie.position.set(0, 0.45, -0.195); p.torso.add(tie);
  p.g.scale.setScalar(o.scale || 0.92); return p;
};
SC.sit = (p, x, z, yaw = -Math.PI / 2) => { p.g.visible = true; p.pose("standing"); p.g.position.set(x, -0.45, z); p.g.rotation.y = yaw; p.legL.rotation.x = p.legR.rotation.x = -Math.PI / 2; };
// a face drawn on with a marker (for the thing in my uniform)
SC.markerFace = (p) => {
  const g = p.face.canvas.getContext("2d"); g.clearRect(0, 0, 256, 256); g.fillStyle = "#f0ebe0"; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill();
  g.strokeStyle = "#111"; g.lineWidth = 9; g.lineCap = "round";
  g.beginPath(); g.arc(88, 105, 16, 0, 7); g.stroke(); g.beginPath(); g.arc(168, 112, 12, 0, 7); g.stroke();
  g.beginPath(); g.moveTo(60, 170); g.quadraticCurveTo(128, 240, 200, 160); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(75 + i * 22, 178 + Math.sin(i) * 6); g.lineTo(78 + i * 22, 200); g.stroke(); }
  p.face.needsUpdate = true; p.grin = "marker";
};
// ---- The New Kid helpers: the note, the yearbook page, the notebook map, a polaroid frame
SC.note = (k, lines) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.translate(W / 2, 900); ctx.rotate(-0.04);
  ctx.fillStyle = "#fbf8ee"; ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 40; ctx.fillRect(-380, -300, 760, 600); ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(80,120,200,0.35)"; ctx.lineWidth = 3; for (let y = -220; y < 300; y += 70) { ctx.beginPath(); ctx.moveTo(-380, y); ctx.lineTo(380, y); ctx.stroke(); }
  ctx.strokeStyle = "rgba(220,60,60,0.5)"; ctx.beginPath(); ctx.moveTo(-300, -300); ctx.lineTo(-300, 300); ctx.stroke();
  ctx.fillStyle = "#1a2a6a"; ctx.font = "italic 700 74px DejaVu Serif"; ctx.textAlign = "center"; lines.forEach((l, i) => ctx.fillText(l, 30, -120 + i * 120)); ctx.restore();
};
SC.yearbook = (k, hiK, o = {}) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1);
  ctx.fillStyle = "#efe7d2"; ctx.fillRect(50, 330, W - 100, 1180); ctx.fillStyle = "#3a2a1a"; ctx.font = "900 56px DejaVu Serif"; ctx.textAlign = "center"; ctx.fillText("CLASS OF 1999", W / 2, 420); ctx.font = "600 34px DejaVu Serif"; ctx.fillText("page 13", W / 2, 470);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = 130 + c * 290, y = 520 + r * 310, hi = r === 1 && c === 1;
    ctx.fillStyle = "#b8b0a0"; ctx.fillRect(x, y, 240, 240);
    ctx.fillStyle = "#e0c4a8"; ctx.beginPath(); ctx.ellipse(x + 120, y + 120, 62, 76, 0, 0, 7); ctx.fill();
    ctx.fillStyle = ["#2a1a10", "#3a2414", "#1a1410", "#4a3020"][(r * 3 + c) % 4]; ctx.beginPath(); ctx.ellipse(x + 120, y + 70, 66, 36, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#222"; ctx.beginPath(); ctx.arc(x + 98, y + 118, 6, 0, 7); ctx.arc(x + 142, y + 118, 6, 0, 7); ctx.fill(); ctx.fillRect(x + 104, y + 158, 32, 4);
    ctx.fillStyle = "#e8e8ea"; ctx.fillRect(x + 50, y + 200, 140, 40);
    if (hi && hiK > 0) { ctx.strokeStyle = "#d01010"; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x + 120, y + 120, 150 * Math.min(1, hiK * 2), 150 * Math.min(1, hiK * 2), 0, 0, 7); ctx.stroke(); }
    ctx.fillStyle = "#3a2a1a"; ctx.font = "600 26px DejaVu Serif"; ctx.fillText(hi && o.missing ? "" : ["J. Hale", "M. Ortiz", "K. Brandt", "R. Shaw", "D. Moreno", "L. Kim", "T. Webb", "A. Novak", "S. Price"][r * 3 + c], x + 120, y + 275);
    if (hi && o.missing) { ctx.fillStyle = "#c01010"; ctx.font = "900 44px DejaVu Sans"; ctx.fillText("MISSING", x + 120, y + 285); }
  }
  ctx.restore();
};
SC.map = (k, xk) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.translate(W / 2, 920); ctx.rotate(0.03);
  ctx.fillStyle = "#fbf8ee"; ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 40; ctx.fillRect(-440, -520, 880, 1040); ctx.shadowBlur = 0;
  ctx.strokeStyle = "#1a2a6a"; ctx.lineWidth = 7; ctx.fillStyle = "#1a2a6a"; ctx.font = "italic 700 46px DejaVu Serif"; ctx.textAlign = "center";
  const box = (x, y, w, h, t) => { ctx.strokeRect(x, y, w, h); ctx.fillText(t, x + w / 2, y + h / 2 + 16); };
  box(-380, -460, 300, 220, "ROOM 13"); box(-60, -460, 440, 220, "OFFICE"); box(-380, -200, 760, 120, "HALL"); box(-380, -40, 760, 500, "GYM");
  ctx.strokeRect(-200, 300, 400, 120); ctx.fillText("STAGE", 0, 375);
  if (xk > 0) { ctx.strokeStyle = "#c01010"; ctx.lineWidth = 14; const s = 70 * Math.min(1, xk * 3); ctx.beginPath(); ctx.moveTo(-s, 360 - s); ctx.lineTo(s, 360 + s); ctx.moveTo(s, 360 - s); ctx.lineTo(-s, 360 + s); ctx.stroke(); if (xk > 0.4) { ctx.fillStyle = "#c01010"; ctx.font = "italic 900 80px DejaVu Serif"; ctx.fillText("here.", 230, 280); } }
  ctx.restore();
};
SC.polaroid = (label) => {   // white frame over the rendered view + a handwritten label
  ctx.save(); ctx.fillStyle = "#f6f3ea"; ctx.fillRect(0, 0, W, 300); ctx.fillRect(0, H - 520, W, 520); ctx.fillRect(0, 0, 70, H); ctx.fillRect(W - 70, 0, 70, H);
  ctx.fillStyle = "#2a2a6a"; ctx.font = "italic 700 86px DejaVu Serif"; ctx.textAlign = "center"; ctx.fillText(label, W / 2, H - 420); ctx.restore();
};
// a phone flashlight attached to the camera
SC.flashlight = () => { const l = new THREE.SpotLight("#f4f6ff", 0, 18, 0.5, 0.6, 1.3); camera.add(l); camera.add(l.target); l.position.set(0.1, -0.1, 0); l.target.position.set(0, -0.15, -3); S.flash = l; return l; };
// small "no service" phone status
SC.noSignal = (k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.fillStyle = "rgba(10,10,14,0.88)"; ctx.beginPath(); ctx.roundRect(W / 2 - 300, 300, 600, 130, 40); ctx.fill(); ctx.fillStyle = "#ff4a4a"; ctx.font = "800 54px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("\u2715  NO SERVICE", W / 2, 386); ctx.restore(); };
