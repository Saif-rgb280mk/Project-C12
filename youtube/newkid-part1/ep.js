// The New Kid, Part 1: a new kid sits next to me, nobody else sees him, marked absent while sitting there,
// a note ("Find locker 217"), the lockers stop at 216... a tiny painted-over locker, the code is my birthday.
window.EP = {
  title: "THE NEW KID  •  PART 1", renderScale: 0.62, vignette: 0.45, highlight: "#4aa8ff",
  captionY(name) { return name === "note" || name === "end" ? 0.86 : 0.64; },
  build() {
    SC.build();
    S.kid = SC.student({ shirt: "#f2f2f2", skin: "#d8c4b4" }); S.kid.drawFace(0, true);
    S.class = []; S.desks.forEach((d, i) => { if (i === 4 || i === 5) return; const p = SC.student({ shirt: "#e8e8ea", skin: ["#c9a68a", "#8a6248", "#e0c0a0", "#a87a58"][i % 4] }); SC.sit(p, d.position.x - 0.55, d.position.z); p.drawFace(0, true); S.class.push(p); });
    S.teacher = HW.person({ shirt: "#3a5a3a", pants: "#2a2a2a" }); S.teacher.g.position.set(8.7, 0, -0.8); S.teacher.g.rotation.y = Math.PI / 2; S.teacher.drawFace(0, true);
  },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "sting_small"); ev(at("seat", 0.4), "sting_small"); ev(at("note", 0.05), "paper");
    if (x[0]) ev(x[0].start, "breath");
    ev(at("locker", 0.05), "steps"); ev(at("gap", 0.3), "sting"); ev(at("end", 0.15), "click"); ev(at("end", 0.3), "click"); ev(at("end", 0.45), "unlock"); ev(at("end", 0.5), "sting"); ev(at("end", 0.75), "boom");
  },
  update(t, name, f) {
    SC.sit(S.kid, 4.35, -1.0, name === "note" || name === "hook" ? -0.35 : -Math.PI / 2);
    S.lockers[216].rotation.y = 0; S.l217door.rotation.y = name === "end" ? -ease((f - 0.45) / 0.3) * 1.3 : 0;
    SC.board([{ t: "Attendance", c: "#1a3a8a" }, { t: "Seat 7 ......... ABSENT", c: name === "seat" ? "#c01010" : "#1a3a8a" }]);
    return V(5, 1, -2);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(4.35, 1.3, -2.6), look: V(4.35, 1.25, -1.0), fov: lerp(50, 36, ease(f)) };
    if (name === "seat") return { pos: V(8.4, 1.9, -3.8), look: V(4.4, 1.0, -1.4), fov: 60 };
    if (name === "locker") return { pos: V(0.4, 1.6, lerp(-3, -10, ease(f))), look: V(-1.3, 1.5, lerp(-5, -12, ease(f))), fov: 58 };
    if (name === "gap" || name === "end") return { pos: V(-0.2, 1.4, -10.7), look: V(-1.3, 1.3, -11.75), fov: name === "end" ? 40 : lerp(60, 42, ease(f)) };
    return { pos: V(4.35, 1.3, -2.6), look: V(4.35, 1.25, -1.0), fov: 40 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.4) stamp("ONLY I CAN SEE HIM", t, at("hook", 0.45), H * 0.24, "#4aa8ff", 76, -0.03);
    if (name === "seat" && f > 0.4) stamp("ABSENT?", t, at("seat", 0.42), H * 0.24, "#ff2a2a", 120, 0);
    if (name === "note") SC.note(ease(f * 4), ["Find locker", "217."]);
    if (name === "locker" && f > 0.6) stamp("NO 217", t, at("locker", 0.62), H * 0.24, "#ff2a2a", 120, 0);
    if (name === "gap" && f > 0.3) stamp("217", t, at("gap", 0.32), H * 0.24, "#4aa8ff", 150, 0);
    if (name === "end") { stamp("CODE: MY BIRTHDAY", t, at("end", 0.1), H * 0.24, "#ffffff", 76, 0); if (f > 0.72) { darkness(Math.min(0.85, (f - 0.72) * 4)); stamp("PART 2", t, at("end", 0.75), H * 0.3, "#4aa8ff", 130, 0); stamp("WHAT'S INSIDE?", t, at("end", 0.8), H * 0.38, "#ffffff", 70, 0); } }
    if (speaking) edgeGlow("rgba(60,140,255,0.8)", 0.5);
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 188);
    HW.post(t, { glitch: speaking ? 0.4 : 0, grade: "#2a3040" });
  }
};
