// "Hidden Room" world: the bedroom (horror.js) + a walk-in closet on the right wall whose back wall hides a tiny door,
// and the secret room behind it (x 2..4.4): a cot, a desk with a notebook, a calendar, a wall of photos, a lamp.
"use strict";
const HR = {};
HR.build = () => {
  HW.build(); S.mirror.visible = false; S.patch.visible = false; S.box.visible = false; S.me.g.visible = false;
  renderer.toneMappingExposure = 1.3;
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const ob = new THREE.Mesh(geo, mt); ob.position.set(x, y, z); ob.rotation.set(rx, ry, 0); (parent || scene).add(ob); return ob; };
  // closet: a box built against the right wall, open front at x = 1.2, z [0.9, 2.3]
  const wood = new THREE.MeshStandardMaterial({ color: "#4a3626", roughness: 0.7 });
  m(new THREE.BoxGeometry(0.8, 0.05, 1.4), wood, 1.6, 2.2, 1.6); m(new THREE.BoxGeometry(0.8, 2.2, 0.05), wood, 1.6, 1.1, 0.9); m(new THREE.BoxGeometry(0.8, 2.2, 0.05), wood, 1.6, 1.1, 2.3);
  S.clDoorL = new THREE.Group(); S.clDoorL.position.set(1.2, 0, 0.9); scene.add(S.clDoorL); m(new THREE.BoxGeometry(0.04, 2.15, 0.7), wood, 0, 1.08, 0.35, 0, 0, S.clDoorL);
  S.clDoorR = new THREE.Group(); S.clDoorR.position.set(1.2, 0, 2.3); scene.add(S.clDoorR); m(new THREE.BoxGeometry(0.04, 2.15, 0.7), wood, 0, 1.08, -0.35, 0, 0, S.clDoorR);
  m(new THREE.CylinderGeometry(0.012, 0.012, 1.3), new THREE.MeshStandardMaterial({ color: "#aaa", metalness: 0.8 }), 1.6, 1.9, 1.6, 0, Math.PI / 2);
  for (let i = 0; i < 6; i++) m(new THREE.BoxGeometry(0.06, 0.8, 0.45), new THREE.MeshStandardMaterial({ color: ["#7a2a2a", "#2a4a6a", "#5a5a5a", "#3a5a3a"][i % 4] }), 1.75, 1.45, 1.05 + i * 0.22, 0.2);
  // the back wall of the closet (x = 1.99): wallpaper, torn to reveal the tiny door (HR.wall(k) 0..1)
  S.backTex = HW.canvasTex(256, 512, () => {}); S.back = m(new THREE.PlaneGeometry(1.36, 2.15), new THREE.MeshStandardMaterial({ map: S.backTex, roughness: 0.9 }), 1.98, 1.08, 1.6, -Math.PI / 2);
  HR.wall(0);
  // the tiny door (opens into the hidden room), behind the wallpaper
  S.tinyDoor = new THREE.Group(); S.tinyDoor.position.set(2.0, 0, 1.25); scene.add(S.tinyDoor); S.tinyDoor.visible = false;
  m(new THREE.BoxGeometry(0.03, 1.1, 0.7), new THREE.MeshStandardMaterial({ color: "#d8d0b8", roughness: 0.9 }), 0, 0.55, 0.35, 0, 0, S.tinyDoor);
  m(new THREE.SphereGeometry(0.025, 8, 6), new THREE.MeshStandardMaterial({ color: "#8a7a5a", metalness: 0.7 }), -0.03, 0.55, 0.62, 0, 0, S.tinyDoor);
  S.lightLine = m(new THREE.PlaneGeometry(0.66, 0.015), new THREE.MeshBasicMaterial({ color: "#ffe2a8", toneMapped: false }), 1.975, 0.01, 1.6, -Math.PI / 2); S.lightLine.visible = false;
  // the hidden room: x [2.0, 4.4], z [0.2, 2.8], low ceiling
  const R = new THREE.Group(); scene.add(R);
  const rw = new THREE.MeshStandardMaterial({ color: "#6a6252", roughness: 1 });
  m(new THREE.PlaneGeometry(2.4, 2.6), new THREE.MeshStandardMaterial({ color: "#3a3028" }), 3.2, 0.002, 1.5, 0, -Math.PI / 2, R);
  m(new THREE.PlaneGeometry(2.4, 2.6), rw, 3.2, 2.0, 1.5, 0, Math.PI / 2, R);
  m(new THREE.PlaneGeometry(2.6, 2.0), rw, 4.4, 1.0, 1.5, -Math.PI / 2, 0, R); m(new THREE.PlaneGeometry(2.4, 2.0), rw, 3.2, 1.0, 0.2, 0, 0, R); m(new THREE.PlaneGeometry(2.4, 2.0), rw, 3.2, 1.0, 2.8, Math.PI, 0, R);
  m(new THREE.BoxGeometry(0.7, 0.3, 1.6), new THREE.MeshStandardMaterial({ color: "#5a5048" }), 4.0, 0.15, 1.9, 0, 0, R);   // cot
  m(new THREE.BoxGeometry(0.6, 0.05, 1.0), new THREE.MeshStandardMaterial({ color: "#4a3626" }), 3.0, 0.7, 0.55, 0, 0, R);  // desk
  for (const [a, b] of [[2.75, 0.1], [3.25, 0.1], [2.75, 1.0], [3.25, 1.0]]) m(new THREE.BoxGeometry(0.03, 0.7, 0.03), new THREE.MeshStandardMaterial({ color: "#2a2018" }), a, 0.35, b - 0.0 + 0.0, 0, 0, R);
  S.notebook = m(new THREE.BoxGeometry(0.22, 0.02, 0.3), new THREE.MeshStandardMaterial({ color: "#1a2a5a" }), 3.0, 0.735, 0.55, 0, 0, R);
  // calendar + photos on the back wall (x = 4.39)
  const cal = HW.canvasTex(256, 256, (g) => { g.fillStyle = "#f2efe6"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#a01010"; g.fillRect(0, 0, 256, 50); g.strokeStyle = "#999"; for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { g.strokeRect(10 + c * 34, 60 + r * 38, 34, 38); if (r * 7 + c < 25) { g.strokeStyle = "#a01010"; g.beginPath(); g.moveTo(14 + c * 34, 64 + r * 38); g.lineTo(40 + c * 34, 94 + r * 38); g.moveTo(40 + c * 34, 64 + r * 38); g.lineTo(14 + c * 34, 94 + r * 38); g.stroke(); g.strokeStyle = "#999"; } } });
  m(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ map: cal }), 4.38, 1.3, 0.8, -Math.PI / 2, 0, R);
  for (let i = 0; i < 6; i++) { const ph = HW.canvasTex(128, 96, (g) => { g.fillStyle = "#2a2a30"; g.fillRect(0, 0, 128, 96); g.fillStyle = "#c9a68a"; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(30 + k * 34, 50 + (i % 2) * 8, 10, 0, 7); g.fill(); } g.strokeStyle = "#000"; g.lineWidth = 3; for (let x = 0; x < 128; x += 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 96); g.stroke(); } }); m(new THREE.PlaneGeometry(0.28, 0.21), new THREE.MeshBasicMaterial({ map: ph }), 4.385, 1.1 + Math.floor(i / 3) * 0.3, 1.5 + (i % 3) * 0.34, -Math.PI / 2, 0, R); }
  S.roomLamp = new THREE.PointLight("#ffcf8a", 0, 5, 1.6); S.roomLamp.position.set(3.1, 1.2, 0.7); scene.add(S.roomLamp);
  m(new THREE.CylinderGeometry(0.06, 0.08, 0.2, 12), new THREE.MeshStandardMaterial({ color: "#d8c9a0", emissive: "#ffcf80", emissiveIntensity: 0.6 }), 3.2, 0.85, 0.3, 0, 0, R);
  // boards for nailing the door shut (Part 3)
  S.boards = []; for (let i = 0; i < 3; i++) { const b = m(new THREE.BoxGeometry(0.03, 0.12, 0.95), new THREE.MeshStandardMaterial({ color: "#8a6a44" }), 1.94, 0.3 + i * 0.35, 1.6, 0, (i - 1) * 0.25); b.visible = false; S.boards.push(b); }
};
HR.wall = (torn) => {
  const g = S.backTex.canvas.getContext("2d"); g.fillStyle = "#4a5249"; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 32) { g.fillStyle = "rgba(255,255,255,0.06)"; g.fillRect(x, 0, 14, 512); }
  if (torn > 0) {   // tear a ragged hole, showing the painted door underneath
    g.save(); g.beginPath(); const cx = 128, cy = 380, r = 140 * torn; for (let a = 0; a <= 32; a++) { const ang = a / 32 * Math.PI * 2, rr = r * (0.8 + rnd(a, 9) * 0.35); g.lineTo(cx + Math.cos(ang) * rr * 0.9, cy + Math.sin(ang) * rr * 1.2); } g.closePath(); g.clip();
    g.fillStyle = "#d8d0b8"; g.fillRect(0, 0, 256, 512); g.strokeStyle = "#7a7060"; g.lineWidth = 5; g.strokeRect(62, 255, 132, 255); g.fillStyle = "#8a7a5a"; g.beginPath(); g.arc(176, 384, 7, 0, 7); g.fill();
    g.restore();
  }
  S.backTex.needsUpdate = true;
};
// 2D: the blueprint with the missing two meters
HR.blueprint = (k) => {
  ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.fillStyle = "#0e3a6a"; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "rgba(255,255,255,0.12)"; ctx.lineWidth = 2; for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 8; ctx.strokeRect(140, 560, 800, 600); ctx.lineWidth = 5; ctx.strokeRect(140, 560, 330, 300); ctx.strokeRect(470, 560, 340, 300); ctx.strokeRect(140, 860, 670, 300);
  ctx.fillStyle = "#fff"; ctx.font = "700 38px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("MY ROOM", 640, 720); ctx.fillText("KITCHEN", 470, 1020); ctx.fillText("BATH", 305, 720);
  ctx.font = "800 46px DejaVu Sans"; ctx.fillText("OUTSIDE: 12 m", 540, 520); ctx.fillText("INSIDE: 10 m", 470, 1230);
  if (k > 0.5) { ctx.fillStyle = "rgba(255,50,50,0.35)"; ctx.fillRect(810, 560, 130, 600); ctx.fillStyle = "#ff5050"; ctx.font = "900 60px DejaVu Sans"; ctx.fillText("?", 875, 880); ctx.font = "800 42px DejaVu Sans"; ctx.fillText("2 m MISSING", 760, 1320); }
  ctx.restore();
};
// 2D: calendar, photo wall, notebook pages
HR.calendar = (k) => {
  ctx.fillStyle = "#14110e"; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 900); ctx.rotate(-0.02);
  ctx.fillStyle = "#f2efe6"; ctx.fillRect(-440, -470, 880, 940); ctx.fillStyle = "#a01010"; ctx.fillRect(-440, -470, 880, 140); ctx.fillStyle = "#fff"; ctx.font = "900 70px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("THIS MONTH", 0, -375);
  const n = Math.floor(clamp(k, 0, 1) * 25);
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const x = -420 + c * 120, y = -310 + r * 150, i = r * 7 + c; ctx.strokeStyle = "#999"; ctx.lineWidth = 3; ctx.strokeRect(x, y, 120, 150); ctx.fillStyle = "#333"; ctx.font = "600 34px DejaVu Sans"; ctx.fillText(String(i + 1), x + 30, y + 40);
    if (i < n) { ctx.strokeStyle = "#a01010"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x + 20, y + 30); ctx.lineTo(x + 100, y + 130); ctx.moveTo(x + 100, y + 30); ctx.lineTo(x + 20, y + 130); ctx.stroke(); }
    if (i === 25 && k > 0.95) { ctx.strokeStyle = "#a01010"; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(x + 60, y + 75, 70, 85, 0, 0, 7); ctx.stroke(); ctx.fillStyle = "#a01010"; ctx.font = "italic 800 34px DejaVu Serif"; ctx.fillText("today", x + 60, y + 190); } }
  ctx.restore();
};
HR.photos = (k) => {
  ctx.fillStyle = "#1a1612"; ctx.fillRect(0, 0, W, H);
  const caps = ["dinner", "sleeping", "mom, kitchen", "dad, couch", "me, homework", "sleeping"];
  for (let i = 0; i < 6; i++) { if (i >= Math.ceil(k * 6)) break; const x = 90 + (i % 2) * 470, y = 380 + Math.floor(i / 2) * 400, rot = (rnd(i, 4) - 0.5) * 0.12;
    ctx.save(); ctx.translate(x + 210, y + 170); ctx.rotate(rot); ctx.fillStyle = "#f2efe6"; ctx.fillRect(-210, -170, 420, 340); ctx.fillStyle = "#26222a"; ctx.fillRect(-190, -150, 380, 250);
    ctx.fillStyle = "#c9a68a"; for (let p = 0; p < (i % 3) + 1; p++) { ctx.beginPath(); ctx.arc(-110 + p * 110, -30, 32, 0, 7); ctx.fill(); ctx.fillRect(-140 + p * 110, 4, 60, 80); }
    ctx.strokeStyle = "rgba(0,0,0,0.85)"; ctx.lineWidth = 10; for (let gx = -190; gx < 190; gx += 34) { ctx.beginPath(); ctx.moveTo(gx, -150); ctx.lineTo(gx, 100); ctx.stroke(); }
    ctx.fillStyle = "#333"; ctx.font = "italic 600 34px DejaVu Serif"; ctx.textAlign = "center"; ctx.fillText(caps[i], 0, 150); ctx.restore(); }
};
HR.page = (lines, o = {}) => {
  ctx.fillStyle = "#14110e"; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 920); ctx.rotate(o.rot || 0.02);
  ctx.fillStyle = "#fbf8ee"; ctx.fillRect(-430, -560, 860, 1120); ctx.strokeStyle = "rgba(80,120,200,0.3)"; ctx.lineWidth = 3; for (let y = -460; y < 560; y += 74) { ctx.beginPath(); ctx.moveTo(-430, y); ctx.lineTo(430, y); ctx.stroke(); }
  ctx.fillStyle = o.color || "#1a2a6a"; ctx.font = "italic 700 58px DejaVu Serif"; ctx.textAlign = "left"; lines.forEach((l, i) => ctx.fillText(l, -380, -400 + i * 148)); ctx.restore();
};
