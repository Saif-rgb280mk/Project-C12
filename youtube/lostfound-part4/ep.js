"use strict";
// LOST AND FOUND, part 4: nobody remembers Mia. No jump scare; the fear is the missing plate and the closing lid.
const M = LF.mix, X = {}, TB = LF.TAB, CL = LF.CLO, OF = LF.OFF;
window.EP = {
  title: "Lost and Found", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#d9c2ff", vignette: 0.2, sunOffset: [2.6, 6, 4.6], captionY: (b, t) => b === "spell" ? 0.8 : 0.7,
  build() {
    LF.init(); LF.hall(); LF.office(); X.T = LF.table(); X.C = LF.closet(); X.kid = K2.person({ top: "#2f9fa8", trim: "#1f7f88", pants: "#3d5a8f", hair: "#4a2c18", shoes: "#3a66c8", lace: "#ffffff" }); X.mom = LF.mom();
    X.rain = LF.raincoat(0.72, 0.75); scene.add(X.rain); X.O = LF.letter("O", 0.052, X.rain); X.O.position.set(0, -0.02, -0.052);
    X.shoe = K2.shoe({}); X.key = LF.key(); X.rab = LF.rabbit(); scene.add(X.shoe); X.items = [X.shoe, X.key, X.rab]; X.tags = ["S", "I", "M", "O"].map(ch => LF.letter(ch, 0.12)); X.small = LF.raincoat(0.42); scene.add(X.small);
    // the box from inside, looking up: four walls, a square of light, a lid
    const D = X.in = new THREE.Group(); D.position.set(LF.IN, 0, 0); scene.add(D); const w = K2.cloth("#c48a4e", "wood", 1, { side: THREE.DoubleSide }); for (const [x, z, r] of [[0, -0.9, 0], [0, 0.9, 0], [-1.2, 0, 1.571], [1.2, 0, 1.571]]) lfPlane(r ? 1.8 : 2.4, 2.4, w, x, 1.2, z, 0, r, D);
    X.lid = new THREE.Group(); X.lid.position.set(0, 2.4, 0.92); X.lid.rotation.order = "YXZ"; X.lid.rotation.y = Math.PI; D.add(X.lid); K2.add(K2.rbox(2.5, 0.06, 1.86, 0.02), w, 0, 0, 0.93, X.lid); LF.heap(D, [[-0.6, 0.35, -0.3, "#5b7fb8", "knit"], [0.7, 0.4, -0.4, "#b8433e", "weave"]]); X.K = LF.keeper(); X.K.g.visible = false;
    const c = (n, a, b, l0, l1, fov, h) => [n, (u) => ({ pos: M(a, b, ease(u)), look: M(l0, l1 || l0, ease(u)), fov, hand: h })];
    X.p2 = 1.72; X.b2 = at("bell", 0.42); X.co = 15.55; X.v = 17.45; X.e2 = at("end", 0.3); X.ltr = [21.5, 22.0, 22.4, 22.8];
    X.cuts = [c(0, V(TB + 0.06, 1.62, 0.35), V(TB + 0.04, 1.62, 0.0), V(TB, 1.6, -2), null, 50), c(X.p2, V(TB + 0.25, 1.35, 0.35), V(TB + 0.2, 1.36, 0.18), V(TB, 1.36, -0.75), null, 40),
      c(at("plates"), V(TB + 0.1, 2.5, 1.6), V(TB + 0.1, 2.3, 1.45), V(TB, 0.7, -0.05), null, 62), c(at("plates", 0.55), V(TB + 0.75, 1.75, 1.5), V(TB + 0.6, 1.5, 1.1), V(TB + 0.2, 0.72, -0.05), V(TB + 0.42, 0.74, 0.2), 50),
      c(at("room"), V(CL + 0.1, 1.45, 2.1), V(CL + 0.03, 1.4, 1.35), V(CL, 1.25, 0), null, 50), c(at("bell"), V(OF + 0.12, 1.12, 1.05), V(OF + 0.08, 1.13, 0.85), V(OF, 1.13, -0.2), null, 40), c(X.b2, V(OF + 0.3, 1.35, 1.2), V(OF + 0.12, 1.3, 1.0), V(OF, 0.98, 0.1), null, 44),
      c(at("coat"), V(OF + 0.12, 1.15, 0.95), V(OF + 0.05, 1.12, 0.8), V(OF, 1.02, 0.18), null, 48), c(X.co, V(OF + 0.03, 1.27, 0.98), V(OF + 0.01, 1.27, 0.72), V(OF, 1.235, 0.23), null, 36), c(X.v, V(OF + 0.04, 1.1, 0.78), V(OF + 0.02, 1.11, 0.62), V(OF, 1.17, -0.2), null, 38),
      c(at("spell"), V(OF - 0.02, 1.38, 1.85), V(OF, 1.34, 1.7), V(OF, 0.95, 0.15), null, 52), c(at("spell", 0.52), V(OF + 0.6, 1.2, 1.5), V(OF + 0.45, 1.18, 1.35), V(OF + 0.0, 0.98, 0.2), null, 52),
      c(at("end"), V(-0.1, 1.35, 0.35), V(-0.2, 1.3, 0.1), V(-0.7, 0.85, -1.0), null, 48), c(X.e2, V(LF.IN, 0.55, 0.45), V(LF.IN, 0.6, 0.4), V(LF.IN, 2.4, -0.1), null, 74)];
  },
  route() { ev(0.02, "sting_small"); ev(at("plates"), "coin"); ev(at("plates", 0.55), "sting_small"); ev(at("room", 0.12), "creak"); ev(at("room", 0.6), "hanger"); ev(X.b2 + 0.2, "cloth"); ev(X.co, "sting_small"); X.ltr.forEach(t => ev(t, "pop")); ev(at("spell", 0.55), "sting_small"); ev(X.e2, "hush"); ev(28.55, "creak"); ev(29.1, "thud"); ev(30.2, "hanger"); },
  update(t, name, f) {
    const { T, C, kid, mom, rain, K, in: IN } = X, b = S.bell; LF.night(0); setSky("#4a9be8", "#cfe8f7", 30, 140); let focus = V(TB, 1, 0); kid.g.visible = mom.g.visible = false; rain.visible = X.small.visible = false; X.tags.forEach(q => q.visible = false); X.items.forEach(q => q.visible = false); S.pen.visible = false; K.g.visible = false; S.box.visible = true;
    if (name === "hook" || name === "plates") { const top = name === "hook"; mom.g.visible = true; mom.g.position.set(TB, 0, -1.0); mom.walk(0, 0); mom.face({ smile: 0.8, wide: 0.25, open: 0 }); mom.head.rotation.set(-0.02, 0.1, t > 2.3 && top ? 0.12 * ease((t - 2.3) / 0.3) : 0.05); if (t < X.p2) mom.g.visible = false; if (!top) { mom.g.position.set(TB + 0.0, 0, -0.95); mom.arm.forEach(({ a, b: e, s }) => { a.rotation.set(-0.6, 0, 0.15 * s); e.rotation.x = -0.6; }); mom.head.rotation.x = 0.3; } T.plates.forEach((p, i) => { const u = top ? 1 : ease((t - 3.3 - i * 0.28) / 0.2); p.visible = u > 0; p.position.y = 0.768 + 0.12 * (1 - u); }); }
    if (name === "room") { focus = V(CL, 1, 0); C.dr.rotation.y = -1.9 * ease((f - 0.1) / 0.45); C.coats.forEach((c, i) => { c.rotation.z = Math.sin(t * 3 + i) * 0.05 * (1 - f * 0.6); }); }
    const bell = (o) => { focus = V(OF, 0.8, 0); b.torso.rotation.x = 0.1; b.head.rotation.set(o.hx || 0, 0, o.hz || 0); b.face(o.face); b.arm.forEach(({ a, b: el, h, s }) => { a.rotation.set(o.ax == null ? -0.55 : o.ax, 0, (o.az || 0.18) * s); el.rotation.set(o.ex == null ? -1.0 : o.ex, 0, -0.45 * s); h.curl(o.curl || 0.25); }); };
    if (name === "bell") bell({ hx: lerp(0.36, -0.08, ease((t - 8.7) / 0.5)), face: { ly: t < 8.75 ? -0.9 : 0, wide: 0.35 * ease((t - 8.8) / 0.3), brow: 0.6, smile: -0.3, blink: t > 10 ? b.idle(t) : 0 } });
    if (t >= X.b2 && name === "bell") { const u = ease((t - X.b2) / 1.2); rain.visible = true; rain.position.set(OF, lerp(0.72, 1.2, u), 0.2); rain.rotation.set(0, 0, Math.sin(t * 3) * 0.03); bell({ hx: 0.1, ax: lerp(-0.5, -0.95, u), ex: lerp(-0.6, -0.75, u), az: 0.02, curl: 0.6, face: { ly: -0.5, brow: 0.8, smile: -0.4 } }); }
    if (name === "coat" && t < X.v) { rain.visible = true; rain.position.set(OF, 1.28, 0.28); rain.rotation.set(0, t >= X.co ? 0 : Math.sin(t * 1.6) * 0.18, 0); bell({ hx: 0.08, ax: -0.95, ex: -0.75, az: 0.02, curl: 0.6, face: { ly: -0.5, brow: 0.8, smile: -0.4, blink: b.idle(t) } }); if (t >= X.co) b.g.visible = false; else b.g.visible = true; } else b.g.visible = true;
    S.photo.visible = t < X.b2 || t > X.v && name === "coat";
    if (t >= X.v && name === "coat") { const k = t > 17.73 && t < 20.9 ? Math.abs(Math.sin(t * 10) * Math.cos(t * 3.7)) : 0, up = ease((t - 19.3) / 0.5); bell({ hx: lerp(0.18, 0, up), face: { ly: -0.7 * (1 - up), brow: 1, smile: -0.6, open: 0.4 * k, blink: Math.max(b.idle(t), 0.25) } }); }
    if (name === "spell") {   // the four things in a row, letters popping up on the beat
      b.g.visible = f > 0.5; bell({ hx: 0.05, face: { brow: 1, wide: 0.6, smile: -0.4, ly: -0.3 } }); X.items.forEach(q => q.visible = true); X.small.visible = true; X.shoe.scale.setScalar(0.85); X.shoe.position.set(OF - 0.28, 0.787, 0.22); X.shoe.rotation.y = 0.6; X.key.scale.setScalar(1.6); X.key.position.set(OF - 0.095, 0.875, 0.22); X.key.rotation.set(0, 0, 0); X.rab.scale.setScalar(0.72); X.rab.position.set(OF + 0.09, 0.85, 0.22); X.small.position.set(OF + 0.29, 1.03, 0.22);
      X.tags.forEach((g, i) => { const u = (t - X.ltr[i]) / 0.18, s = u <= 0 ? 0.001 : u < 1 ? 1.5 - 0.5 * u : 1; g.visible = u > 0; g.scale.setScalar(s); g.position.set(OF - 0.285 + i * 0.19, 1.13, 0.25); g.rotation.set(0, 0, Math.sin(t * 3 + i) * 0.05); }); focus = V(OF, 0.8, 0);
    }
    if (name === "end") {
      kid.leg.forEach(l => { l.a.visible = t < X.e2; });
      if (t < X.e2) { focus = V(-0.7, 0.7, -1); kid.g.visible = true; kid.g.position.set(-0.74, 0, -0.62); kid.g.rotation.y = Math.PI; kid.walk(0, 0); kid.torso.rotation.x = 0.75 * ease(f / 0.28); kid.head.rotation.x = 0.2; kid.face({}); kid.arm.forEach(({ a, b: e, s }) => { a.rotation.set(-0.9, 0, 0.2 * s); e.rotation.x = -0.3; }); }
      else { focus = V(LF.IN, 2, 0); const shut = ease((t - 28.55) / 0.55), fall = ease((t - 28.0) / 0.5); X.lid.rotation.x = lerp(-1.9, 0, shut); setSky("#fff6dc", "#ffe9b8", 30, 140); kid.g.visible = t < 28.75; kid.g.position.set(LF.IN, 1.62, -1.08); kid.g.rotation.y = 0; kid.walk(0, 0); kid.torso.rotation.x = 1.15; kid.head.rotation.x = 0.35; kid.arm.forEach(({ a, b: e, s }) => { a.rotation.set(-1.3, 0, 0.35 * s); e.rotation.x = -0.2; }); kid.face({ wide: 0.8, brow: 0.7, open: 0.3, ly: -0.3 }); renderer.toneMappingExposure = lerp(0.94, 0.3, shut);
        if (t > 29.75) { K.g.visible = true; K.g.scale.setScalar(0.62); K.g.position.set(LF.IN, 0.42, -0.35); K.g.rotation.set(0.62, 0, 0); K.head.rotation.set(0.3, 0, 0.25 * ease((t - 30.5) / 0.3)); K.eyes(0, -0.5, ease((t - 30.5) / 0.3) * 1.5); renderer.toneMappingExposure = lerp(0.3, 0.8, ease((t - 29.75) / 0.5)); } }
    }
    return focus;
  },
  shot(n, f, t) { return LF.cut(X.cuts, t, TL.total); },
};
