// "Woods" world (Trail Cam) and "Town" world (Hollow Creek), one file.
// Woods: dark forest, grandpa's log cabin with a porch, a porch light, a trail camera on the porch post, the thing (tall, pale face).
// Road (x = 40): a night road through trees, our car (POV interior: dash, wheel, GPS screen), the Hollow Creek sign.
// Town (x = 120): a street of houses with lit windows and parked cars, every clock at 3:17.
"use strict";
const WD = {};
WD.build = (o = {}) => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.6; renderer.shadowMap.enabled = false;
  camera.near = 0.03; camera.far = 140; camera.layers.set(0); scene.add(camera);
  setSky("#05070c", "#0a0f18"); scene.fog = new THREE.FogExp2("#0a0e16", 0.045);
  S.hemi.color.set("#6c7fa8"); S.hemi.groundColor.set("#0c0a08"); S.hemi.intensity = 0.6; S.sun.intensity = 0; S.fill.intensity = 0;
  const m = (geo, mt, x, y, z, ry = 0, rx = 0, parent) => { const ob = new THREE.Mesh(geo, mt); ob.position.set(x, y, z); ob.rotation.set(rx, ry, 0); (parent || scene).add(ob); return ob; };
  const dirt = HW.canvasTex(256, 256, (g, w, h) => { g.fillStyle = "#1c1a14"; g.fillRect(0, 0, w, h); for (let k = 0; k < 3000; k++) { g.fillStyle = `rgba(${40 + rnd(k) * 60},${40 + rnd(k, 1) * 50},${20 + rnd(k, 2) * 20},0.5)`; g.fillRect(rnd(k, 3) * w, rnd(k, 4) * h, 2, 2); } for (let k = 0; k < 120; k++) { g.fillStyle = "rgba(60,50,30,0.6)"; g.fillRect(rnd(k, 5) * w, rnd(k, 6) * h, 6, 2); } }, [40, 40]);
  m(new THREE.PlaneGeometry(400, 400), new THREE.MeshStandardMaterial({ map: dirt, roughness: 1 }), 60, 0, 0, 0, -Math.PI / 2);
  // trees: dark trunks + layered pine cones, kept off the cabin clearing, the road and the town
  const barkM = new THREE.MeshStandardMaterial({ color: "#2a1f17", roughness: 1 }), pineM = new THREE.MeshStandardMaterial({ color: "#14251a", roughness: 1 });
  const trunkG = new THREE.CylinderGeometry(0.16, 0.26, 7, 7), coneG = new THREE.ConeGeometry(1.5, 3.2, 7);
  const clear = (x, z) => (Math.abs(x) < 7 && z > -6 && z < 9) || Math.abs(x - 40) < 5 || (x > 100 && x < 140 && z < 15 && z > -70);
  for (let i = 0; i < 520; i++) {
    const x = -40 + rnd(i, 1) * 200, z = -90 + rnd(i, 2) * 130; if (clear(x, z)) continue;
    const s = 0.8 + rnd(i, 3) * 0.6; m(trunkG, barkM, x, 3.5 * s, z).scale.setScalar(s);
    for (let k = 0; k < 3; k++) { const c = m(coneG, pineM, x, (3.6 + k * 1.5) * s, z); c.scale.setScalar(s * (1 - k * 0.22)); }
  }
  // a few trees inside the clearing, so things can stand between them
  for (const [x, z] of [[-4.6, 1.2], [-5.6, 6.5], [-3.6, 9.5], [6.8, 9.5], [5.6, 2.5], [-6.5, -2]]) { m(trunkG, barkM, x, 3.5, z); for (let k = 0; k < 3; k++) { const c = m(coneG, pineM, x, 4.2 + k * 1.5, z); c.scale.setScalar(1 - k * 0.22); } }
  // ---- the cabin
  const logs = HW.canvasTex(256, 256, (g, w, h) => { for (let y = 0; y < h; y += 32) { g.fillStyle = `hsl(25, 35%, ${16 + rnd(y) * 8}%)`; g.fillRect(0, y, w, 32); g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(0, y + 28, w, 4); g.fillStyle = "rgba(255,220,180,0.06)"; g.fillRect(0, y + 4, w, 6); } }, [3, 2]);
  const logM = new THREE.MeshStandardMaterial({ map: logs, roughness: 0.95 });
  S.cabin = new THREE.Group(); scene.add(S.cabin);
  m(new THREE.BoxGeometry(7, 3, 5), logM, 0, 1.5, -1, 0, 0, S.cabin);
  const roofM = new THREE.MeshStandardMaterial({ color: "#1d1612", roughness: 1 });
  const r1 = m(new THREE.BoxGeometry(7.6, 0.15, 3.4), roofM, 0, 3.75, 0.45, 0, 0.55, S.cabin); const r2 = m(new THREE.BoxGeometry(7.6, 0.15, 3.4), roofM, 0, 3.75, -2.45, 0, -0.55, S.cabin);
  m(new THREE.BoxGeometry(7, 0.12, 2.2), new THREE.MeshStandardMaterial({ color: "#3a2c20" }), 0, 0.35, 2.6, 0, 0, S.cabin);   // porch floor
  for (const x of [-3.3, 3.3]) m(new THREE.BoxGeometry(0.14, 2.8, 0.14), logM, x, 1.75, 3.6, 0, 0, S.cabin);
  m(new THREE.BoxGeometry(7, 0.14, 2.3), roofM, 0, 3.1, 2.6, 0, -0.08, S.cabin);
  S.cabinDoor = m(new THREE.PlaneGeometry(1.0, 2.0), new THREE.MeshStandardMaterial({ color: "#2a1c12" }), 0, 1.4, 1.52, 0, 0, S.cabin);
  // window (lit from inside) where grandpa stands
  S.winTex = HW.canvasTex(260, 200, () => {}); S.winM = new THREE.MeshBasicMaterial({ map: S.winTex, toneMapped: false });
  m(new THREE.PlaneGeometry(1.3, 1.0), new THREE.MeshBasicMaterial({ color: "#6a4a26" }), 2.0, 1.7, 0.6, 0, 0, S.cabin); S.win = m(new THREE.PlaneGeometry(1.3, 1.0), S.winM, 2.0, 1.7, 1.51, 0, 0, S.cabin);
  WD.window(0);
  S.grandpa = HW.person({ shirt: "#5a4632", pants: "#2a2620", skin: "#d2b49a" }); S.grandpa.g.position.set(2.0, 0.35, 1.2); S.grandpa.g.rotation.y = Math.PI; S.grandpa.g.visible = false;
  S.grandpa.head.children[1].material = new THREE.MeshStandardMaterial({ color: "#cfcfcf" });   // gray hair
  S.porchLight = new THREE.PointLight("#ffc070", 0, 9, 1.6); S.porchLight.position.set(-1.2, 2.7, 2.9); scene.add(S.porchLight);
  m(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffd9a0" }), -1.2, 2.75, 1.6);
  S.cabinLight = new THREE.PointLight("#ffb060", 1.2, 6, 1.6); S.cabinLight.position.set(2.0, 1.8, 2.3); scene.add(S.cabinLight);
  // trail camera strapped to the right porch post, pointing out at the trees (+z)
  S.trailcam = new THREE.Group(); S.trailcam.position.set(4.6, 1.5, 15.2); S.trailcam.rotation.y = Math.PI - 0.3; scene.add(S.trailcam);
  m(trunkG, barkM, 4.6, 3.5, 15.45);
  m(new THREE.BoxGeometry(0.16, 0.24, 0.1), new THREE.MeshStandardMaterial({ color: "#3d4a2e", roughness: 1 }), 0, 0, 0, 0, 0, S.trailcam);
  m(new THREE.CircleGeometry(0.035, 12), new THREE.MeshBasicMaterial({ color: "#111" }), 0, 0.03, 0.051, 0, 0, S.trailcam);
  S.camFlash = new THREE.PointLight("#ffffff", 0, 30, 1.2); S.camFlash.position.set(4.4, 1.7, 14.6); scene.add(S.camFlash);
  S.moon = new THREE.DirectionalLight("#7f95c8", 1.1); S.moon.position.set(-20, 30, 20); scene.add(S.moon);
  S.deerEyes = new THREE.Group(); scene.add(S.deerEyes); S.deerEyes.position.set(-2.6, 1.0, 8.5); for (const x of [-0.11, 0.11]) m(new THREE.SphereGeometry(0.08, 8, 6), new THREE.MeshBasicMaterial({ color: "#f8f8e0" }), x, 0, 0, 0, 0, S.deerEyes); S.deerEyes.visible = false;
  // the thing: tall, thin, pale face
  S.thing = HW.figure(); S.thing.g.visible = false; S.thing.g.scale.setScalar(1.08);
  const paleM = new THREE.MeshStandardMaterial({ color: "#b8b2a6", roughness: 0.9 }); S.thing.g.traverse(ob => { if (ob.isMesh && ob.material && ob.material.isMeshStandardMaterial) ob.material = paleM; });
  S.thingFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(41) })); S.thingFace.position.set(0, 2.28, -0.118); S.thingFace.rotation.y = Math.PI; S.thing.g.add(S.thingFace);
  // ---- the road (x = 40) and our car
  m(new THREE.PlaneGeometry(7, 260), new THREE.MeshStandardMaterial({ color: "#16161a", roughness: 0.85 }), 40, 0.01, -60, 0, -Math.PI / 2);
  for (let i = 0; i < 40; i++) m(new THREE.PlaneGeometry(0.15, 2.2), new THREE.MeshBasicMaterial({ color: "#a89a50" }), 40, 0.02, 40 - i * 6, 0, -Math.PI / 2);
  S.car = new THREE.Group(); scene.add(S.car);
  const dashM = new THREE.MeshStandardMaterial({ color: "#121316", roughness: 0.7 });
  m(new THREE.BoxGeometry(1.8, 0.35, 0.5), dashM, 0, 0.95, -0.75, 0, 0, S.car);
  const wheel = m(new THREE.TorusGeometry(0.19, 0.025, 8, 24), dashM, -0.38, 1.12, -0.48, 0, -0.35, S.car);
  m(new THREE.BoxGeometry(0.05, 0.8, 0.05), dashM, -0.85, 1.5, -0.95, 0, 0.3, S.car); m(new THREE.BoxGeometry(0.05, 0.8, 0.05), dashM, 0.85, 1.5, -0.95, 0, 0.3, S.car);
  m(new THREE.BoxGeometry(1.8, 0.06, 0.6), dashM, 0, 1.85, -0.6, 0, 0, S.car);
  S.gpsTex = HW.canvasTex(320, 200, () => {}); m(new THREE.PlaneGeometry(0.3, 0.19), new THREE.MeshBasicMaterial({ map: S.gpsTex, toneMapped: false }), 0.1, 1.2, -0.62, 0, -0.5, S.car);
  S.clockTex3 = HW.canvasTex(256, 96, () => {}); m(new THREE.PlaneGeometry(0.16, 0.06), new THREE.MeshBasicMaterial({ map: S.clockTex3, toneMapped: false }), 0.32, 1.02, -0.5, 0, -0.5, S.car);
  WD.carClock("3:17");
  S.driver = HW.person({ shirt: "#7a2a34" }); S.driver.g.position.set(-0.4, -0.35, 0.1); S.car.add(S.driver.g); S.driver.legL.rotation.x = S.driver.legR.rotation.x = -Math.PI / 2; S.driver.armL.rotation.x = S.driver.armR.rotation.x = -1.0; S.driver.g.visible = false;
  S.dad = HW.person({ shirt: "#3a4a5a" }); S.dad.g.position.set(-0.4, -0.35, 0.1); S.dad.g.rotation.y = 0; S.car.add(S.dad.g); S.dad.pose("standing"); S.dad.legL.rotation.x = S.dad.legR.rotation.x = -Math.PI / 2; S.dad.armL.rotation.x = S.dad.armR.rotation.x = -1.0;
  S.dad.g.visible = false;
  S.head1 = new THREE.SpotLight("#fff2d0", 6, 60, 0.45, 0.5, 1.2); S.head2 = S.head1.clone(); S.car.add(S.head1, S.head2); S.head1.position.set(-0.6, 0.8, -1.6); S.head2.position.set(0.6, 0.8, -1.6);
  for (const h of [S.head1, S.head2]) { h.target.position.set(h.position.x, 0, -30); S.car.add(h.target); }
  S.dashLight = new THREE.PointLight("#5a90ff", 0.6, 2, 2); S.dashLight.position.set(0.1, 1.3, -0.4); S.car.add(S.dashLight);
  // the body (seen from outside; its faces are culled from inside, so the POV still sees out)
  const bodyM = new THREE.MeshStandardMaterial({ color: "#5a6a7a", metalness: 0.6, roughness: 0.35 }), glassM = new THREE.MeshStandardMaterial({ color: "#0c1218", metalness: 0.8, roughness: 0.1 });
  m(new THREE.BoxGeometry(1.9, 0.75, 4.4), bodyM, 0, 0.55, 0.2, 0, 0, S.car); m(new THREE.BoxGeometry(1.75, 0.62, 2.3), glassM, 0, 1.25, 0.35, 0, 0, S.car);
  for (const [x, z] of [[-0.95, -1.3], [0.95, -1.3], [-0.95, 1.6], [0.95, 1.6]]) m(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 16), new THREE.MeshStandardMaterial({ color: "#111" }), x, 0.32, z, 0, 0, S.car).rotation.z = Math.PI / 2;
  for (const x of [-0.6, 0.6]) m(new THREE.CircleGeometry(0.13, 12), new THREE.MeshBasicMaterial({ color: "#fff6d8" }), x, 0.65, -2.01, Math.PI, 0, S.car);
  S.car.visible = !!o.car;
  S.mom = HW.person({ shirt: "#7a3a4a" }); S.mom.g.position.set(0.4, -0.35, 0.1); S.car.add(S.mom.g); S.mom.legL.rotation.x = S.mom.legR.rotation.x = -Math.PI / 2; S.mom.g.visible = false;
  // stars
  { const n = 600, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd(i, 7) * Math.PI * 2, e = 0.15 + rnd(i, 8) * 1.2; pos[i * 3] = 60 + Math.cos(a) * Math.cos(e) * 120; pos[i * 3 + 1] = Math.sin(e) * 120; pos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * 120 - 40; } const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); S.stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: "#ffffff", size: 0.6, fog: false })); scene.add(S.stars); }
  // the sign
  S.signTex = HW.canvasTex(512, 256, () => {}); S.sign = new THREE.Group(); S.sign.position.set(44.2, 0, -40); S.sign.rotation.y = -0.5; scene.add(S.sign);
  m(new THREE.PlaneGeometry(2.6, 1.3), new THREE.MeshStandardMaterial({ map: S.signTex, roughness: 0.8 }), 0, 2.2, 0, 0, 0, S.sign);
  for (const x of [-1.1, 1.1]) m(new THREE.BoxGeometry(0.08, 2.2, 0.08), barkM, x, 1.1, -0.02, 0, 0, S.sign);
  WD.signText(0);
  // ---- the town (x = 120): two rows of houses, lit windows, parked cars, street lights
  S.town = new THREE.Group(); S.town.position.set(120, 0, 0); scene.add(S.town);
  m(new THREE.PlaneGeometry(10, 90), new THREE.MeshStandardMaterial({ color: "#1c1c20", roughness: 0.9 }), 0, 0.01, -30, 0, -Math.PI / 2, S.town);
  S.clockWins = [];
  for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const house = new THREE.Group(); house.position.set(side * 10, 0, 6 - i * 12); house.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; S.town.add(house);
    m(new THREE.BoxGeometry(7, 3.4, 6), new THREE.MeshStandardMaterial({ color: ["#6a5e50", "#55606a", "#6a5a5a", "#5e6650"][(i + (side > 0 ? 1 : 0)) % 4], roughness: 0.9 }), 0, 1.7, 0, 0, 0, house);
    const rf = m(new THREE.ConeGeometry(5.4, 2.0, 4), new THREE.MeshStandardMaterial({ color: "#2a2222" }), 0, 4.4, 0, Math.PI / 4, 0, house);
    m(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshStandardMaterial({ color: "#2a2018" }), -1.6, 1.05, 3.01, 0, 0, house);
    m(new THREE.PlaneGeometry(1.4, 1.0), new THREE.MeshBasicMaterial({ color: "#ffd27a" }), 1.4, 1.8, 3.01, 0, 0, house);
    const car = m(new THREE.BoxGeometry(1.8, 1.0, 4), new THREE.MeshStandardMaterial({ color: ["#6a1a1a", "#1a3a5a", "#4a4a4a", "#2a4a2a"][i % 4], metalness: 0.5, roughness: 0.4 }), 3.6, 0.6, 6.5, Math.PI / 2, 0, house);
  }
  for (let i = 0; i < 4; i++) { const l = new THREE.PointLight("#ffb46a", 4, 18, 1.5); l.position.set(i % 2 ? 4 : -4, 5, -i * 14); S.town.add(l); m(new THREE.BoxGeometry(0.1, 5, 0.1), barkM, i % 2 ? 4.4 : -4.4, 2.5, -i * 14, 0, 0, S.town); }
};
// the cabin window: warm light, and (grin > 0) grandpa standing in it, smiling
WD.window = (grin) => {
  const key = Math.round(grin * 20); if (S.winKey === key) return; S.winKey = key;
  const g = S.winTex.canvas.getContext("2d"), gr = g.createRadialGradient(130, 100, 10, 130, 100, 160); gr.addColorStop(0, "#ffe3a8"); gr.addColorStop(1, "#c98a3a"); g.fillStyle = gr; g.fillRect(0, 0, 260, 200);
  if (grin > 0) {
    g.fillStyle = "#3a2a1c"; g.beginPath(); g.ellipse(130, 230, 80, 110, 0, 0, 7); g.fill();
    g.fillStyle = "#d8bea4"; g.beginPath(); g.ellipse(130, 92, 40, 50, 0, 0, 7); g.fill(); g.fillStyle = "#d0d0d0"; g.beginPath(); g.ellipse(130, 54, 42, 20, 0, Math.PI, 0); g.fill();
    g.fillStyle = "#111"; g.beginPath(); g.arc(115, 86, 5, 0, 7); g.arc(145, 86, 5, 0, 7); g.fill();
    const w = 12 + 22 * grin; g.fillStyle = "#2a0808"; g.beginPath(); g.moveTo(130 - w, 110); g.quadraticCurveTo(130, 110 + 30 * grin, 130 + w, 110); g.closePath(); g.fill();
    g.fillStyle = "#f0ead8"; for (let i = -4; i <= 4; i++) g.fillRect(130 + i * w / 5 - 2, 111, 4, 6 * grin);
  }
  g.fillStyle = "#3a2618"; g.fillRect(126, 0, 8, 200); g.fillRect(0, 96, 260, 8); S.winTex.needsUpdate = true;
};
WD.signText = (pop, o = {}) => {
  const g = S.signTex.canvas.getContext("2d"); g.fillStyle = "#e8e2c8"; g.fillRect(0, 0, 512, 256); g.strokeStyle = "#2a3a2a"; g.lineWidth = 14; g.strokeRect(8, 8, 496, 240);
  g.fillStyle = "#1f3a26"; g.textAlign = "center"; g.font = "700 40px DejaVu Serif"; g.fillText("WELCOME TO", 256, 70); g.font = "900 70px DejaVu Serif"; g.fillText("HOLLOW CREEK", 256, 140);
  g.font = "700 38px DejaVu Serif"; g.fillStyle = pop ? "#8a0f0f" : "#1f3a26"; g.fillText("POPULATION  " + pop, 256, 210); S.signTex.needsUpdate = true;
};
WD.carClock = (txt) => { const g = S.clockTex3.canvas.getContext("2d"); g.fillStyle = "#030608"; g.fillRect(0, 0, 256, 96); g.fillStyle = "#4ad0ff"; g.font = "700 70px DejaVu Sans Mono"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 128, 52); S.clockTex3.needsUpdate = true; };
// the GPS screen in the dash: a road line, an arrow and a big instruction
WD.gps = (t, text, o = {}) => {
  const g = S.gpsTex.canvas.getContext("2d"); g.fillStyle = "#0e1a24"; g.fillRect(0, 0, 320, 200);
  g.strokeStyle = o.red ? "#ff4040" : "#3fa0ff"; g.lineWidth = 16; g.beginPath(); g.moveTo(160, 210); g.lineTo(160, 110); if (o.left) g.lineTo(60, 70); else g.lineTo(160, 20); g.stroke();
  g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(0, 0, 320, 54); g.fillStyle = "#fff"; g.font = "700 30px DejaVu Sans"; g.textAlign = "center"; g.fillText(text, 160, 38); S.gpsTex.needsUpdate = true;
};
// place the car on the road at distance z (driving toward -z)
WD.drive = (z, sway = 0) => { S.car.visible = true; S.car.position.set(40 + 0.9 + sway, 0, z); S.car.rotation.set(0, 0, 0); };
// the trail-camera look on the 2D layer (pair with EP.filter "grayscale(1) contrast(1.3) brightness(1.15)")
WD.trailHud = (night, time, temp) => {
  ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.75)"; ctx.fillRect(0, H - 560, W, 90);
  ctx.fillStyle = "#f4f4f4"; ctx.font = "700 40px DejaVu Sans Mono"; ctx.textAlign = "left"; ctx.fillText("TRAILCAM  " + temp, 40, H - 500);
  ctx.textAlign = "right"; ctx.fillText(night + "  " + time, W - 40, H - 500); ctx.restore();
};
// a phone photo card (for "it sent one more photo"): draws whatever is on screen into a phone-style frame
WD.phoneFrame = (k, label) => {
  ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(0, 0, W, 250); ctx.fillStyle = "#fff"; ctx.font = "700 44px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText(label, W / 2, 330); ctx.restore();
};

// Hollow Creek 2D helpers: window clocks, the 1952 roster, the town history book, an old photo frame
WD.clocks = (k) => {
  ctx.fillStyle = "#0a0a10"; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { if (i >= Math.ceil(k * 4)) break; const x = 80 + (i % 2) * 480, y = 400 + Math.floor(i / 2) * 520;
    ctx.fillStyle = "#ffd27a"; ctx.fillRect(x, y, 440, 460); ctx.fillStyle = "#3a2a1a"; ctx.fillRect(x + 214, y, 12, 460); ctx.fillRect(x, y + 224, 440, 12);
    const cx = x + 220, cy = y + 230; ctx.fillStyle = "#f4f0e0"; ctx.beginPath(); ctx.arc(cx, cy, 120, 0, 7); ctx.fill(); ctx.strokeStyle = "#222"; ctx.lineWidth = 8; ctx.stroke();
    const ha = (3 + 17 / 60) / 12 * Math.PI * 2, ma = 17 / 60 * Math.PI * 2; ctx.lineCap = "round"; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ha) * 60, cy - Math.cos(ha) * 60); ctx.stroke(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ma) * 95, cy - Math.cos(ma) * 95); ctx.stroke();
    ctx.fillStyle = "#c01010"; ctx.font = "900 50px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("3:17", cx, y + 520); }
};
WD.roster = (k, hi) => {
  ctx.fillStyle = "#14110e"; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 920); ctx.rotate(-0.02);
  ctx.fillStyle = "#e9dfc4"; ctx.fillRect(-430, -560, 860, 1120); ctx.fillStyle = "#2a2418"; ctx.textAlign = "center"; ctx.font = "800 46px DejaVu Sans Mono"; ctx.fillText("HOLLOW CREEK", 0, -460); ctx.font = "600 34px DejaVu Sans Mono"; ctx.fillText("TOWN MEETING - MARCH 1952", 0, -410);
  ctx.textAlign = "left"; ctx.font = "600 36px DejaVu Sans Mono"; const rows = ["Residents present: 212", "Agenda: the new family", "", "ARRIVING TONIGHT:", "  1. The father", "  2. The mother", "  3. The kid"];
  rows.forEach((r, i) => { if (i >= Math.ceil(k * rows.length)) return; ctx.fillStyle = i >= 4 && hi ? "#a01010" : "#2a2418"; ctx.fillText(r, -380, -300 + i * 80); });
  if (hi) { ctx.strokeStyle = "#a01010"; ctx.lineWidth = 7; ctx.strokeRect(-400, 0, 520, 250); }
  ctx.restore();
};
WD.book = (k, lines, title) => {
  ctx.fillStyle = "#14110e"; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.translate(W / 2, 920);
  ctx.fillStyle = "#e6d9b8"; ctx.fillRect(-470, -560, 940, 1120); ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(-12, -560, 24, 1120);
  ctx.fillStyle = "#3a2a1a"; ctx.font = "800 44px DejaVu Serif"; ctx.textAlign = "center"; ctx.fillText(title || "A HISTORY OF HOLLOW CREEK", 0, -470);
  ctx.textAlign = "left"; ctx.font = "italic 600 40px DejaVu Serif"; lines.forEach((l, i) => { if (i >= Math.ceil(clamp(k, 0, 1) * lines.length)) return; ctx.fillStyle = l.red ? "#8a0f0f" : "#3a2a1a"; ctx.fillText(l.t || l, -420, -360 + i * 78); });
  ctx.restore();
};
WD.oldFrame = (label) => { ctx.save(); ctx.fillStyle = "#efe6cf"; ctx.fillRect(0, 0, W, 330); ctx.fillRect(0, H - 560, W, 560); ctx.fillRect(0, 0, 80, H); ctx.fillRect(W - 80, 0, 80, H); ctx.fillStyle = "#3a2a1a"; ctx.font = "italic 700 70px DejaVu Serif"; ctx.textAlign = "center"; ctx.fillText(label, W / 2, H - 440); ctx.restore(); };
