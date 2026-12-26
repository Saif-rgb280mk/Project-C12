// "NOVA" world: the bedroom from horror.js (mirror removed) + a smart speaker on the desk with a glowing ring,
// a closet door, an open space under the bed (with something in it), a sleeper in the bed for the playback shots,
// and 2D helpers: the speaker app, the recording playback, and the speaker's night-vision camera look.
"use strict";
const NV = {};
NV.build = () => {
  HW.build();
  renderer.toneMappingExposure = 1.8;
  S.mirror.visible = false; S.patch.visible = false; S.me.g.visible = false;
  // open up the bed: the solid base becomes a thin frame on legs, so there is a dark gap underneath
  scene.traverse(o => { const p = o.geometry && o.geometry.parameters; if (o.isMesh && p && p.width === 1.5 && p.height === 0.35 && p.depth === 2.1) { o.scale.y = 0.35; o.position.y = 0.3; S.bedBase = o; } });
  const legM = mat("#3b2a20"); for (const [x, z] of [[0.3, -2.45], [1.7, -2.45], [0.3, -0.45], [1.7, -0.45]]) mesh(new THREE.BoxGeometry(0.06, 0.24, 0.06), legM, x, 0.12, z);
  // what is under the bed: pale eyes in the dark, and the face for the reveal
  S.under = new THREE.Group(); S.under.position.set(0.55, 0.11, -1.25); scene.add(S.under); S.under.visible = false;
  const eyeM = new THREE.MeshBasicMaterial({ color: "#f4f4ee" }); S.underEyes = [];
  for (const z of [-0.06, 0.06]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), eyeM); e.position.set(-0.2, 0.03, z); S.under.add(e); S.underEyes.push(e); }
  S.underFace = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.25), new THREE.MeshBasicMaterial({ map: HW.faceTexture(61), transparent: true }));
  S.underFace.position.set(-0.18, 0.0, 0); S.underFace.rotation.set(0, -Math.PI / 2, 0); S.under.add(S.underFace); S.underFace.visible = false;
  const armM = mat("#d8d2c4", { roughness: 1 }); S.underHand = new THREE.Group(); S.under.add(S.underHand); S.underHand.position.set(-0.3, -0.06, 0.25); S.underHand.visible = false;
  mesh(new THREE.CapsuleGeometry(0.025, 0.45, 4, 8), armM, -0.2, 0, 0, S.underHand).rotation.z = Math.PI / 2;
  for (let i = 0; i < 4; i++) mesh(new THREE.CapsuleGeometry(0.008, 0.09, 3, 6), armM, -0.5, 0, -0.03 + i * 0.02, S.underHand).rotation.z = Math.PI / 2;
  // closet door on the right wall
  S.closet = new THREE.Group(); S.closet.position.set(1.98, 0, 1.7); scene.add(S.closet);
  mesh(new THREE.PlaneGeometry(0.8, 2.0), mat("#3a2c22", { roughness: 0.6 }), 0, 1.0, 0, S.closet).rotation.y = -Math.PI / 2;
  mesh(new THREE.SphereGeometry(0.025, 8, 6), mat("#b59b5a", { metalness: 0.8 }), -0.03, 1.0, -0.3, S.closet);
  // the smart speaker on the desk
  S.nova = new THREE.Group(); S.nova.position.set(-1.68, 0.775, -0.25); scene.add(S.nova);
  const fabric = HW.canvasTex(128, 128, (g) => { g.fillStyle = "#2a2d33"; g.fillRect(0, 0, 128, 128); for (let y = 0; y < 128; y += 4) { g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(0, y, 128, 1); } for (let x = 0; x < 128; x += 4) { g.fillStyle = "rgba(255,255,255,0.05)"; g.fillRect(x, 0, 1, 128); } }, [3, 2]);
  mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.18, 32), mat("#ffffff", { map: fabric, roughness: 1 }), 0, 0.09, 0, S.nova);
  mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.012, 32), mat("#15161a", { roughness: 0.4 }), 0, 0.186, 0, S.nova);
  S.ringM = new THREE.MeshBasicMaterial({ color: "#000000", toneMapped: false });
  S.ring = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.008, 8, 40), S.ringM); S.ring.rotation.x = Math.PI / 2; S.ring.position.y = 0.193; S.nova.add(S.ring);
  S.novaLight = new THREE.PointLight("#3a7bff", 0, 3.5, 1.6); S.novaLight.position.set(0, 0.3, 0.05); S.nova.add(S.novaLight);
  // the power cable (lying unplugged on the desk in Part 3)
  S.cable = new THREE.Group(); S.nova.add(S.cable); mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.5, 6), mat("#111"), 0.1, 0.006, 0.18, S.cable).rotation.set(Math.PI / 2, 0, 0.6);
  mesh(new THREE.BoxGeometry(0.035, 0.02, 0.05), mat("#eee"), 0.23, 0.012, 0.38, S.cable); S.cable.visible = false;
  // the sleeper (seen from the speaker's camera in the playback) and the visitor standing beside the bed
  S.sleeper = HW.person({ shirt: "#3d5a80" }); S.sleeper.g.position.set(1.0, 0.62, -1.3); S.sleeper.g.rotation.y = Math.PI; S.sleeper.pose("bed", 0); S.sleeper.g.visible = false;
  S.visitor = HW.figure(); S.visitor.g.position.set(0.3, 0, -1.7); S.visitor.g.rotation.y = -Math.PI / 2; S.visitor.g.visible = false;
  const hairM = new THREE.MeshStandardMaterial({ color: "#020202", roughness: 1 });
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.9, 0.02), hairM); h2.position.set(Math.sin(a) * 0.13, 1.95, Math.cos(a) * 0.1 + 0.02); h2.rotation.y = a; S.visitor.g.add(h2); }
  S.nvLight = new THREE.PointLight("#ffffff", 0, 5, 1.2); S.nvLight.position.set(-0.6, 1.9, -0.8); scene.add(S.nvLight);
  S.lampOn = true;
};
// ring colour + glow. level 0..1 (pulses while she talks)
NV.ring = (color, level, t, talking) => {
  const pulse = talking ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9)) : 1;
  const c = new THREE.Color(color).multiplyScalar(level * pulse); S.ringM.color.copy(c);
  S.novaLight.color.set(color); S.novaLight.intensity = 1.6 * level * pulse;
};
// the speaker app on screen (setup + the playback with a waveform)
NV.app = (t, page, o = {}) => {
  const x0 = 120, y0 = 470, w = W - 240, h = 900;
  ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  ctx.fillStyle = "#0e1117"; ctx.shadowColor = "rgba(0,0,0,0.7)"; ctx.shadowBlur = 50; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 50); ctx.fill(); ctx.shadowBlur = 0;
  ctx.textAlign = "center"; ctx.fillStyle = "#7aa7ff"; ctx.font = "800 40px DejaVu Sans"; ctx.fillText("NOVA HOME", W / 2, y0 + 90);
  // the ring icon
  ctx.lineWidth = 16; ctx.strokeStyle = o.red ? "#ff3030" : "#3a7bff"; ctx.beginPath(); ctx.arc(W / 2, y0 + 270, 110, 0, Math.PI * 2); ctx.stroke();
  if (page === "setup") {
    ctx.fillStyle = "#fff"; ctx.font = "800 52px DejaVu Sans"; ctx.fillText("Hi! I'm Nova.", W / 2, y0 + 480);
    ctx.fillStyle = "#9aa3b2"; ctx.font = "500 36px DejaVu Sans"; ctx.fillText("Your new smart speaker", W / 2, y0 + 540);
    const items = ["Alarms  7:00 AM", "Weather  Cloudy 14°", "Bedroom  connected \u2713"]; ctx.font = "600 38px DejaVu Sans";
    items.forEach((s, i) => { if ((o.k || 1) * 3 > i) { ctx.fillStyle = "#1b2130"; ctx.beginPath(); ctx.roundRect(x0 + 50, y0 + 600 + i * 90, w - 100, 70, 20); ctx.fill(); ctx.fillStyle = "#e8ecf4"; ctx.fillText(s, W / 2, y0 + 648 + i * 90); } });
  } else if (page === "playback") {
    ctx.fillStyle = "#fff"; ctx.font = "800 46px DejaVu Sans"; ctx.fillText("Recording  \u2022  3:07 AM", W / 2, y0 + 470);
    ctx.fillStyle = "#9aa3b2"; ctx.font = "500 34px DejaVu Sans"; ctx.fillText(o.label || "Bedroom", W / 2, y0 + 525);
    // waveform: slow breathing, plus a second voice spike near the end
    const n = 60, bw = (w - 100) / n;
    for (let i = 0; i < n; i++) {
      const ph = t * 1.6 + i * 0.18; let a = 0.15 + 0.35 * Math.max(0, Math.sin(ph)) ** 2;
      const spike = o.second ? Math.max(0, 1 - Math.abs(i - 44) / 6) * o.second : 0; a = Math.max(a, spike * (0.7 + 0.3 * Math.sin(t * 40 + i)));
      ctx.fillStyle = spike > 0.2 ? "#ff3b3b" : "#3a7bff"; const bh = a * 220; ctx.fillRect(x0 + 50 + i * bw, y0 + 700 - bh / 2, bw - 3, bh);
    }
    const p = o.prog || 0; ctx.fillStyle = "#2a3140"; ctx.fillRect(x0 + 50, y0 + 840, w - 100, 8); ctx.fillStyle = "#fff"; ctx.fillRect(x0 + 50, y0 + 840, (w - 100) * p, 8);
  }
  ctx.restore();
};
// the speaker's own camera: green night vision, REC dot and a time stamp
NV.nightVision = (t, stamp) => {
  ctx.save(); ctx.globalCompositeOperation = "multiply"; ctx.fillStyle = "#4dff7a"; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.fillStyle = "rgba(20,60,25,0.45)"; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.fillStyle = "#e8ffe8"; ctx.font = "700 40px DejaVu Sans Mono"; ctx.textAlign = "left";
  if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = "#ff3030"; ctx.beginPath(); ctx.arc(90, 330, 14, 0, 7); ctx.fill(); }
  ctx.fillStyle = "#e8ffe8"; ctx.fillText("NOVA CAM  REC", 120, 344); ctx.fillText(stamp || "03:07:12 AM", 80, H - 470);
};
