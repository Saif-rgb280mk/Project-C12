// After Hours, Part 2: the thing in my uniform, a face drawn on with marker, back to room 13, my name on the whiteboard,
// every name in my class crossed out, a knock. "It's me. Let me in."
window.EP = {
  title: "AFTER HOURS  •  PART 2", renderScale: 0.62, vignette: 0.6, highlight: "#ff4a4a",
  build() { SC.build({ night: true }); SC.flashlight(); S.walker = SC.student({ shirt: "#e8e8ea" }); S.walker.g.scale.setScalar(1.0); SC.markerFace(S.walker); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("face", 0.15), "sting"); ev(at("face", 0.2), "tremolo"); ev(at("room", 0.1), "steps"); ev(at("room", 0.6), "unlock");
    ev(at("board", 0.3), "sting_small"); ev(at("list", 0.4), "sting"); ev(at("end", 0.2), "knock");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    for (const n in S.lockers) S.lockers[n].rotation.y = -1.3 - rnd(Number(n)) * 0.4;
    S.flash.intensity = 3.2; SC.clock(3, 9);
    const w = S.walker; const inHall = name === "hook" || name === "face"; w.g.visible = inHall || name === "end";
    w.pose("standing"); w.grin = "marker";
    if (inHall) { w.g.position.set(0.1, 0, -10.2); w.g.rotation.y = Math.PI; w.head.rotation.z = name === "face" ? 0.25 * ease(f) : 0; }
    if (name === "end") { w.g.position.set(1.3, 0, -2.9); w.g.rotation.y = -Math.PI / 2; }
    SC.board([{ t: "ROOM 13", c: "#c01010", size: 70 }, { t: "ALEX R.   -   TODAY", c: "#c01010", size: 64 }].concat(name === "list" || name === "end" ? ["M. Ortiz", "K. Brandt", "D. Moreno", "L. Kim"].map(n => ({ t: n, x: true, size: 52, gap: 66 })) : []));
    S.cDoor.rotation.y = name === "end" ? Math.sin(t * 40) * 0.01 * (Math.sin(t * 3) > 0 ? 1 : 0) : 0;
    return V(0, 1, -5);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0.1, 1.6, -8.3), look: V(0.1, 1.55, -10.2), fov: lerp(55, 42, ease(f)) };
    if (name === "face") return { pos: V(0.1, 1.62, -9.3), look: V(0.1, 1.62, -10.2), fov: lerp(40, 22, ease(f)) };
    if (name === "room") return { pos: V(lerp(0.5, 3.5, ease(f)), 1.6, lerp(-6, -2.0, ease(f))), look: V(lerp(2, 1.8, f), 1.3, -2.9), fov: 62 };
    if (name === "board" || name === "list") return { pos: V(4.6, 1.6, -2), look: V(9.77, 1.6, -2), fov: name === "list" ? 50 : lerp(58, 50, ease(f)) };
    return { pos: V(3.8, 1.6, -2.4), look: V(1.8, 1.5, -2.9), fov: 50 };
  },
  shake(name) { return name === "face" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "face" && f > 0.15) stamp("DRAWN ON", t, at("face", 0.17), H * 0.24, "#ff2a2a", 120, 0);
    if (name === "list" && f > 0.4) stamp("ALL CROSSED OUT", t, at("list", 0.42), H * 0.22, "#ff2a2a", 80, 0);
    if (name === "end") stamp("KNOCK KNOCK", t, at("end", 0.2), H * 0.24, "#ffffff", 100, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 107);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ff4a4a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "face" && f > 0.15 && f < 0.25) ? 1 : 0, grade: "#1a2030" });
  }
};
