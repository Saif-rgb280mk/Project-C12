"use strict";
// WAVE BACK, part 1: the rule. No jump scare. The fear is a whole street going still.
const X = {}, HZ = -19, WY = ST.top + 0.1;
window.EP = {
  title: "Wave Back", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#a8f0b8", vignette: 0.18, sunOffset: [-6, 9, 6], captionY: () => 0.7,
  build() {
    ST.init(); ST.street(); ST.hall(); ST.crowd(); X.kid = ST.kid(); X.H = ST.hale(true); X.cup = ST.cup(); X.w = ST.whand(2.1); X.w.position.set(0, WY - 0.72, HZ + 0.24); ST.empty.updateMatrixWorld();
    const c = ST.c, I = ST.IN; X.h2 = 1.75; X.a2 = 6.15; X.k2 = 15.75; X.s2 = 20.35; X.r2 = 24.75; X.t2 = 27.5; X.e2 = 31.1;
    X.cuts = [c(0, V(0.0, 1.3, -13.6), V(0, 1.35, -12.9), V(0, 1.12, -8), null, 42), c(X.h2, V(0.25, 1.75, 16.5), V(0.1, 1.9, 13.5), V(0, 1.7, 0), V(0, 2.4, -19), 44),
      c(at("ask"), V(1.0, 1.35, 12.6), V(1.0, 1.32, 12.1), V(1.02, 1.02, 9), null, 40), c(X.a2, V(1.35, 1.42, 10.55), V(1.42, 1.42, 10.3), V(1.62, 1.33, 9), null, 40),
      c(7.8, V(1.28, 1.42, 10.02), V(1.35, 1.44, 9.82), V(1.6, 1.41, 9), null, 40), c(at("who"), V(0.6, 1.25, 10.25), V(0.55, 1.25, 10.1), V(0.35, 1.13, 9), null, 42),
      c(at("hand"), V(0, 1.1, -11.6), V(0, 1.4, -13.2), V(0, 3.0, HZ), V(0, WY - 0.2, HZ), 46), c(X.k2, V(0.1, WY - 0.3, HZ + 3.1), V(0.05, WY - 0.15, HZ + 2.75), V(0, WY - 0.05, HZ), null, 40),
      c(at("stairs"), V(0.95, 1.35, HZ + 2.3), V(0.85, 1.3, HZ + 1.95), V(0, 1.08, HZ + 0.4), null, 46), c(X.s2, V(I, 1.0, 2.24), V(I, 1.02, 1.7), V(I, 1.02, 0), V(I - 0.1, 1.45, -2.4), 58),
      c(at("refuse"), V(0.35, 1.2, 5.4), V(0.25, 1.2, 6.0), V(0.1, 1.05, 11), null, 48), c(X.r2, V(0.28, 0.85, 8.05), V(0.22, 0.85, 8.2), V(0.02, 0.76, 9.4), null, 38),
      c(at("stop"), V(0, WY - 0.15, HZ + 2.9), V(0, WY - 0.12, HZ + 2.6), V(0, WY - 0.05, HZ), null, 40), c(X.t2, V(0.1, 1.3, -13.0), V(0.1, 1.32, -12.7), V(0, 1.12, -8), null, 42),
      c(at("end"), V(0, 1.45, 3.4), V(0, 1.45, 2.4), V(0, 1.2, -8), null, 46), c(X.e2, V(0.9, 1.46, 8.05), V(1.0, 1.46, 7.85), V(1.35, 1.4, 6.6), null, 38)];
  },
  route() { ev(0.02, "birds"); ev(0.05, "sting_small"); ev(6.2, "teacup"); ev(12.5, "teacup"); ev(at("hand", 0.12), "paper"); ev(X.k2, "sting_small"); ev(at("stairs"), "creak"); ev(X.s2, "whoosh"); ev(27.2, "pendrop"); ev(29.3, "paper"); ev(29.75, "paper"); ev(30.2, "paper"); ev(X.e2, "teacup"); ev(32.4, "paper"); },
  update(t, name, f) {
    const { kid, H: hl, cup, w } = X; let focus = V(0, 0.5, 0); const freeze = 27.35, tw = Math.min(t, freeze); ST.day(0); ST.shadow(6); cup.visible = false; kid.g.visible = hl.g.visible = true; w.visible = true; ST.hallG.ladder.visible = false;
    ST.people.forEach((p, i) => { ST.stand(p, p.home.x, p.home.z, Math.PI); p.head.rotation.set(-0.08, 0, 0); ST.wave(p, tw + i * 0.13); p.face({ smile: 0.9, wide: 0.2, blink: t < freeze ? p.idle(t + i * 0.7) : 0 }); });
    ST.stand(hl, 1.62, 9, 0.0); hl.face({}); hl.eye2(0, 0); hl.torso.rotation.set(0, 0, 0); hl.head.rotation.set(0, 0, 0); ST.stand(kid, 0.35, 9, 0); kid.face({}); kid.head.rotation.set(0, 0, 0); kid.torso.rotation.set(0, 0, 0); kid.arm.forEach(({ a, b, h, s }) => { a.rotation.set(0, 0, 0.12 * s); b.rotation.set(-0.15, 0, 0); h.rotation.set(0, 0, 0); });
    const so = ST.sos(t - 14.7); ST.pose(w, t < freeze ? so.a : 0.35, 1);
    if (name === "hook") { ST.shadow(t < X.h2 ? 8 : 14); focus = V(0, 0.5, t < X.h2 ? -7 : 2); hl.g.position.set(1.5, 0, 9.5); hl.g.rotation.y = Math.PI; ST.wave(hl, t + 0.4); kid.g.position.set(-0.35, 0, 12.0); kid.g.rotation.y = Math.PI; kid.head.rotation.y = 0.5 * Math.sin((t - 1.6) * 1.6); kid.walk(t * 6, 0.35); kid.g.position.z -= Math.max(0, t - 1.7) * 0.35; if (t < X.h2) ST.group(-9.6); }
    if (name === "ask") {
      focus = V(1, 0.6, 9); const nods = Math.sin(t * 2) * 0.03; if (t < X.a2) { kid.g.rotation.y = 0.75; hl.g.rotation.y = -0.45; kid.head.rotation.set(-0.12, 0.35, 0); kid.face({ smile: 0.4, open: t < 7.5 ? 0.35 * Math.abs(Math.sin(t * 10)) : 0, brow: 0.4 }); } else { hl.g.rotation.y = -0.2; kid.g.visible = false; }
      // the teacup is always in front of her mouth when she speaks. That is a clue.
      const up = ease((t - 6.9) / 0.6) * (1 - ease((t - 12.35) / 0.4)), q = hl.arm[0]; q.a.rotation.set(lerp(-0.55, -0.62, up), 0, lerp(0.1, 0.25, up)); q.b.rotation.set(lerp(-1.25, -2.15, up), 0, 0); q.h.rotation.set(0.3, 0, 0); q.h.curl(0.75); hl.arm[1].a.rotation.set(0.05, 0, 0.1); hl.arm[1].b.rotation.set(-0.12, 0, 0); hl.head.rotation.set(nods, 0.1, 0.06 * Math.sin(t * 1.3)); cup.visible = true; hl.g.updateMatrixWorld(true);
      const m = hl.head.localToWorld(V(-0.035, -0.012, 0.2)), d = q.h.localToWorld(V(0.02, -0.09, 0.05)); cup.position.copy(d.lerp(m, up)); cup.scale.setScalar(1.55); cup.rotation.set(0.25 * up, Math.PI, 0); if (up > 0.5) { hl.g.updateMatrixWorld(true); const p = q.b.worldToLocal(cup.localToWorld(V(0.06, 0.02, 0))); q.h.position.set(p.x, p.y + 0.09, p.z - 0.02); } else q.h.position.set(0, -0.2, 0);
      const bl = (a) => t > a && t < a + 0.16 ? 1 : 0; hl.eye2(bl(6.6) + bl(8.8) + bl(11.4), bl(6.9) + bl(9.1) + bl(11.7));
    }
    if (name === "who") { focus = V(0.5, 0.6, 9); hl.g.visible = false; kid.g.rotation.y = 0.2; kid.head.rotation.set(-0.1, lerp(0.5, -0.35, ease(f / 0.4)), 0.08); kid.face({ brow: 0.7, open: 0.4 * Math.abs(Math.sin(t * 9)) * (t < 13.8), lx: -0.4 }); }
    if (name === "hand") { focus = V(0, 2, HZ + 1); kid.g.visible = hl.g.visible = false; ST.pose(w, t > 14.7 ? so.a : 0, ease((t - 14.4) / 0.6)); }
    if (name === "stairs") { focus = V(0, 0.8, HZ + 1); hl.g.visible = false; if (t < X.s2) { ST.stand(kid, 0.02, HZ + 0.62, Math.PI - 0.05); kid.torso.rotation.x = 0.42; kid.head.rotation.set(0.0, 0.25, 0); kid.leg.forEach(l => { l.a.rotation.x = -0.35; l.b.rotation.x = 0.55; }); kid.hips.position.y = 0.72; kid.arm.forEach(({ a, b, s }) => { a.rotation.set(-1.2, 0, 0.25 * s); b.rotation.x = -0.5; }); kid.face({ wide: 0.5 }); } else { focus = V(ST.IN, 1, 0); kid.g.visible = false; S.hemi.intensity = 0.7; } }
    if (name === "refuse") { ST.shadow(8); focus = V(0, 0.5, 9); hl.g.position.set(1.5, 0, 11.6); hl.g.rotation.y = Math.PI; ST.wave(hl, t); [["jog", -0.95, 13.4], ["dad", 1.15, 14.6], ["nan", -0.55, 16.2], ["reed", 0.55, 17.5]].forEach(([n, x, z]) => { ST.people.find(q => q.name === n).g.position.set(x, 0, z); }); hl.g.position.x = 0.95; ST.stand(kid, 0.05, 9.4, Math.PI); kid.face({ brow: -0.7, smile: -0.25, lx: 0.7 * Math.sin(t * 2.4) }); kid.arm.forEach(({ a, b, h, s }) => { a.rotation.set(0.32, 0, 0.3 * s); b.rotation.set(-1.02, 0, -0.55 * s); h.curl(0.5); h.visible = t < 23.4; }); kid.head.rotation.x = 0.05; }
    kid.arm.forEach(q => { if (name !== "refuse") q.h.visible = true; });
    if (name === "stop") { focus = V(0, 0.6, -8); ST.shadow(8); kid.g.visible = false; hl.g.position.set(1.5, 0, 9.5); hl.g.rotation.y = Math.PI; ST.wave(hl, tw); if (t >= X.t2) ST.group(-9.6); }
    if (name === "end") {   // one after another, the heads come round first and the bodies follow
      kid.g.visible = false; ST.shadow(9); focus = V(0, 0.5, -3); ST.stand(hl, 1.35, 6.6, Math.PI); ST.wave(hl, tw);
      const L = [["mail", 1.15, -5.2], ["reed", -1.1, -5.0], ["twinA", -0.75, -1.7], ["twinB", 0.8, -1.8], ["nan", -0.05, -4.2], ["jog", -1.6, -7.5], ["dad", 1.7, -7.7]]; L.forEach(([n, x, z], i) => { const p = ST.people.find(q => q.name === n), t0 = 29.3 + i * 0.13, h = ease((t - t0) / 0.16), bd = ease((t - t0 - 0.3) / 0.22); ST.stand(p, x, z, Math.PI * (1 - bd)); p.head.rotation.set(0.02, Math.PI * 0.86 * h * (1 - bd), 0); ST.wave(p, tw + p.i * 0.13); p.face({ smile: 0.9 * (1 - h), wide: 0.5 * h, ly: -0.1 }); });
      if (t >= X.e2) { hl.g.rotation.y = 0.0; hl.head.rotation.set(0.04, 0, 0.35 * ease((t - 31.5) / 0.7)); focus = V(1.3, 0.6, 6.6); const bl = (a) => t > a && t < a + 0.22 ? 1 : 0; hl.eye2(bl(32.05), bl(32.5)); } else hl.g.visible = false;
    }
    return focus;
  },
  shot(n, f, t) { return ST.cut(X.cuts, t, TL.total); },
};
