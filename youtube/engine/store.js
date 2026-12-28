// "Night Shift Rules" world: a 24-hour convenience store at 3 AM. Shelves, humming fridges, a counter with a CCTV monitor,
// a glass front door that reflects (layer 3 = things with no reflection), a chest freezer that knocks, a clock stuck at 3:03.
"use strict";
const ST = {};
ST.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15; renderer.shadowMap.type = THREE.PCFShadowMap;
  camera.near = 0.03; camera.far = 60; camera.layers.set(0); camera.layers.enable(3); scene.add(camera);
  setSky("#000000", "#000000"); scene.fog = new THREE.FogExp2("#0a0c10", 0.025);
  S.hemi.color.set("#e8f0ff"); S.hemi.groundColor.set("#202020"); S.hemi.intensity = 0.7; S.sun.intensity = 0; S.fill.intensity = 0;
  const tile = HW.canvasTex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#d8d8d4" : "#b8b8b2"; g.fillRect(x * 64, y * 64, 64, 64); } for (let k = 0; k < 400; k++) { g.fillStyle = "rgba(60,50,40,0.12)"; g.fillRect(rnd(k) * 256, rnd(k, 1) * 256, 3, 3); } }, [16, 12]);
  const m = (geo, mat, x, y, z, ry = 0, rx = 0, parent) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); o.castShadow = o.receiveShadow = true; (parent || scene).add(o); return o; };
  // room: x -6..6, z -5..5, front glass wall at z = +5
  m(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ map: tile, roughness: 0.35, metalness: 0.1 }), 0, 0, 0, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(12, 10), new THREE.MeshStandardMaterial({ color: "#d8d8d0" }), 0, 3, 0, 0, Math.PI / 2);
  const wallM = new THREE.MeshStandardMaterial({ color: "#e6e2d6", roughness: 0.9 });
  m(new THREE.PlaneGeometry(12, 3), wallM, 0, 1.5, -5); m(new THREE.PlaneGeometry(10, 3), wallM, -6, 1.5, 0, Math.PI / 2); m(new THREE.PlaneGeometry(10, 3), wallM, 6, 1.5, 0, -Math.PI / 2);
  // fluorescent strips
  S.strips = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const s = m(new THREE.PlaneGeometry(1.6, 0.18), new THREE.MeshBasicMaterial({ color: "#f4f8ff" }), -4.5 + i * 3, 2.99, -3.5 + j * 3, 0, Math.PI / 2); S.strips.push(s); }
  S.l1 = new THREE.PointLight("#f0f4ff", 2.0, 14, 1.2); S.l1.position.set(-2, 2.8, -1); scene.add(S.l1);
  S.l2 = new THREE.PointLight("#f0f4ff", 2.0, 14, 1.2); S.l2.position.set(3, 2.8, 1.5); scene.add(S.l2);
  // shelves (aisles 1-4 along z) with products
  const prod = HW.canvasTex(512, 256, (g) => { const cols = ["#e63946", "#f4a261", "#2a9d8f", "#264653", "#e9c46a", "#8338ec", "#3a86ff", "#ff006e", "#fb5607"]; for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) { g.fillStyle = cols[(r * 7 + c * 3) % cols.length]; g.fillRect(c * 32 + 2, r * 64 + 8, 28, 52); g.fillStyle = "rgba(255,255,255,0.7)"; g.fillRect(c * 32 + 6, r * 64 + 20, 20, 8); } });
  const shelfM = new THREE.MeshStandardMaterial({ color: "#5a6068", metalness: 0.4, roughness: 0.5 }), prodM = new THREE.MeshStandardMaterial({ map: prod, roughness: 0.6 });
  S.aisles = [];
  for (let a = 0; a < 4; a++) {
    const x = -4.2 + a * 2.4;
    const g = new THREE.Group(); g.position.set(x, 0, -1.2); scene.add(g); S.aisles.push(g);
    m(new THREE.BoxGeometry(0.6, 1.7, 5), shelfM, 0, 0.85, 0, 0, 0, g);
    for (const side of [-1, 1]) m(new THREE.PlaneGeometry(4.9, 1.5), prodM, side * 0.31, 0.85, 0, side * Math.PI / 2, 0, g);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.3), new THREE.MeshBasicMaterial({ map: textTexture(String(a + 1), 128, 64, "#ffffff", "#000"), color: "#2a5aa0" })); sign.position.set(0, 2.45, 2.6); g.add(sign);
  }
  // fridges along the back wall
  for (let i = 0; i < 5; i++) {
    const f = m(new THREE.BoxGeometry(1.4, 2.2, 0.7), new THREE.MeshStandardMaterial({ color: "#2a2e34", metalness: 0.5 }), -4.6 + i * 1.5, 1.1, -4.6);
    m(new THREE.PlaneGeometry(1.2, 1.9), new THREE.MeshBasicMaterial({ color: "#cfe6ff", transparent: true, opacity: 0.75 }), -4.6 + i * 1.5, 1.12, -4.24);
  }
  S.fridgeLight = new THREE.PointLight("#bcdcff", 1.2, 6, 1.5); S.fridgeLight.position.set(0, 1.4, -3.6); scene.add(S.fridgeLight);
  // chest freezer by the right wall (the lid can knock)
  S.freezer = new THREE.Group(); S.freezer.position.set(5.0, 0, -2.0); S.freezer.rotation.y = -Math.PI / 2; scene.add(S.freezer);
  m(new THREE.BoxGeometry(1.8, 0.9, 0.8), new THREE.MeshStandardMaterial({ color: "#eef2f4", roughness: 0.4 }), 0, 0.45, 0, 0, 0, S.freezer);
  S.lid = new THREE.Group(); S.lid.position.set(0, 0.9, -0.4); S.freezer.add(S.lid);
  m(new THREE.BoxGeometry(1.8, 0.06, 0.8), new THREE.MeshStandardMaterial({ color: "#dfe6ea", roughness: 0.3 }), 0, 0.03, 0.4, 0, 0, S.lid);
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), new THREE.MeshBasicMaterial({ map: textTexture("ICE CREAM", 256, 80, "#2a6ad0", "#ffffff"), transparent: true })); ice.position.set(0, 0.6, 0.41); S.freezer.add(ice);
  // counter + register + CCTV monitor near the front right
  m(new THREE.BoxGeometry(3, 1.0, 0.8), new THREE.MeshStandardMaterial({ color: "#7a5a3a", roughness: 0.6 }), 3.6, 0.5, 3.2);
  m(new THREE.BoxGeometry(0.45, 0.25, 0.35), new THREE.MeshStandardMaterial({ color: "#222" }), 3.0, 1.12, 3.1);
  const mon = new THREE.Group(); mon.position.set(4.3, 1.0, 3.0); mon.rotation.y = -Math.PI / 4; scene.add(mon); S.monitor = mon;
  m(new THREE.BoxGeometry(0.5, 0.4, 0.35), new THREE.MeshStandardMaterial({ color: "#1a1a1a" }), 0, 0.22, 0, 0, 0, mon);
  S.monRT = new THREE.WebGLRenderTarget(512, 384); S.monRT.texture.encoding = THREE.sRGBEncoding;
  S.monCam = new THREE.PerspectiveCamera(70, 4 / 3, 0.05, 30); S.monCam.layers.enable(1);
  S.monScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.32), new THREE.MeshBasicMaterial({ map: S.monRT.texture, toneMapped: false })); S.monScreen.position.set(0, 0.22, 0.176); mon.add(S.monScreen);
  // the rules, taped by the register (shown big on the 2D layer)
  // glass front wall with a door: a real reflection, so a customer can have none
  S.glass = new Reflector(new THREE.PlaneGeometry(4, 2.6), { textureWidth: 400, textureHeight: 260, color: 0x6a7480, clipBias: 0.003 });
  S.glass.position.set(-1.0, 1.3, 5.0); S.glass.rotation.y = Math.PI; scene.add(S.glass);
  m(new THREE.PlaneGeometry(8, 3), new THREE.MeshStandardMaterial({ color: "#0c0e12" }), 3.0, 1.5, 5.02, Math.PI);
  const frame = new THREE.MeshStandardMaterial({ color: "#3a3a3a", metalness: 0.6 });
  for (const x of [-3, 1]) m(new THREE.BoxGeometry(0.08, 2.6, 0.08), frame, x, 1.3, 4.98);
  m(new THREE.BoxGeometry(4, 0.08, 0.08), frame, -1, 2.6, 4.98);
  const open = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), new THREE.MeshBasicMaterial({ map: textTexture("OPEN 24H", 256, 80, "#ff3a5a", "#ff0040"), transparent: true, toneMapped: false })); open.position.set(0.3, 2.2, 4.96); open.rotation.y = Math.PI; scene.add(open);
  // the clock above the fridges
  S.clockTex2 = HW.canvasTex(256, 256, () => {}); m(new THREE.CircleGeometry(0.35, 32), new THREE.MeshBasicMaterial({ map: S.clockTex2 }), 0, 2.55, -4.98);
  ST.clock(3, 3);
  // people: the woman in aisle four (only on camera), the customer with no reflection (layer 3), faces in the window
  S.woman = HW.figure(); S.woman.g.traverse(o => o.layers.set(1)); S.woman.g.position.set(1.0 + 0.75, 0, -1.5); S.woman.g.rotation.y = -Math.PI / 2; S.woman.g.scale.setScalar(0.9);
  const hairM = new THREE.MeshStandardMaterial({ color: "#020202", roughness: 1 });
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.02), hairM); h2.position.set(Math.sin(a) * 0.13, 1.95, Math.cos(a) * 0.1 + 0.02); h2.rotation.y = a; h2.layers.set(1); S.woman.g.add(h2); }
  S.customer = HW.person({ shirt: "#2a2a2a", pants: "#1a1a1a", skin: "#c0b0a0" }); S.customer.g.traverse(o => o.layers.set(3)); S.customer.g.visible = false;
  S.outside = []; for (let i = 0; i < 6; i++) { const p = HW.person({ shirt: "#1e1e22" }); p.g.position.set(-2.8 + i * 1.1, 0, 6.2 + (i % 2) * 0.6); p.g.rotation.y = 0; p.g.visible = false; S.outside.push(p); }
  S.outLight = new THREE.PointLight("#9ab0ff", 0, 6, 1.5); S.outLight.position.set(-1, 2.5, 7); scene.add(S.outLight);
};
ST.clock = (hh, mm) => {
  const g = S.clockTex2.canvas.getContext("2d"); g.fillStyle = "#f4f4f0"; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#222"; g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillStyle = "#222"; g.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); }
  const ha = (hh % 12 + mm / 60) / 12 * Math.PI * 2, ma = mm / 60 * Math.PI * 2;
  g.lineCap = "round"; g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ha) * 55, 128 - Math.cos(ha) * 55); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.sin(ma) * 90, 128 - Math.cos(ma) * 90); g.stroke();
  g.fillStyle = "#c01010"; g.beginPath(); g.arc(128, 128, 10, 0, 7); g.fill(); S.clockTex2.needsUpdate = true;
};
// the security monitor shows aisle four (sees layer 1: the woman who is only on camera)
ST.monitor = (t) => {
  S.monCam.position.set(-0.5, 2.7, 1.6); S.monCam.lookAt(1.6, 0.9, -2.5);
  renderer.setRenderTarget(S.monRT); renderer.render(scene, S.monCam); renderer.setRenderTarget(null);
};
// the rules sheet, big on screen
ST.rules = (t, shown, highlight, o = {}) => {
  const x0 = 90, y0 = 430, w = W - 180, h = 1010;
  ctx.save(); ctx.translate(W / 2, y0 + h / 2); ctx.rotate(-0.015); ctx.translate(-W / 2, -(y0 + h / 2));
  ctx.fillStyle = "#f1ead2"; ctx.shadowColor = "rgba(0,0,0,0.6)"; ctx.shadowBlur = 40; ctx.fillRect(x0, y0, w, h); ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(200,200,180,0.5)"; ctx.fillRect(x0 + w / 2 - 90, y0 - 26, 180, 52);
  ctx.fillStyle = "#222"; ctx.font = "900 56px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText(o.title || "NIGHT SHIFT RULES", W / 2, y0 + 100); ctx.textAlign = "left";
  const rules = o.rules || ["1. Never look at the security camera in aisle 4.", "2. If a customer has no reflection in the door, don't sell them anything.", "3. At 3 AM the freezer will knock. Do NOT open it."];
  ctx.font = "italic 600 44px DejaVu Serif";
  let y = y0 + 200;
  rules.forEach((r, i) => {
    if (i >= shown) return;
    const words = r.split(" "); let line = "", lines = [];
    for (const wd of words) { const tst = line ? line + " " + wd : wd; if (ctx.measureText(tst).width > w - 120) { lines.push(line); line = wd; } else line = tst; } lines.push(line);
    if (i === highlight) { ctx.fillStyle = "rgba(255,40,40,0.18)"; ctx.fillRect(x0 + 30, y - 52, w - 60, lines.length * 62 + 26); }
    ctx.fillStyle = i === highlight ? "#a00010" : "#1a1a2a"; lines.forEach((l, k) => ctx.fillText(l, x0 + 60, y + k * 62)); y += lines.length * 62 + 50;
  });
  ctx.restore();
};
// ---- "Receipt From Tomorrow" helpers -------------------------------------------------------------
// the old man in the gray coat (with the faded name tag), placed at the counter
ST.oldMan = () => {
  const p = HW.person({ shirt: "#6c6e72", pants: "#2a2a2e", skin: "#d0b49c" }); p.head.children[1].material = new THREE.MeshStandardMaterial({ color: "#d8d8d8" });
  const tagT = HW.canvasTex(128, 48, (g) => { g.fillStyle = "#e8e0c0"; g.fillRect(0, 0, 128, 48); g.fillStyle = "#222"; g.font = "800 30px DejaVu Sans"; g.textAlign = "center"; g.fillText("SAM", 64, 36); });
  const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.045), new THREE.MeshBasicMaterial({ map: tagT })); tag.position.set(0.09, 0.5, -0.195); tag.rotation.y = Math.PI; p.torso.add(tag);
  const scar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.006, 0.01), new THREE.MeshBasicMaterial({ color: "#7a3030" })); scar.position.set(0, -0.62, -0.06); p.armL.add(scar);
  return p;
};
// the receipt, big on screen. lines: [{t: text, hi: highlight 0..1, done: strike}] ; date line on top
ST.receipt = (k, lines, o = {}) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1);
  ctx.translate(W / 2, 880); ctx.scale(1.22, 1.22); ctx.translate(-W / 2, -880);
  const w = 620, x0 = (W - w) / 2, y0 = 360, h = 1060;
  ctx.translate(W / 2, y0 + h / 2); ctx.rotate(0.02); ctx.translate(-W / 2, -(y0 + h / 2));
  ctx.fillStyle = "#f7f4ea"; ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 40; ctx.fillRect(x0, y0, w, h); ctx.shadowBlur = 0;
  for (let i = 0; i < 31; i++) { ctx.fillStyle = "#f7f4ea"; ctx.beginPath(); ctx.moveTo(x0 + i * 20, y0 + h); ctx.lineTo(x0 + i * 20 + 10, y0 + h + 12); ctx.lineTo(x0 + i * 20 + 20, y0 + h); ctx.fill(); }
  ctx.fillStyle = "#222"; ctx.textAlign = "center"; ctx.font = "800 40px DejaVu Sans Mono"; ctx.fillText("NIGHT & DAY MART", W / 2, y0 + 70);
  ctx.font = "600 30px DejaVu Sans Mono"; ctx.fillText("OPEN 24H", W / 2, y0 + 110);
  ctx.fillStyle = o.redDate ? "#b00010" : "#222"; ctx.font = "800 34px DejaVu Sans Mono"; ctx.fillText(o.date || "DATE: TOMORROW", W / 2, y0 + 170);
  ctx.fillStyle = "#222"; ctx.fillText("- - - - - - - - - - - - -", W / 2, y0 + 210); ctx.textAlign = "left"; ctx.font = "600 32px DejaVu Sans Mono";
  let y = y0 + 260;
  (o.items || ["MILK 1L        1.99", "BREAD          2.49"]).forEach(it => { ctx.fillStyle = "#222"; ctx.fillText(it, x0 + 50, y); y += 46; });
  ctx.fillText("- - - - - - - - - - - - -", x0 + 50, y); y += 56;
  lines.forEach(l => {
    if (l.hi) { ctx.fillStyle = `rgba(255,60,60,${0.25 * l.hi})`; ctx.fillRect(x0 + 30, y - 38, w - 60, 52); }
    ctx.fillStyle = l.red ? "#b00010" : "#222"; ctx.font = (l.hand ? "italic 700 34px DejaVu Serif" : "700 32px DejaVu Sans Mono"); ctx.fillText(l.t, x0 + 50, y);
    if (l.done) { ctx.strokeStyle = "#b00010"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 45, y - 10); ctx.lineTo(x0 + 50 + ctx.measureText(l.t).width + 5, y - 10); ctx.stroke(); }
    y += 58;
  });
  ctx.fillStyle = "#555"; ctx.font = "600 28px DejaVu Sans Mono"; ctx.textAlign = "center"; ctx.fillText(o.cashier || "CASHIER: SAM", W / 2, y0 + h - 40);
  ctx.restore();
};
