// "Station Zero" world: an underground subway hallway that loops. White tiles, flickering strips, ad posters, service doors,
// a number sign on the wall, a man in a suit who walks past every lap, and a platform (with a train) off to the side at x = 40.
// Anomaly switches live in S.anom (posterEyes, extraDoor, red, smile, meWalker). Uses helpers from horror.js.
"use strict";
const SZ = {};
SZ.LEN = 24;   // hallway runs from z = +2 to z = -22, x in [-1.6, 1.6]
SZ.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 90; camera.layers.set(0); scene.add(camera);
  setSky("#000000", "#000000"); scene.fog = new THREE.FogExp2("#0d1014", 0.03);
  S.hemi.color.set("#eef4ff"); S.hemi.groundColor.set("#303030"); S.hemi.intensity = 0.75; S.sun.intensity = 0; S.fill.intensity = 0;
  S.anom = {};
  const Hh = 2.8, L = SZ.LEN;
  const tile = HW.canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#e8ebe6"; g.fillRect(0, 0, w, h); g.strokeStyle = "#a9ada6"; g.lineWidth = 3; for (let y = 0; y <= h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 32; x <= w; x += 64) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 32); g.stroke(); } for (let k = 0; k < 500; k++) { g.fillStyle = `rgba(80,70,50,${rnd(k) * 0.1})`; g.fillRect(rnd(k, 1) * w, rnd(k, 2) * h, 3, 3); } const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0.7, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(60,50,30,0.25)"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, [10, 1.4]);
  const floorT = HW.canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#8d8f8a"; g.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${rnd(k) > 0.5 ? 40 : 200},${rnd(k) > 0.5 ? 40 : 200},${rnd(k) > 0.5 ? 40 : 190},0.12)`; g.fillRect(rnd(k, 1) * w, rnd(k, 2) * h, 2, 2); } g.fillStyle = "#d8c040"; g.fillRect(0, 0, 10, h); }, [2, 12]);
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.rotation.set(rx, ry, 0); (parent || scene).add(o); return o; };
  const wallM = new THREE.MeshStandardMaterial({ map: tile, roughness: 0.4, metalness: 0.05 });
  m(new THREE.PlaneGeometry(3.2, L), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.55 }), 0, 0, 2 - L / 2, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(3.2, L), new THREE.MeshStandardMaterial({ color: "#5a5e62", roughness: 0.9 }), 0, Hh, 2 - L / 2, 0, Math.PI / 2);
  m(new THREE.PlaneGeometry(L, Hh), wallM, -1.6, Hh / 2, 2 - L / 2, Math.PI / 2);
  // right wall: leaves a gap at the far end (the corner you turn) from z = -20.4 to -22
  m(new THREE.PlaneGeometry(L - 1.6, Hh), wallM, 1.6, Hh / 2, 2 - (L - 1.6) / 2, -Math.PI / 2);
  m(new THREE.PlaneGeometry(3.2, Hh), wallM, 0, Hh / 2, -22, 0);
  m(new THREE.PlaneGeometry(3.2, Hh), wallM, 0, Hh / 2, 2, Math.PI);
  // the corner continues right into darkness
  m(new THREE.PlaneGeometry(6, 1.6), new THREE.MeshStandardMaterial({ map: floorT }), 4.6, 0, -21.2, 0, -Math.PI / 2);
  m(new THREE.PlaneGeometry(6, Hh), wallM, 4.6, Hh / 2, -20.4, Math.PI); m(new THREE.PlaneGeometry(6, Hh), wallM, 4.6, Hh / 2, -22, 0);
  m(new THREE.PlaneGeometry(6, 1.6), new THREE.MeshStandardMaterial({ color: "#5a5e62" }), 4.6, Hh, -21.2, 0, Math.PI / 2);
  // strip lights
  S.strips = []; S.lights = [];
  for (let i = 0; i < 8; i++) { const z = 0.5 - i * 3; const s = m(new THREE.BoxGeometry(0.25, 0.06, 1.6), new THREE.MeshBasicMaterial({ color: "#f2f6ff" }), 0, Hh - 0.04, z); S.strips.push(s); }
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight("#eef4ff", 1.6, 10, 1.3); l.position.set(0, Hh - 0.2, 0 - i * 6); scene.add(l); S.lights.push(l); }
  // posters on the left wall (the middle one is the one that watches you)
  S.posterTex = [SZ.poster(0), SZ.poster(1), SZ.poster(2)]; S.posterEyes = SZ.poster(1, true);
  S.posters = [];
  [-4, -10, -16].forEach((z, i) => {
    m(new THREE.PlaneGeometry(1.3, 1.85), new THREE.MeshStandardMaterial({ color: "#20242a", metalness: 0.5 }), -1.585, 1.45, z, Math.PI / 2);
    const p = m(new THREE.PlaneGeometry(1.15, 1.7), new THREE.MeshStandardMaterial({ map: S.posterTex[i], roughness: 0.3, emissive: "#ffffff", emissiveMap: S.posterTex[i], emissiveIntensity: 0.25 }), -1.575, 1.45, z, Math.PI / 2);
    S.posters.push(p);
  });
  // service doors on the right wall (+ the extra one that should not be there)
  const doorM = new THREE.MeshStandardMaterial({ color: "#4a5560", metalness: 0.4, roughness: 0.5 });
  const door = (z, label) => { const g = new THREE.Group(); g.position.set(1.59, 0, z); scene.add(g); m(new THREE.PlaneGeometry(1.0, 2.1), doorM, 0, 1.05, 0, -Math.PI / 2, 0, g); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.16), new THREE.MeshBasicMaterial({ map: textTexture(label, 256, 80, "#ffffff", "#000"), color: "#c02020" })); s.position.set(-0.01, 1.75, 0); s.rotation.y = -Math.PI / 2; g.add(s); return g; };
  door(-7, "STAFF"); door(-13, "STAFF"); S.extraDoor = door(-18, "ROOM 0"); S.extraDoor.visible = false;
  // number sign near the start (the lap counter) and the exit sign at the far end
  S.numTex = HW.canvasTex(256, 256, () => {}); m(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ map: S.numTex, toneMapped: false }), 1.585, 1.9, -1.6, -Math.PI / 2);
  SZ.number(0);
  S.exitTex = HW.canvasTex(512, 128, () => {}); S.exitSign = m(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: S.exitTex, toneMapped: false }), 0, Hh - 0.35, -20.0);
  SZ.exitSign("\u2192  EXIT 0  (NOT HERE)");
  // the exit door in the end wall (Part 3), and a white glow behind it
  S.exitDoor = new THREE.Group(); S.exitDoor.position.set(-0.5, 0, -21.98); scene.add(S.exitDoor); S.exitDoor.visible = false;
  m(new THREE.BoxGeometry(1.0, 2.1, 0.05), new THREE.MeshStandardMaterial({ color: "#2e7d32", roughness: 0.5 }), 0.5, 1.05, 0, 0, 0, S.exitDoor);
  S.exitGlow = m(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshBasicMaterial({ color: "#ffffff" }), 0, 1.05, -22.02); S.exitGlow.visible = false;
  // the man in the suit
  S.walker = HW.person({ shirt: "#1d2330", pants: "#15181f", skin: "#c8aa90" }); S.walker.g.visible = false;
  const tie = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.01), new THREE.MeshStandardMaterial({ color: "#8a1010" })); tie.position.set(0, 0.42, -0.19); S.walker.torso.add(tie);
  const bag = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.26, 0.08), new THREE.MeshStandardMaterial({ color: "#2a1a10" })); bag.position.set(0, -0.62, 0); S.walker.armR.add(bag);
  // "me": the narrator (red hoodie), used as the walker in Part 3 and in the crowd
  S.me = HW.person({ shirt: "#8c2a34", pants: "#23262e", skin: "#c9a68a" }); S.me.g.visible = false;
  // the platform + train at x = 40
  const P = new THREE.Group(); P.position.set(40, 0, 0); scene.add(P); S.platform = P;
  m(new THREE.PlaneGeometry(6, 30), new THREE.MeshStandardMaterial({ map: floorT, roughness: 0.6 }), 0, 0, 0, 0, -Math.PI / 2, P);
  m(new THREE.PlaneGeometry(4, 30), new THREE.MeshStandardMaterial({ color: "#111" }), -5, -1.2, 0, 0, -Math.PI / 2, P);
  m(new THREE.PlaneGeometry(30, 3.5), wallM, 3, 1.75, 0, -Math.PI / 2, 0, P);
  m(new THREE.PlaneGeometry(10, 30), new THREE.MeshStandardMaterial({ color: "#3a3e44" }), -2, 3.5, 0, 0, Math.PI / 2, P);
  m(new THREE.BoxGeometry(0.3, 0.02, 30), new THREE.MeshBasicMaterial({ color: "#e0c030" }), -2.8, 0.01, 0, 0, 0, P);
  for (let i = 0; i < 5; i++) { const s = m(new THREE.BoxGeometry(0.25, 0.06, 1.6), new THREE.MeshBasicMaterial({ color: "#f2f6ff" }), 0, 3.45, -10 + i * 5, 0, 0, P); S.strips.push(s); }
  S.platLight = new THREE.PointLight("#eef4ff", 3.2, 20, 1.1); S.platLight.position.set(40, 3, 1); scene.add(S.platLight);
  S.platLight2 = new THREE.PointLight("#eef4ff", 2.6, 20, 1.1); S.platLight2.position.set(39, 3, -8); scene.add(S.platLight2);
  const nameT = HW.canvasTex(1024, 160, (g) => { g.fillStyle = "#111"; g.fillRect(0, 0, 1024, 160); g.fillStyle = "#fff"; g.font = "900 96px DejaVu Sans"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STATION  0", 512, 84); g.fillStyle = "#e0c030"; g.fillRect(0, 140, 1024, 20); });
  m(new THREE.PlaneGeometry(3.2, 0.5), new THREE.MeshBasicMaterial({ map: nameT, toneMapped: false }), 2.98, 2.6, 0, -Math.PI / 2, 0, P);
  // the train (slides along z)
  S.train = new THREE.Group(); S.train.position.set(36.3, 0, 0); scene.add(S.train);
  const carT = HW.canvasTex(1024, 256, (g) => { g.fillStyle = "#c9ced6"; g.fillRect(0, 0, 1024, 256); g.fillStyle = "#d32f2f"; g.fillRect(0, 170, 1024, 40); g.fillStyle = "#222"; g.fillRect(0, 0, 1024, 14); for (let i = 0; i < 6; i++) { g.fillStyle = "#1a1f26"; g.fillRect(30 + i * 168, 40, 130, 110); g.fillStyle = "#fff4d0"; g.fillRect(36 + i * 168, 46, 118, 98); g.fillStyle = "rgba(60,60,70,0.55)"; g.fillRect(60 + i * 168, 90, 22, 54); g.fillRect(110 + i * 168, 84, 22, 60); } for (let i = 0; i < 3; i++) { g.fillStyle = "#555b63"; g.fillRect(150 + i * 336, 30, 8, 200); g.fillRect(190 + i * 336, 30, 8, 200); } g.fillStyle = "#fff"; g.font = "900 30px DejaVu Sans"; g.fillText("LAST TRAIN", 420, 238); });
  m(new THREE.BoxGeometry(2.6, 3.0, 26), new THREE.MeshStandardMaterial({ color: "#9aa0a8", metalness: 0.6, roughness: 0.3 }), 0, 1.0, 0, 0, 0, S.train);
  m(new THREE.PlaneGeometry(26, 3.0), new THREE.MeshBasicMaterial({ map: carT, toneMapped: false }), 1.31, 1.0, 0, Math.PI / 2, 0, S.train);
  S.trainLight = new THREE.PointLight("#fff0c8", 2.5, 8, 1.4); S.trainLight.position.set(2.2, 1.5, 0); S.train.add(S.trainLight);
  // the crowd on the platform (Part 3): all "me"
  S.crowd = [];
  for (let i = 0; i < 9; i++) { const p = HW.person({ shirt: "#8c2a34", pants: "#23262e" }); p.g.position.set(40 - 1.5 + (i % 3) * 1.4 + rnd(i) * 0.4, 0, -3 - Math.floor(i / 3) * 1.8 - rnd(i, 2) * 0.5); p.g.visible = false; S.crowd.push(p); }
};
SZ.poster = (i, eyes) => HW.canvasTex(256, 380, (g, w, h) => {
  const bg = ["#f5c518", "#2a6fdb", "#e64a3c"][i]; g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (i === 1) {   // a toothpaste ad with a smiling face
    g.fillStyle = "#f2d2b8"; g.beginPath(); g.ellipse(128, 160, 78, 96, 0, 0, 7); g.fill();
    g.fillStyle = "#3a2418"; g.beginPath(); g.ellipse(128, 92, 82, 44, 0, Math.PI, 0); g.fill();
    if (eyes) { g.fillStyle = "#000"; g.beginPath(); g.ellipse(100, 150, 15, 19, 0, 0, 7); g.ellipse(156, 150, 15, 19, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(102, 152, 3, 0, 7); g.arc(158, 152, 3, 0, 7); g.fill(); }
    else { g.strokeStyle = "#222"; g.lineWidth = 5; g.beginPath(); g.arc(100, 152, 10, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); g.beginPath(); g.arc(156, 152, 10, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    const sw = eyes ? 62 : 40; g.fillStyle = "#5a0d0d"; g.beginPath(); g.moveTo(128 - sw, 200); g.quadraticCurveTo(128, eyes ? 268 : 245, 128 + sw, 200); g.closePath(); g.fill();
    g.fillStyle = "#fff"; g.fillRect(128 - sw + 10, 202, (sw - 10) * 2, eyes ? 16 : 12);
    g.fillStyle = "#fff"; g.font = "900 40px DejaVu Sans"; g.textAlign = "center"; g.fillText(eyes ? "SMILE." : "SMILE!", 128, 310); g.font = "700 20px DejaVu Sans"; g.fillText(eyes ? "WE SEE YOU" : "BRIGHT DENTAL", 128, 345);
  } else if (i === 0) { g.fillStyle = "#111"; g.font = "900 46px DejaVu Sans"; g.textAlign = "center"; g.fillText("LAST", 128, 120); g.fillText("TRAIN", 128, 170); g.fillText("00:00", 128, 240); g.fillRect(40, 270, 176, 8); g.font = "700 22px DejaVu Sans"; g.fillText("MIND THE GAP", 128, 320); }
  else { g.fillStyle = "#fff"; g.font = "900 44px DejaVu Sans"; g.textAlign = "center"; g.fillText("LOST?", 128, 120); g.font = "700 24px DejaVu Sans"; g.fillText("Stay on the", 128, 190); g.fillText("marked path.", 128, 222); g.beginPath(); g.moveTo(128, 260); g.lineTo(168, 300); g.lineTo(88, 300); g.fill(); }
});
SZ.number = (n, red) => { const g = S.numTex.canvas.getContext("2d"); g.fillStyle = "#111"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#e0c030"; g.lineWidth = 12; g.strokeRect(10, 10, 236, 236); g.fillStyle = red ? "#ff3030" : "#ffffff"; g.font = "900 170px DejaVu Sans"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 128, 140); S.numTex.needsUpdate = true; };
SZ.exitSign = (txt, col = "#22dd55") => { const g = S.exitTex.canvas.getContext("2d"); g.fillStyle = "#0c0c0c"; g.fillRect(0, 0, 512, 128); g.fillStyle = col; g.font = "900 54px DejaVu Sans"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 256, 66); S.exitTex.needsUpdate = true; };
// switch the lights between normal and red
SZ.red = (k) => {
  const c = new THREE.Color("#eef4ff").lerp(new THREE.Color("#ff2020"), k);
  S.lights.forEach(l => l.color.copy(c)); S.strips.forEach(s => s.material.color.copy(new THREE.Color("#f2f6ff").lerp(new THREE.Color("#ff3030"), k)));
  scene.fog.color.set(new THREE.Color("#0d1014").lerp(new THREE.Color("#2a0404"), k));
};
SZ.flicker = (t, amt = 1) => { const f = (Math.sin(t * 53) > 0.93 || Math.sin(t * 17.3) > 0.97) ? 0.25 : 1; S.lights.forEach(l => l.intensity = lerp(1.6, 1.6 * f, amt)); };
// a person walking toward +z (toward the camera) along x, between z0 and z1, k 0..1
SZ.walk = (p, x, z0, z1, k, t) => { p.g.visible = true; p.pose("standing"); p.g.position.set(x, 0, lerp(z0, z1, k)); p.g.rotation.y = Math.PI; p.legL.rotation.x = Math.sin(t * 6) * 0.45; p.legR.rotation.x = -Math.sin(t * 6) * 0.45; p.armL.rotation.x = -Math.sin(t * 6) * 0.3; p.armR.rotation.x = Math.sin(t * 6) * 0.3; };
// on-screen HUD: the transit-style lap counter in the corner
SZ.hud = (n, red) => {
  ctx.save(); const x = 60, y = 250, s = 140;
  ctx.fillStyle = "rgba(10,10,10,0.85)"; ctx.fillRect(x, y, s, s); ctx.strokeStyle = "#e0c030"; ctx.lineWidth = 7; ctx.strokeRect(x, y, s, s);
  ctx.fillStyle = "#e0c030"; ctx.font = "800 24px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("EXIT", x + s / 2, y + 34);
  ctx.fillStyle = red ? "#ff3030" : "#fff"; ctx.font = "900 84px DejaVu Sans"; ctx.fillText(String(n), x + s / 2, y + 118); ctx.restore();
};
// the rule sign, big on screen (transit style)
SZ.sign = (k) => {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1);
  const x0 = 70, y0 = 520, w = W - 140, h = 760;
  ctx.fillStyle = "#101010"; ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 40; ctx.fillRect(x0, y0, w, h); ctx.shadowBlur = 0;
  ctx.fillStyle = "#e0c030"; ctx.fillRect(x0, y0, w, 110); ctx.fillStyle = "#111"; ctx.font = "900 64px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("NOTICE", W / 2, y0 + 80);
  ctx.fillStyle = "#fff"; ctx.font = "800 58px DejaVu Sans";
  ["If you see anything", "strange, TURN BACK.", "", "If nothing is strange,", "keep walking.", "", "Find EXIT 0."].forEach((l, i) => { ctx.fillStyle = /TURN BACK|EXIT 0/.test(l) ? "#ff4040" : "#fff"; ctx.fillText(l, W / 2, y0 + 200 + i * 72); });
  ctx.restore();
};
