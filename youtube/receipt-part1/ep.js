// The Receipt From Tomorrow, Part 1: a receipt dated tomorrow, the old man in the gray coat (name tag = the clue),
// 7:40 the lights flicker, 8:02 three lemons... the door chimes.
window.EP = {
  title: "THE RECEIPT  •  PART 1", renderScale: 0.62, vignette: 0.5, highlight: "#ffd23f",
  captionY(name) { return ["hook", "read", "next"].includes(name) ? 0.86 : 0.64; },
  build() { ST.build(); S.old = ST.oldMan(); S.old.g.visible = false; S.woman.g.visible = false; S.glass.visible = true;
    S.lemonsW = HW.person({ shirt: "#a03a5a", pants: "#2a2a30", skin: "#c9a68a" }); S.lemonsW.g.visible = false; },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.03), "paper"); ev(at("hook", 0.5), "sting_small"); ev(at("old", 0.05), "ding"); ev(at("old", 0.12), "steps");
    if (x[0]) ev(x[0].end + 0.1, "dread");
    ev(at("read", 0.1), "paper"); ev(at("flicker", 0.15), "flicker"); ev(at("flicker", 0.2), "sting"); ev(at("next", 0.2), "paper");
    ev(at("end", 0.12), "ding"); ev(at("end", 0.15), "sting"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    ST.clock(name === "flicker" || name === "next" ? 7 : name === "end" ? 8 : 7, name === "flicker" ? 40 : name === "next" ? 41 : name === "end" ? 2 : 15);
    let on = 1; if (name === "flicker" && f > 0.15 && f < 0.6) on = Math.sin(t * 47) > 0.2 ? 1 : 0.05;
    S.l1.intensity = S.l2.intensity = 2 * on; S.strips.forEach(s => s.material.color.set(on > 0.5 ? "#f4f8ff" : "#202428"));
    const o = S.old; o.g.visible = name === "old"; if (o.g.visible) { o.pose("standing"); o.g.position.set(2.9, 0, 2.35); o.g.rotation.y = Math.PI; o.drawFace(0.15, true); }
    const w = S.lemonsW; w.g.visible = name === "end"; if (w.g.visible) { w.pose("standing"); const k = ease(f * 2); w.g.position.set(lerp(-1.0, -0.6, k), 0, lerp(6.0, 3.8, k)); w.g.rotation.y = 0; w.drawFace(0, false); }
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    if (name === "old") return { pos: V(3.0, 1.62, 4.05), look: V(2.9, 1.55, 2.35), fov: lerp(52, 34, ease(f)) };
    if (name === "flicker") return { pos: V(4.2, 1.9, 4.2), look: V(-1, 1.3, -2.5), fov: 64 };
    if (name === "end") return { pos: V(3.6, 1.6, 3.9), look: V(-0.8, 1.4, 5), fov: 60 };
    return { pos: V(3.0, 1.62, 4.05), look: V(2.6, 1.0, 3.0), fov: 50 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const L = (hi1, d1, hi2) => [{ t: "7:40  LIGHTS FLICKER", hi: hi1, done: d1 }, { t: "8:02  3 LEMONS", hi: hi2 }, { t: "9:00  ? ? ? ? ?" }];
    if (name === "hook") { ST.receipt(ease(f * 4), L(0, 0, 0), { date: "DATE: TOMORROW", redDate: true }); stamp("DATED TOMORROW", t, at("hook", 0.5), H * 0.2, "#ff2a2a", 80, -0.03); }
    if (name === "read") ST.receipt(1, L(ease(f * 2), 0, 0), { date: "DATE: TOMORROW", redDate: true });
    if (name === "next") ST.receipt(1, L(0, 1, ease(f * 2)), { date: "DATE: TOMORROW", redDate: true });
    if (name === "flicker" && f > 0.2) stamp("7:40", t, at("flicker", 0.2), H * 0.24, "#ff2a2a", 130, 0);
    if (name === "end" && f > 0.12) stamp("8:02", t, at("end", 0.13), H * 0.22, "#ff2a2a", 130, 0);
    if (name === "end" && f > 0.55) { darkness(Math.min(0.85, (f - 0.55) * 3)); stamp("PART 2", t, at("end", 0.6), H * 0.3, "#ffd23f", 130, 0); stamp("NOTICE HIS COAT?", t, at("end", 0.66), H * 0.38, "#ffffff", 64, 0); }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 179);
    HW.post(t, { glitch: 0, grade: "#2a2a20" });
  }
};
