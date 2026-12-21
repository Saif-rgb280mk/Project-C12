// "The $1 Mirror" world: a dark bedroom filmed in first-person POV.
// Layer 0 = the real room. Layer 1 = things that exist only in the mirror (the reflection of "me", the tall figure).
// Episodes call HW.build() and then use the objects in S.
"use strict";
const HW = {};

HW.canvasTex = (w, h, draw, repeat) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.canvas = c; return t;
};
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

function mat(color, o = {}) { return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85 }, o)); }
function mesh(geo, m, x = 0, y = 0, z = 0, parent) { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (parent || scene).add(o); return o; }
const onLayer = (obj, n) => obj.traverse(o => o.layers.set(n));

// ---- people -------------------------------------------------------------
// a simple mannequin ("me", only ever seen in reflections / the phone camera)
HW.person = (o = {}) => {
  const g = new THREE.Group(), shirt = mat(o.shirt || "#2b2f3a"), skin = mat(o.skin || "#c9a68a"), pants = mat(o.pants || "#1c1f26");
  const hips = new THREE.Group(); hips.position.y = 0.95; g.add(hips);
  const torso = new THREE.Group(); hips.add(torso);
  mesh(new THREE.CapsuleGeometry(0.19, 0.42, 6, 12), shirt, 0, 0.33, 0, torso);
  const head = new THREE.Group(); head.position.y = 0.78; torso.add(head);
  mesh(new THREE.SphereGeometry(0.12, 20, 16), skin, 0, 0.02, 0, head).scale.set(0.92, 1.12, 1);
  mesh(new THREE.SphereGeometry(0.125, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), mat("#1a120c"), 0, 0.05, 0.01, head); // hair
  const face = HW.canvasTex(256, 256, () => {}); const faceM = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: face, transparent: true }));
  faceM.position.set(0, 0.0, -0.118); faceM.rotation.y = Math.PI; head.add(faceM);
  const limb = (parent, x, y, len, r, m) => { const p = new THREE.Group(); p.position.set(x, y, 0); parent.add(p); mesh(new THREE.CapsuleGeometry(r, len, 4, 10), m, 0, -len / 2 - r, 0, p); return p; };
  const armL = limb(torso, -0.27, 0.6, 0.5, 0.06, shirt), armR = limb(torso, 0.27, 0.6, 0.5, 0.06, shirt);
  const legL = limb(hips, -0.1, 0, 0.72, 0.08, pants), legR = limb(hips, 0.1, 0, 0.72, 0.08, pants);
  scene.add(g);
  const P = { g, hips, torso, head, armL, armR, legL, legR, face, faceM, grin: -1 };
  P.drawFace = (grin, eyes) => {  // grin 0..1, eyes: show creepy eyes
    const key = Math.round(grin * 20) + (eyes ? "e" : ""); if (P.grin === key) return; P.grin = key;
    const g2 = face.canvas.getContext("2d"); g2.clearRect(0, 0, 256, 256);
    if (eyes) { g2.fillStyle = "#f4f4f4"; g2.beginPath(); g2.ellipse(88, 110, 16, 11, 0, 0, 7); g2.ellipse(168, 110, 16, 11, 0, 0, 7); g2.fill(); g2.fillStyle = "#000"; g2.beginPath(); g2.arc(88, 110, 6, 0, 7); g2.arc(168, 110, 6, 0, 7); g2.fill(); }
    if (grin > 0) {
      const w = 30 + 70 * grin; g2.fillStyle = "#0a0505"; g2.beginPath(); g2.moveTo(128 - w, 168); g2.quadraticCurveTo(128, 168 + 60 * grin, 128 + w, 168); g2.quadraticCurveTo(128, 180 + 30 * grin, 128 - w, 168); g2.fill();
      g2.fillStyle = "#e8e2d0"; for (let i = -5; i <= 5; i++) { const x = 128 + i * w / 6; g2.fillRect(x - 5, 170 + Math.abs(i) * -1.5, 9, 10 * grin); }
    }
    face.needsUpdate = true;
  };
  // poses. In bed the person is placed with g.rotation.y = PI (facing the mirror); k: 0 = lying, 1 = sitting up
  P.pose = (name, k = 1) => {
    for (const p of [P.hips, P.torso, P.head, P.armL, P.armR, P.legL, P.legR]) p.rotation.set(0, 0, 0);
    if (name === "bed") { P.hips.position.y = 0.0; P.legL.rotation.x = P.legR.rotation.x = Math.PI / 2; P.torso.rotation.x = lerp(Math.PI / 2, 0.05, k); P.armL.rotation.x = P.armR.rotation.x = lerp(-0.1, 0.25, k); }
    else { P.hips.position.y = 0.95; P.armL.rotation.z = 0.08; P.armR.rotation.z = -0.08; }
  };
  P.pose("standing"); P.drawFace(0, false); return P;
};
// the tall thin figure
HW.figure = () => {
  const g = new THREE.Group(), m = mat("#050506", { roughness: 1 });
  mesh(new THREE.CapsuleGeometry(0.13, 0.9, 6, 10), m, 0, 1.55, 0, g).scale.set(1, 1, 0.7);
  mesh(new THREE.SphereGeometry(0.13, 16, 12), m, 0, 2.28, 0, g).scale.set(0.85, 1.35, 0.9);
  for (const x of [-0.09, 0.09]) mesh(new THREE.CapsuleGeometry(0.035, 1.2, 4, 8), m, x, 0.6, 0, g);
  const arms = []; for (const x of [-0.2, 0.2]) { const p = new THREE.Group(); p.position.set(x, 2.0, 0); g.add(p); mesh(new THREE.CapsuleGeometry(0.03, 1.35, 4, 8), m, 0, -0.72, 0, p); p.rotation.z = x > 0 ? -0.08 : 0.08; arms.push(p); }
  const eyeM = new THREE.MeshBasicMaterial({ color: "#f2f2f2" });
  for (const x of [-0.045, 0.045]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), eyeM); e.position.set(x, 2.3, -0.11); g.add(e); }
  scene.add(g); return { g, arms };
};

// ---- the room -----------------------------------------------------------
HW.build = () => {
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 2.1;
  camera.near = 0.02; camera.far = 60; camera.layers.set(0); scene.add(camera);
  setSky("#000000", "#000000"); scene.fog = new THREE.FogExp2("#05070c", 0.06);
  S.hemi.color.set("#5c6b8a"); S.hemi.groundColor.set("#08080c"); S.hemi.intensity = 0.22;
  S.sun.intensity = 0; S.sun.castShadow = false; S.fill.intensity = 0;

  const wood = HW.canvasTex(512, 512, (g, w, h) => {
    for (let i = 0; i < 8; i++) { const y = i * h / 8; g.fillStyle = `hsl(25, 30%, ${18 + rnd(i) * 8}%)`; g.fillRect(0, y, w, h / 8); g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, y, w, 3); for (let k = 0; k < 40; k++) { g.fillStyle = `rgba(0,0,0,${rnd(i, k) * 0.12})`; g.fillRect(0, y + rnd(k, i) * h / 8, w, 1); } g.fillStyle = "rgba(0,0,0,0.4)"; g.fillRect(rnd(i, 9) * w, y, 3, h / 8); }
  }, [3, 4]);
  const paper = HW.canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#4a5249"; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(x, 0, 14, h); }
    for (let k = 0; k < 400; k++) { g.fillStyle = `rgba(0,0,0,${rnd(k) * 0.08})`; g.fillRect(rnd(k, 2) * w, rnd(k, 3) * h, 3, 3); }
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(30,20,10,0.25)"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, [4, 2]);
  const W2 = 2, D2 = 2.5, Hh = 2.6;
  const floor = mesh(new THREE.PlaneGeometry(W2 * 2, D2 * 2), mat("#ffffff", { map: wood, roughness: 0.7 })); floor.rotation.x = -Math.PI / 2;
  const ceil = mesh(new THREE.PlaneGeometry(W2 * 2, D2 * 2), mat("#9a9a94")); ceil.rotation.x = Math.PI / 2; ceil.position.y = Hh;
  const wallM = mat("#ffffff", { map: paper });
  const wall = (w, x, z, ry) => { const m = mesh(new THREE.PlaneGeometry(w, Hh), wallM, x, Hh / 2, z); m.rotation.y = ry; return m; };
  wall(W2 * 2, 0, -D2, 0); wall(D2 * 2, -W2, 0, Math.PI / 2); wall(D2 * 2, W2, 0, -Math.PI / 2);
  // front wall with a doorway at x=-1.2
  wall(2.6, 0.7, D2, Math.PI); wall(0.35, -1.825, D2, Math.PI); const lintel = mesh(new THREE.PlaneGeometry(0.95, 0.5), wallM, -1.2, 2.35, D2); lintel.rotation.y = Math.PI;
  // skirting
  const skirt = mat("#2a2420"); for (const [w, x, z, ry] of [[4, 0, -2.49, 0], [5, -1.99, 0, Math.PI / 2], [5, 1.99, 0, -Math.PI / 2]]) { const s = mesh(new THREE.BoxGeometry(w, 0.1, 0.02), skirt, x, 0.05, z); s.rotation.y = ry; }

  // door (pivot on its hinge) + a dark hallway behind
  S.doorPivot = new THREE.Group(); S.doorPivot.position.set(-1.65, 0, 2.5); scene.add(S.doorPivot);
  mesh(new THREE.BoxGeometry(0.9, 2.1, 0.04), mat("#3a2c22", { roughness: 0.6 }), 0.45, 1.05, 0, S.doorPivot);
  mesh(new THREE.SphereGeometry(0.03, 10, 8), mat("#b59b5a", { metalness: 0.8, roughness: 0.3 }), 0.8, 1.0, -0.04, S.doorPivot);
  const hallM = mat("#1c1d22"); const hf = mesh(new THREE.PlaneGeometry(1.2, 3), hallM, -1.2, 0, 4.0); hf.rotation.x = -Math.PI / 2;
  for (const x of [-1.8, -0.6]) { const w = mesh(new THREE.PlaneGeometry(3, 2.4), hallM, x, 1.2, 4.0); w.rotation.y = x < -1 ? Math.PI / 2 : -Math.PI / 2; }
  mesh(new THREE.PlaneGeometry(1.2, 2.4), hallM, -1.2, 1.2, 5.5).rotation.y = Math.PI;
  S.hallLight = new THREE.PointLight("#ffd7a0", 0, 4, 2); S.hallLight.position.set(-1.2, 2.2, 4.4); scene.add(S.hallLight);

  // bed against the back wall
  const bedM = mat("#3b2a20", { roughness: 0.6 });
  mesh(new THREE.BoxGeometry(1.5, 0.35, 2.1), bedM, 1.0, 0.18, -1.45);
  mesh(new THREE.BoxGeometry(1.5, 1.0, 0.08), bedM, 1.0, 0.5, -2.46);
  mesh(new THREE.BoxGeometry(1.42, 0.2, 2.0), mat("#c8c6be"), 1.0, 0.45, -1.45);
  mesh(new THREE.BoxGeometry(0.6, 0.12, 0.35), mat("#e0ddd2"), 1.0, 0.6, -2.2);
  const duvet = mesh(new THREE.BoxGeometry(1.46, 0.1, 1.4), mat("#33415c"), 1.0, 0.58, -1.05); duvet.rotation.x = 0.02;
  // nightstand + clock
  mesh(new THREE.BoxGeometry(0.45, 0.5, 0.4), bedM, -0.05, 0.25, -2.2);
  mesh(new THREE.BoxGeometry(0.2, 0.09, 0.08), mat("#111"), -0.05, 0.55, -2.15);
  S.clockTex = HW.canvasTex(256, 96, () => {}); S.clockFace = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.065), new THREE.MeshBasicMaterial({ map: S.clockTex }));
  S.clockFace.position.set(-0.05, 0.555, -2.108); scene.add(S.clockFace);
  S.clockLight = new THREE.PointLight("#ff2a1a", 0.25, 1.2, 2); S.clockLight.position.set(-0.05, 0.6, -2.0); scene.add(S.clockLight);
  HW.setClock("3:03");
  // desk, lamp, chair on the left wall
  mesh(new THREE.BoxGeometry(0.6, 0.05, 1.2), bedM, -1.68, 0.75, -0.6);
  for (const [x, z] of [[-1.92, -1.15], [-1.44, -1.15], [-1.92, -0.05], [-1.44, -0.05]]) mesh(new THREE.BoxGeometry(0.04, 0.75, 0.04), bedM, x, 0.375, z);
  mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 16), mat("#222"), -1.75, 0.79, -1.0);
  mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.35, 8), mat("#222"), -1.75, 0.96, -1.0);
  mesh(new THREE.ConeGeometry(0.12, 0.14, 20, 1, true), mat("#d8c9a0", { side: THREE.DoubleSide, emissive: "#ffcf80", emissiveIntensity: 0 }), -1.75, 1.17, -1.0);
  S.lamp = new THREE.PointLight("#ffbf70", 0, 5, 2); S.lamp.position.set(-1.72, 1.08, -0.95); scene.add(S.lamp);
  // window with moonlight on the left wall
  const win = HW.canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#0d1a33"); gr.addColorStop(1, "#1d2c4a"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = "#e9eefc"; g.beginPath(); g.arc(180, 70, 22, 0, 7); g.fill(); for (let k = 0; k < 40; k++) { g.fillStyle = "rgba(255,255,255,0.6)"; g.fillRect(rnd(k) * 256, rnd(k, 5) * 160, 2, 2); } g.fillStyle = "#05070c"; g.fillRect(0, 200, 256, 56); g.fillStyle = "#2a1f18"; g.fillRect(124, 0, 8, 256); g.fillRect(0, 124, 256, 8); });
  S.windowM = new THREE.MeshBasicMaterial({ map: win }); const wn = mesh(new THREE.PlaneGeometry(1.0, 1.1), S.windowM, -1.985, 1.5, 1.0); wn.rotation.y = Math.PI / 2;
  S.moon = new THREE.SpotLight("#8fa8ff", 2.2, 12, 0.75, 0.5, 1.2); S.moon.position.set(-2.6, 2.2, 1.0); S.moon.target.position.set(0.6, 0.2, 0.2); S.moon.castShadow = true; S.moon.shadow.mapSize.set(512, 512); scene.add(S.moon, S.moon.target);
  S.mirrorFill = new THREE.PointLight("#6f86c9", 1.4, 6, 1.5); S.mirrorFill.position.set(0.6, 1.8, 0.6); scene.add(S.mirrorFill);
  // a poster and some clutter so the room feels lived in
  const poster = HW.canvasTex(256, 360, (g) => { g.fillStyle = "#1d1410"; g.fillRect(0, 0, 256, 360); g.fillStyle = "#8a2a1a"; g.font = "900 54px DejaVu Sans"; g.fillText("NIGHT", 30, 120); g.fillText("DRIVE", 30, 180); g.fillStyle = "#c9a14a"; g.fillRect(30, 220, 196, 6); });
  const ps = mesh(new THREE.PlaneGeometry(0.5, 0.7), mat("#ffffff", { map: poster }), 1.985, 1.6, 0.6); ps.rotation.y = -Math.PI / 2;
  S.chair = mesh(new THREE.BoxGeometry(0.45, 0.06, 0.45), bedM, -1.2, 0.45, -0.5);

  // ---- the mirror on the front wall, facing the bed
  S.mirror = new THREE.Group(); S.mirror.position.set(1.0, 1.35, 2.47); S.mirror.rotation.y = Math.PI; scene.add(S.mirror);
  const frameM = mat("#2a1a10", { roughness: 0.45, metalness: 0.2 });
  for (const [w, h, x, y] of [[1.0, 0.09, 0, 0.82], [1.0, 0.09, 0, -0.82], [0.09, 1.73, -0.455, 0], [0.09, 1.73, 0.455, 0]]) mesh(new THREE.BoxGeometry(w, h, 0.05), frameM, x, y, 0, S.mirror);
  mesh(new THREE.SphereGeometry(0.06, 12, 8), mat("#6b5320", { metalness: 0.7, roughness: 0.4 }), 0, 0.9, 0.0, S.mirror);
  S.glass = new Reflector(new THREE.PlaneGeometry(0.82, 1.55), { textureWidth: 360, textureHeight: 680, color: 0x9aa5a0, clipBias: 0.003 });
  S.glass.position.z = 0.005; S.mirror.add(S.glass);
  S.dirt = HW.canvasTex(256, 484, (g, w, h) => { const rg = g.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.8); rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(1, "rgba(10,8,4,0.75)"); g.fillStyle = rg; g.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) { g.fillStyle = `rgba(200,190,160,${rnd(k) * 0.05})`; g.beginPath(); g.arc(rnd(k, 1) * w, rnd(k, 2) * h, 4 + rnd(k, 3) * 20, 0, 7); g.fill(); } });
  S.crack = HW.canvasTex(256, 484, () => {});
  const dirtM = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.55), new THREE.MeshBasicMaterial({ map: S.dirt, transparent: true, depthWrite: false })); dirtM.position.z = 0.008; S.mirror.add(dirtM);
  S.crackM = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.55), new THREE.MeshBasicMaterial({ map: S.crack, transparent: true, depthWrite: false })); S.crackM.position.z = 0.01; S.mirror.add(S.crackM);
  // where the mirror hung: a lighter patch of wallpaper (for the morning after)
  S.patch = mesh(new THREE.PlaneGeometry(1.0, 1.73), mat("#7d8a7b"), 1.0, 1.35, 2.495); S.patch.rotation.y = Math.PI; S.patch.visible = false;
  // blanket over the mirror (Part 2)
  const bg = new THREE.PlaneGeometry(1.15, 2.0, 24, 36); S.blanketBase = bg.attributes.position.array.slice();
  const fabric = HW.canvasTex(256, 512, (g, w, h) => { g.fillStyle = "#5b4a3e"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = "rgba(140,40,30,0.55)"; g.fillRect(x, 0, 10, h); } for (let y = 0; y < h; y += 32) { g.fillStyle = "rgba(140,40,30,0.4)"; g.fillRect(0, y, w, 10); } for (let x = 0; x < w; x += 6) { const k = 0.5 + 0.5 * Math.sin(x * 0.11) * Math.sin(x * 0.037); g.fillStyle = `rgba(0,0,0,${0.45 * k})`; g.fillRect(x, 0, 6, h); } });
  S.blanket = mesh(bg, mat("#ffffff", { map: fabric, side: THREE.DoubleSide, roughness: 1 })); S.blanket.position.set(1.0, 1.3, 2.38); S.blanket.rotation.y = Math.PI; S.blanket.visible = false;

  // ---- the orange box + the note
  S.box = new THREE.Group(); scene.add(S.box);
  const boxM = mat("#e8772a", { roughness: 0.8 }), tapeM = mat("#d9cfa8", { roughness: 0.5 });
  mesh(new THREE.BoxGeometry(0.24, 0.12, 0.18), boxM, 0, 0.06, 0, S.box);
  S.flapA = new THREE.Group(); S.flapA.position.set(0, 0.12, -0.09); S.box.add(S.flapA); mesh(new THREE.BoxGeometry(0.24, 0.005, 0.09), boxM, 0, 0, 0.045, S.flapA);
  S.flapB = new THREE.Group(); S.flapB.position.set(0, 0.12, 0.09); S.box.add(S.flapB); mesh(new THREE.BoxGeometry(0.24, 0.005, 0.09), boxM, 0, 0, -0.045, S.flapB);
  mesh(new THREE.BoxGeometry(0.05, 0.006, 0.182), tapeM, 0, 0.124, 0, S.box);
  const label = HW.canvasTex(256, 128, (g) => { g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#111"; g.font = "700 22px DejaVu Sans Mono"; g.fillText("PKG 3:03 / 00001", 14, 40); for (let i = 0; i < 30; i++) g.fillRect(14 + i * 7, 60, rnd(i) > 0.5 ? 4 : 2, 50); });
  const lb = mesh(new THREE.PlaneGeometry(0.12, 0.06), new THREE.MeshBasicMaterial({ map: label }), 0.0, 0.07, 0.0905, S.box);
  S.box.position.set(1.05, 0.66, -0.6);
  S.note = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.11), new THREE.MeshStandardMaterial({ roughness: 0.9, map: HW.canvasTex(512, 352, (g) => {
    g.fillStyle = "#ece4cf"; g.fillRect(0, 0, 512, 352); for (let k = 0; k < 200; k++) { g.fillStyle = `rgba(120,90,40,${rnd(k) * 0.06})`; g.fillRect(rnd(k, 1) * 512, rnd(k, 2) * 352, 6, 6); }
    g.fillStyle = "#5a0d0d"; g.font = "italic 700 42px DejaVu Serif"; g.textAlign = "center"; g.fillText("Never cover it.", 256, 140); g.fillText("Never turn it around.", 256, 230);
  }) }));
  S.note.rotation.x = -Math.PI / 2; S.note.position.set(1.05, 0.665, -0.6); S.note.visible = false; scene.add(S.note);
  // a second box (Part 3), out in the hallway
  S.box2 = S.box.clone(true); S.box2.position.set(-1.2, 0, 3.4); S.box2.visible = false; scene.add(S.box2);
  const label2 = HW.canvasTex(256, 128, (g) => { g.fillStyle = "#f4f1e8"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#5a0d0d"; g.font = "italic 700 46px DejaVu Serif"; g.textAlign = "center"; g.fillText("For you.", 128, 80); });
  mesh(new THREE.PlaneGeometry(0.14, 0.07), new THREE.MeshBasicMaterial({ map: label2 }), 0, 0.124, 0, S.box2).rotation.x = -Math.PI / 2;

  // ---- reflection-only people
  S.me = HW.person(); onLayer(S.me.g, 1);
  S.fig = HW.figure(); onLayer(S.fig.g, 1); S.fig.g.visible = false;

  // ---- things held in front of the camera (POV hands)
  const skin = mat("#7a5c4a");
  S.phone = new THREE.Group(); camera.add(S.phone); S.phone.position.set(0.0, -0.06, -0.32); S.phone.visible = false;
  mesh(new THREE.BoxGeometry(0.075, 0.155, 0.008), mat("#0b0b0d", { roughness: 0.3 }), 0, 0, 0, S.phone);
  S.screenTex = HW.canvasTex(540, 1120, () => {});
  S.screen = new THREE.Mesh(new THREE.PlaneGeometry(0.069, 0.145), new THREE.MeshBasicMaterial({ map: S.screenTex, toneMapped: false })); S.screen.position.z = 0.0045; S.phone.add(S.screen);
  S.screenAppM = S.screen.material;
  S.camUI = HW.canvasTex(540, 1120, () => {});
  S.camUIM = new THREE.Mesh(new THREE.PlaneGeometry(0.069, 0.145), new THREE.MeshBasicMaterial({ map: S.camUI, transparent: true, toneMapped: false })); S.camUIM.position.z = 0.005; S.camUIM.visible = false; S.phone.add(S.camUIM);
  S.phoneLight = new THREE.PointLight("#bcd0ff", 0, 1.6, 2); S.phoneLight.position.set(0, 0.0, 0.05); S.phone.add(S.phoneLight);
  S.hammer = new THREE.Group(); camera.add(S.hammer); S.hammer.position.set(0.16, -0.2, -0.42); S.hammer.visible = false;
  mesh(new THREE.CylinderGeometry(0.014, 0.017, 0.32, 10), mat("#6b4a2b"), 0, 0, 0, S.hammer);
  mesh(new THREE.BoxGeometry(0.11, 0.035, 0.035), mat("#555960", { metalness: 0.8, roughness: 0.35 }), 0, 0.17, 0, S.hammer);
  mesh(new THREE.CapsuleGeometry(0.03, 0.06, 4, 8), skin, 0, -0.05, 0.02, S.hammer);
  S.flash = new THREE.SpotLight("#f1f4ff", 0, 8, 0.45, 0.5, 1.6); S.flash.position.set(0.05, -0.05, 0); camera.add(S.flash); camera.add(S.flash.target); S.flash.target.position.set(0, -0.1, -2);

  // ---- photo and phone-camera views (render targets)
  S.rt = new THREE.WebGLRenderTarget(512, 1024); renderer.shadowMap.type = THREE.PCFShadowMap;
  S.screenCamM = new THREE.MeshBasicMaterial({ map: S.rt.texture, toneMapped: false }); S.rt.texture.encoding = THREE.sRGBEncoding;
  S.rtCam = new THREE.PerspectiveCamera(50, 0.5, 0.02, 30); S.rtCam.layers.enable(1);
  S.photo = new THREE.Group(); camera.add(S.photo); S.photo.position.set(0, -0.02, -0.3); S.photo.visible = false;
  mesh(new THREE.PlaneGeometry(0.12, 0.16), new THREE.MeshBasicMaterial({ color: "#efeae0" }), 0, 0, -0.001, S.photo);
  S.photoImg = new THREE.Mesh(new THREE.PlaneGeometry(0.104, 0.12), new THREE.MeshBasicMaterial({ map: S.rt.texture, toneMapped: false })); S.photoImg.position.set(0, 0.012, 0); S.photo.add(S.photoImg);

  // ---- shards (Part 4)
  S.shards = [];
  for (let i = 0; i < 26; i++) {
    const s = 0.09 + rnd(i) * 0.12, shape = new THREE.Shape(); shape.moveTo(0, s); shape.lineTo(s * 0.8 * (rnd(i, 2) + 0.4), -s * 0.6); shape.lineTo(-s * (rnd(i, 3) + 0.3), -s * 0.4 * rnd(i, 4));
    const tex = HW.canvasTex(128, 128, (g) => { g.fillStyle = "#1a1d22"; g.fillRect(0, 0, 128, 128); const rg = g.createRadialGradient(64, 54, 4, 64, 64, 70); rg.addColorStop(0, "rgba(200,210,220,0.35)"); rg.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = rg; g.fillRect(0, 0, 128, 128); g.fillStyle = "#050505"; g.beginPath(); g.ellipse(64, 60, 26, 32, (rnd(i, 7) - 0.5) * 0.6, 0, 7); g.fill(); g.fillStyle = "#eee"; g.beginPath(); g.ellipse(54, 54, 4, 3, 0, 0, 7); g.ellipse(74, 54, 4, 3, 0, 0, 7); g.fill(); g.strokeStyle = "#eee"; g.lineWidth = 3; g.beginPath(); g.arc(64, 64, 14, 0.15, Math.PI - 0.15); g.stroke(); });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const geo = new THREE.ShapeGeometry(shape); const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) / (2 * s) + 0.5, uv.getY(k) / (2 * s) + 0.5);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, metalness: 0.6, roughness: 0.15, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.5 }));
    m.userData = { a: rnd(i, 5) * Math.PI * 2, r: 0.25 + rnd(i, 6) * 0.7, y: (rnd(i, 8) - 0.5) * 0.9, sp: 0.2 + rnd(i, 9) * 0.5 };
    m.visible = false; scene.add(m); S.shards.push(m);
  }
};

// ---- helpers used by episodes --------------------------------------------
HW.setClock = (txt, blink) => {
  const g = S.clockTex.canvas.getContext("2d"); g.fillStyle = "#050202"; g.fillRect(0, 0, 256, 96);
  g.font = "700 74px DejaVu Sans Mono"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "#ff2010"; g.shadowBlur = 18; g.fillStyle = blink ? "#40100a" : "#ff3322"; g.fillText(txt, 128, 52);
  S.clockTex.needsUpdate = true;
};
// draws the phone screen: a cheap shopping app, orders, reviews, or the camera
HW.screen = (page, o = {}) => {
  const c = S.screenTex.canvas, g = c.getContext("2d"), W = 540, H = 1120, key = page + JSON.stringify(o);
  if (S.screenKey === key) return; S.screenKey = key;
  g.fillStyle = "#f5f5f5"; g.fillRect(0, 0, W, H);
  const bar = (title) => { g.fillStyle = "#ff6a00"; g.fillRect(0, 0, W, 150); g.fillStyle = "#fff"; g.font = "700 30px DejaVu Sans"; g.fillText("3:03", 30, 48); g.textAlign = "center"; g.font = "800 44px DejaVu Sans"; g.fillText(title, W / 2, 118); g.textAlign = "left"; };
  if (page === "product") {
    bar("SUPER DEALS");
    const img = g.createLinearGradient(0, 160, 0, 620); img.addColorStop(0, "#2a2a2a"); img.addColorStop(1, "#0f0f0f"); g.fillStyle = img; g.fillRect(40, 180, 460, 460);
    g.fillStyle = "#3a2414"; g.fillRect(170, 220, 200, 380); g.fillStyle = "#8a9a98"; g.fillRect(190, 240, 160, 340);
    g.fillStyle = "#111"; g.font = "700 40px DejaVu Sans"; g.fillText("Antique Mirror", 40, 710);
    g.fillStyle = "#ff3d00"; g.font = "900 84px DejaVu Sans"; g.fillText("$1.00", 40, 810); g.fillStyle = "#999"; g.font = "400 34px DejaVu Sans"; g.fillText("$299.99", 300, 805); g.fillRect(300, 793, 150, 3);
    g.fillStyle = "#f5a623"; g.font = "700 40px DejaVu Sans"; g.fillText("★★★★★", 40, 880); g.fillStyle = "#666"; g.font = "400 30px DejaVu Sans"; g.fillText("10,000 sold", 270, 875);
    g.fillStyle = "#ff6a00"; g.beginPath(); g.roundRect(40, 940, 460, 110, 55); g.fill(); g.fillStyle = "#fff"; g.font = "800 44px DejaVu Sans"; g.textAlign = "center"; g.fillText(o.bought ? "ORDERED ✓" : "BUY NOW", W / 2, 1010); g.textAlign = "left";
  } else if (page === "orders") {
    bar("MY ORDERS");
    g.fillStyle = "#fff"; g.fillRect(24, 190, W - 48, 330); g.fillStyle = "#3a2414"; g.fillRect(50, 220, 120, 200); g.fillStyle = "#8a9a98"; g.fillRect(64, 234, 92, 172);
    g.fillStyle = "#1a8f3a"; g.font = "800 36px DejaVu Sans"; g.fillText("Delivered", 200, 260); g.fillStyle = "#222"; g.font = "400 32px DejaVu Sans"; g.fillText("1 × Antique Mirror", 200, 320); g.fillText("$1.00", 200, 370);
    if (o.returned) { const a = Math.min(1, o.returned); g.globalAlpha = a; g.fillStyle = "#fff"; g.fillRect(24, 560, W - 48, 330); g.fillStyle = "#1a1a1a"; g.fillRect(50, 590, 120, 200); g.fillStyle = "#c9a68a"; g.beginPath(); g.arc(110, 650, 30, 0, 7); g.fill(); g.fillStyle = "#2b2f3a"; g.fillRect(70, 690, 80, 90);
      g.fillStyle = "#c0101a"; g.font = "800 36px DejaVu Sans"; g.fillText("Return processed", 200, 630); g.fillStyle = "#222"; g.font = "400 32px DejaVu Sans"; g.fillText("1 × Person", 200, 690); g.fillStyle = "#c0101a"; g.fillText("3:03 AM", 200, 740); g.globalAlpha = 1; }
  } else if (page === "reviews") {
    bar("REVIEWS (10,000)");
    const off = (o.scroll || 0) % 170;
    for (let i = 0; i < 8; i++) {
      const y = 180 + i * 170 - off; g.fillStyle = "#fff"; g.fillRect(24, y, W - 48, 150); g.fillStyle = "#bbb"; g.beginPath(); g.arc(80, y + 50, 28, 0, 7); g.fill();
      g.fillStyle = "#555"; g.font = "600 26px DejaVu Sans"; g.fillText("user_" + (40213 + Math.floor(i + (o.scroll || 0) / 170) * 7919 % 99991), 125, y + 42); g.fillStyle = "#f5a623"; g.fillText("★★★★★", 125, y + 78); g.fillStyle = "#999"; g.font = "400 24px DejaVu Sans"; g.fillText("3:03 AM", 380, y + 42);
      g.fillStyle = o.red ? "#c0101a" : "#222"; g.font = "700 30px DejaVu Sans"; g.fillText("It's still watching.", 50, y + 128);
    }
    g.fillStyle = "#ff6a00"; g.fillRect(0, 0, W, 150); g.fillStyle = "#fff"; g.font = "700 30px DejaVu Sans"; g.fillText("3:03", 30, 48); g.textAlign = "center"; g.font = "800 40px DejaVu Sans"; g.fillText("REVIEWS (10,000)", W / 2, 118); g.textAlign = "left";
  } else if (page === "camera") {
    g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
    g.drawImage(o.img, 0, 0, W, H);
    g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(0, 0, W, 110); g.fillRect(0, H - 200, W, 200);
    g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(60, 56, 12, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "600 30px DejaVu Sans"; g.fillText("REC 00:0" + (o.sec || 0), 84, 66);
    g.strokeStyle = "#fff"; g.lineWidth = 8; g.beginPath(); g.arc(W / 2, H - 100, 52, 0, 7); g.stroke(); g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(W / 2, H - 100, 40, 0, 7); g.fill();
  }
  S.screenTex.needsUpdate = true;
};
// render the photo / phone camera view from a viewpoint (sees reflection-only things)
HW.snapshot = (pos, look, fov = 50) => {
  S.rtCam.position.copy(pos); S.rtCam.fov = fov; S.rtCam.updateProjectionMatrix(); S.rtCam.lookAt(look);
  const was = S.phone.visible, wasP = S.photo.visible; S.phone.visible = false; S.photo.visible = false;
  renderer.setRenderTarget(S.rt); renderer.render(scene, S.rtCam); renderer.setRenderTarget(null); S.phone.visible = was; S.photo.visible = wasP;
};
// read the render target into a canvas (for the phone camera screen)
HW.rtCanvas = () => {
  if (!S.rtBuf) { S.rtBuf = new Uint8Array(512 * 1024 * 4); S.rtC = document.createElement("canvas"); S.rtC.width = 512; S.rtC.height = 1024; S.rtImg = S.rtC.getContext("2d").createImageData(512, 1024); }
  renderer.readRenderTargetPixels(S.rt, 0, 0, 512, 1024, S.rtBuf);
  const d = S.rtImg.data; for (let y = 0; y < 1024; y++) { const src = (1023 - y) * 512 * 4, dst = y * 512 * 4; d.set(S.rtBuf.subarray(src, src + 512 * 4), dst); }
  S.rtC.getContext("2d").putImageData(S.rtImg, 0, 0); return S.rtC;
};
HW.crack = (k) => {  // draw cracks spreading from the hit point, 0..1
  const g = S.crack.canvas.getContext("2d"); g.clearRect(0, 0, 256, 484); if (k <= 0) { S.crack.needsUpdate = true; return; }
  g.strokeStyle = "rgba(235,240,245,0.85)"; g.lineWidth = 1.6;
  for (let i = 0; i < 16; i++) { let x = 128, y = 220; const a = i / 16 * Math.PI * 2 + rnd(i) * 0.3; g.beginPath(); g.moveTo(x, y); const n = Math.floor(8 * k); for (let s = 0; s < n; s++) { x += Math.cos(a + (rnd(i, s) - 0.5) * 0.8) * 22; y += Math.sin(a + (rnd(i, s) - 0.5) * 0.8) * 22; g.lineTo(x, y); } g.stroke(); }
  for (let r = 1; r <= 3 * k; r++) { g.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2, rr = r * 34 + rnd(i, r) * 10; g.lineTo(128 + Math.cos(a) * rr, 220 + Math.sin(a) * rr); } g.stroke(); }
  S.crack.needsUpdate = true;
};
HW.blanket = (t, knockTimes) => {  // cloth sag + bulges when something knocks from inside
  const pa = S.blanket.geometry.attributes.position, b = S.blanketBase;
  let push = 0; for (const kt of knockTimes || []) { const d = t - kt; if (d > 0 && d < 0.35) push = Math.max(push, Math.sin(d / 0.35 * Math.PI)); }
  for (let i = 0; i < pa.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; const drape = Math.sin((x + 0.6) * 9 + y * 2) * 0.015 + (y < -0.8 ? (y + 0.8) * -0.08 : 0);
    const bump = push * 0.09 * Math.exp(-((x * x) / 0.03 + ((y - 0.15) * (y - 0.15)) / 0.04)); pa.array[i * 3 + 2] = drape + bump; }
  pa.needsUpdate = true; S.blanket.geometry.computeVertexNormals();
};
// film grain, color grade and glitch for the 2D layer
HW.post = (t, o = {}) => {
  if (!S.grain) { S.grain = []; for (let k = 0; k < 4; k++) { const c = document.createElement("canvas"); c.width = 270; c.height = 480; const g = c.getContext("2d"), im = g.createImageData(270, 480); for (let i = 0; i < im.data.length; i += 4) { const v = rnd(i, k) * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 34; } g.putImageData(im, 0, 0); S.grain.push(c); } }
  if (o.glitch > 0) { for (let i = 0; i < 8; i++) { const y = Math.floor(rnd(Math.floor(t * 30), i) * H), h = 20 + rnd(i, Math.floor(t * 30)) * 90, dx = (rnd(i + 3, Math.floor(t * 30)) - 0.5) * 140 * o.glitch; ctx.drawImage(out, 0, y, W, h, dx, y, W, h); } tint("#ff0030", 0.06 * o.glitch); }
  ctx.save(); ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = 0.25; ctx.fillStyle = o.grade || "#1a3a5a"; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.55; ctx.imageSmoothingEnabled = false; ctx.drawImage(S.grain[Math.floor(t * 24) % 4], 0, 0, W, H); ctx.restore();
  ctx.fillStyle = "rgba(0,0,0,0.25)"; for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 1);
};

// ---- the face of the thing in the mirror (used for jump scares and close-ups)
// draws onto any 2D context, centred at (cx, cy), face height h. k = how "open" the eyes and mouth are (0..1)
HW.drawScareFace = (g, cx, cy, h, k = 1, seed = 1) => {
  g.save(); g.translate(cx, cy);
  const w = h * 0.68;
  // head: pale, sickly, lit from below
  const skin = g.createRadialGradient(0, h * 0.18, h * 0.05, 0, 0, h * 0.62);
  skin.addColorStop(0, "#d9d4c8"); skin.addColorStop(0.55, "#9c978c"); skin.addColorStop(1, "#1d1c1a");
  g.fillStyle = skin; g.beginPath(); g.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); g.fill();
  // stringy black hair falling over the face
  g.strokeStyle = "rgba(5,5,6,0.95)"; g.lineCap = "round";
  for (let i = 0; i < 70; i++) {
    const x0 = (rnd(i, seed) - 0.5) * w * 1.15, len = h * (0.35 + rnd(i, seed + 1) * 0.65);
    g.lineWidth = 2 + rnd(i, seed + 2) * 5; g.beginPath(); g.moveTo(x0, -h * 0.52);
    g.bezierCurveTo(x0 + (rnd(i, 3) - 0.5) * 30, -h * 0.2, x0 * 1.1 + (rnd(i, 4) - 0.5) * 40, len * 0.4, x0 * (Math.abs(x0) > w * 0.22 ? 1.25 : 1.05), -h * 0.52 + len); g.stroke();
  }
  // veins
  g.strokeStyle = "rgba(60,30,60,0.35)"; g.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) { let x = (rnd(i, 9) - 0.5) * w * 0.8, y = (rnd(i, 10) - 0.2) * h * 0.6; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (rnd(i, s + 11) - 0.5) * 22; y += (rnd(i, s + 21) - 0.5) * 22; g.lineTo(x, y); } g.stroke(); }
  // hollow eye sockets with tiny white pupils
  for (const sx of [-1, 1]) {
    const ex = sx * w * 0.2, ey = -h * 0.06, er = h * (0.075 + 0.03 * k);
    const sock = g.createRadialGradient(ex, ey, er * 0.2, ex, ey, er * 1.9); sock.addColorStop(0, "#000"); sock.addColorStop(0.55, "#060405"); sock.addColorStop(1, "rgba(20,10,15,0)");
    g.fillStyle = sock; g.beginPath(); g.ellipse(ex, ey, er * 1.9, er * 1.6, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#000"; g.beginPath(); g.ellipse(ex, ey, er, er * (0.75 + 0.25 * k), 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f6f6f2"; g.shadowColor = "#fff"; g.shadowBlur = h * 0.02; g.beginPath(); g.arc(ex + sx * er * 0.15, ey, er * 0.16, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
  }
  // a smile that is far too wide, with too many teeth
  const mw = w * (0.3 + 0.18 * k), my = h * 0.22, mo = h * (0.03 + 0.09 * k);
  g.fillStyle = "#0b0405"; g.beginPath(); g.moveTo(-mw, my - h * 0.04); g.quadraticCurveTo(0, my + mo * 2.2, mw, my - h * 0.04); g.quadraticCurveTo(0, my + mo * 0.6, -mw, my - h * 0.04); g.fill();
  g.fillStyle = "#e6e0cc";
  for (let i = 0; i < 18; i++) { const u = i / 17, x = -mw * 0.92 + u * mw * 1.84, edge = (1 - Math.pow(2 * u - 1, 2)); const yTop = my - h * 0.04 + edge * mo * 0.62; g.beginPath(); g.moveTo(x - mw * 0.05, yTop); g.lineTo(x + mw * 0.05, yTop); g.lineTo(x, yTop + h * 0.035 * (0.6 + edge)); g.fill(); }
  // cracks at the corners of the mouth
  g.strokeStyle = "rgba(40,10,10,0.7)"; g.lineWidth = 2; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * mw, my - h * 0.04); g.lineTo(sx * (mw + w * 0.08), my - h * 0.09); g.lineTo(sx * (mw + w * 0.12), my - h * 0.07); g.stroke(); }
  g.restore();
};
// full-screen jump scare: a face rushing at the camera, k = 0..1 over the scare
HW.jumpScare = (k, seed = 1) => {
  if (k <= 0 || k >= 1) return;
  const zoom = 0.75 + 0.55 * Math.pow(k, 0.5), shake = (1 - k) * 26;
  ctx.fillStyle = `rgba(0,0,0,${0.85})`; ctx.fillRect(0, 0, W, H);
  HW.drawScareFace(ctx, W / 2 + Math.sin(k * 90) * shake, H * 0.46 + Math.cos(k * 77) * shake, H * 0.62 * zoom, 1, seed);
  tint("#ff0010", 0.12 * (1 - k)); if (k < 0.08) tint("#ffffff", 0.6);
};
// texture of the face for the figure's head
HW.faceTexture = (seed = 1) => HW.canvasTex(512, 640, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, 512, 640); HW.drawScareFace(g, 256, 330, 560, 0.7, seed); });

// the phone shows its front camera live (render target) with a recording overlay
HW.cameraScreen = (on, sec = 0) => {
  S.screen.material = on ? S.screenCamM : S.screenAppM; S.camUIM.visible = on; if (!on) return;
  const key = "rec" + sec; if (S.camKey === key) return; S.camKey = key;
  const g = S.camUI.canvas.getContext("2d"), W2 = 540, H2 = 1120; g.clearRect(0, 0, W2, H2);
  g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(0, 0, W2, 110); g.fillRect(0, H2 - 200, W2, 200);
  g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(60, 56, 12, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "600 30px DejaVu Sans"; g.fillText("REC 00:0" + sec, 84, 66);
  g.strokeStyle = "#fff"; g.lineWidth = 8; g.beginPath(); g.arc(W2 / 2, H2 - 100, 52, 0, 7); g.stroke(); g.fillStyle = "#ff2a2a"; g.beginPath(); g.arc(W2 / 2, H2 - 100, 40, 0, 7); g.fill();
  S.camUI.needsUpdate = true;
};

// ---- CCTV / found footage ------------------------------------------------
// a little brother asleep, a closet, the tall lady, and fixed security cameras in the room
HW.cctvBuild = () => {
  HW.build();
  S.box.visible = false; renderer.toneMappingExposure = 2.4;
  S.kid = HW.person({ shirt: "#5a6a8a", pants: "#3a4a6a" }); S.kid.g.scale.setScalar(0.62); S.kid.g.rotation.y = Math.PI; S.kid.g.position.set(1.0, 0.62, -1.55); S.kid.pose("bed", 0);
  const wood = new THREE.MeshStandardMaterial({ color: "#3a2a1e", roughness: 0.7 });
  S.closet = new THREE.Group(); scene.add(S.closet); S.closet.position.set(1.72, 0, 0.9);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.55, 2.1, 1.1), wood); body.position.y = 1.05; body.castShadow = body.receiveShadow = true; S.closet.add(body);
  S.closetDoor = new THREE.Group(); S.closetDoor.position.set(-0.28, 0, -0.55); S.closet.add(S.closetDoor);
  const cd = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.0, 0.54), wood); cd.position.set(0, 1.05, 0.27); S.closetDoor.add(cd);
  S.lady = HW.figure(); S.lady.g.visible = false;
  S.ladyFace = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.33), new THREE.MeshBasicMaterial({ map: HW.faceTexture(33) })); S.ladyFace.position.set(0, 2.28, -0.118); S.ladyFace.rotation.y = Math.PI; S.lady.g.add(S.ladyFace);
  // long hair hanging down her back and sides
  const hairM = new THREE.MeshStandardMaterial({ color: "#020202", roughness: 1 });
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.02), hairM); h2.position.set(Math.sin(a) * 0.13, 1.95, Math.cos(a) * 0.1 + 0.02); h2.rotation.y = a; S.lady.g.add(h2); }
  // the infrared light every cheap security camera has
  S.ir = new THREE.PointLight("#ffffff", 0, 9, 1.4); scene.add(S.ir);
};
// fixed camera positions
HW.CAMS = {
  bed:    { pos: V(-1.8, 2.42, 2.25), look: V(0.8, 0.5, -1.2), fov: 78 },
  door:   { pos: V(1.85, 2.42, -2.3), look: V(-0.9, 1.0, 1.9), fov: 78 },
  closet: { pos: V(-1.8, 2.42, -2.3), look: V(1.2, 0.8, 0.6), fov: 74 },
  hall:   { pos: V(-1.25, 2.3, 5.4), look: V(-1.2, 0.8, 2.6), fov: 70 },
};
// the security camera look on the 2D layer: timestamp, camera name, REC, motion box
HW.cctvOverlay = (t, cam, clock, o = {}) => {
  ctx.save(); ctx.font = "700 44px DejaVu Sans Mono"; ctx.fillStyle = "#f2f2f2"; ctx.shadowColor = "#000"; ctx.shadowBlur = 6;
  ctx.fillText(cam, 60, 330); ctx.textAlign = "right"; ctx.fillText(clock, W - 60, 330);
  ctx.textAlign = "left"; if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = "#ff2020"; ctx.beginPath(); ctx.arc(76, 392, 14, 0, 7); ctx.fill(); ctx.fillStyle = "#f2f2f2"; ctx.fillText("REC", 104, 408); }
  ctx.font = "600 30px DejaVu Sans Mono"; ctx.fillText("IR ON", 60, H - 470);
  if (o.motion) { ctx.strokeStyle = "#ff3030"; ctx.lineWidth = 6; const [x, y, w, h] = o.motion; ctx.strokeRect(x, y, w, h); ctx.fillStyle = "#ff3030"; ctx.font = "700 32px DejaVu Sans Mono"; ctx.fillText("MOTION", x, y - 14); }
  ctx.restore();
  // corner brackets
  ctx.strokeStyle = "rgba(255,255,255,0.7)"; ctx.lineWidth = 5; const m = 40, L = 90;
  for (const [x, y, dx, dy] of [[m, 260, 1, 1], [W - m, 260, -1, 1], [m, H - 400, 1, -1], [W - m, H - 400, -1, -1]]) { ctx.beginPath(); ctx.moveTo(x, y + dy * L); ctx.lineTo(x, y); ctx.lineTo(x + dx * L, y); ctx.stroke(); }
};
HW.clock = (base, t) => { const s = Math.floor(base + t); const hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60; return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")} AM`; };

// ---- screenlife: a full-screen phone UI drawn on the 2D layer -----------------
// msgs: [{ from: "them" | "me", text, at, img }] (img: a canvas). Shows the ones whose time has come.
HW.drawChat = (t, msgs, o = {}) => {
  const top = 0, P = 60;
  ctx.fillStyle = "#0b0b0e"; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#17171c"; ctx.fillRect(0, 0, W, 400);
  ctx.fillStyle = "#f2f2f2"; ctx.font = "600 40px DejaVu Sans"; ctx.fillText("3:03", P, 300 - 160);
  ctx.textAlign = "center"; ctx.fillStyle = "#3a3a44"; ctx.beginPath(); ctx.arc(W / 2, 290, 46, 0, 7); ctx.fill();
  ctx.fillStyle = "#9a9aa8"; ctx.font = "700 46px DejaVu Sans"; ctx.fillText("?", W / 2, 306);
  ctx.fillStyle = "#f2f2f2"; ctx.font = "600 40px DejaVu Sans"; ctx.fillText(o.header || "Unknown", W / 2, 378); ctx.textAlign = "left";
  // bubbles from the bottom up
  const shown = msgs.filter(m => t >= m.at); let y = H - 520 - (o.typing ? 130 : 0);
  ctx.font = "500 56px DejaVu Sans";
  const wrap = (txt, maxW) => { const words = txt.split(" "), lines = []; let cur = ""; for (const w of words) { const test = cur ? cur + " " + w : w; if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test; } lines.push(cur); return lines; };
  for (let i = shown.length - 1; i >= 0 && y > 700; i--) {
    const m = shown[i], age = t - m.at, pop = Math.min(1, age / 0.18), me = m.from === "me";
    let bw, bh, lines = [];
    if (m.img) { bw = 520; bh = 700; } else { lines = wrap(m.text, 760); bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 80; bh = lines.length * 72 + 52; }
    const x = me ? W - P - bw : P; y -= bh;
    ctx.save(); ctx.translate(x + (me ? bw : 0), y + bh); ctx.scale(0.6 + 0.4 * pop, 0.6 + 0.4 * pop); ctx.translate(-(x + (me ? bw : 0)), -(y + bh)); ctx.globalAlpha = pop;
    ctx.fillStyle = me ? "#2f7bf6" : "#2a2a31"; ctx.beginPath(); ctx.roundRect(x, y, bw, bh, 40); ctx.fill();
    if (m.img) { ctx.drawImage(m.img, x + 14, y + 14, bw - 28, bh - 28); }
    else { ctx.fillStyle = "#f6f6f6"; lines.forEach((l, k) => ctx.fillText(l, x + 40, y + 76 + k * 72)); }
    ctx.restore(); y -= 26;
    if (i === shown.length - 1 && m.read) { ctx.fillStyle = "#7a7a88"; ctx.font = "400 30px DejaVu Sans"; ctx.fillText("Read 3:03 AM", W - P - 210, y + bh + 70); ctx.font = "500 56px DejaVu Sans"; }
  }
  if (o.typing) { const x = P, yy = H - 640; ctx.fillStyle = "#2a2a31"; ctx.beginPath(); ctx.roundRect(x, yy, 170, 100, 50); ctx.fill(); for (let k = 0; k < 3; k++) { ctx.fillStyle = `rgba(200,200,210,${0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - k * 0.8))})`; ctx.beginPath(); ctx.arc(x + 48 + k * 37, yy + 50, 13, 0, 7); ctx.fill(); } }
  if (o.banner) { ctx.fillStyle = "rgba(200,30,40,0.95)"; ctx.beginPath(); ctx.roundRect(P, 560, W - 2 * P, 110, 30); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "700 44px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText(o.banner, W / 2, 630); ctx.textAlign = "left"; }
  // the text box
  ctx.fillStyle = "#17171c"; ctx.fillRect(0, H - 470, W, 470); ctx.fillStyle = "#24242b"; ctx.beginPath(); ctx.roundRect(P, H - 440, W - 2 * P - 120, 96, 48); ctx.fill();
  ctx.fillStyle = "#6c6c78"; ctx.font = "400 40px DejaVu Sans"; ctx.fillText("Text message", P + 40, H - 378); ctx.fillStyle = "#2f7bf6"; ctx.beginPath(); ctx.arc(W - P - 48, H - 392, 44, 0, 7); ctx.fill();
};
HW.drawCall = (t, o = {}) => {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1a1420"); g.addColorStop(1, "#050507"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.textAlign = "center"; ctx.fillStyle = "#3a3a44"; ctx.beginPath(); ctx.arc(W / 2, 640, 130, 0, 7); ctx.fill(); ctx.fillStyle = "#9a9aa8"; ctx.font = "700 130px DejaVu Sans"; ctx.fillText("?", W / 2, 685);
  ctx.fillStyle = "#f2f2f2"; ctx.font = "600 72px DejaVu Sans"; ctx.fillText(o.name || "Unknown", W / 2, 900);
  ctx.fillStyle = "#a0a0b0"; ctx.font = "400 44px DejaVu Sans"; ctx.fillText(o.connected ? "00:0" + Math.floor(o.sec || 0) : "incoming call…", W / 2, 975);
  if (!o.connected) { const pulse = 1 + 0.08 * Math.sin(t * 8); for (const [x, c] of [[W * 0.28, "#e5484d"], [W * 0.72, "#30a46c"]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, H - 640, 95 * (c === "#30a46c" ? pulse : 1), 0, 7); ctx.fill(); } }
  else { ctx.fillStyle = "#e5484d"; ctx.beginPath(); ctx.arc(W / 2, H - 640, 95, 0, 7); ctx.fill(); }
  ctx.textAlign = "left";
};
HW.drawContact = (t, o = {}) => {
  ctx.fillStyle = "#0b0b0e"; ctx.fillRect(0, 0, W, H); ctx.textAlign = "center";
  ctx.fillStyle = "#3a5a8a"; ctx.beginPath(); ctx.arc(W / 2, 600, 150, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "700 130px DejaVu Sans"; ctx.fillText(o.initial || "M", W / 2, 645);
  const reveal = o.reveal == null ? 1 : o.reveal;
  ctx.fillStyle = "#f2f2f2"; ctx.font = "700 92px DejaVu Sans"; ctx.globalAlpha = reveal; ctx.fillText(o.name || "Me", W / 2, 880); ctx.globalAlpha = 1;
  ctx.fillStyle = "#9a9aa8"; ctx.font = "400 46px DejaVu Sans"; ctx.fillText("mobile", W / 2, 960); ctx.fillText(o.number || "My Number", W / 2, 1030);
  ctx.textAlign = "left";
};

// ---- "Emergency Alert" world: bedroom + CRT TV, the front door peephole, the empty street, the kitchen ----------
HW.eas = (g, w, h, t, lines, o = {}) => {   // draws an emergency broadcast screen onto any 2D context
  if (o.bars) { const cols = ["#c0c0c0", "#c0c000", "#00c0c0", "#00c000", "#c000c0", "#c00000", "#0000c0"]; cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * w / 7, 0, w / 7 + 1, h * 0.75); }); g.fillStyle = "#111"; g.fillRect(0, h * 0.75, w, h * 0.25); return; }
  g.fillStyle = o.red ? "#5a0006" : "#00125a"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#c8001a"; g.fillRect(0, h * 0.08, w, h * 0.13);
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = `900 ${Math.round(Math.min(h * 0.075, w * 0.06))}px "DejaVu Sans", sans-serif`;
  g.fillText("EMERGENCY ALERT SYSTEM", w / 2, h * 0.145);
  g.font = `800 ${Math.round(Math.min(h * 0.07, w * 0.075))}px "DejaVu Sans", sans-serif`;
  lines.forEach((l, i) => g.fillText(l, w / 2, h * (0.34 + i * 0.1)));
  // the crawl along the bottom
  g.fillStyle = "#000"; g.fillRect(0, h * 0.84, w, h * 0.1); g.fillStyle = "#ffd21f"; g.textAlign = "left"; g.font = `700 ${Math.round(h * 0.055)}px "DejaVu Sans Mono", monospace`;
  const crawl = o.crawl || "STAY INDOORS ... LOCK ALL DOORS ... DO NOT OPEN YOUR DOOR FOR ANYONE ... THIS IS NOT A TEST ... ";
  const x = w - ((t * w * 0.35) % (g.measureText(crawl).width + w)); g.fillText(crawl, x, h * 0.89);
  g.textAlign = "left";
};
HW.alertBuild = () => {
  HW.build();
  S.box.visible = false; S.mirror.visible = false;
  // a CRT TV on the desk, facing into the room
  const tv = new THREE.Group(); tv.position.set(-1.62, 0.78, -0.55); tv.rotation.y = Math.PI / 2; scene.add(tv);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.5, 0.48), new THREE.MeshStandardMaterial({ color: "#2a2a2c", roughness: 0.6 })); body.position.y = 0.25; body.castShadow = true; tv.add(body);
  S.tvTex = HW.canvasTex(512, 384, () => {}); S.tvScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.375), new THREE.MeshBasicMaterial({ map: S.tvTex, toneMapped: false })); S.tvScreen.position.set(0, 0.26, 0.241); tv.add(S.tvScreen);
  S.tvLight = new THREE.PointLight("#5a7aff", 0, 5, 1.5); S.tvLight.position.set(-1.0, 1.1, -0.55); scene.add(S.tvLight);
  // mom, out in the hallway
  S.mom = HW.person({ shirt: "#7a2026", pants: "#2a2a30", skin: "#d6b49a" }); S.mom.g.position.set(-1.2, 0, 3.75); S.mom.g.rotation.y = 0;
  const hairM = new THREE.MeshStandardMaterial({ color: "#2a1a10", roughness: 1 });
  for (let i = 0; i < 7; i++) { const a = -1.4 + i * 0.45; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.03), hairM); h2.position.set(Math.sin(a) * 0.12, -0.12, Math.cos(a) * 0.1 + 0.03); h2.rotation.y = a; S.mom.head.add(h2); }
  S.momLight = new THREE.PointLight("#ffd9b0", 0, 3.5, 1.6); S.momLight.position.set(-1.2, 2.1, 3.0); scene.add(S.momLight);
  // the street outside (its own set, far away): houses with every door open
  S.street = new THREE.Group(); S.street.position.set(60, 0, 0); scene.add(S.street); S.street.visible = false;
  const road = new THREE.Mesh(new THREE.PlaneGeometry(10, 60), new THREE.MeshStandardMaterial({ color: "#1c1c20", roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, -10); S.street.add(road);
  for (const side of [-1, 1]) for (let i = 0; i < 5; i++) {
    const hx = side * 9, hz = 4 - i * 9; const house = new THREE.Group(); house.position.set(hx, 0, hz); house.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2; S.street.add(house);
    const walls = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 5), new THREE.MeshStandardMaterial({ color: ["#5a5048", "#4a5058", "#585048"][i % 3], roughness: 0.9 })); walls.position.y = 1.6; house.add(walls);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.8, 4), new THREE.MeshStandardMaterial({ color: "#2a2020" })); roof.rotation.y = Math.PI / 4; roof.position.y = 4.1; house.add(roof);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.1), new THREE.MeshBasicMaterial({ color: "#000000" })); door.position.set(0, 1.05, 2.51); house.add(door);
    const lit = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ color: "#ffd27a" })); lit.position.set(1.8, 2.0, 2.51); house.add(lit);
  }
  for (let i = 0; i < 3; i++) { const l = new THREE.PointLight("#ffb46a", 3, 16, 1.6); l.position.set(i % 2 ? 4 : -4, 5, -i * 12); S.street.add(l); }
  // the kitchen (its own set)
  S.kitchen = new THREE.Group(); S.kitchen.position.set(80, 0, 0); scene.add(S.kitchen); S.kitchen.visible = false;
  const kf = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: "#6a6660" })); kf.rotation.x = -Math.PI / 2; S.kitchen.add(kf);
  const kw = new THREE.Mesh(new THREE.PlaneGeometry(8, 2.6), new THREE.MeshStandardMaterial({ color: "#8a8270" })); kw.position.set(0, 1.3, -2); S.kitchen.add(kw);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.6), new THREE.MeshStandardMaterial({ color: "#c8c0b0" })); c.position.set(-2.5 + i * 0.95, 0.45, -1.7); S.kitchen.add(c); }
  const fridge = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.9, 0.7), new THREE.MeshStandardMaterial({ color: "#dcdcdc", metalness: 0.3 })); fridge.position.set(2.2, 0.95, -1.65); S.kitchen.add(fridge);
  S.kitchenLight = new THREE.PointLight("#bcd0ff", 0, 7, 1.5); S.kitchenLight.position.set(80, 2.4, 0.5); scene.add(S.kitchenLight);
};
// the peephole: a round fisheye window into the hallway
HW.peephole = () => {
  ctx.save(); ctx.globalCompositeOperation = "destination-in"; const g = ctx.createRadialGradient(W / 2, H * 0.45, W * 0.3, W / 2, H * 0.45, W * 0.44); g.addColorStop(0, "rgba(0,0,0,1)"); g.addColorStop(1, "rgba(0,0,0,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = "destination-over"; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H); ctx.restore();
};
// ---- "Only on Camera": full-screen phone camera UI (the 3D view is the phone's view), gallery grid -----------------
HW.camUI = (t, o = {}) => {
  ctx.save(); ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(0, 0, W, 270); ctx.fillRect(0, H - 430, W, 430);
  ctx.fillStyle = "#fff"; ctx.font = "600 40px DejaVu Sans"; ctx.textAlign = "center";
  ["VIDEO", "PHOTO", "SELFIE"].forEach((m, i) => { ctx.fillStyle = m === (o.mode || "PHOTO") ? "#ffd23f" : "#cfcfcf"; ctx.fillText(m, W / 2 + (i - 1) * 230, H - 330); });
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(W / 2, H - 190, 78, 0, 7); ctx.stroke();
  ctx.fillStyle = o.mode === "VIDEO" ? "#ff3030" : "#fff"; ctx.beginPath(); ctx.arc(W / 2, H - 190, o.press ? 52 : 62, 0, 7); ctx.fill();
  ctx.fillStyle = "#3a3a3a"; ctx.beginPath(); ctx.roundRect(110, H - 240, 100, 100, 18); ctx.fill();
  if (o.flash) { ctx.fillStyle = "#ffd23f"; ctx.font = "700 44px DejaVu Sans"; ctx.fillText("\u26A1", 120, 250); }
  if (o.mode === "VIDEO") { ctx.fillStyle = "#ff3030"; ctx.beginPath(); ctx.arc(W / 2 - 110, 236, 14, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; ctx.font = "700 40px DejaVu Sans Mono"; ctx.fillText("00:0" + Math.floor(o.sec || 0) % 10 + ":" + String(Math.floor((o.sec || 0) * 30) % 30).padStart(2, "0"), W / 2 + 30, 250); }
  // focus square
  if (o.focus) { const [x, y] = o.focus; ctx.strokeStyle = "#ffd23f"; ctx.lineWidth = 5; ctx.strokeRect(x - 90, y - 90, 180, 180); }
  ctx.restore();
};
HW.gallery = (t, k, o = {}) => {
  ctx.fillStyle = "#0b0b0e"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#fff"; ctx.font = "800 56px DejaVu Sans"; ctx.textAlign = "left"; ctx.fillText("Recents", 50, 330);
  ctx.fillStyle = "#9a9aa8"; ctx.font = "500 38px DejaVu Sans"; ctx.fillText((o.count || 200) + " new photos  \u2022  3:00 \u2013 5:41 AM", 50, 390);
  const n = Math.floor(clamp(k, 0, 1) * 24), cell = (W - 40) / 4;
  for (let i = 0; i < n; i++) {
    const x = 20 + (i % 4) * cell, y = 440 + Math.floor(i / 4) * cell;
    ctx.fillStyle = `rgb(${14 + rnd(i) * 10},${16 + rnd(i, 2) * 10},${24 + rnd(i, 3) * 14})`; ctx.fillRect(x + 4, y + 4, cell - 8, cell - 8);
    ctx.fillStyle = "#26324a"; ctx.fillRect(x + 20, y + cell * 0.55, cell - 40, cell * 0.25);   // the bed from above
    ctx.fillStyle = "#c9a68a"; ctx.beginPath(); ctx.arc(x + cell * 0.32, y + cell * 0.62, 12, 0, 7); ctx.fill();
    if (i === n - 1 && o.video) { ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(x + 4, y + 4, cell - 8, cell - 8); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(x + cell * 0.4, y + cell * 0.32); ctx.lineTo(x + cell * 0.66, y + cell * 0.5); ctx.lineTo(x + cell * 0.4, y + cell * 0.68); ctx.fill(); if (o.hi) { ctx.strokeStyle = "#ff3030"; ctx.lineWidth = 8; ctx.strokeRect(x, y, cell, cell); } }
  }
};

// ---- 3D monster head (procedural): stretched skull-like face, deep eye sockets with pinpoint glowing pupils,
// a too-wide mouth with jagged teeth, sunken cheeks, veined pale skin, wet sheen. Used for the 3D jump scares.
HW.head3d = (seed = 1) => {
  const g = new THREE.Group();
  const skin = HW.canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = "#c4c2b8"; c.fillRect(0, 0, w, h);
    for (let k = 0; k < 60; k++) { const rg = c.createRadialGradient(rnd(k, seed) * w, rnd(k, seed + 1) * h, 2, rnd(k, seed) * w, rnd(k, seed + 1) * h, 20 + rnd(k, 3) * 60); rg.addColorStop(0, `rgba(${80 + rnd(k, 4) * 40},${70 + rnd(k, 5) * 30},${60},0.35)`); rg.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = rg; c.fillRect(0, 0, w, h); }
    c.strokeStyle = "rgba(60,30,50,0.55)"; c.lineWidth = 2;   // veins
    for (let v = 0; v < 26; v++) { let x = rnd(v, seed + 7) * w, y = rnd(v, seed + 8) * h; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 14; s++) { x += (rnd(v, s) - 0.5) * 30; y += (rnd(s, v) - 0.3) * 26; c.lineTo(x, y); } c.stroke(); }
    c.strokeStyle = "rgba(30,15,15,0.6)"; c.lineWidth = 1.5;   // cracks
    for (let v = 0; v < 14; v++) { let x = rnd(v, seed + 9) * w, y = rnd(v, seed + 10) * h; c.beginPath(); c.moveTo(x, y); for (let s = 0; s < 6; s++) { x += (rnd(v + 3, s) - 0.5) * 50; y += (rnd(s + 5, v) - 0.5) * 50; c.lineTo(x, y); } c.stroke(); }
  });
  const geo = new THREE.SphereGeometry(1, 128, 128), p = geo.attributes.position, col = [];
  const dent = (x, y, z, cx, cy, cz, r) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2 + (z - cz) ** 2) / (r * r));
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    y *= 1.38; if (y < -0.2) { x *= 1 + (y + 0.2) * 0.42; z *= 1 + (y + 0.2) * 0.12; }   // long face, narrow jaw
    if (y > 0.5) { x *= 1 + (y - 0.5) * 0.08; }
    let d = 0, dark = 0;
    for (const sx of [-1, 1]) {
      const e = dent(x, y, z, sx * 0.36, sx > 0 ? 0.24 : 0.3, 0.88, sx > 0 ? 0.24 : 0.31); d += 0.36 * e; dark = Math.max(dark, Math.min(1, e * 1.6));           // deep eye sockets
      d += 0.13 * dent(x, y, z, sx * 0.55, -0.25, 0.72, 0.28);                                              // sunken cheeks
      d -= 0.06 * dent(x, y, z, sx * 0.52, 0.02, 0.8, 0.16);                                                // cheekbones
    }
    d -= 0.07 * dent(x, y, z, 0, 0.62, 0.84, 0.35);                                                         // brow ridge
    d += 0.05 * dent(x, y, z, 0, 0.0, 1.0, 0.1);                                                           // missing nose (two slits)
    // the mouth: a too-wide curved gash
    const my = -0.5 + 0.22 * x * x, inMouth = Math.abs(x) < 0.68 && z > 0.3 ? Math.exp(-((y - my + 0.02) ** 2) / 0.055) * Math.max(0, 1 - Math.abs(x) / 0.7) : 0;
    d += 0.36 * inMouth; dark = Math.max(dark, Math.min(1, inMouth * 1.8));
    const len = Math.sqrt(x * x + y * y + z * z), k = 1 - d;
    p.setXYZ(i, x * k, y * k, z * k);
    const sh = 1 - Math.min(1, dark) * 0.985; col.push(sh, sh * 0.97, sh * 0.95);
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const head = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: skin, vertexColors: true, roughness: 0.42, metalness: 0.05 })); g.add(head);
  // nostril slits
  for (const sx of [-1, 1]) { const n = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.08, 4, 8), new THREE.MeshBasicMaterial({ color: "#050202" })); n.position.set(sx * 0.05, -0.02, 0.93); n.rotation.z = sx * 0.25; g.add(n); }
  // eyes: dark sockets with tiny glowing pupils deep inside
  g.eyes = [];
  for (const sx of [-1, 1]) {
    const eyeT = HW.canvasTex(128, 64, (c) => { c.fillStyle = "#e6dcb0"; c.fillRect(0, 0, 128, 64); c.strokeStyle = "rgba(170,20,20,0.8)"; c.lineWidth = 1.5; for (let v = 0; v < 18; v++) { let x = rnd(v, 31) * 128, y = rnd(v, 32) * 64; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 5; q++) { x += (rnd(v, q) - 0.5) * 20; y += (rnd(q, v) - 0.5) * 14; c.lineTo(x, y); } c.stroke(); } });
    const ey = sx > 0 ? 0.255 : 0.32, br = sx > 0 ? 0.068 : 0.082;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(br, 24, 16), new THREE.MeshBasicMaterial({ map: eyeT })); ball.position.set(sx * 0.36, ey, 0.6); g.add(ball);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 8), new THREE.MeshBasicMaterial({ color: "#000" })); pupil.position.set(sx * 0.36 - sx * 0.01, ey, 0.6 + br - 0.002); g.add(pupil);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 6), new THREE.MeshBasicMaterial({ color: "#fff" })); glint.position.set(sx * 0.36 - 0.018, ey + 0.014, 0.6 + br + 0.004); g.add(glint);
    g.eyes.push(ball);
  }
  // teeth: jagged, uneven, yellowed, along the mouth curve (upper and lower rows)
  const toothM = new THREE.MeshStandardMaterial({ color: "#d9cfa8", roughness: 0.35 });
  for (let i = 0; i < 30; i++) {
    const x = -0.6 + (i % 15) * 0.086 + (rnd(i, seed) - 0.5) * 0.02, upper = i < 15, my = -0.5 + 0.22 * x * x;
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.022 + rnd(i, 2) * 0.012, 0.09 + rnd(i, 3) * 0.08, 6), toothM);
    const zz = Math.sqrt(Math.max(0.05, 1 - x * x * 0.9 - my * my * 0.45)) * 0.86;
    t.position.set(x, my + (upper ? 0.11 : -0.07), zz); t.rotation.z = upper ? Math.PI : 0; t.rotation.x = upper ? -0.2 : 0.2; g.add(t);
  }
  // inside of the mouth (dark, wet)
  const throat = new THREE.Mesh(new THREE.SphereGeometry(0.5, 24, 16), new THREE.MeshBasicMaterial({ color: "#120404" })); throat.scale.set(1.2, 0.5, 0.5); throat.position.set(0, -0.5, 0.42); g.add(throat);
  // long wet hair falling from the top and back
  const hairM = new THREE.MeshStandardMaterial({ color: "#050505", roughness: 0.3 });
  for (let i = 0; i < 70; i++) { const a = -2.2 + rnd(i, 21) * 4.4, r = 0.95, len = 1.4 + rnd(i, 22) * 1.2; const h = new THREE.Mesh(new THREE.BoxGeometry(0.03, len, 0.02), hairM); const zz = Math.cos(a) * r; if (zz > 0.55 && Math.abs(Math.sin(a)) < 0.55) continue; h.position.set(Math.sin(a) * r, 0.9 - len / 2, zz - 0.05); h.rotation.set((rnd(i, 23) - 0.5) * 0.2, a, (rnd(i, 24) - 0.5) * 0.15); g.add(h); }
  return g;
};
// a 3D jump scare: the head lunges at the camera in its own little scene, drawn over the frame (k 0..1)
HW.jumpScare3d = (k, seed = 1) => {
  if (k <= 0 || k >= 1) return false;
  if (!HW._scare) {
    const sc = new THREE.Scene(); sc.background = new THREE.Color("#030202"); sc.fog = new THREE.Fog("#030202", 2.5, 7);
    const head = HW.head3d(seed); sc.add(head);
    const under = new THREE.PointLight("#9a1a10", 3, 6, 1.5); under.position.set(0, -1.8, 1.2); sc.add(under);
    const rim = new THREE.PointLight("#9ac0ff", 8, 6, 1.5); rim.position.set(-1.8, 1.2, -0.4); sc.add(rim);
    const key = new THREE.PointLight("#dfe8f0", 5, 7, 1.5); key.position.set(1.4, 1.6, 1.8); sc.add(key);
    sc.add(new THREE.AmbientLight("#101418", 0.3));
    const cam = new THREE.PerspectiveCamera(45, W / H, 0.05, 20);
    HW._scare = { sc, head, cam };
  }
  const s = HW._scare, lunge = 1 - Math.pow(1 - Math.min(1, k / 0.35), 3);
  const shake = (1 - k) * 0.06;
  s.head.position.set(Math.sin(k * 97) * shake, Math.cos(k * 83) * shake, lerp(-5, -0.55, lunge) + Math.max(0, k - 0.35) * 0.4);
  s.head.rotation.set(-0.08 + Math.sin(k * 40) * 0.05, Math.sin(k * 23) * 0.12, Math.sin(k * 61) * 0.08 * (1 - k) + 0.12);
  s.head.eyes.forEach(e => e.scale.setScalar(0.9 + 0.2 * Math.sin(k * 120)));
  s.cam.position.set(0, 0.05, 2.6); s.cam.lookAt(0, 0.05, 0); s.cam.aspect = W / H; s.cam.updateProjectionMatrix();
  const was = renderer.toneMappingExposure; renderer.toneMappingExposure = 1.25;
  renderer.render(s.sc, s.cam); renderer.toneMappingExposure = was;
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
  // chromatic split + flashes
  ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = 0.35 * (1 - k); ctx.drawImage(renderer.domElement, 12, 0, W, H); ctx.restore();
  tint("#ff0010", 0.18 * (1 - k)); if (k < 0.06) tint("#ffffff", 0.7);
  return true;
};
// all jump scares now use the 3D head (the old painted face stays as the fallback)
HW.jumpScare2d = HW.jumpScare;
HW.jumpScare = (k, seed = 1) => { if (k <= 0 || k >= 1) return; if (!HW.jumpScare3d(k, seed)) HW.jumpScare2d(k, seed); };
