"use strict";
// WAVE BACK, part 2: it waves from his own window. Then he counts. No jump scare.
const X = {}, WY = ST.top;
window.EP = {
  title: "Wave Back", clean: true, capWords: 2, highlight: "#ffe14a", voiceColor: "#a8f0b8", vignette: 0.18, sunOffset: [-7, 8, 5], captionY: (b) => b === "count" || b === "end" ? 0.84 : 0.7,
  build() {
    ST.init(); ST.street(); ST.crowd(); X.kid = ST.kid(); X.H = ST.hale(true); X.w = ST.whand(2.0); X.wp = ST.mine.localToWorld(V(-0.9, WY - 0.68, 0.24)); ST.mine.updateMatrixWorld(); X.wp = ST.mine.localToWorld(V(-0.9, WY - 0.68, 0.24)); X.e = ST.whand(2.1); X.e.position.set(0, WY - 0.62, -18.76);
    const st = K2.mat("#ffe27a", { emissive: "#ffcc33", emissiveIntensity: 0.8 }); for (let i = 0; i < 5; i++) { const m = K2.add(new THREE.CircleGeometry(0.03 + 0.015 * (i % 2), 5), st, -0.45 + i * 0.22, 0.42 - (i % 2) * 0.14, 0.03, ST.mine.win[2]); m.castShadow = false; }
    X.n = [1, 2, 3, 4, 5, 6, 7].map(i => ST.tag(String(i))); X.n8 = ST.tag("8", "#e3262e", "#ffffff"); const c = ST.c, wy = V(5, WY, X.wp.z);
    X.h2 = 2.15; X.r2 = 6.35; X.v = 10.35; X.w2 = 14.35; X.w3 = 15.55; X.o2 = 18.35; X.o3 = 19.75; X.ppl = ["reed", "twinA", "jog", "nan", "mail", "twinB", "dad"];
    X.fol = (n, d0, d1, fov, dy) => [n, (u) => { const p = X.H.arm[1].c.localToWorld(V(0, -0.2, 0)); if (X.ft !== n) { X.ft = n; X.fp = p.clone(); } X.fp.lerp(p, 0.08); return { pos: X.fp.clone().add(V(-0.12, 0.05, -lerp(d0, d1, u))), look: X.fp.clone().add(V(0, 0.02 + dy, 0)), fov }; }];
    X.cuts = [c(0, V(0.35, 1.45, 13.4), V(0.25, 1.5, 12.7), V(0, 1.9, -19), null, 40), c(X.h2, V(-3.7, 1.0, 14.4), V(-3.2, 1.05, 14.3), V(4.6, 2.35, 13.4), V(5, 2.75, 13.7), 48),
      c(at("room"), wy.clone().add(V(-3.6, -0.35, -0.1)), wy.clone().add(V(-2.7, -0.2, -0.05)), wy.clone().add(V(0, -0.05, 0)), null, 40), c(X.r2, V(1.35, 1.2, 13.1), V(1.25, 1.2, 13.05), V(0.0, 1.1, 13.0), null, 42),
      c(at("hale"), V(-1.2, 1.3, 9.9), V(-1.0, 1.3, 10.4), V(0.75, 1.1, 13.4), null, 46), c(X.v, V(-0.55, 1.33, 11.95), V(-0.45, 1.36, 12.1), V(0.42, 1.24, 13.4), V(0.55, 1.3, 13.6), 40),
      c(at("wave"), V(1.5, 1.15, 13.2), V(1.4, 1.15, 13.2), V(0, 1.08, 13.2), null, 48), c(X.w2, wy.clone().add(V(-3.2, -0.3, 0)), wy.clone().add(V(-3.0, -0.25, 0)), wy.clone().add(V(0, -0.05, 0)), null, 40), c(X.w3, V(0.35, 1.35, 9.9), V(0.45, 1.35, 10.3), V(1.35, 1.3, 13.4), null, 44),
      X.fol(at("order"), 0.95, 0.85, 36, 0), X.fol(X.o2, 1.5, 1.35, 36, -0.08), c(X.o3, V(1.3, 1.45, 10.3), V(1.3, 1.45, 10.0), V(1.36, 1.4, 13.4), null, 44),
      c(at("count"), V(0, 13, 1.8), V(0, 19, 5.6), V(0, 0, -5.5), V(0, 0, 2.2), 50), c(at("end"), V(0.6, 5.4, 15.2), V(0.9, 2.9, 13.6), V(0.9, 0.9, 10.6), V(1.2, 1.25, 10.6), 42)];
  },
  route() { ev(0.02, "sting_small"); ev(X.h2, "whoosh"); ev(X.h2 + 0.1, "sting_small"); ev(at("hale"), "teacup"); ev(14.7, "paper"); ev(17.35, "paper"); ev(18.4, "paper"); ev(19.8, "paper"); ev(20.6, "paper"); for (let i = 0; i < 7; i++) ev(22.5 + i * 0.42, "pop"); ev(at("end", 0.05), "sting_small"); ev(27.6, "paper"); },
  update(t, name, f) {
    const { kid, H: hl, w, e } = X; let focus = V(0, 0.6, 13); ST.day(0); ST.shadow(6); kid.g.visible = hl.g.visible = true; X.n.concat([X.n8]).forEach(m => m.visible = false); w.position.copy(X.wp); w.rotation.y = -Math.PI / 2; e.visible = true; ST.pose(e, 0, 1); const so = ST.sos(t - 2.2); ST.pose(w, so.a, 1);
    ST.people.forEach((p, i) => { ST.stand(p, p.home.x, p.home.z, Math.PI); p.g.visible = true; p.head.rotation.set(-0.08, 0, 0); ST.wave(p, t + i * 0.13); p.face({ smile: 0.9, blink: p.idle(t + i * 0.7) }); });
    hl.face({}); hl.eye2(0, 0); hl.head.rotation.set(0, 0, 0); hl.torso.rotation.set(0, 0, 0); ST.stand(hl, 1.35, 13.4, 0); hl.arm.forEach(q => { q.a.rotation.set(0, 0, 0.1 * q.s); q.b.rotation.set(-0.1, 0, 0); q.h.rotation.set(0, 0, 0); q.h.curl(0.15); if (q.c) q.c.rotation.set(-0.1, 0, 0); }); ST.stand(kid, 0, 13, 0); kid.face({}); kid.head.rotation.set(0, 0, 0); kid.arm.forEach(({ a, b, h, s }) => { a.rotation.set(0, 0, 0.12 * s); b.rotation.set(-0.15, 0, 0); h.rotation.set(0, 0, 0); });
    if (name === "hook") { ST.shadow(t < X.h2 ? 12 : 6); hl.g.visible = false; if (t < X.h2) { focus = V(0, 0.5, 4); ST.people.forEach(p => { p.g.rotation.y = 0; p.walk(0, 0); p.arm.forEach(q => { q.a.rotation.set(0, 0, 0.12 * q.s); q.b.rotation.set(-0.1, 0, 0); }); p.face({ wide: 0.4 }); p.head.rotation.set(0, 0, 0); }); ST.stand(kid, -0.12, 11.3, Math.PI); } else { ST.stand(kid, -1.35, 14.75, Math.PI / 2); kid.head.rotation.x = -0.28; } }
    if (name === "room") { hl.g.visible = false; focus = V(2, 1, 13); if (t < X.r2) kid.g.visible = false; else { kid.g.rotation.y = Math.PI / 2; kid.face({ wide: 0.9, brow: 0.8, open: 0.25, ly: 0.7 }); kid.head.rotation.x = -0.18; } }
    if (name === "hale") {   // she is simply already there
      const v = t >= X.v; kid.g.rotation.y = Math.PI + 0.35; if (!v) { kid.g.rotation.y = lerp(Math.PI / 2, Math.PI + 0.5, ease((t - 8.5) / 0.3)); kid.head.rotation.y = -0.6 * ease((t - 8.9) / 0.35); kid.face({ wide: 0.8, brow: 0.6, lx: -0.7 }); ST.stand(hl, 1.35, 13.9, Math.PI + 0.35); hl.head.rotation.z = 0.12; }
      else { ST.stand(kid, 0.1, 13.0, Math.PI + 0.3); kid.face({ wide: 0.8, brow: 0.9, lx: 0.9, smile: -0.4 }); ST.stand(hl, 0.53, 13.62, Math.PI + 0.45); hl.torso.rotation.x = 0.34; hl.head.rotation.set(-0.12, 0.12, 0.2); const b = (a) => t > a && t < a + 0.16 ? 1 : 0; hl.eye2(b(11.0) + b(12.6), b(11.3)); }
    }
    if (name === "wave") {
      if (t < X.w2) { ST.stand(kid, 0, 13.2, Math.PI / 2); ST.wave(kid, t, ease((t - 13.1) / 0.3)); kid.face({ brow: 0.8, smile: 0.25, wide: 0.4, ly: 0.6 }); hl.g.position.set(-1.6, 0, 14.0); hl.g.rotation.y = Math.PI / 2; ST.wave(hl, t); } else if (t < X.w3) { kid.g.visible = false; ST.pose(w, so.a * 0.3, 1 - ease((t - 14.7) / 0.45)); focus = V(3, 1, 13); }
      else { ST.stand(kid, 0.35, 11.9, 0); kid.g.position.x = 0.15; kid.head.rotation.y = 0.2; ST.stand(hl, 1.35, 13.4, Math.PI); ST.wrong(hl, t, 1, 0, 0, 0); ST.pose(w, 0, 0); }
    }
    if (name === "order") { kid.g.visible = false; ST.stand(hl, 1.35, 13.4, Math.PI); hl.g.position.x = 2.35; ST.wrong(hl, t, 1, ease((t - X.o2) / 0.2), ease((t - X.o3) / 0.25), ease((t - 20.6) / 0.35)); hl.g.position.x = 1.55; hl.head.rotation.z = 0.15; ST.pose(w, 0, 0); }
    if (name === "count" || name === "end") {
      kid.g.position.set(-0.2, 0, 12.4); kid.g.rotation.y = Math.PI; ST.stand(hl, 1.2, 10.6, Math.PI); ST.wave(hl, t); focus = V(0, 0.5, 2); ST.shadow(14); ST.pose(w, 0, 0);
      if (name === "count") X.ppl.forEach((n, i) => { const p = ST.people.find(q => q.name === n); X.n[i].position.set(p.home.x * 0.8, 1.7, p.home.z - 1.35); ST.pop(X.n[i], (t - 22.5 - i * 0.42) / 0.22, 1.5); });
      else { focus = V(1, 0.6, 10.6); ST.shadow(6); kid.g.visible = false; const b = ease((t - 27.35) / 0.55); hl.g.rotation.y = lerp(Math.PI, 0.05, b); hl.head.rotation.set(-0.3 * b, 0, 0.2 * b); ST.wave(hl, Math.min(t, 27.35)); X.n8.position.set(1.2, 2.32, 10.6); ST.pop(X.n8, (t - 26.15) / 0.22, 0.55); if (t > 27.35) X.n8.visible = false; if (t > 28.1 && t < 28.3) hl.eye2(1, 0); if (t > 28.4 && t < 28.6) hl.eye2(0, 1); }
    }
    return focus;
  },
  shot(n, f, t) { return ST.cut(X.cuts, t, TL.total); },
};
