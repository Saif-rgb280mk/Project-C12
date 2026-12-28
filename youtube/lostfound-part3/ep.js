"use strict";
// LOST AND FOUND, part 3: the rack. The series' one loud scare is here, on "It had buttons for eyes".
const M = LF.mix, X = {}, Z = { a: -2.2, b: -4.2 };
window.EP = {
  title: "Lost and Found", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#ffb3cb", vignette: 0.2, captionY: () => 0.7, sunOffset: [2.6, 6, 4.6],
  build() {
    LF.init(); LF.hall(); S.box.visible = false; X.K = LF.keeper(); X.kid = K2.person({ top: "#2f9fa8", trim: "#1f7f88", pants: "#3d5a8f", hair: "#4a2c18", shoes: "#3a66c8", lace: "#ffffff" }); X.mia = LF.mia(); X.rab = LF.rabbit("M");
    const sg = K2.add(K2.rbox(0.02, 0.24, 0.62, 0.008), K2.mat("#fff"), -1.73, 1.98, -5.5); const l = lfPlane(0.6, 0.22, K2.mat("#fff", { map: K2.tex(512, 188, (q) => { q.fillStyle = "#ffd84a"; q.fillRect(0, 0, 512, 188); q.fillStyle = "#c0392b"; q.font = "900 92px DejaVu Sans"; q.textAlign = "center"; q.fillText("CLASS 2B", 256, 126); }) }), -1.717, 1.98, -5.5, 0, Math.PI / 2);
    const c = (n, a, b, l0, l1, fov, h) => [n, (u) => ({ pos: M(a, b, ease(u)), look: M(l0, l1 || l0, ease(u)), fov, hand: h })];
    const rabP = () => X.rab.position.clone(), c1 = X.c1 = 1.95, tn = at("turn"); X.scare = 17.62; X.many = 18.6; X.ear = at("rabbit", 0.56); X.e2 = 28.72;
    X.cuts = [c(0, V(0.35, 1.35, 1.9), V(0.3, 1.3, 1.6), V(-0.75, 1.2, Z.a), null, 52), c(c1, V(0.0, 0.75, -0.6), V(-0.2, 0.42, -0.9), V(-0.75, 0.5, Z.a), V(-0.75, 0.12, Z.a + 0.1), 46),
      c(at("feet"), V(-0.82, 0.26, -1.15), V(-0.7, 0.3, -1.28), V(-0.86, 0.08, Z.a), V(-0.72, 0.1, Z.a + 0.1), 40), c(at("feet", 0.5), V(-0.2, 0.32, -1.35), V(-0.36, 0.27, -1.6), V(-0.6, 0.08, Z.a + 0.1), null, 36),
      c(at("walk"), V(-0.05, 1.15, 1.5), V(-0.05, 1.15, 1.35), V(-0.15, 1.1, -1), null, 50, 4), c(at("closer"), V(0.62, 1.2, 0.35), V(0.6, 1.2, 0.2), V(0.35, 1.15, -1), null, 48), c(at("closer", 0.42), V(0.25, 1.45, 0.2), V(0.1, 1.42, -0.7), V(-0.75, 1.25, Z.b), null, 40),
      c(at("yell"), V(0.95, 1.5, -2.2), V(0.85, 1.5, -2.4), V(-1.2, 1.25, -5.0), null, 48), c(at("yell", 0.52), V(0.25, 1.18, 0.75), V(0.22, 1.16, 0.5), V(0.3, 1.12, -1), null, 50, 8),
      c(tn, V(0.2, 1.35, -1.6), V(-0.05, 1.5, -2.1), V(-0.75, 1.35, Z.b), V(-0.75, 1.75, Z.b), 52), c(X.scare, V(-0.72, 2.2, -2.7), V(-0.75, 2.25, -3.35), V(-0.75, 2.24, Z.b), null, 40, 10), c(X.many, V(-0.55, 2.2, -3.18), V(-0.62, 2.24, -3.32), V(-0.84, 2.25, Z.b), null, 46),
      c(at("rabbit"), V(-0.3, 1.55, -1.35), V(-0.36, 1.52, -1.6), V(-0.62, 1.55, Z.b), null, 54), [X.ear, (u) => ({ pos: rabP().add(V(0.1, 0.32, 0.72 - 0.16 * ease(u))), look: rabP().add(V(0.02, 0.17, 0)), fov: 34 })],
      c(at("end"), V(0.55, 1.0, 0.95), V(0.55, 1.0, 0.8), V(0.62, 0.92, -0.5), null, 58, 4), c(26.3, V(0.8, 0.98, 0.5), V(0.8, 0.98, 0.36), V(0.85, 0.94, -0.5), null, 46), c(X.e2, V(0.75, 0.98, 1.0), V(0.75, 1.2, 2.5), V(0.85, 0.8, -0.5), V(0.95, 1.2, -0.6), 48)];
  },
  route() { ev(0.02, "sting_small"); ev(X.c1, "whoosh"); ev(at("feet"), "thud"); ev(at("feet", 0.5), "sting_small"); ev(at("closer", 0.42), "hanger"); ev(at("closer", 0.45), "thud"); ev(16.25, "hanger"); ev(16.7, "cloth"); ev(17.0, "hanger"); ev(X.scare, "sting"); ev(X.many + 0.1, "cloth"); ev(20.4, "cloth"); ev(X.ear, "sting_small"); ev(28.72, "hush"); ev(29.0, "hanger"); },
  update(t, name, f) {
    const { K, kid, mia, rab } = X, tn = at("turn"), tk = V(0.35, 0, -1); let focus = V(-0.75, 0.9, Z.a); LF.night(0); renderer.toneMappingExposure = 0.94 - 0.24 * ease((t - tn) / 0.4) * (1 - ease((t - at("end")) / 0.3)) - 0.26 * ease((t - X.e2) / 0.4);
    kid.g.visible = mia.g.visible = rab.visible = false; K.g.visible = true; K.g.scale.setScalar(1); K.sway(t, 0.3); K.arm.forEach(q => { q.a.rotation.set(0, 0, 0.1 * q.s); q.b.rotation.set(0, 0, 0); q.h.curl(0.3); });
    const back = t < X.scare + 0.0 ? 1 : 0; K.g.position.set(-0.75, 0, t < at("closer", 0.42) ? Z.a : Z.b); K.g.rotation.y = 0; K.rack(t < X.scare); K.boot.visible = K.shoe.visible = t > 1.2;
    // turned away until it is called. Each coat turns on its own, then the hood
    const turn = (d) => ease((t - tn - d) / 0.35); K.coats.forEach((c, i) => { c.rotation.y = c.userData.r + Math.PI * (1 - turn(0.1 + (6 - i) * 0.11)); const p = c.userData.p, a = Math.PI * (1 - turn(0.1 + (6 - i) * 0.11)); c.position.set(p.x * Math.cos(a) + p.z * Math.sin(a), p.y, -p.x * Math.sin(a) + p.z * Math.cos(a)); });
    K.yellow.visible = true; K.head.rotation.set(0.1 * (1 - turn(1.1)), Math.PI * (1 - turn(1.12)), 0); K.eyes(0, 0, 0);
    if (name === "feet" || t < at("feet")) { K.shoe.position.y = K.boot.position.y = 0; const tap = t > 6.3 && t < 7.4 ? Math.max(0, Math.sin((t - 6.3) * 11)) * 0.02 : 0; K.shoe.position.y = tap; K.shoe.rotation.x = -tap * 7; }
    if (name === "walk") { kid.g.visible = true; kid.g.position.set(-0.05, 0, lerp(-2.6, 0.1, f)); kid.g.rotation.y = 0; kid.walk(t * 8, 0.55); kid.face({ lx: -0.9, smile: -0.2, brow: 0.3, blink: 0 }); kid.head.rotation.set(0, 0, 0); focus = V(-0.2, 0.9, kid.g.position.z); }
    if (name === "closer" && f < 0.42) { kid.g.visible = true; kid.g.position.set(0.35, 0, -1); kid.g.rotation.y = 0.2; kid.walk(0, 0); kid.head.rotation.set(0, -0.95 * ease(f / 0.2), 0); kid.face({ wide: 0.9 * ease(f / 0.25), brow: 0.6, lx: -0.8, open: 0.3 }); focus = V(0.3, 0.9, -1); }
    if (t >= at("closer", 0.42) && t < at("yell", 0.52)) focus = V(-0.9, 0.9, Z.b);
    if (name === "yell" && f >= 0.52) { kid.g.visible = true; kid.g.position.set(0.3, 0, -1); kid.g.rotation.y = 0; kid.walk(0, 0); kid.head.rotation.set(-0.08, 0, 0); const o = Math.max(0, Math.sin((t - at("yell", 0.52)) * 7)); kid.face({ open: 0.4 + 0.6 * o, brow: 0.7, wide: 0.6 }); kid.arm.forEach(({ a, b, h, s }) => { a.rotation.set(-0.4, 0, (2.1 + Math.sin(t * 16) * 0.3) * s); b.rotation.x = -0.5; h.curl(0); }); focus = V(0.3, 0.9, -1); }
    if (name === "turn" || name === "rabbit") focus = V(-0.75, 1.3, Z.b);
    if (t >= X.scare && name === "turn") { const u = t - X.scare; K.up.rotation.x = 0.1 * ease(u / 0.12); K.eyes(Math.sin(t * 3) * 0.15, 0, t < X.many ? 0 : ease((t - X.many - 0.12) / 0.5) * 2.6); K.head.rotation.z = 0.3 * ease((t - X.many - 0.15) / 0.3); }
    if (name === "rabbit") {   // offers a trade
      const u = ease((t - 20.2) / 0.9), q = K.arm[1]; K.head.rotation.z = 0.22; K.eyes(0.3, -0.25); q.a.rotation.set(-0.95 * u, 0, -0.12 * u); q.b.rotation.set(-0.55 * u, 0, 0); q.h.curl(0.35); K.g.updateMatrixWorld(true); const p = q.h.localToWorld(V(0, -0.17, 0)); rab.visible = true; rab.scale.setScalar(1.25); rab.position.copy(p).add(V(0, -0.02, 0.05)); rab.rotation.set(-0.12, 0.25, Math.sin(t * 3) * 0.07);
      focus = V(-0.7, 1.2, -3.6);
    } else rab.scale.setScalar(1);
    if (name === "end") {
      const g = ease((t - 24.75) / 0.25), talk = t > 26.37 && t < 28.6 ? Math.abs(Math.sin(t * 11) * Math.cos(t * 3.3)) : 0; focus = V(0.6, 0.8, -0.5); kid.g.visible = mia.g.visible = true; kid.g.position.set(0.32, 0, -0.5); kid.g.rotation.y = 0; kid.walk(0, 0); kid.torso.rotation.z = -0.03 * g; kid.head.rotation.set(0.25 * g, 0.6 * g, 0); kid.face({ wide: 0.7, brow: 0.8, ly: -0.6, lx: 0.5, open: 0.25 }); kid.arm.forEach(({ a, b, h, s }) => { a.rotation.set(0, 0, 0.12 * s); b.rotation.set(-0.1, 0, 0); h.curl(0.2); });
      mia.g.position.set(0.78, 0, -0.42); mia.g.rotation.y = -0.05; mia.walk(0, 0); mia.arm[0].a.rotation.set(-0.5 * g, 0, -0.62 * g); mia.arm[0].b.rotation.set(-0.5 * g, 0, 0); mia.arm[0].h.curl(0.7 * g); mia.face({ smile: 0.6, open: talk * 0.5, blink: mia.idle(t) }); mia.head.rotation.set(-0.12, t > X.e2 ? 0 : -0.25, 0.05); mia.arm[1].a.rotation.set(-0.15, 0, 0.75); mia.arm[1].b.rotation.set(-0.35, 0, 0.35); mia.arm[1].h.curl(0.5); LF.touch(mia.g, mia.arm[0].h, V(0, -0.08, 0), kid.arm[1].b, V(0.02, -0.12, 0.03)); mia.g.position.y = 0;
      // the other hand is already being held
      K.g.visible = t >= X.e2 - 0.02; K.g.position.set(1.36, 0, -0.95); K.g.rotation.y = -0.2; K.g.scale.setScalar(0.98); K.head.rotation.set(0.35, -0.35 + 0.35 * ease((t - 29.9) / 0.2), 0.2); K.eyes(0, ease((t - 30.15) / 0.25) * -0.2, ease((t - 30.15) / 0.3) * 1.4); K.arm[0].a.rotation.set(-0.55, 0, 0.02); K.arm[0].b.rotation.set(0.12, 0, 0.0); K.arm[0].h.curl(0.75); LF.touch(K.g, K.arm[0].h, V(0, -0.09, 0.03), mia.arm[1].h, V(0, -0.06, 0)); const gy = K.g.position.y; K.g.position.y = 0; K.up.position.y = -gy * 0;
    }
    return focus;
  },
  shake(n, f, t) { const u = t - X.scare; return u > 0 && u < 0.5 ? 0.03 * (1 - u / 0.5) : 0; },
  shot(n, f, t) { return LF.cut(X.cuts, t, TL.total); },
};
