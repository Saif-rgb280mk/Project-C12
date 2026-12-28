"use strict";
// WAVE BACK, part 3: count the shadows. The scare is that nobody moved while you were looking.
const X = {};
window.EP = {
  title: "Wave Back", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#ffd36b", vignette: 0.2, sunOffset: [2.2, 6, 7], captionY: () => 0.72,
  build() {
    ST.init(); ST.street(); ST.crowd(); X.kid = ST.kid(); X.cal = ST.cal(); X.H = ST.hale(true); X.T = ST.tears(X.cal); const hm = [K2.cloth("#4fa04a", "speck", 3), K2.cloth("#67b75a", "speck", 3)]; X.hedge = new THREE.Group(); scene.add(X.hedge); for (let i = 0; i < 16; i++) K2.add(new THREE.IcosahedronGeometry(0.27 + kr(i) * 0.08, 2), hm[i % 2], -1.2 + (i % 8) * 0.34, 0.26 + (i >> 3) * 0.3, (kr(i, 2) - 0.5) * 0.12, X.hedge); X.hedge.position.set(0, 0, 10.9);
    X.sunD = new THREE.Mesh(new THREE.CircleGeometry(2.6, 40), new THREE.MeshBasicMaterial({ color: "#fffbe0", fog: false, toneMapped: false })); scene.add(X.sunD); X.sunG = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ transparent: true, fog: false, toneMapped: false, depthWrite: false, map: K2.tex(256, 256, (q) => { const r = q.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, "rgba(255,248,200,.9)"); r.addColorStop(1, "rgba(255,248,200,0)"); q.fillStyle = r; q.fillRect(0, 0, 256, 256); }) })); scene.add(X.sunG);
    X.cl = new THREE.Group(); scene.add(X.cl); const cm = [K2.mat("#ffffff", { roughness: 1, fog: false }), K2.mat("#c9d2dc", { roughness: 1, fog: false })]; for (let k = 0; k < 16; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(2.6 + kr(k) * 2.2, 24, 16), cm[k % 3 ? 0 : 1]); m.position.set((k % 8) * 2.6 - 9, (k >> 3) * 2.2 + kr(k, 2) * 1.5, kr(k, 3) * 2); m.scale.y = 0.75; X.cl.add(m); }
    // where everyone stands: [name, before x,z, after x,z]
    X.L = [["reed", -0.95, 1.5, -1.0, 7.2], ["twinA", 0.25, 3.3, -0.42, 8.6], ["twinB", 0.95, 3.5, 0.62, 8.5], ["mail", 0.9, -0.4, 1.15, 7.0], ["jog", -1.25, -1.8, -0.75, 5.4], ["dad", 0.1, -2.6, 0.8, 5.2], ["nan", -0.3, 0.3, 0.1, 6.0]]; X.p = (n) => X.L.find(q => q[0] === n);
    const c = ST.c, sh = (n, t0, dx) => { const q = X.p(n); return c(t0, V(q[1] + dx, 1.75, q[2] - 3.9), V(q[1] + dx, 1.6, q[2] - 3.5), V(q[1], 0.55, q[2] - 0.5), V(q[1], 0.82, q[2] - 0.3), 48); };
    X.c1 = 7.85; X.c2 = 8.95; X.d2 = 11.85; X.b2 = 14.45; X.m2 = 17.6; X.w2 = 21.0; X.v2 = 25.2;
    X.cuts = [c(0, V(0, 6.4, 9.4), V(0, 5.6, 8.4), V(0, 0, 0.2), null, 46), c(at("cal"), V(-0.05, 1.15, 8.5), V(0, 1.12, 8.85), V(0, 0.88, 11.4), null, 46),
      sh("reed", at("check"), 0.35), c(X.c1, V(0.5, 1.6, -0.35), V(0.5, 1.45, 0.05), V(0.6, 0.38, 2.9), V(0.6, 0.5, 3.0), 44), sh("mail", X.c2, -0.35),
      c(at("cloud"), V(0, 1.4, 6), V(0, 1.4, 6), V(0, 24, -40), null, 46), c(X.d2, V(0, 5.6, 8.6), V(0, 5.2, 8.0), V(0, 0, 0.2), null, 46), c(at("back"), V(-0.05, 1.1, 9.1), V(0, 1.1, 9.35), V(0, 0.95, 11.4), null, 42), c(X.b2, V(0, 1.12, 9.35), V(0, 1.12, 9.6), V(0, 1.02, 11.4), null, 42),
      c(at("moved"), V(0.0, 1.2, 12.6), V(0, 1.2, 12.2), V(0, 1.0, 7), null, 46), c(X.m2, V(0.1, 1.35, 11.4), V(0.1, 1.38, 10.9), V(0.05, 1.28, 8), null, 40),
      c(at("wave"), V(-0.35, 1.2, 9.3), V(-0.3, 1.2, 9.5), V(0.1, 1.02, 11.4), null, 44), c(X.w2, V(0.12, 1.3, 10.0), V(0.1, 1.3, 10.15), V(0.06, 1.3, 11.5), null, 42), c(at("end"), V(0.36, 1.2, 10.3), V(0.37, 1.2, 10.5), V(0.37, 1.16, 11.4), null, 38), c(X.v2, V(0.4, 1.3, 9.9), V(0.45, 1.45, 8.9), V(0.4, 1.2, 11.6), V(0.5, 1.28, 11.8), 42)];
  },
  route() { ev(0.02, "sting_small"); ev(at("check"), "click"); ev(X.c1, "click"); ev(X.c2, "click"); ev(at("cloud"), "whoosh"); ev(11.9, "dread"); ev(X.b2, "whoosh"); ev(at("moved"), "paper"); ev(at("moved") + 0.02, "sting"); ev(X.m2, "teacup"); ev(X.w2, "paper"); ev(23.2, "paper"); ev(X.v2 + 0.1, "teacup"); ev(26.2, "paper"); },
  update(t, name, f) {
    const { kid, cal, H: hl } = X; let focus = V(0, 0.5, 1); const cloud = t < 11.4 ? 0 : t < X.b2 ? ease((t - 11.9) / 0.7) : 1 - ease((t - X.b2 - 0.05) / 0.3), after = t >= at("moved"); ST.day(cloud); ST.shadow(7); X.cl.visible = X.sunD.visible = X.sunG.visible = name === "cloud" && t < X.d2; const u = ease((t - 10.6) / 1.1); X.cl.position.set(lerp(-34, 2, u), 24, -44); X.sunD.position.set(0, 27, -50); X.sunG.position.set(0, 27, -49); if (X.cl.visible) { ST.day(0.45 * u); renderer.toneMappingExposure = lerp(0.95, 0.75, u); }
    X.L.forEach(([n, x, z, x2, z2]) => { const p = ST.people.find(q => q.name === n); ST.stand(p, after ? x2 : x, after ? z2 : z, after ? 0 : Math.PI); ST.wave(p, after ? 1 + p.i * 0.13 : t + p.i * 0.13); p.head.rotation.set(after ? 0 : -0.06, 0, 0); p.face({ smile: 0.95, wide: after ? 0.5 : 0, blink: after ? 0 : p.idle(t + p.i * 0.7) }); });
    // Mrs. Hale has no shadow, and she is the one they never check
    ST.stand(hl, after ? 0.12 : 1.2, after ? 9.3 : 1.4, after ? 0 : Math.PI); ST.wave(hl, after ? 1.3 : t); hl.face({}); hl.eye2(0, 0); hl.head.rotation.set(0, 0, after ? 0.15 : 0); if (after && t > X.m2) hl.eye2(t > 18.3 && t < 18.5 ? 1 : 0, t > 18.6 && t < 18.8 ? 1 : 0);
    if (name === "check") hl.g.position.set(-1.35, 0, 3.7);
    if (name === "check") X.L.forEach(([n]) => { const p = ST.people.find(q => q.name === n); p.g.visible = t < X.c1 ? n === "reed" || n === "twinA" : t < X.c2 ? n.startsWith("twin") || n === "dad" : n === "mail" || n === "nan"; }); else ST.people.forEach(p => p.g.visible = true);
    if (name === "check") ST.people.forEach(p => { p.head.rotation.x = 0; });
    ST.stand(kid, -0.29, 11.5, Math.PI); ST.stand(cal, 0.29, 11.5, Math.PI); X.T.forEach(m => m.visible = false); X.hedge.visible = t < at("moved"); kid.g.visible = cal.g.visible = !(name === "hook" || name === "check" || name === "cloud" || name === "moved"); const rest = (p) => p.arm.forEach(({ a, b, h, s }) => { a.rotation.set(-0.15, 0, 0.12 * s); b.rotation.set(-0.3, 0, 0); h.rotation.set(0, 0, 0); h.curl(0.15); }); rest(kid); rest(cal); kid.head.rotation.set(0, 0, 0); cal.head.rotation.set(0, 0, 0); const talk = (a, b) => t > a && t < b ? 0.45 * Math.abs(Math.sin(t * 11) * Math.cos(t * 3.3)) : 0;
    if (name === "cal") { focus = V(0, 0.6, 11); cal.head.rotation.y = -0.4 * (1 - ease((t - 5) / 0.3)); kid.head.rotation.y = 0.35 * (1 - ease((t - 5.3) / 0.3)); cal.face({ smile: 0.8, open: talk(4.2, 6.4), brow: -0.3 }); kid.face({ brow: 0.4, blink: kid.idle(t) }); const q = cal.arm[1]; q.a.rotation.set(-1.15, 0, 0.35); q.b.rotation.set(-0.5, 0, 0); q.h.f.forEach(([a, b], i) => { const v = i === 1 ? 0 : 1; a.rotation.x = v * 1.4; b.rotation.x = v * 1.5; }); }
    if (name === "back") { focus = V(0, 0.6, 11); const s = t > X.b2 ? ease((t - X.b2 - 0.35) / 0.2) : 0; for (const [p, d] of [[kid, 1], [cal, -1]]) { p.face({ wide: 0.3 + 0.7 * s, brow: 0.5 + 0.4 * s, open: 0.5 * s, lx: t < X.b2 ? Math.sin(t * 5 + d) * 0.7 : 0, ly: t < X.b2 ? 0.5 : 0 }); p.head.rotation.x = t < X.b2 ? -0.12 : 0; } }
    if (name === "moved") focus = V(0, 0.6, 8);
    if (name === "wave" || name === "end") {
      focus = V(0.2, 0.6, 11); X.L.forEach(([n]) => { ST.people.find(q => q.name === n).g.visible = false; }); const wv = t * 0.85; ST.wave(cal, wv); cal.face({ smile: -0.6, brow: 1, wide: 0.4, open: talk(23.55, 25.2) || (name === "end" ? 0.12 : 0), lx: name === "wave" ? 0.7 : 0.1 }); X.T.forEach(m => m.visible = t > 21.6); ST.cry(X.T, t); kid.face({ brow: 0.8, wide: 0.6, lx: -0.8, open: talk(20.7, 22.0) }); kid.head.rotation.y = 0.6; kid.g.position.x = -0.8; cal.head.rotation.set(0.02, 0, 0.05 * Math.sin(t * 9) * (name === "end" ? 1 : 0));
      const q = cal.arm[0]; if (name === "end") { q.a.rotation.set(-0.9, 0, 0.3); q.b.rotation.set(-1.2, 0, 0.9); q.h.curl(0.8); } hl.g.visible = t > X.v2; ST.stand(hl, 0.78, 12.35, Math.PI); ST.wave(hl, wv); hl.head.rotation.set(0.05, 0, 0.18); hl.eye2(t > 26.0 && t < 26.2 ? 1 : 0, t > 26.3 && t < 26.5 ? 1 : 0);
    } else hl.g.visible = true;
    return focus;
  },
  shot(n, f, t) { return ST.cut(X.cuts, t, TL.total); },
};
