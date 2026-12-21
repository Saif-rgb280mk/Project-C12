// "The Last Bus" world: a night coach on a mountain road. Interior (front = -z): 12 rows of seats with sleeping students,
// the driver's seat + a self-turning wheel, a rear-view mirror (Reflector) that shows the driver (layer 1 = mirror only),
// blue night lights, a ceiling speaker. Outside: road, trees, poles, street lights and signs scroll past (BU.drive), a tunnel,
// the cliff where the road ends, a daylight hotel. Extras: an endless aisle (Part 4) and a second driver's seat with "me".
"use strict";
const BU = {};
BU.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.5; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 200; camera.layers.set(0); scene.add(camera);
  setSky("#04060c", "#0a0f1c"); scene.fog = new THREE.FogExp2("#070a12", 0.022);
  S.hemi.color.set("#6a7ab0"); S.hemi.groundColor.set("#0a0a10"); S.hemi.intensity = 0.35; S.sun.intensity = 0; S.fill.intensity = 0;
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); (parent || scene).add(o); return o; };
  const Hh = 2.3, front = -6, back = 6;
  const fab = HW.canvasTex(128, 128, (g) => { g.fillStyle = "#1f2f5a"; g.fillRect(0, 0, 128, 128); for (let k = 0; k < 300; k++) { g.fillStyle = ["#d8a020", "#c03030", "#30a0c0"][k % 3]; g.fillRect(rnd(k) * 128, rnd(k, 1) * 128, 3, 3); } }, [1, 1]);
  const seatM = new THREE.MeshStandardMaterial({ map: fab, roughness: 0.95 }), frameM = new THREE.MeshStandardMaterial({ color: "#3a3d44", metalness: 0.5, roughness: 0.5 });
  const wallM = new THREE.MeshStandardMaterial({ color: "#c8cad0", roughness: 0.7 }), floorM = new THREE.MeshStandardMaterial({ color: "#2a2c30", roughness: 0.9 });
  const B = new THREE.Group(); scene.add(B); S.busShell = B;
  m(new THREE.PlaneGeometry(2.5, back - front), floorM, 0, 0, (front + back) / 2, 0, -Math.PI / 2, B);
  m(new THREE.PlaneGeometry(2.5, back - front), new THREE.MeshStandardMaterial({ color: "#9a9ca4" }), 0, Hh, (front + back) / 2, 0, Math.PI / 2, B);
  for (const sx of [-1, 1]) {   // side walls: low wall + top strip; the window gap (0.95..1.9) stays open to the outside
    m(new THREE.PlaneGeometry(back - front, 0.95), wallM, sx * 1.25, 0.475, (front + back) / 2, -sx * Math.PI / 2, 0, B);
    m(new THREE.PlaneGeometry(back - front, 0.4), wallM, sx * 1.25, 2.1, (front + back) / 2, -sx * Math.PI / 2, 0, B);
    for (let z = front + 0.5; z < back; z += 1.7) m(new THREE.BoxGeometry(0.06, 0.95, 0.1), frameM, sx * 1.24, 1.42, z, 0, 0, B);
    m(new THREE.CylinderGeometry(0.02, 0.02, back - front - 1), new THREE.MeshStandardMaterial({ color: "#aaa", metalness: 0.8 }), sx * 1.05, 2.0, (front + back) / 2 + 0.5, 0, Math.PI / 2, B);
  }
  S.backWall = m(new THREE.PlaneGeometry(2.5, Hh), wallM, 0, Hh / 2, back, Math.PI, 0, B);
  m(new THREE.PlaneGeometry(2.5, 0.85), wallM, 0, 0.425, front, 0, 0, B); m(new THREE.PlaneGeometry(2.5, 0.25), wallM, 0, 2.18, front, 0, 0, B);   // windshield gap 0.85..2.05
  // seats + passengers (front -z)
  S.seats = []; S.pass = [];
  for (let r = 0; r < 12; r++) for (const sx of [-0.95, -0.5, 0.5, 0.95]) {
    const z = -3.9 + r * 0.82;
    const sg = new THREE.Group(); sg.position.set(sx, 0, z); B.add(sg); S.seats.push(sg);
    m(new THREE.BoxGeometry(0.42, 0.1, 0.42), seatM, 0, 0.45, 0, 0, 0, sg); m(new THREE.BoxGeometry(0.42, 0.62, 0.08), seatM, 0, 0.8, 0.2, -0.12, 0, sg); m(new THREE.BoxGeometry(0.04, 0.45, 0.04), frameM, 0, 0.22, 0, 0, 0, sg);
    if (S.pass.length < 32) {
      const p = HW.person({ shirt: ["#7a2a34", "#2a4a7a", "#3a6a3a", "#6a5a2a", "#4a3a6a", "#2a2a2a"][S.pass.length % 6], pants: "#22252e", skin: ["#c9a68a", "#8a6248", "#e0c0a0", "#a87a58"][S.pass.length % 4] });
      p.g.scale.setScalar(0.86); p.g.position.set(sx, -0.38, z - 0.02); p.g.rotation.y = 0; p.legL.rotation.x = p.legR.rotation.x = -Math.PI / 2;
      p.head.rotation.x = 0.45; p.head.rotation.z = (rnd(S.pass.length, 4) - 0.5) * 0.6; p.drawFace(0, false); p.seatIdx = S.pass.length; S.pass.push(p);
    }
  }
  // driver's area
  S.driverSeat = new THREE.Group(); S.driverSeat.position.set(-0.75, 0, -5.15); B.add(S.driverSeat);
  const leather = new THREE.MeshStandardMaterial({ color: "#8a1c1c", roughness: 0.45, emissive: "#2a0404", emissiveIntensity: 0.6 }); m(new THREE.BoxGeometry(0.5, 0.14, 0.5), leather, 0, 0.5, 0, 0, 0, S.driverSeat); m(new THREE.BoxGeometry(0.5, 0.8, 0.12), leather, 0, 0.95, 0.24, -0.1, 0, S.driverSeat); m(new THREE.BoxGeometry(0.34, 0.2, 0.1), leather, 0, 1.45, 0.3, -0.1, 0, S.driverSeat);
  m(new THREE.BoxGeometry(2.4, 0.5, 0.6), new THREE.MeshStandardMaterial({ color: "#3a3e46", roughness: 0.6 }), 0, 0.85, -5.75, 0, 0, B);   // dashboard
  S.wheel = new THREE.Group(); S.wheel.position.set(-0.75, 1.18, -5.55); S.wheel.rotation.x = -1.0; B.add(S.wheel);
  m(new THREE.TorusGeometry(0.24, 0.025, 8, 32), new THREE.MeshStandardMaterial({ color: "#151515", roughness: 0.4 }), 0, 0, 0, 0, 0, S.wheel);
  for (let k = 0; k < 3; k++) { const sp = m(new THREE.BoxGeometry(0.22, 0.03, 0.02), new THREE.MeshStandardMaterial({ color: "#222" }), 0, 0, 0, 0, 0, S.wheel); sp.rotation.z = k * Math.PI * 2 / 3; sp.position.set(Math.cos(k * Math.PI * 2 / 3) * 0.11, Math.sin(k * Math.PI * 2 / 3) * 0.11, 0); }
  S.dashTex = HW.canvasTex(256, 96, () => {}); m(new THREE.PlaneGeometry(0.3, 0.11), new THREE.MeshBasicMaterial({ map: S.dashTex, toneMapped: false }), -0.75, 1.12, -5.46, 0, -0.6, B);
  BU.dash("92 km/h");
  // rear-view mirror above the windshield: sees layer 1 (the driver who is only in the mirror)
  S.mirror = new Reflector(new THREE.PlaneGeometry(0.7, 0.22), { textureWidth: 512, textureHeight: 160, color: 0xb0b8c0, clipBias: 0.003 });
  S.mirror.position.set(0, 1.95, -5.78); S.mirror.rotation.x = 0.12; B.add(S.mirror);
  m(new THREE.BoxGeometry(0.74, 0.26, 0.03), frameM, 0, 1.95, -5.8, 0, 0.12, B);
  // the driver (mirror only): a tall man in a uniform, with the 3D head (smiling)
  S.driver = HW.person({ shirt: "#1e2a3a", pants: "#141820", skin: "#b8b0a0" }); S.driver.g.position.set(-0.75, -0.3, -5.1); S.driver.legL.rotation.x = S.driver.legR.rotation.x = -Math.PI / 2; S.driver.armL.rotation.x = S.driver.armR.rotation.x = -1.1;
  S.driver.head.children.forEach(o => o.visible = false); S.driverHead = HW.head3d(5); S.driverHead.scale.setScalar(0.13); S.driverHead.position.y = 0.02; S.driver.head.add(S.driverHead);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.08, 16), new THREE.MeshStandardMaterial({ color: "#141c28" })); cap.position.y = 0.19; S.driver.head.add(cap);
  B.add(S.driver.g); S.driver.g.traverse(o => o.layers.set(1));
  // night lights inside (blue strips) + a warm reading light at the front
  S.strips = []; for (let z = front + 1; z < back; z += 2) { const st = m(new THREE.BoxGeometry(0.12, 0.03, 1.2), new THREE.MeshBasicMaterial({ color: "#5a7aff" }), 0, Hh - 0.02, z, 0, 0, B); S.strips.push(st); }
  S.inLights = []; for (let z = front + 2; z < back; z += 4) { const l = new THREE.PointLight("#6a8aff", 1.0, 6, 1.4); l.position.set(0, Hh - 0.25, z); B.add(l); S.inLights.push(l); }
  S.frontL = new THREE.PointLight("#9ab0ff", 2.2, 5, 1.4); S.frontL.position.set(0.2, 2.0, -4.3); B.add(S.frontL);
  S.speaker = m(new THREE.CylinderGeometry(0.12, 0.12, 0.03, 20), new THREE.MeshStandardMaterial({ color: "#2a2a2a" }), 0, Hh - 0.02, -3.2, 0, 0, B);
  S.head1 = new THREE.SpotLight("#fff2d0", 8, 90, 0.5, 0.5, 1.1); S.head1.position.set(0, 0.8, front - 0.2); S.head1.target.position.set(0, 0, front - 40); B.add(S.head1, S.head1.target);
  // the endless aisle (Part 4): more rows behind the back wall, and the second driver's seat at the end
  S.longAisle = new THREE.Group(); B.add(S.longAisle); S.longAisle.visible = false;
  for (let r = 0; r < 70; r++) for (const sx of [-0.95, -0.5, 0.5, 0.95]) { const sg = new THREE.Group(); sg.position.set(sx, 0, back + 0.4 + r * 0.82); S.longAisle.add(sg); m(new THREE.BoxGeometry(0.42, 0.1, 0.42), seatM, 0, 0.45, 0, 0, 0, sg); m(new THREE.BoxGeometry(0.42, 0.62, 0.08), seatM, 0, 0.8, 0.2, -0.12, 0, sg); }
  m(new THREE.PlaneGeometry(2.5, 60), floorM, 0, 0, back + 30, 0, -Math.PI / 2, S.longAisle); m(new THREE.PlaneGeometry(2.5, 60), new THREE.MeshStandardMaterial({ color: "#9a9ca4" }), 0, Hh, back + 30, 0, Math.PI / 2, S.longAisle);
  for (const sx of [-1, 1]) m(new THREE.PlaneGeometry(60, Hh), wallM, sx * 1.25, Hh / 2, back + 30, -sx * Math.PI / 2, 0, S.longAisle);
  for (let z = back + 2; z < back + 60; z += 4) { const st = m(new THREE.BoxGeometry(0.12, 0.03, 1.2), new THREE.MeshBasicMaterial({ color: "#5a7aff" }), 0, Hh - 0.02, z, 0, 0, S.longAisle); S.strips.push(st); }
  S.rowTex = HW.canvasTex(256, 96, () => {}); S.rowSign = m(new THREE.PlaneGeometry(0.5, 0.18), new THREE.MeshBasicMaterial({ map: S.rowTex, toneMapped: false }), 1.2, 1.7, back + 10, -Math.PI / 2, 0, S.longAisle);
  S.end2 = new THREE.Group(); S.end2.position.set(0, 0, back + 58); S.longAisle.add(S.end2);
  m(new THREE.PlaneGeometry(2.5, Hh), wallM, 0, Hh / 2, 1.2, Math.PI, 0, S.end2);
  m(new THREE.BoxGeometry(0.5, 0.12, 0.5), new THREE.MeshStandardMaterial({ color: "#111" }), -0.4, 0.5, 0, 0, 0, S.end2); m(new THREE.BoxGeometry(0.5, 0.8, 0.1), new THREE.MeshStandardMaterial({ color: "#111" }), -0.4, 0.95, -0.24, 0.1, 0, S.end2);
  const w2 = new THREE.Group(); w2.position.set(-0.4, 1.18, 0.4); w2.rotation.x = 1.0; S.end2.add(w2); m(new THREE.TorusGeometry(0.24, 0.025, 8, 32), new THREE.MeshStandardMaterial({ color: "#151515" }), 0, 0, 0, 0, 0, w2);
  S.end2L = new THREE.PointLight("#ff3030", 2.5, 6, 1.4); S.end2L.position.set(0, 2, 0.6); S.end2.add(S.end2L);
  S.me2 = HW.person({ shirt: "#5a3a2a", pants: "#22252e" }); S.me2.g.position.set(-0.4, -0.3, -0.05); S.me2.g.rotation.y = Math.PI; S.me2.legL.rotation.x = S.me2.legR.rotation.x = -Math.PI / 2; S.me2.armL.rotation.x = S.me2.armR.rotation.x = -1.1; S.end2.add(S.me2.g);
  // ---- outside: road, mountains, things that scroll past
  const out = new THREE.Group(); scene.add(out); S.outside = out;
  m(new THREE.PlaneGeometry(12, 400), new THREE.MeshStandardMaterial({ color: "#18181c", roughness: 0.9 }), 0, -0.6, -100, 0, -Math.PI / 2, out);
  m(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ color: "#0c100c", roughness: 1 }), 0, -0.62, -100, 0, -Math.PI / 2, out);
  for (let i = 0; i < 14; i++) { const mt = m(new THREE.ConeGeometry(30 + rnd(i) * 30, 40 + rnd(i, 2) * 40, 5), new THREE.MeshBasicMaterial({ color: "#0b0f1a", fog: false }), (i % 2 ? 1 : -1) * (80 + rnd(i, 3) * 60), 10, -60 - i * 25, rnd(i, 4), 0, out); }
  S.scroll = [];   // things that move past: {o, x, period, offset}
  const barkM = new THREE.MeshStandardMaterial({ color: "#1a140e" }), pineM = new THREE.MeshStandardMaterial({ color: "#0e1a12" });
  for (let i = 0; i < 40; i++) { const tg = new THREE.Group(); out.add(tg); m(new THREE.CylinderGeometry(0.15, 0.22, 5, 6), barkM, 0, 2, 0, 0, 0, tg); for (let k = 0; k < 3; k++) { const c = m(new THREE.ConeGeometry(1.3, 2.8, 6), pineM, 0, 3.4 + k * 1.3, 0, 0, 0, tg); c.scale.setScalar(1 - k * 0.22); } S.scroll.push({ o: tg, x: (i % 2 ? 1 : -1) * (6 + rnd(i, 5) * 10), y: -0.6, period: 160, offset: i * 4 }); }
  for (let i = 0; i < 10; i++) { const pg = new THREE.Group(); out.add(pg); m(new THREE.BoxGeometry(0.12, 6, 0.12), new THREE.MeshStandardMaterial({ color: "#444" }), 0, 2.4, 0, 0, 0, pg); m(new THREE.BoxGeometry(1.6, 0.08, 0.08), new THREE.MeshStandardMaterial({ color: "#444" }), -0.8, 5.4, 0, 0, 0, pg); m(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffb060" }), -1.5, 5.3, 0, 0, 0, pg); S.scroll.push({ o: pg, x: 4.2, y: -0.6, period: 160, offset: i * 16 }); }
  S.sweep = [new THREE.PointLight("#ffa850", 0, 14, 1.3), new THREE.PointLight("#ffa850", 0, 14, 1.3)]; S.sweep.forEach(l => scene.add(l));
  // the green road sign (text set by BU.sign)
  S.signTex = HW.canvasTex(512, 256, () => {}); S.roadSign = new THREE.Group(); out.add(S.roadSign);
  m(new THREE.PlaneGeometry(5, 2.5), new THREE.MeshBasicMaterial({ map: S.signTex }), 0, 5.4, 0, 0, 0, S.roadSign); for (const x of [-3, 3]) m(new THREE.BoxGeometry(0.15, 6.5, 0.15), new THREE.MeshStandardMaterial({ color: "#555" }), x, 2.6, 0.05, 0, 0, S.roadSign);
  BU.sign("NEXT EXIT", "NONE");
  // tunnel: a long box with lights, placed around the bus when on
  S.tunnel = new THREE.Group(); scene.add(S.tunnel); S.tunnel.visible = false;
  const tm = new THREE.MeshStandardMaterial({ color: "#3a3630", roughness: 0.95, side: THREE.DoubleSide });
  m(new THREE.CylinderGeometry(5, 5, 300, 20, 1, true, -Math.PI / 2, Math.PI), tm, 0, -0.6, -100, 0, Math.PI / 2, S.tunnel);
  S.tunLamps = []; for (let i = 0; i < 30; i++) { const lp = m(new THREE.BoxGeometry(0.4, 0.15, 1.2), new THREE.MeshBasicMaterial({ color: "#ffc070" }), 3.2, 3.6, 0, 0, 0, S.tunnel); S.tunLamps.push(lp); }
  // the cliff edge (Part 5): the road ends and there is nothing
  S.cliff = new THREE.Group(); scene.add(S.cliff); S.cliff.visible = false;
  m(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: "#000" }), 0, -0.55, -260, 0, -Math.PI / 2, S.cliff);
  const barrier = m(new THREE.BoxGeometry(10, 0.6, 0.2), new THREE.MeshStandardMaterial({ color: "#c8c8c8" }), 0, -0.2, -60, 0, 0, S.cliff);
  for (let i = 0; i < 9; i++) m(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: textTexture("!", 64, 64, "#ff2020", "#000") }), -4 + i, 0.25, -59.85, 0, 0, S.cliff);
  // daylight hotel (Part 6)
  S.hotel = new THREE.Group(); scene.add(S.hotel); S.hotel.visible = false;
  m(new THREE.BoxGeometry(30, 12, 8), new THREE.MeshStandardMaterial({ color: "#b8a888" }), -14, 5.4, -10, 0, 0, S.hotel);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 10; c++) m(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshStandardMaterial({ color: "#5a7090", metalness: 0.4 }), -27 + c * 2.8, 2.5 + r * 3, -5.98, 0, 0, S.hotel);
  const hs = m(new THREE.PlaneGeometry(6, 1.4), new THREE.MeshBasicMaterial({ map: textTexture("MOUNTAIN VIEW HOTEL", 512, 120, "#ffffff", "#2a4a7a") }), -14, 10, -5.95, 0, 0, S.hotel);
};
BU.sign = (top, big) => { const g = S.signTex.canvas.getContext("2d"); g.fillStyle = "#0b5a2a"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#fff"; g.lineWidth = 10; g.strokeRect(12, 12, 488, 232); g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "700 54px DejaVu Sans"; g.fillText(top, 256, 100); g.font = "900 80px DejaVu Sans"; g.fillText(big, 256, 200); S.signTex.needsUpdate = true; };
BU.dash = (txt) => { const g = S.dashTex.canvas.getContext("2d"); g.fillStyle = "#020406"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#3ad0ff"; g.font = "700 56px DejaVu Sans Mono"; g.textAlign = "center"; g.fillText(txt, 128, 66); S.dashTex.needsUpdate = true; };
BU.rows = (n) => { const g = S.rowTex.canvas.getContext("2d"); g.fillStyle = "#111"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#ffd23f"; g.font = "800 54px DejaVu Sans"; g.textAlign = "center"; g.fillText("ROW " + n, 128, 66); S.rowTex.needsUpdate = true; };
// everything outside scrolls toward +z at `speed` (m/s); sign passes at time signAt; tunnel / day modes
BU.drive = (t, o = {}) => {
  const speed = o.speed == null ? 26 : o.speed, d = t * speed;
  S.scroll.forEach(s => { const z = ((s.offset + d) % s.period + s.period) % s.period - s.period + 20; s.o.position.set(s.x, s.y, z); s.o.visible = !o.tunnel; });
  // street-light sweep: two lights moving past the windows
  S.sweep.forEach((l, i) => { const z = ((d + i * 8) % 16) - 10; l.position.set(4.5, 4.5, z); l.intensity = o.tunnel || o.day ? 0 : (o.lamps == null ? 2.2 : o.lamps); });
  S.roadSign.visible = o.signAt != null; if (o.signAt != null) S.roadSign.position.set(0, -0.6, -70 + (t - o.signAt) * speed);
  S.tunnel.visible = !!o.tunnel; if (o.tunnel) S.tunLamps.forEach((lp, i) => { lp.position.z = ((i * 10 + d) % 300) - 280; });
  S.wheel.rotation.z = Math.sin(t * 0.9) * 0.35 + Math.sin(t * 2.3) * 0.08 + (o.turn || 0);
};
// the passenger counter in the corner
BU.hud = (n, total = 32, red) => {
  ctx.save(); const x = 50, y = 250, w = 300, h = 120;
  ctx.fillStyle = "rgba(10,10,14,0.85)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.fill(); ctx.strokeStyle = red ? "#ff3030" : "#ffd23f"; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = red ? "#ff6060" : "#ffd23f"; ctx.font = "800 28px DejaVu Sans"; ctx.textAlign = "left"; ctx.fillText("PASSENGERS", x + 22, y + 42);
  ctx.fillStyle = red ? "#ff3030" : "#fff"; ctx.font = "900 58px DejaVu Sans"; ctx.fillText(n + " / " + total, x + 22, y + 102); ctx.restore();
};
BU.showPassengers = (n) => { S.pass.forEach((p, i) => p.g.visible = i < n); };
// Maya (my best friend, window seat in row 6) and the passenger count that removes kids in a random order
BU.MY = { x: -0.5, z: -3.9 + 6 * 0.82 }; BU.MAYA = { x: -0.95, z: -3.9 + 6 * 0.82 };
BU.cast = () => {
  const p = HW.person({ shirt: "#d8a020", pants: "#2a2a44", skin: "#d8b49a" }); p.g.scale.setScalar(0.86);
  const hairM = new THREE.MeshStandardMaterial({ color: "#2a1a10", roughness: 1 });
  for (let i = 0; i < 9; i++) { const a = -1.4 + i * 0.35; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.03), hairM); h2.position.set(Math.sin(a) * 0.12, -0.12, Math.cos(a) * 0.1 + 0.03); h2.rotation.y = a; p.head.add(h2); }
  p.g.position.set(BU.MAYA.x, -0.38, BU.MAYA.z - 0.02); p.legL.rotation.x = p.legR.rotation.x = -Math.PI / 2; S.maya = p;
  S.pass[24].g.visible = false; S.pass[25].g.visible = false;
  S.order = []; for (let i = 0; i < 32; i++) if (i !== 24 && i !== 25) S.order.push(i);
  S.order.sort((a, b) => rnd(a, 77) - rnd(b, 77));
};
// show n of the 32 kids (Maya and I count as 2 of them)
BU.count = (n) => { const others = n - 2; S.order.forEach((idx, k) => { S.pass[idx].g.visible = k < others; }); S.pass[24].g.visible = false; S.pass[25].g.visible = false; };
BU.lights = (on) => { S.inLights.forEach(l => l.intensity = on ? 1.0 : 0); S.strips.forEach(s => s.material.color.set(on ? "#5a7aff" : "#0a0c14")); S.frontL.intensity = on ? 2.2 : 0; };
BU.note = (k, lines) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.translate(W / 2, 900); ctx.rotate(0.03);
  ctx.fillStyle = "#f2ecda"; ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 40; ctx.fillRect(-400, -330, 800, 660); ctx.shadowBlur = 0;
  ctx.fillStyle = "#3a1010"; ctx.font = "italic 700 68px DejaVu Serif"; ctx.textAlign = "center"; lines.forEach((l, i) => ctx.fillText(l, 0, -180 + i * 110)); ctx.restore();
};
// the rear-view mirror, big on screen: renders what the mirror sees (it shows the driver, who is only in the mirror)
BU.mirrorShot = (k, o = {}) => {
  if (k <= 0) return;
  if (!S.mcam) S.mcam = new THREE.PerspectiveCamera(40, 2.6, 0.02, 60);
  const c = S.mcam, src0 = renderer.domElement; c.aspect = src0.width / src0.height; c.layers.set(0); c.layers.enable(1); c.position.set(0.15, 1.95, -5.7); c.lookAt(o.look || V(-0.55, 1.55, -4.6)); c.fov = (o.fov || 40) * 2.2; c.updateProjectionMatrix();
  renderer.render(scene, c);
  const w = W - 100, h = w / 2.6, x = 50, y = H * 0.3;
  ctx.save(); ctx.globalAlpha = clamp(k, 0, 1);
  ctx.fillStyle = "#0a0a0c"; ctx.beginPath(); ctx.roundRect(x - 22, y - 22, w + 44, h + 44, 40); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.clip();
  ctx.translate(x + w, y); ctx.scale(-1, 1);   // a mirror is flipped
  const src = renderer.domElement, sw = src.width, sh = src.height, cropH = sw / 2.6;
  ctx.drawImage(src, 0, (sh - cropH) / 2, sw, cropH, 0, 0, w, h);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.18 * clamp(k, 0, 1); const gr = ctx.createLinearGradient(x, y, x + w, y + h); gr.addColorStop(0, "#fff"); gr.addColorStop(0.5, "rgba(255,255,255,0)"); ctx.fillStyle = gr; ctx.fillRect(x, y, w, h); ctx.restore();
};
