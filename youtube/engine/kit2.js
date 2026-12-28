// Kit 2: better people, hands, shoes, cloth and light. Used by the "lost" and "street" worlds.
"use strict";
const K2 = {};
const kr = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
K2.tex = (w, h, draw, rep) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.encoding = THREE.sRGBEncoding; t.anisotropy = 4; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
K2.mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.7, envMapIntensity: 0.7 }, o));
// woven / knitted / speckled surfaces: one grey canvas used for colour variation and as a bump map
const surf = {};
K2.surface = (kind) => surf[kind] || (surf[kind] = K2.tex(256, 256, (g) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 256, 256);
  if (kind === "weave") for (let y = 0; y < 256; y += 4) for (let x = 0; x < 256; x += 4) { const v = ((x + y) / 4) % 2 ? 205 : 250; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 3, 3); }
  if (kind === "knit") for (let y = 0; y < 256; y += 16) for (let x = 0; x < 256; x += 16) { g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x + 8, y + 13); g.lineTo(x + 14, y + 2); g.stroke(); g.strokeStyle = "rgba(90,90,90,.55)"; g.lineWidth = 1.5; g.stroke(); }
  if (kind === "denim") for (let i = 0; i < 2600; i++) { const v = 170 + kr(i, 3) * 85; g.strokeStyle = `rgba(${v},${v},${v},.7)`; g.lineWidth = 1; const x = kr(i) * 256, y = kr(i, 2) * 256; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 6, y + 9); g.stroke(); }
  if (kind === "speck") for (let i = 0; i < 5000; i++) { const v = 200 + kr(i, 3) * 55; g.fillStyle = `rgba(${v},${v},${v},.6)`; g.fillRect(kr(i) * 256, kr(i, 2) * 256, 2, 2); }
  if (kind === "wood") for (let i = 0; i < 120; i++) { const v = 165 + kr(i, 3) * 90; g.strokeStyle = `rgba(${v},${v},${v},.5)`; g.lineWidth = 1 + kr(i, 4) * 3; const y = kr(i) * 256; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + kr(i, 5) * 14 - 7, 170, y + kr(i, 6) * 14 - 7, 256, y); g.stroke(); }
}, [1, 1]));
K2.cloth = (color, kind = "weave", rep = 3, o = {}) => { const t = K2.surface(kind).clone(); t.needsUpdate = true; t.repeat.set(rep, rep); return K2.mat(color, Object.assign({ map: t, bumpMap: t, bumpScale: 0.006, roughness: 0.92 }, o)); };
K2.add = (geo, m, x = 0, y = 0, z = 0, p = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
K2.rbox = (w, h, d, r = 0.03) => {
  r = Math.min(r, w / 2.01, h / 2.01, d / 2.01); const s = new THREE.Shape(), x = w / 2 - r, y = h / 2 - r, c = 0.0001;
  s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(c, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 4, curveSegments: 4 }); g.translate(0, 0, -(d - 2 * r) / 2); return g;
};
K2.tube = (pts, r, m, p, seg = 20) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, 8), m); o.castShadow = true; (p || scene).add(o); return o; };

K2.init = () => {   // soft studio reflections + bright filmic light
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.94;
  const es = new THREE.Scene(), pm = new THREE.PMREMGenerator(renderer);
  es.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec3 p;void main(){vec3 c=mix(vec3(.55,.48,.42),vec3(.75,.88,1.1),smoothstep(-.3,.5,p.y));c+=vec3(1.6,1.4,1.1)*smoothstep(.86,.97,dot(p,normalize(vec3(.5,.7,.5))));gl_FragColor=vec4(c,1.);}" })));
  scene.environment = pm.fromScene(es, 0.03).texture;
  S.hemi.intensity = 0.3; S.sun.intensity = 2.0; S.sun.shadow.radius = 5; S.sun.shadow.normalBias = 0.02; S.fill.intensity = 0.12;
};

// ---- a trainer: sole, toe cap, padded body, crossed laces, tongue with a sewn label
K2.shoe = (o = {}) => {
  const g = new THREE.Group(), body = K2.cloth(o.color || "#d8332e", "weave", 7), rub = K2.mat("#f6f2e8", { roughness: 0.55 }), lace = K2.mat(o.lace || "#8a4be0", { roughness: 0.8 });
  const outline = (k) => { const s = new THREE.Shape(); s.moveTo(-0.034 * k, -0.115 * k); s.bezierCurveTo(-0.036 * k, -0.15 * k, 0.036 * k, -0.15 * k, 0.036 * k, -0.11 * k); s.bezierCurveTo(0.037 * k, -0.04 * k, 0.052 * k, 0.03 * k, 0.05 * k, 0.09 * k); s.bezierCurveTo(0.045 * k, 0.155 * k, -0.04 * k, 0.155 * k, -0.048 * k, 0.09 * k); s.bezierCurveTo(-0.05 * k, 0.03 * k, -0.035 * k, -0.04 * k, -0.034 * k, -0.115 * k); return s; };
  const sole = K2.add(new THREE.ExtrudeGeometry(outline(1.06), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.005, bevelSegments: 3 }), rub, 0, 0.006, 0, g); sole.rotation.x = -Math.PI / 2; sole.scale.y = -1;
  const up = new THREE.SphereGeometry(1, 40, 28), p = up.attributes.position;   // upper: a sphere pushed into a shoe shape
  for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const f = (z + 1) / 2, top = lerp(0.098, 0.042, ease(clamp((f - 0.3) / 0.45, 0, 1))); p.setXYZ(i, x * lerp(0.038, 0.052, ease(f)), 0.026 + Math.max(0, y * 0.9 + 0.12) * top, z * 0.142 + 0.0); }
  up.computeVertexNormals(); K2.add(up, body, 0, 0, -0.006, g).scale.set(1, 1, 0.94);
  K2.add(new THREE.SphereGeometry(0.05, 24, 12, 0, 6.3, 0, 1.45), rub, 0, 0.024, 0.092, g).scale.set(1.03, 0.72, 1.02);
  const hole = K2.add(new THREE.SphereGeometry(0.03, 20, 12), K2.mat("#2a1a1a", { roughness: 1 }), 0, 0.112, -0.055, g); hole.scale.set(0.95, 0.34, 1.5);
  const tongue = K2.add(K2.rbox(0.045, 0.075, 0.012, 0.005), body, 0, 0.118, 0.0, g); tongue.rotation.x = -0.5; g.tongue = tongue;
  for (let i = 0; i < 4; i++) { const z = 0.018 + i * 0.017, y = 0.108 - i * 0.0095; for (const s of [-1, 1]) K2.tube([V(-0.03 * s, y - 0.012, z), V(0, y + 0.004, z + 0.006), V(0.03 * s, y - 0.016, z + 0.013)], 0.0032, lace, g, 10); }
  for (const s of [-1, 1]) { K2.tube([V(0, 0.115, 0.016), V(0.022 * s, 0.132, 0.02), V(0.042 * s, 0.112, 0.03), V(0.018 * s, 0.109, 0.024), V(0, 0.115, 0.016)], 0.003, lace, g, 18); K2.tube([V(0, 0.115, 0.016), V(0.02 * s, 0.105, 0.045), V(0.044 * s, 0.075, 0.05)], 0.003, lace, g, 10); }
  if (o.letter) { const l = K2.add(new THREE.PlaneGeometry(0.034, 0.03), new THREE.MeshStandardMaterial({ map: K2.label(o.letter), roughness: 0.9 }), 0, 0.008, -0.0075, tongue); l.castShadow = false; l.rotation.y = Math.PI; l.scale.setScalar(1.15); }
  for (let i = 0; i < 3; i++) K2.tube([V(0.049, 0.045 + i * 0.006, 0.02), V(0.052, 0.04 + i * 0.006, 0.045)], 0.0014, K2.mat("#3d0a08"), g, 4);   // the scuff
  return g;
};
K2.label = (ch) => K2.tex(256, 226, (g, w, h) => {
  g.fillStyle = "#f4ecd8"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(150,130,100,${kr(i, 3) * 0.16})`; g.fillRect(kr(i) * w, kr(i, 2) * h, 7, 1.5); }
  g.setLineDash([13, 8]); g.strokeStyle = "#b9ab8a"; g.lineWidth = 4; g.strokeRect(12, 12, w - 24, h - 24);
  g.font = "italic 900 168px DejaVu Serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.setLineDash([15, 5]); g.lineWidth = 15; g.lineCap = "round"; g.strokeStyle = g.fillStyle = "#c01820"; g.fillText(ch, w / 2, h / 2 + 8); g.strokeText(ch, w / 2, h / 2 + 8); g.setLineDash([]); g.lineWidth = 3; g.strokeStyle = "rgba(90,0,10,.5)"; g.strokeText(ch, w / 2 + 3, h / 2 + 11);
});

// ---- hand with real fingers. curl 0 (open) .. 1 (fist). fat = glove
K2.hand = (m, side = 1, fat = 1, long = 1) => {
  const g = new THREE.Group(); g.f = [];
  const pg = new THREE.SphereGeometry(1, 32, 24), pa = pg.attributes.position, se = (v, e) => Math.sign(v) * Math.abs(v) ** e; for (let i = 0; i < pa.count; i++) { const y = se(pa.getY(i), 0.6); pa.setXYZ(i, se(pa.getX(i), 0.6) * 0.041 * fat * (1 - 0.14 * Math.max(0, y)), y * 0.049, se(pa.getZ(i), 0.8) * 0.0165 * fat); } pg.computeVertexNormals(); K2.add(pg, m, 0, -0.045, 0, g);
  const fing = (x, y, len, r, rz) => { const a = new THREE.Group(); a.position.set(x, y, 0); a.rotation.z = rz; g.add(a); K2.add(new THREE.CapsuleGeometry(r, len * 0.5, 5, 12), m, 0, -len * 0.27, 0, a); const b = new THREE.Group(); b.position.y = -len * 0.54; a.add(b); K2.add(new THREE.CapsuleGeometry(r * 0.94, len * 0.42, 5, 12), m, 0, -len * 0.22, 0, b); return [a, b]; };
  [[-0.028, 0.068], [-0.009, 0.078], [0.011, 0.073], [0.029, 0.058]].forEach(([x, l], i) => g.f.push(fing(x * fat, -0.084, l * long, 0.0098 * fat, (i - 1.5) * 0.05)));
  g.thumb = fing(-0.037 * side * fat, -0.03, 0.062, 0.0115 * fat, -0.75 * side);
  g.curl = (k, spread = 0) => { g.f.forEach(([a, b], i) => { const d = clamp(k + (i - 1.5) * 0.04, 0, 1.1); a.rotation.x = d * 1.4; b.rotation.x = d * 1.6; a.rotation.z = (i - 1.5) * (0.05 + spread * 0.14); }); g.thumb[0].rotation.x = k * 0.7; g.thumb[1].rotation.x = k * 0.8; };
  g.curl(0.15); return g;
};

// ---- a stylised person with neck, elbows, knees, hands and a face that can act
K2.person = (o = {}) => {
  const P = { g: new THREE.Group() }, skin = K2.mat(o.skin || "#dc9468", { roughness: 0.55 }), top = K2.cloth(o.top || "#3f7fd0", o.knit || "knit", 5), trou = K2.cloth(o.pants || "#33507e", "denim", 3);
  const hips = P.hips = new THREE.Group(); hips.position.y = 0.8; P.g.add(hips);
  K2.add(new THREE.SphereGeometry(0.15, 24, 16), trou, 0, 0, 0, hips).scale.set(1.05, 0.75, 0.8);
  const torso = P.torso = new THREE.Group(); hips.add(torso);
  const prof = [[0.001, 0.0], [0.15, 0.0], [0.172, 0.03], [0.166, 0.1], [0.165, 0.2], [0.176, 0.32], [0.17, 0.4], [0.12, 0.455], [0.06, 0.475], [0.001, 0.478]].map(a => new THREE.Vector2(...a));
  const tg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 40), tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const y = tp.getY(i), a = Math.atan2(tp.getZ(i), tp.getX(i)), w = 1 + 0.018 * Math.sin(a * 7 + y * 30) * (y < 0.12 ? 1 : 0.35); tp.setXYZ(i, tp.getX(i) * w, y, tp.getZ(i) * 0.72 * w); } tg.computeVertexNormals(); K2.add(tg, top, 0, 0, 0, torso);
  const cuff = K2.cloth(o.trim || o.top || "#3f7fd0", "knit", 8);
  K2.add(new THREE.TorusGeometry(0.155, 0.02, 10, 40), cuff, 0, 0.015, 0, torso).rotation.x = Math.PI / 2; torso.children[torso.children.length - 1].scale.set(1, 0.74, 1);
  if (o.hood !== false) { const h = K2.add(new THREE.TorusGeometry(0.1, 0.042, 12, 32), top, 0, 0.462, -0.035, torso); h.rotation.x = 1.25; h.scale.set(1.05, 1, 1.15); for (const s of [-1, 1]) K2.tube([V(0.035 * s, 0.44, 0.085), V(0.045 * s, 0.37, 0.128), V(0.04 * s, 0.31, 0.13)], 0.0045, K2.mat("#f4f0e6"), torso, 10); K2.add(K2.rbox(0.19, 0.095, 0.03, 0.014), top, 0, 0.115, 0.112, torso); }
  if (o.cardigan) { { const sp = new THREE.LatheGeometry(new THREE.SplineCurve(prof.slice(3).map(q => new THREE.Vector2(q.x * 1.02, q.y * 1.004))).getPoints(30), 12, -0.2, 0.4); sp.scale(1, 1, 0.735); K2.add(sp, K2.mat("#f3ead6", { side: THREE.DoubleSide, roughness: 0.9 }), 0, 0, 0.002, torso); } for (let i = 0; i < 5; i++) K2.add(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 16), K2.mat("#7a4a20", { roughness: 0.35 }), 0.045, 0.1 + i * 0.062, 0.124, torso).rotation.x = Math.PI / 2; }
  K2.add(new THREE.CylinderGeometry(0.047, 0.055, 0.1, 20), skin, 0, 0.49, 0, torso);
  // head
  const head = P.head = new THREE.Group(); head.position.y = 0.53; torso.add(head);
  const hg = new THREE.SphereGeometry(0.155, 48, 36), hp = hg.attributes.position; for (let i = 0; i < hp.count; i++) { let x = hp.getX(i), y = hp.getY(i), z = hp.getZ(i); const k = clamp(-y / 0.155, 0, 1); x *= 0.95 - 0.2 * k * k; z *= 0.94 - 0.06 * k; y *= 1.1; const ck = Math.exp(-(((Math.abs(x) - 0.085) ** 2 + (y + 0.045) ** 2) / 0.0016)) * (z > 0 ? 1 : 0); z += ck * 0.012; hp.setXYZ(i, x, y, z); } hg.computeVertexNormals(); K2.add(hg, skin, 0, 0.14, 0, head);
  const blush = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: K2.tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, "rgba(225,80,70,.38)"); r.addColorStop(1, "rgba(225,80,70,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }) });
  for (const s of [-1, 1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.06), blush); b.position.set(0.086 * s, 0.092, 0.133); b.rotation.y = 0.62 * s; head.add(b); const e = K2.add(new THREE.SphereGeometry(0.03, 18, 12), skin, 0.147 * s, 0.13, -0.005, head); e.scale.set(0.45, 1.15, 0.85); }
  K2.add(new THREE.SphereGeometry(0.018, 18, 14), skin, 0, 0.112, 0.15, head).scale.set(1, 0.85, 0.95);
  P.eyes = []; const white = K2.mat("#ffffff", { roughness: 0.12 }), iris = K2.mat(o.eyes || "#5a3a1e", { roughness: 0.2 }), blk = K2.mat("#0b0908", { roughness: 0.1 }), hairM = K2.mat(o.hair || "#3b2415", { roughness: 0.55 });
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(0.055 * s, 0.158, 0.118); head.add(e); K2.add(new THREE.SphereGeometry(0.033, 24, 18), white, 0, 0, 0, e).scale.set(0.95, 1.12, 0.62);
    const look = new THREE.Group(); e.add(look); K2.add(new THREE.SphereGeometry(0.0185, 20, 14), iris, 0, 0, 0.0125, look).scale.set(1, 1.08, 0.5); K2.add(new THREE.SphereGeometry(0.0112, 16, 12), blk, 0, 0, 0.0185, look).scale.set(1, 1.1, 0.38); K2.add(new THREE.SphereGeometry(0.0042, 8, 8), new THREE.MeshBasicMaterial({ color: "#fff" }), 0.006, 0.008, 0.0215, look);
    const lid = K2.add(new THREE.SphereGeometry(0.0362, 24, 12, 0, 6.3, 0, 1.57), skin, 0, 0, 0, e); lid.scale.set(0.97, 1.12, 0.66); const br = K2.add(new THREE.CapsuleGeometry(0.0068, 0.045, 4, 10), hairM, 0, 0.052, 0.018, e); br.rotation.z = Math.PI / 2; P.eyes.push({ e, look, lid, br, s });
  }
  const lip = K2.mat("#8d3b34", { roughness: 0.5 }); P.mouth = new THREE.Mesh(new THREE.BufferGeometry(), lip); head.add(P.mouth); P.hole = K2.add(new THREE.SphereGeometry(0.024, 20, 14), K2.mat("#3a0f10", { roughness: 0.6 }), 0, 0.055, 0.127, head);
  // expression: smile -1..1, open 0..1, brow (worry +, anger -), wide eyes 0..1, look x/y, blink 0..1
  let mk = ""; P.face = (f = {}) => {
    const sm = f.smile || 0, op = f.open || 0, key = sm.toFixed(2) + op.toFixed(2); if (key !== mk) { mk = key; const w = 0.036 + 0.012 * Math.max(0, sm), pts = []; for (let i = -4; i <= 4; i++) { const u = i / 4; pts.push(V(u * w, 0.055 + sm * 0.016 * (u * u - 0.4), 0.139 - 0.013 * u * u)); } P.mouth.geometry.dispose(); P.mouth.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, 0.0042, 8); P.hole.visible = op > 0.04; P.hole.scale.set(0.85 - 0.15 * op, 0.15 + op * 0.95, 0.5); P.mouth.visible = op <= 0.04; }
    for (const { e, look, lid, br, s } of P.eyes) { e.scale.setScalar(1 + 0.16 * (f.wide || 0)); look.position.set((f.lx || 0) * 0.011, (f.ly || 0) * 0.011, 0); lid.rotation.x = lerp(-0.62 - 0.3 * (f.wide || 0), 1.45, f.blink || 0); br.position.y = 0.052 + 0.012 * (f.wide || 0) + 0.005 * Math.abs(f.brow || 0); br.rotation.z = Math.PI / 2 - s * 0.38 * (f.brow || 0); }
  };
  // hair
  if (o.hairStyle === "bun") { const c = K2.add(new THREE.SphereGeometry(0.168, 40, 24, 0, 6.3, 0, 1.75), hairM, 0, 0.155, -0.016, head); c.scale.set(0.99, 1.06, 0.98); c.rotation.x = -0.42; K2.add(new THREE.SphereGeometry(0.07, 24, 16), hairM, 0, 0.33, -0.07, head); for (let i = 0; i < 26; i++) { const a = -1.4 + i * 0.112; K2.tube([V(Math.sin(a) * 0.12, 0.235 + Math.cos(a) * 0.02, 0.108), V(Math.sin(a) * 0.13, 0.3, 0.02), V(Math.sin(a) * 0.05, 0.322, -0.06)], 0.005, hairM, head, 10); } }
  else if (o.hairStyle === "smooth" || o.hairStyle === "long") { const c = K2.add(new THREE.SphereGeometry(0.168, 40, 24, 0, 6.3, 0, 1.75), hairM, 0, 0.155, -0.016, head); c.scale.set(1.0, 1.05, 1.0); c.rotation.x = -0.5; if (o.hairStyle === "long") { K2.add(new THREE.SphereGeometry(0.15, 32, 20), hairM, 0, 0.05, -0.075, head).scale.set(1.15, 1.35, 0.62); for (const s of [-1, 1]) { const q = K2.add(new THREE.CapsuleGeometry(0.035, 0.2, 6, 14), hairM, 0.15 * s, 0.07, 0.01, head); q.rotation.z = 0.06 * s; } const fr = K2.add(new THREE.SphereGeometry(0.075, 24, 14), hairM, 0.05, 0.262, 0.095, head); fr.scale.set(1.35, 0.5, 0.6); fr.rotation.z = -0.3; } }
  else if (o.hairStyle === "bald") for (const s of [-1, 1]) K2.add(new THREE.SphereGeometry(0.05, 20, 14), hairM, 0.135 * s, 0.15, -0.05, head).scale.set(0.55, 1.1, 1.3);
  else { const c = K2.add(new THREE.SphereGeometry(0.166, 40, 24, 0, 6.3, 0, 1.7), hairM, 0, 0.158, -0.018, head); c.scale.set(0.99, 1.06, 0.99); c.rotation.x = -0.6; for (let i = 0; i < 13; i++) { const a = -1.25 + i * 0.21, L = 0.075 + kr(i, 21) * 0.03, q = K2.add(new THREE.ConeGeometry(0.026, L, 8), hairM, Math.sin(a) * 0.137, 0.262 - 0.02 * Math.abs(a), Math.cos(a) * 0.118, head); q.scale.z = 0.5; q.rotation.set(0.45, a, 0, "YXZ"); q.rotateX(Math.PI - 0.75); q.rotateZ(0.35 * (kr(i, 22) - 0.3)); } for (let i = 0; i < 46; i++) { const a = kr(i, 7) * 6.28, u = kr(i, 8), r = 0.05 + u * 0.1, fr = Math.cos(a) > 0.2 ? 1 : 0.6, y = 0.158 + Math.sqrt(Math.max(0, 0.031 - r * r)), t = K2.add(new THREE.ConeGeometry(0.03, 0.115 * (0.7 + kr(i, 9) * 0.5), 7), hairM, Math.sin(a) * r, y + 0.004, Math.cos(a) * r * 0.95 - 0.012, head); t.rotation.set(1.05 + Math.cos(a) * 0.7 * fr, a * 0.15, -Math.sin(a) * 1.0); }
    if (o.hairStyle === "tails") for (const s of [-1, 1]) { K2.add(new THREE.SphereGeometry(0.06, 20, 14), hairM, 0.175 * s, 0.17, -0.05, head).scale.set(0.9, 1.6, 0.9); K2.add(new THREE.TorusGeometry(0.022, 0.009, 8, 20), K2.mat("#ff5a7a"), 0.158 * s, 0.24, -0.045, head).rotation.y = 1.3; } }
  if (o.glasses) { const gm = K2.mat("#4a2a18", { roughness: 0.25 }); for (const s of [-1, 1]) { const r = K2.add(new THREE.TorusGeometry(0.041, 0.0042, 8, 32), gm, 0.057 * s, 0.153, 0.152, head); r.rotation.y = 0.16 * s; K2.tube([V(0.096 * s, 0.16, 0.146), V(0.142 * s, 0.158, 0.07), V(0.152 * s, 0.145, 0)], 0.0035, gm, head, 10); } K2.tube([V(-0.017, 0.158, 0.158), V(0, 0.163, 0.162), V(0.017, 0.158, 0.158)], 0.0035, gm, head, 6); }
  // limbs
  const limb = (x, y, z, parent, r1, r2, l1, l2, m1, m2) => { const a = new THREE.Group(); a.position.set(x, y, z); parent.add(a); const taper = (ra, rb, l) => { const q = []; for (let i = 0; i <= 8; i++) q.push(new THREE.Vector2(Math.max(0.0005, ra * Math.sin(i / 8 * 1.5708)), ra * Math.cos(i / 8 * 1.5708))); for (let i = 1; i < 14; i++) { const k = i / 14; q.push(new THREE.Vector2(lerp(ra, rb, k) * (1 + 0.012 * Math.sin(k * 40) * k), -l * k)); } for (let i = 0; i <= 8; i++) q.push(new THREE.Vector2(Math.max(0.0005, rb * Math.cos(i / 8 * 1.5708)), -l - rb * Math.sin(i / 8 * 1.5708))); return new THREE.LatheGeometry(q.reverse(), 22); }, rm = (r1 + r2) / 2; K2.add(taper(r1, rm, l1), m1, 0, 0, 0, a); const b = new THREE.Group(); b.position.y = -l1; a.add(b); K2.add(taper(rm, r2, l2 - r2 * 0.6), m2, 0, 0, 0, b); return [a, b]; };
  P.arm = [-1, 1].map(s => { const [a, b] = limb(0.178 * s, 0.405, 0, torso, 0.052, 0.045, 0.22, 0.2, top, top); K2.add(new THREE.TorusGeometry(0.038, 0.012, 8, 24), cuff, 0, -0.205, 0, b).rotation.x = Math.PI / 2; const h = K2.hand(skin, s); h.position.y = -0.2; b.add(h); a.rotation.z = 0.12 * s; return { a, b, h, s }; });
  P.leg = [-1, 1].map(s => { const [a, b] = limb(0.078 * s, -0.03, 0, hips, 0.074, 0.06, 0.35, 0.33, trou, trou); K2.add(new THREE.TorusGeometry(0.056, 0.01, 8, 24), trou, 0, -0.325, 0, b).rotation.x = Math.PI / 2; const sock = K2.add(new THREE.CapsuleGeometry(0.036, 0.09, 6, 16), K2.cloth("#f3f3f3", "knit", 4), 0, -0.36, 0, b), sf = K2.add(new THREE.CapsuleGeometry(0.036, 0.13, 6, 16), sock.material, 0, -0.396, 0.05, b); sf.rotation.x = Math.PI / 2; const sh = K2.shoe({ color: o.shoes, lace: o.lace }); sh.position.set(0, -0.442, 0.045); sh.scale.setScalar(1.08); b.add(sh); return { a, b, sh, s }; });
  P.walk = (ph, amp = 1) => { P.leg.forEach(({ a, b, s }) => { const u = Math.sin(ph + (s > 0 ? Math.PI : 0)); a.rotation.x = -u * 0.62 * amp; b.rotation.x = Math.max(0, -Math.cos(ph + (s > 0 ? Math.PI : 0))) * 0.95 * amp; }); P.arm.forEach(({ a, b, s }) => { const u = Math.sin(ph + (s > 0 ? Math.PI : 0)); a.rotation.x = u * 0.7 * amp; b.rotation.x = -0.35 - 0.75 * Math.max(0, amp - 0.6); }); hips.position.y = 0.8 + Math.abs(Math.cos(ph)) * 0.035 * amp; torso.rotation.y = Math.sin(ph) * 0.1 * amp; torso.rotation.x = 0.14 * Math.max(0, amp - 0.6); };
  P.idle = (t) => { torso.scale.y = 1 + Math.sin(t * 2.1) * 0.006; const b = (t * 0.31) % 1; return b > 0.965 ? 1 : 0; };
  P.skinM = skin; P.face({}); if (o.scale) P.g.scale.setScalar(o.scale); scene.add(P.g); return P;
};
