// "Lost" world (LOST AND FOUND): a bright school hallway with the box, the front desk, and the bus stop outside.
"use strict";
const LF = { OUT: 100, OFF: 50 };
const lfPlane = (w, h, m, x, y, z, rx = 0, ry = 0, p = scene) => { const o = K2.add(new THREE.PlaneGeometry(w, h), m, x, y, z, p); o.rotation.set(rx, ry, 0); o.castShadow = false; return o; };
LF.init = () => {
  K2.init(); camera.near = 0.02; setSky("#4a9be8", "#cfe8f7", 30, 140);
  Object.assign(S.sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); S.sun.shadow.camera.updateProjectionMatrix();
};
LF.hall = () => {
  const floor = K2.tex(512, 512, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const v = (x + y) % 2; g.fillStyle = v ? "#e9e1cf" : "#a9c3c0"; g.fillRect(x * 128, y * 128, 128, 128); g.strokeStyle = "rgba(70,70,60,.35)"; g.lineWidth = 2; g.strokeRect(x * 128, y * 128, 128, 128); } for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(70,60,50,${kr(i, 4) * 0.12})`; g.fillRect(kr(i) * 512, kr(i, 2) * 512, 3 + kr(i, 5) * 16, 1.5); } }, [2.4, 16]);
  const wall = K2.cloth("#f3e6c4", "speck", 6, { bumpScale: 0.002, roughness: 0.95 }), dado = K2.cloth("#4f9aa0", "speck", 6, { bumpScale: 0.002, roughness: 0.6 });
  lfPlane(3.6, 24, K2.mat("#fff", { map: floor, roughness: 0.28 }), 0, 0, -8, -Math.PI / 2);
  lfPlane(3.6, 24, K2.mat("#f7f5ee"), 0, 3, -8, Math.PI / 2);
  for (const s of [-1, 1]) { lfPlane(24, 1.9, wall, 1.8 * s, 2.05, -8, 0, -s * Math.PI / 2); lfPlane(24, 1.1, dado, 1.795 * s, 0.55, -8, 0, -s * Math.PI / 2); const r = K2.add(K2.rbox(0.03, 0.06, 24, 0.01), K2.cloth("#a8713f", "wood", 2), 1.79 * s, 1.1, -8); r.castShadow = false; K2.add(K2.rbox(0.03, 0.1, 24, 0.01), K2.mat("#2f5f66"), 1.79 * s, 0.05, -8).castShadow = false; }
  lfPlane(3.6, 3, wall, 0, 1.5, -20); lfPlane(3.6, 3, wall, 0, 1.5, 4, 0, Math.PI);
  const g = K2.mat("#ffffff", { emissive: "#dff2ff", emissiveIntensity: 1.1 }), fr = K2.mat("#7b4a2a");
  for (const x of [-0.62, 0.62]) { K2.add(K2.rbox(1.16, 2.3, 0.06), fr, x, 1.15, -19.95); lfPlane(0.8, 1.2, g, x, 1.45, -19.9); }
  for (let i = 0; i < 6; i++) { const l = lfPlane(0.5, 1.6, new THREE.MeshBasicMaterial({ color: "#fffdf4", toneMapped: false }), 0, 2.985, 2 - i * 4, Math.PI / 2); l.receiveShadow = false; }
  // lockers (right side) and doors + posters (left side)
  const cols = ["#e0603c", "#e88b3a", "#d94f55"];
  for (let i = 0; i < 26; i++) { const z = -2.2 - i * 0.42, m = K2.mat(cols[i % 3], { roughness: 0.4, metalness: 0.15 }); K2.add(K2.rbox(0.36, 1.82, 0.4, 0.012), m, 1.62, 0.95, z); for (let k = 0; k < 4; k++) K2.add(new THREE.BoxGeometry(0.006, 0.012, 0.2), K2.mat("#4a1d16"), 1.437, 1.6 - k * 0.04, z).castShadow = false; K2.add(K2.rbox(0.03, 0.1, 0.025, 0.008), K2.mat("#ddd", { metalness: 0.8, roughness: 0.25 }), 1.43, 1.05, z + 0.13); }
  for (const z of [-5.5, -10.5]) { K2.add(K2.rbox(0.05, 2.15, 1.05, 0.02), K2.cloth("#b9783f", "wood", 2), -1.78, 1.07, z); lfPlane(0.5, 0.7, g, -1.75, 1.5, z, 0, Math.PI / 2); K2.add(new THREE.SphereGeometry(0.035, 16, 12), K2.mat("#e0b860", { metalness: 0.9, roughness: 0.2 }), -1.72, 1.02, z + 0.4); }
  const post = (z, y, c, draw) => lfPlane(0.5, 0.66, K2.mat("#fff", { map: K2.tex(256, 338, (q) => { q.fillStyle = c; q.fillRect(0, 0, 256, 338); draw(q); }) }), -1.785, y, z, 0, Math.PI / 2);
  const T = (q, s, y, sz, c = "#fff") => { q.fillStyle = c; q.font = `900 ${sz}px DejaVu Sans`; q.textAlign = "center"; q.fillText(s, 128, y); };
  post(-2.6, 1.75, "#3b6fd6", (q) => { T(q, "SCIENCE", 60, 42); T(q, "FAIR", 110, 50); q.fillStyle = "#ffe04a"; q.beginPath(); q.arc(128, 215, 62, 0, 7); q.fill(); T(q, "FRIDAY", 318, 34); });
  post(-3.3, 1.7, "#f0e3c0", (q) => { T(q, "READ", 66, 58, "#c4402e"); q.fillStyle = "#3f8f5a"; q.fillRect(54, 100, 70, 170); q.fillStyle = "#e0963a"; q.fillRect(132, 130, 64, 140); });
  LF.box();
};
LF.box = () => {   // origin = floor under the box. rim at y 0.62, front at z +0.28
  const B = S.box = new THREE.Group(); B.position.set(-0.75, 0, -1.2); scene.add(B); const w = K2.cloth("#c48a4e", "wood", 1.5, { bumpScale: 0.01 }), edge = K2.cloth("#9c6630", "wood", 2);
  for (const [a, b, c, x, z] of [[1.0, 0.6, 0.035, 0, 0.27], [1.0, 0.6, 0.035, 0, -0.27], [0.035, 0.6, 0.54, 0.485, 0], [0.035, 0.6, 0.54, -0.485, 0]]) K2.add(K2.rbox(a, b, c, 0.008), w, x, 0.31, z, B);
  for (const [a, c, x, z] of [[1.06, 0.06, 0, 0.27], [1.06, 0.06, 0, -0.27], [0.06, 0.6, 0.485, 0], [0.06, 0.6, -0.485, 0]]) K2.add(K2.rbox(a, 0.035, c, 0.012), edge, x, 0.615, z, B);
  K2.add(new THREE.PlaneGeometry(0.98, 0.54), K2.mat("#120c0a", { roughness: 1 }), 0, 0.05, 0, B).rotation.x = -Math.PI / 2;
  const sg = K2.add(K2.rbox(0.84, 0.3, 0.014, 0.006), K2.mat("#fff", { roughness: 0.8 }), 0, 0.34, 0.295, B), l = lfPlane(0.82, 0.28, K2.mat("#fff", { roughness: 0.8, map: K2.tex(1024, 350, (q) => { q.fillStyle = "#fff7e0"; q.fillRect(0, 0, 1024, 350); q.textAlign = "center"; q.textBaseline = "middle"; q.font = "900 150px DejaVu Sans"; q.fillStyle = "#d23b2a"; q.fillText("LOST &", 512, 95); q.fillText("FOUND", 512, 250); q.strokeStyle = "#d23b2a"; q.lineWidth = 10; q.strokeRect(16, 16, 992, 318); }) }), 0, 0.34, 0.3035, 0, 0, B);
  // folded and crumpled clothes: lumpy ellipsoids with wrinkles
  LF.heap(B, [[-0.28, 0.5, 0.05, "#5b7fb8", "knit"], [0.05, 0.47, -0.1, "#7a9a4a", "weave"], [0.3, 0.49, 0.04, "#d98a3a", "knit"], [-0.05, 0.5, 0.06, "#9a5a8a", "denim"], [0.0, 0.42, 0.08, "#44618c", "knit"], [0.28, 0.42, 0.06, "#6a4a7a", "weave"], [-0.3, 0.42, 0.06, "#8a6a3a", "knit"], [0.22, 0.46, -0.14, "#e7dcc6", "knit"], [-0.33, 0.47, -0.13, "#b8433e", "weave"]]);
};
LF.heap = (p, items) => items.forEach(([x, y, z, c, k], i) => { const g = new THREE.SphereGeometry(1, 48, 32), a = g.attributes.position; for (let j = 0; j < a.count; j++) { const X = a.getX(j), Y = a.getY(j), Z = a.getZ(j), n = 1 + 0.1 * Math.sin(X * 6 + i * 2 + 3 * Math.sin(Z * 4)) + 0.07 * Math.sin(Z * 9 + X * 4 + i) + 0.05 * Math.sin(Y * 12 + X * 9); a.setXYZ(j, X * 0.21 * n, Y * 0.085 * n, clamp(Z * 0.15 * n, -0.17, 0.17)); } g.computeVertexNormals(); K2.add(g, K2.cloth(c, k, 4), x, y, z, p).rotation.y = (kr(i, 3) - 0.5) * 0.5; });
LF.key = () => {   // house key with a smiley tag, so viewers can recognise it
  const g = new THREE.Group(), m = K2.mat("#e2b04a", { metalness: 0.95, roughness: 0.22 }), st = K2.mat("#dfe3e8", { metalness: 0.95, roughness: 0.2 });
  K2.add(new THREE.TorusGeometry(0.0125, 0.0045, 10, 28), m, 0, 0, 0, g).scale.set(1, 1, 0.7); K2.add(K2.rbox(0.0075, 0.045, 0.003, 0.001), m, 0, -0.034, 0, g); for (let i = 0; i < 4; i++) K2.add(K2.rbox(0.005 + kr(i, 2) * 0.004, 0.005, 0.003, 0.001), m, 0.005, -0.034 - i * 0.0062, 0, g);
  K2.add(new THREE.TorusGeometry(0.011, 0.0013, 8, 28), st, 0, 0.018, 0, g).rotation.y = 0.7;
  const tag = new THREE.Group(); tag.position.set(0.008, 0.045, 0.004); g.add(tag); const c = K2.add(new THREE.CylinderGeometry(0.019, 0.019, 0.004, 40), K2.mat("#f2a900", { roughness: 0.35 }), 0, 0, 0, tag); c.rotation.x = Math.PI / 2;
  const t = K2.tex(256, 256, (q) => { q.fillStyle = "#f7ae00"; q.beginPath(); q.arc(128, 128, 126, 0, 7); q.fill(); q.fillStyle = q.strokeStyle = "#2a1c10"; q.beginPath(); q.ellipse(88, 98, 14, 22, 0, 0, 7); q.ellipse(168, 98, 14, 22, 0, 0, 7); q.fill(); q.lineWidth = 14; q.lineCap = "round"; q.beginPath(); q.arc(128, 128, 68, 0.35, 2.8); q.stroke(); });
  for (const s of [1, -1]) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.0185, 40), K2.mat("#fff", { map: t, roughness: 0.35 })); f.position.z = 0.0023 * s; f.rotation.y = s > 0 ? 0 : Math.PI; tag.add(f); }
  scene.add(g); return g;
};
LF.arm = (sleeve = "#2f9fa8", skin = "#dc9468") => {   // the narrator's own hand and sleeve. Hand hangs along -y from the origin (wrist)
  const g = new THREE.Group(); g.hand = K2.hand(K2.mat(skin, { roughness: 0.55 }), 1); g.add(g.hand); K2.add(new THREE.CapsuleGeometry(0.043, 0.36, 8, 20), K2.cloth(sleeve, "knit", 5), 0, 0.23, 0, g); const c = K2.add(new THREE.TorusGeometry(0.036, 0.012, 10, 24), K2.cloth(sleeve, "knit", 8), 0, 0.012, 0, g); c.rotation.x = Math.PI / 2; scene.add(g); return g;
};
LF.office = () => {
  const O = S.office = new THREE.Group(); O.position.x = LF.OFF; scene.add(O); const wall = K2.cloth("#dfe6cf", "speck", 5, { bumpScale: 0.002 }), wood = K2.cloth("#a8683a", "wood", 1.4, { roughness: 0.45, bumpScale: 0.004 });
  lfPlane(5, 3, wall, 0, 1.5, -1.6, 0, 0, O); lfPlane(5, 5, K2.mat("#9c8a70"), 0, 0, 0, -Math.PI / 2, 0, O);
  K2.add(K2.rbox(1.7, 0.05, 0.75, 0.015), wood, 0, 0.76, 0, O); K2.add(K2.rbox(1.6, 0.7, 0.04, 0.01), wood, 0, 0.38, 0.33, O);
  lfPlane(1.1, 1.2, new THREE.MeshBasicMaterial({ map: K2.tex(256, 256, (q) => { const r = q.createLinearGradient(0, 0, 0, 256); r.addColorStop(0, "#8cc8f4"); r.addColorStop(1, "#e4f3e0"); q.fillStyle = r; q.fillRect(0, 0, 256, 256); q.fillStyle = "#79b05c"; for (let i = 0; i < 26; i++) { q.beginPath(); q.arc(kr(i) * 256, 240 - kr(i, 2) * 60, 26, 0, 7); q.fill(); } q.fillStyle = "#fff"; q.fillRect(122, 0, 12, 256); q.fillRect(0, 122, 256, 12); }) }), -0.75, 1.75, -1.585, 0, 0, O);
  for (let i = 0; i < 4; i++) K2.add(K2.rbox(0.42, 0.42, 0.3, 0.01), K2.mat("#8fa3a0", { metalness: 0.3, roughness: 0.4 }), 0.95, 0.22 + i * 0.44, -1.4, O);
  for (let i = 0; i < 3; i++) { const p = lfPlane(0.21, 0.29, K2.mat("#fdfbf4", { map: K2.tex(128, 176, (q) => { q.fillStyle = "#fdfbf4"; q.fillRect(0, 0, 128, 176); q.fillStyle = "#8a93a8"; for (let k = 0; k < 14; k++) q.fillRect(14, 16 + k * 11, 60 + kr(k, i) * 40, 2.5); }) }), -0.08 + i * 0.03, 0.787 + i * 0.001, 0.14, -Math.PI / 2, 0, O); p.rotation.z = i * 0.14 - 0.1; }
  const mug = K2.add(new THREE.CylinderGeometry(0.038, 0.034, 0.09, 28), K2.mat("#d9534a", { roughness: 0.25 }), -0.42, 0.83, 0.1, O); K2.add(new THREE.TorusGeometry(0.025, 0.007, 8, 20), mug.material, 0.045, 0, 0, mug);
  // the framed photo: a boy in a yellow raincoat, 1988
  const ph = S.photo = new THREE.Group(); ph.position.set(0.31, 0.895, 0.2); ph.rotation.set(-0.16, -0.22, 0); O.add(ph); K2.add(K2.rbox(0.19, 0.23, 0.016, 0.006), wood, 0, 0, 0, ph);
  lfPlane(0.155, 0.195, K2.mat("#fff", { roughness: 0.35, map: K2.tex(512, 644, (q) => {
    const r = q.createLinearGradient(0, 0, 0, 644); r.addColorStop(0, "#b9c3b0"); r.addColorStop(1, "#8d8a62"); q.fillStyle = r; q.fillRect(0, 0, 512, 644); q.fillStyle = "#7a5238"; q.fillRect(60, 90, 392, 330); q.fillStyle = "#cdd6cf"; for (let i = 0; i < 4; i++) q.fillRect(90 + i * 90, 130, 58, 80);
    q.fillStyle = "#f2c21c"; q.beginPath(); q.moveTo(180, 330); q.quadraticCurveTo(256, 290, 332, 330); q.lineTo(372, 560); q.lineTo(140, 560); q.closePath(); q.fill(); q.beginPath(); q.arc(256, 262, 82, 0, 7); q.fill(); q.fillStyle = "#e9bd98"; q.beginPath(); q.ellipse(256, 270, 54, 60, 0, 0, 7); q.fill(); q.fillStyle = "#5a3518"; q.beginPath(); q.ellipse(256, 222, 50, 18, 0, 0, 7); q.fill();
    q.fillStyle = "#23170f"; q.beginPath(); q.arc(236, 268, 7, 0, 7); q.arc(276, 268, 7, 0, 7); q.fill(); q.strokeStyle = "#8a3a30"; q.lineWidth = 5; q.beginPath(); q.arc(256, 286, 20, 0.3, 2.84); q.stroke(); q.strokeStyle = "#b98d0e"; q.beginPath(); q.moveTo(256, 336); q.lineTo(256, 560); q.stroke(); q.fillStyle = "#3a5a8a"; q.fillRect(196, 560, 44, 60); q.fillRect(272, 560, 44, 60);
    q.fillStyle = "rgba(255,170,60,.13)"; q.fillRect(0, 0, 512, 644); q.fillStyle = "#e0702a"; q.font = "700 40px DejaVu Sans Mono"; q.fillText("1988", 390, 622); }) }), 0, 0, 0.0095, 0, 0, ph);
  const b = S.bell = K2.person({ top: "#8d6aa8", trim: "#8d6aa8", pants: "#4a4458", hair: "#b9b4ae", hairStyle: "bun", glasses: true, hood: false, cardigan: true, skin: "#dba07c", eyes: "#5b7a8a" }); b.g.position.set(LF.OFF, -0.06, -0.32); b.leg.forEach(l => { l.a.visible = false; });
  S.pen = K2.add(new THREE.CylinderGeometry(0.0045, 0.003, 0.14, 12), K2.mat("#c22f2a", { roughness: 0.3 }), 0, 0, 0, scene);
};
LF.outside = () => {
  const O = S.outside = new THREE.Group(); O.position.x = LF.OUT; scene.add(O);
  lfPlane(80, 80, K2.cloth("#7cc05a", "speck", 60), 0, -0.02, 0, -Math.PI / 2, 0, O); lfPlane(3, 80, K2.cloth("#e3ddd0", "speck", 30), 0, 0, 0, -Math.PI / 2, 0, O); lfPlane(7, 80, K2.cloth("#6d727b", "speck", 40), 5.2, -0.01, 0, -Math.PI / 2, 0, O); K2.add(new THREE.BoxGeometry(0.2, 0.14, 80), K2.mat("#cfcac0"), 1.6, 0.02, 0, O);
  // school building behind
  const br = K2.mat("#fff", { map: K2.tex(256, 256, (q) => { q.fillStyle = "#d9c6ac"; q.fillRect(0, 0, 256, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 9; x++) { const v = kr(x + y * 9, 2) * 30; q.fillStyle = `rgb(${178 + v},${86 + v * 0.6},${62 + v * 0.5})`; q.fillRect(x * 32 - (y % 2) * 16 + 1.5, y * 16 + 1.5, 29, 13); } }, [9, 4]) });
  K2.add(new THREE.BoxGeometry(12, 6, 40), br, -10, 3, -6, O); for (let i = 0; i < 8; i++) for (const y of [1.7, 4.3]) { K2.add(K2.rbox(0.1, 1.5, 2.2), K2.mat("#fff"), -3.96, y, 10 - i * 4.4, O); K2.add(new THREE.BoxGeometry(0.1, 1.3, 2), K2.mat("#9ed0ee", { roughness: 0.08, metalness: 0.3 }), -3.92, y, 10 - i * 4.4, O); }
  for (let i = 0; i < 9; i++) { const x = i % 2 ? -2.6 : 10.5, z = 12 - i * 6; K2.add(new THREE.CylinderGeometry(0.13, 0.19, 2.2, 14), K2.cloth("#8a5b36", "wood", 2), x, 1.1, z, O); for (let k = 0; k < 7; k++) K2.add(new THREE.IcosahedronGeometry(0.75 + kr(k, i) * 0.4, 2), K2.cloth(["#4fa04a", "#62b355", "#3f8f45"][k % 3], "speck", 3), x + (kr(k, i + 3) - 0.5) * 1.5, 2.7 + kr(k, i + 5) * 1.4, z + (kr(k, i + 7) - 0.5) * 1.5, O); }
  const c = new THREE.MeshBasicMaterial({ color: "#fff", fog: false, toneMapped: false }); for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(3 + kr(k, i) * 3, 14, 10), c); m.position.set(-55 + i * 15 + k * 4, 30 + kr(i, 3) * 14, -75); m.scale.y = 0.55; O.add(m); }
  // the bus
  const b = S.bus = new THREE.Group(); b.position.set(3.4, 0, -9); O.add(b); const y = K2.mat("#ffb612", { roughness: 0.25 }), k = K2.mat("#1c1c20", { roughness: 0.5 }), gl = K2.mat("#4b6678", { roughness: 0.05, metalness: 0.4 });
  K2.add(K2.rbox(2.3, 2.3, 8, 0.18), y, 0, 1.75, 0, b); K2.add(K2.rbox(2.1, 1.15, 1.3, 0.16), y, 0, 1.15, 4.4, b); K2.add(K2.rbox(1.95, 0.95, 0.06, 0.05), gl, 0, 2.25, 4.0, b); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) K2.add(K2.rbox(0.05, 0.7, 0.95, 0.03), gl, 1.14 * s, 2.25, 2.7 - i * 1.15, b);
  for (const h of [1.2, 1.6]) K2.add(new THREE.BoxGeometry(2.34, 0.07, 7.9), k, 0, h, 0, b); K2.add(K2.rbox(1.4, 0.6, 0.05, 0.03), k, 0, 1.05, 5.05, b); for (const s of [-1, 1]) { K2.add(new THREE.SphereGeometry(0.16, 20, 14), K2.mat("#fffbe8", { emissive: "#fff2c0", emissiveIntensity: 0.6 }), 0.85 * s, 1.1, 5.02, b).scale.z = 0.5; for (const z of [3.9, -2.6]) { const w = K2.add(new THREE.CylinderGeometry(0.5, 0.5, 0.34, 32), k, 1.0 * s, 0.5, z, b); w.rotation.z = Math.PI / 2; const h = K2.add(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 20), K2.mat("#d8d8d8", { metalness: 0.7, roughness: 0.3 }), 1.0 * s, 0.5, z, b); h.rotation.z = Math.PI / 2; } }
  lfPlane(1.7, 0.32, new THREE.MeshBasicMaterial({ map: textTexture("SCHOOL BUS", 512, 96, "#141414", "#ffb612"), transparent: true }), 0, 2.78, 4.02, 0, 0, b); K2.add(K2.rbox(0.05, 1.8, 0.9, 0.02), k, -1.16, 1.25, 3.2, b);
};
// tiny helper: pick the running cut. cuts = [[startTime, (u, t) => ({pos, look, fov})], ...]; u = 0..1 inside the cut
LF.cut = (cuts, t, end) => { let i = 0; while (i + 1 < cuts.length && t >= cuts[i + 1][0]) i++; const b = i + 1 < cuts.length ? cuts[i + 1][0] : end, u = clamp((t - cuts[i][0]) / (b - cuts[i][0]), 0, 1), s = cuts[i][1](u, t); s.pos.x += Math.sin(t * 1.3) * 0.0012 * (s.hand || 1); s.pos.y += Math.sin(t * 1.9 + 1) * 0.0012 * (s.hand || 1); s.snap = true; return s; };
LF.mix = (a, b, u) => a.clone().lerp(b, u);
