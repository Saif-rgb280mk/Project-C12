"use strict";
// LOST AND FOUND, part 1. Cuts are timed to the words.
const BX = V(-0.75, 0, -1.2), M = LF.mix, SH = V(-0.75, 0.585, -1.13);   // box, mix, shoe-on-box
const X = {};
window.EP = {
  title: "Lost and Found", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#a8ecff", vignette: 0.16, sunOffset: [2.6, 6, 4.6], captionY: (b, t) => t < 1.75 ? 0.17 : 0.675,
  build() {
    LF.init(); LF.hall(); LF.office(); LF.outside();
    X.shoe = K2.shoe({ letter: "S" }); scene.add(X.shoe); X.shoe.position.copy(SH); X.shoe.rotation.y = 0.75;
    X.kid = K2.person({ top: "#2f9fa8", trim: "#1f7f88", pants: "#3d5a8f", hair: "#4a2c18" });
    X.hand = LF.arm(); X.keyA = LF.key(); X.keyB = LF.key();
    X.glove = K2.hand(K2.cloth("#7b2f3a", "knit", 3, { bumpScale: 0.02 }), 1, 1.5, 1.75); X.glove2 = K2.hand(K2.cloth("#c9952b", "weave", 4, { bumpScale: 0.02 }), -1, 1.5, 1.75); for (const g of [X.glove, X.glove2]) { g.scale.setScalar(1.75); scene.add(g); }
    X.cuts = [
      [0, (u, t) => { const k = ease((t - 1.55) / 0.42), p = 0.05 * Math.min(1, t / 1.5); return { pos: M(V(-0.64, 1.12, 0.42 - p * 3), V(0.5, 0.52, 0.42), k), look: M(V(-0.745, 0.47, -1.05), V(-0.3, 0.32, -0.75), k), fov: lerp(47, 50, k) }; }],
      [at("label"), (u) => ({ pos: SH.clone().add(V(0.32 - u * 0.05, 0.13, 0.05)), look: SH.clone().add(V(0.02, 0.05, 0.02)), fov: 34 })],
      [X.t1 = at("label", 0.24), (u) => ({ pos: SH.clone().add(V(0.24 - u * 0.06, 0.24, 0.22)), look: SH.clone().add(V(0.02, 0.08, 0.02)), fov: 34 })],
      [X.t2 = at("label", 0.5), (u) => ({ pos: M(SH.clone().add(V(-0.17, 0.36, -0.2)), SH.clone().add(V(-0.075, 0.215, -0.15)), ease(u * 1.3)), look: SH.clone().add(V(0.003, 0.115, 0.0)), fov: 34 })],
      [at("bus"), (u) => ({ pos: V(-0.2, 1.05, -0.3), look: V(-0.72, 0.62, -1.15), fov: 42 })],
      [X.t3 = at("bus", 0.2), (u) => ({ pos: V(LF.OUT - 1.15, 1.2, X.z + 2.5 - u * 0.4), look: V(LF.OUT + 0.45, 1.15, X.z - 1.5), fov: 56, hand: 9 })],
      [X.t4 = at("bus", 0.53), (u) => ({ pos: V(LF.OUT - 2.0, 0.42, X.z - 0.5), look: V(LF.OUT, 0.1, X.z + 0.05), fov: 50, hand: 5 })],
      [X.t5 = at("bus", 0.8), (u) => ({ pos: V(LF.OUT - 0.15, 0.95 + u * 0.05, X.z + 1.35 - u * 0.12), look: V(LF.OUT, 1.02, X.z), fov: 62 })],
      [at("key"), (u) => ({ pos: M(V(-0.55, 1.35, -0.55), V(-0.7, 0.93, -0.88), ease(u * 1.15)), look: V(-0.74, 0.58, -1.1), fov: 40 })],
      [at("pocket"), (u) => ({ pos: V(-0.36, 0.98 - u * 0.02, -0.5), look: V(-0.6, 0.74, -0.98), fov: 44 })],
      [at("bell"), (u) => ({ pos: V(LF.OFF + 0.2 - u * 0.06, 1.12, 1.35 - u * 0.12), look: V(LF.OFF + 0.1, 1.08, 0), fov: 46 })],
      [X.t6 = 23.4, (u) => ({ pos: V(LF.OFF + 0.05, 1.08, 0.72 - u * 0.12), look: V(LF.OFF, 1.17, -0.2), fov: 38 })],
      [at("end"), (u) => ({ pos: V(-0.45, 1.05, -0.42), look: V(-0.74, 0.6, -1.08), fov: 40 })],
      [X.t7 = 28.05, (u) => ({ pos: V(-0.62, 0.98, -0.02 - u * 0.12), look: V(-0.69, 0.6, -1.0), fov: 48 })],
    ];
  },
  route() {
    ev(0.02, "sting_small"); ev(1.55, "whoosh"); ev(X.t1, "click"); ev(X.t2 + 0.5, "sting_small"); ev(at("bus", 0.1), "thud"); ev(X.t4 + 0.45, "pop"); ev(X.t5, "sting_small");
    ev(at("key", 0.55), "coin"); ev(at("pocket", 0.25), "coin"); ev(X.t6, "pendrop"); ev(at("end", 0.45), "coin"); ev(28.05, "hush"); ev(28.35, "hanger"); ev(28.9, "cloth");
  },
  update(t, name, f) {
    const kid = X.kid, inHall = t < X.t3; X.z = 0; let focus = BX.clone(); renderer.toneMappingExposure = lerp(0.94, 0.66, ease((t - X.t7) / 0.5));   // the room dims for the ending
    X.shoe.visible = t < X.t3; X.shoe.position.copy(SH); X.shoe.rotation.set(0, 0.75, 0);
    X.keyA.visible = name === "key" || name === "pocket" || name === "end"; X.keyB.visible = name === "pocket"; X.hand.visible = X.glove.visible = X.glove2.visible = false;
    kid.g.visible = name === "hook" || name === "bus"; kid.g.rotation.y = 0;
    if (name === "hook") {   // standing beside the box, both shoes on; one foot lifts to check
      kid.g.position.set(-0.05, 0, -0.62); kid.g.rotation.y = -0.45 + 0.9; kid.walk(0, 0); const k = ease((t - 2.3) / 0.35) * (1 - ease((t - 3.4) / 0.4)); kid.leg[0].a.rotation.x = -0.5 * k; kid.leg[0].b.rotation.x = 0.45 * k; kid.leg[0].sh.rotation.x = -0.25 * k; kid.face({ wide: 0.8, brow: 0.5 });
    }
    if (name === "bus" && t < X.t3) {   // drop the shoe back in
      const u = (t - at("bus")) / (X.t3 - at("bus")), y = 0.2 * (1 - ease(u * 2.4)); X.shoe.position.y += y; X.hand.visible = true; X.hand.position.copy(X.shoe.position).add(V(0.045, 0.245 + 0.22 * ease((u - 0.45) * 2), 0.05)); X.hand.rotation.set(0.35, 0.6, -0.28); X.hand.hand.curl(lerp(0.62, 0.15, ease((u - 0.3) * 4))); kid.g.visible = false;
    }
    if (t >= X.t3 && name === "bus") {
      const run = Math.min(t, X.t5) - X.t3, stop = ease((t - X.t5 + 0.1) / 0.25); X.z = -run * 3.2; kid.g.position.set(LF.OUT, 0, X.z); kid.g.rotation.y = 0;
      const back = t < X.t4; kid.g.rotation.y = Math.PI; S.bus.position.z = -13; kid.walk(t * 11.5, 1.25 * (1 - stop)); kid.torso.rotation.x = 0.16 * (1 - stop);
      if (back) kid.face({ open: 0.5, brow: 0.4 }); else kid.face({ wide: 1, brow: 0.9, open: 0.55 * stop, ly: -0.8 * stop });
      kid.head.rotation.set(0.42 * stop, 0, 0); if (stop > 0) { kid.g.rotation.y = 0; kid.leg[1].a.rotation.x = -0.75 * stop; kid.leg[1].b.rotation.x = 0.5 * stop; }
      kid.leg[1].sh.visible = t < X.t4 + 0.45; focus = V(LF.OUT, 0, X.z);
    } else kid.leg[1].sh.visible = true;
    const KP = V(-0.76, 0.625, -1.06);
    X.keyA.position.copy(KP); X.keyA.rotation.set(-1.0, 0, 0.5); X.keyA.scale.setScalar(2);
    if (name === "pocket") {   // same key, in his own hand
      const u = ease(f * 3.2), P = V(-0.52, 0.8 + 0.25 * (1 - u), -0.84), sw = Math.sin(t * 7) * 0.22 * (1 - f * 0.7); X.hand.visible = true; X.hand.position.copy(P).add(V(0.012, 0.185, 0.03)); X.hand.rotation.set(0.15, 0.25, -0.12); X.hand.hand.curl(0.7); X.keyB.position.copy(P).add(V(-Math.sin(sw) * -0.06, 0, 0)); X.keyB.rotation.set(0, 0.15, sw); X.keyB.scale.setScalar(1.45);
    }
    if (name === "bell") {
      const b = S.bell, talk = t > 23.48 && t < 26, wr = t < X.t6 ? 1 : 0; focus = V(LF.OFF, 0.8, 0); b.torso.rotation.x = 0.12; b.head.rotation.set(0.36, 0, 0); b.face({ ly: -0.9, brow: -0.35, smile: -0.35, open: talk ? 0.12 + 0.4 * Math.abs(Math.sin(t * 11) * Math.sin(t * 4.3)) : 0, blink: b.idle(t) }); b.torso.scale.y = 1;
      const w = Math.sin(t * 13) * 0.05 * wr; b.arm.forEach(({ a, b: el, h, s }) => { a.rotation.set(-0.55, 0, 0.18 * s); el.rotation.set(-1.0 + (s > 0 ? w : 0), 0, -0.45 * s); h.curl(s > 0 ? 0.75 : 0.25); });
      b.g.updateMatrixWorld(true); const hp = b.arm[1].h.localToWorld(V(0, -0.09, -0.02)); S.pen.position.copy(hp).add(V(0, 0.03, 0.0)); S.pen.rotation.set(0.35, 0, -0.35);
    }
    if (name === "end") {
      const u = clamp((t - at("end")) / 1.55, 0, 1), dn = ease(u * 2.3), up = ease((u - 0.55) * 2.3); if (t < X.t7) { X.hand.visible = true; const y = lerp(0.35, 0.0, dn) + 0.4 * up; X.hand.position.set(-0.74, 0.76 + y, -1.02); X.hand.rotation.set(0.35, 0.3, 0); X.hand.hand.curl(lerp(0.2, 0.75, ease((u - 0.4) * 6))); if (u > 0.5) X.keyA.position.set(-0.75, 0.625 + 0.4 * up, -1.06); }
      else {   // silence. Four glove fingers fold over the front edge, one at a time
        X.keyA.visible = X.shoe.visible = false; [X.glove, X.glove2].forEach((g, n) => { const T0 = n ? 28.95 : 28.35, r = ease((t - T0) / 0.5); g.visible = true; g.position.set(n ? -0.535 : -0.81, lerp(0.3, 0.535, r), -0.995); g.rotation.set(Math.PI, 0, n ? -0.05 : 0.07);
        g.f.forEach(([a, b], i) => { const c = ease((t - T0 - 0.45 - i * (n ? 0.03 : 0.12)) / 0.15); a.rotation.x = lerp(0.1, 1.45, c); b.rotation.x = lerp(0.2, 1.35, c); }); g.thumb[0].rotation.x = 0.3; });
      }
    }
    return focus;
  },
  shot(name, f, t) { return LF.cut(X.cuts, t, TL.total); },
};
