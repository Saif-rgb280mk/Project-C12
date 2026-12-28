"use strict";
// LOST AND FOUND, part 2: it comes to collect.
const M = LF.mix, X = {}, HX = LF.HO;
window.EP = {
  title: "Lost and Found", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#ffb3cb", vignette: 0.2, captionY: () => 0.7, sunOffset: [2.6, 6, 4.6],
  build() {
    LF.init(); LF.outside(); LF.bed(); X.front = LF.door(HX, "#a8432f", { slot: true }); X.back = LF.door(HX + 5, "#4f7f5a", { glass: true, wall: "#cfc28e" }); X.bath = LF.window(HX + 10); LF.lamp(HX - 0.9, 1.9, 1.3); LF.lamp(HX + 4.2, 1.9, 1.2); LF.lamp(HX + 9.3, 1.9, 1.2);
    X.kid = K2.person({ top: "#2f9fa8", trim: "#1f7f88", pants: "#3d5a8f", hair: "#4a2c18", shoes: "#3a66c8", lace: "#ffffff" }); X.mia = LF.mia(); X.rab = LF.rabbit(); X.K = LF.keeper(); X.K.g.position.set(LF.OUT + 0.75, 0, -3.4); X.K.head.traverse(o => { }); X.K.btn.forEach(b => b.visible = false);
    X.hand = LF.arm(); X.key = LF.key(); X.tag = LF.letter("I", 0.05); X.glove = LF.glove("#7b2f3a", 1); X.sleeve = K2.add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 10), K2.mat("#000")); X.sleeve.visible = false;
    // window frame for the last shot
    X.fr = new THREE.Group(); scene.add(X.fr); const w = K2.mat("#fbf6ea"); for (const x of [-0.62, 0.62]) K2.add(K2.rbox(0.05, 1.9, 0.05), w, x, 0, 0, X.fr); for (const y of [-0.9, -0.42, 0.95]) K2.add(K2.rbox(1.3, 0.05, 0.05), w, 0, y, 0, X.fr); for (const s of [-1, 1]) K2.add(K2.rbox(0.3, 2.2, 0.06, 0.028), K2.cloth("#e8703a", "knit", 4), 0.68 * s, 0, 0.08, X.fr); X.fr.position.set(LF.OUT + 0.6, 1.5, 0.5);
    const c = (n, a, b, l, fov, h) => [n, (u) => ({ pos: M(a, b, ease(u)), look: l, fov, hand: h })];
    X.c = { a: 1.78, l1: at("locks"), l2: 6.0, l3: 6.85, g: 13.55, e: 28.05 };
    X.cuts = [c(0, V(HX - 0.2, 1.34, 1.35), V(HX - 0.12, 1.3, 1.1), V(HX + 0.12, 1.12, 0.35), 40), c(X.c.a, V(HX - 0.35, 1.25, 1.5), V(HX + 0.05, 1.12, 0.75), V(HX + 0.3, 1.08, 0), 44, 4),
      c(X.c.l1, V(HX + 0.22, 1.22, 0.52), V(HX + 0.24, 1.2, 0.44), V(HX + 0.36, 1.1, 0), 42), c(X.c.l2, V(HX + 5.05, 1.25, 1.25), V(HX + 5.1, 1.22, 1.1), V(HX + 5.2, 1.2, 0), 48), c(X.c.l3, V(HX + 10.2, 1.45, 1.9), V(HX + 10.1, 1.45, 1.6), V(HX + 10, 1.5, 0), 44),
      c(at("mia"), V(HX - 0.5, 0.95, 2.25), V(HX - 0.5, 0.95, 2.05), V(HX - 0.62, 0.86, 1.0), 42), c(at("slot"), V(HX + 0.32, 1.2, 0.75), V(HX + 0.24, 1.14, 0.62), V(HX + 0.02, 0.98, 0.03), 42), c(X.c.g, V(HX - 0.42, 1.16, 0.72), V(HX - 0.36, 1.13, 0.64), V(HX, 0.98, 0.1), 42),
      c(at("empty"), V(HX - 0.14, 1.42, 0.85), V(HX - 0.05, 1.3, 0.62), V(HX, 1.03, 0.2), 38), c(at("quiet"), V(HX - 0.3, 1.2, 3.5), V(HX - 0.3, 1.2, 3.2), V(HX - 0.3, 0.92, 0.9), 44, 4),
      c(at("pillow"), V(LF.BED + 0.35, 1.25, 0.6), V(LF.BED + 0.1, 0.95, 0.12), V(LF.BED, 0.69, -0.22), 40), c(at("end"), V(LF.BED - 1.05, 0.98, 1.3), V(LF.BED - 1.08, 0.97, 1.08), V(LF.BED - 1.2, 0.93, 0), 42),
      c(X.c.e, V(LF.OUT + 0.6, 1.5, 2.1), V(LF.OUT + 0.68, 1.55, 1.25), V(LF.OUT + 0.72, 1.45, -3.4), 46)];
  },
  route() { ev(0.02, "sting_small"); ev(0.4, "coin"); for (const t of [2.4, 2.75, 3.4, 3.75]) ev(t, "unlock"); for (const t of [6.98, 7.32, 7.66]) ev(t, "unlock"); ev(6.85, "hanger"); ev(12.4, "coin"); ev(13.7, "creak"); ev(14.0, "cloth"); ev(15.6, "hush"); ev(at("pillow", 0.55), "coin"); ev(at("pillow", 0.72), "sting_small"); ev(28.05, "hush"); ev(28.7, "hanger"); },
  update(t, name, f) {
    const { kid, mia, rab, K, hand, key, tag, glove, front, c } = X, day = t >= at("pillow"); LF.night(day ? 0 : 1); setSky(day ? "#4a9be8" : "#16264d", day ? "#cfe8f7" : "#3a5c9c", 30, 140); let focus = V(HX, 1, 0.5);
    EP.sunOffset = day ? [2.6, 6, 4.6] : [-2.4, 5, 5];
    for (const o of [hand, key, tag, glove, rab]) o.visible = false; kid.g.visible = mia.g.visible = false; X.fr.visible = false; key.scale.setScalar(1.7); front.flap.rotation.x = 0; front.knob.rotation.z = X.back.knob.rotation.z = 0; front.latch.rotation.z = X.back.latch.rotation.z = X.bath.latch.rotation.z = 0; X.K.sway(t);
    const jig = (t0) => { const q = t - t0; return q > 0 && q < 0.3 ? Math.sin(q * 60) * 0.5 * (1 - q / 0.3) : 0; };
    if (t < c.a) { const P = V(HX + 0.12, 1.12 + 0.12 * (1 - ease(t / 0.5)), 0.38), sw = Math.sin(t * 7) * 0.25 * Math.exp(-t); key.visible = hand.visible = true; key.position.copy(P); key.rotation.set(0, 0.1, sw); hand.position.copy(P).add(V(0.015, 0.215, 0.03)); hand.rotation.set(0.15, 0.25, -0.12); hand.hand.curl(0.7); }
    if (t < c.l2) { const j = jig(2.4) + jig(2.75) + jig(3.4) + jig(3.75) + jig(5.35) + jig(5.65); front.knob.rotation.z = j * 1.3; front.latch.rotation.z = j; }
    if (t >= c.l2 && t < c.l3) { const j = jig(6.08) + jig(6.4); X.back.knob.rotation.z = j * 1.3; X.back.latch.rotation.z = j; focus = V(HX + 5, 1, 0.5); }
    if (t >= c.l3 && name === "locks") { X.bath.latch.rotation.z = (jig(6.98) + jig(7.32) + jig(7.66)) * 0.6; S.shade.position.x = lerp(-0.5, 0.05, ease((t - c.l3) / 0.9)); focus = V(HX + 10, 1, 0.5); }
    if (name === "mia" || name === "quiet") {
      const q = name === "quiet", lf = q ? Math.abs(Math.sin(t * 9)) : 0; mia.g.visible = rab.visible = true; mia.g.position.set(HX - 0.62, 0, 1.0); mia.g.rotation.y = q ? 0.35 : 0.1; mia.walk(0, 0); mia.idle(t); mia.arm[0].a.rotation.set(-0.5, 0, 0.1); mia.arm[0].b.rotation.set(-1.3, 0, 0.5); mia.arm[1].a.rotation.set(-0.5, 0, -0.1); mia.arm[1].b.rotation.set(-1.3, 0, -0.5); mia.arm.forEach(a => a.h.curl(0.6));
      mia.face(q ? { smile: 1, open: 0.55 * lf, blink: 0.35 } : { brow: 0.6, smile: -0.4, open: t > 9.6 ? 0.45 * Math.abs(Math.sin(t * 12)) : 0, blink: mia.idle(t) }); mia.head.rotation.set(q ? -0.12 : -0.08, q ? 0.4 : 0, Math.sin(t * 2) * 0.05); mia.torso.position.y = q ? lf * 0.008 : 0; rab.position.set(HX - 0.6, 0.71, 1.21); rab.rotation.set(0.1, 0.1, 0.12);
      if (q) { kid.g.visible = true; kid.g.position.set(HX - 0.02, 0, 0.9); kid.g.rotation.y = -0.45; kid.walk(0, 0); kid.face({ smile: 1, open: 0.7 * lf, blink: 0.3 }); kid.head.rotation.set(-0.15, -0.35, 0.06); kid.arm[1].a.rotation.set(-0.3, 0, 0.2); kid.arm[1].b.rotation.x = -1.6; } focus = V(HX - 0.3, 0.6, 0.9);
    }
    if (name === "slot") {
      if (t < c.g) { const u = ease((t - 11.6) / 1.2), z = lerp(0.36, 0.1, u); front.flap.rotation.x = -1.2 * ease((t - 11.9) / 0.3) * (1 - ease((t - 13.2) / 0.2)); key.visible = hand.visible = t < 13.3; key.rotation.set(-Math.PI / 2, 0, 0); key.position.set(HX, 0.98, z - 0.02); hand.position.set(HX + 0.03, 1.0, z + 0.21); hand.rotation.set(Math.PI / 2 + 0.1, 0, 0.1); hand.hand.curl(0.18); }
      else { const u = ease((t - 13.65) / 0.45), g = ease((t - 14.2) / 0.3), back = ease((t - 14.7) / 0.35); front.flap.rotation.x = -1.35 * u; glove.visible = key.visible = true; const z = lerp(-0.12, 0.24, u) - back * 0.06; glove.position.set(HX, 0.985, z - 0.14); glove.rotation.set(-Math.PI / 2, 0, 0); glove.scale.setScalar(1.2); glove.curl(lerp(0.0, 0.8, g)); key.position.set(HX + 0.005, 0.93, lerp(0.24, z + 0.05, g)); key.rotation.set(-Math.PI / 2 + 0.6, 0, 0.3); }
    }
    if (name === "empty") {   // it turns, and we look straight into the cuff
      const u = ease((t - 15.6) / 0.7); front.flap.rotation.x = -1.35; glove.visible = key.visible = true; glove.scale.setScalar(1.3); glove.position.set(HX, 1.05, 0.17 + 0.04 * u); glove.rotation.set(lerp(-1.4, 0.75, u), 0, Math.sin(t * 2) * 0.05); glove.curl(0.85); glove.updateMatrixWorld(true); key.position.copy(glove.localToWorld(V(0, -0.12, 0.04))); key.rotation.set(0.4, 0, 0.5);
    }
    if (name === "pillow" || (name === "end" && t < c.e)) { focus = V(LF.BED, 0.6, 0); key.visible = tag.visible = true; key.position.set(LF.BED - 0.02, 0.69, -0.2); key.rotation.set(-Math.PI / 2 + 0.05, 0, 0.35); tag.position.set(LF.BED + 0.065, 0.698, -0.235); tag.rotation.set(-Math.PI / 2 + 0.05, 0, -0.12); tag.scale.setScalar(1.7); }
    if (name === "end") {
      if (t < c.e) { mia.g.visible = rab.visible = true; mia.g.position.set(LF.BED - 1.2, 0, -0.1); mia.g.rotation.y = 0.05; mia.walk(0, 0); const look = ease((t - 26.9) / 0.4), talk = t > 25.77 ? Math.abs(Math.sin(t * 11) * Math.cos(t * 3.1)) : 0; mia.face({ open: talk * 0.5, blink: mia.idle(t), lx: look * 0.9, wide: 0.2 }); mia.head.rotation.set(-0.05, look * 0.75, 0); mia.arm[0].a.rotation.set(-0.5, 0, 0.1); mia.arm[0].b.rotation.set(-1.3, 0, 0.5); mia.arm[1].a.rotation.set(-1.35 * look - 0.1, 0, 0.75 * look); mia.arm[1].b.rotation.set(-0.15, 0, 0); mia.arm[1].h.curl(0.5); rab.position.set(LF.BED - 1.29, 0.7, 0.1); rab.rotation.set(0.1, -0.2, 0.2); focus = V(LF.BED - 0.8, 0.6, 0); }
      else { X.fr.visible = true; focus = V(LF.OUT + 1, 1, -8); K.sway(t, 0.3); K.arm[1].a.rotation.x = -1.2 * ease((t - 28.9) / 0.9); K.arm[1].b.rotation.x = -1.2 * ease((t - 28.9) / 0.9); K.arm[1].h.curl(0); K.head.rotation.z = 0.25 * ease((t - 28.5) / 0.3); S.bus.position.z = -60; }
    }
    return focus;
  },
  shot(n, f, t) { return LF.cut(X.cuts, t, TL.total); },
};
