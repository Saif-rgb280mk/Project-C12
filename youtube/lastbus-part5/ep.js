// The Last Bus, Part 5: the person in the second driver's seat is me (eyes closed, hands on the wheel); a note in my
// handwriting: it only stops if someone drives it; I run back and grab the wheel ("Your turn."); no brakes; last stop,
// one mile; the road just ends; behind me every seat is full again, every face smiling.
window.EP = {
  title: "THE LAST BUS  •  PART 5", renderScale: 0.62, vignette: 0.6, highlight: "#ffd23f",
  captionY(name) { return name === "read" ? 0.86 : 0.64; },
  build() { BU.build(); BU.cast(); S.longAisle.visible = true; S.backWall.visible = false; S.maya.g.visible = false; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "sting"); ev(at("hook", 0.1), "heartbeat"); ev(at("eyes", 0.4), "tremolo"); ev(at("note", 0.3), "paper"); ev(at("read", 0.1), "dread");
    ev(at("take", 0.05), "steps"); ev(at("take", 0.15), "whoosh"); if (x[0]) ev(x[0].start, "whisper");
    ev(at("brakes", 0.2), "click"); ev(at("brakes", 0.25), "click"); ev(at("brakes", 0.5), "riser"); ev(at("cliff", 0.3), "sting"); ev(at("cliff", 0.35), "shepard");
    ev(at("end", 0.3), "sting"); S.scareAt = at("end", 0.82); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const front = ["brakes", "cliff", "end"].includes(name) || (name === "take" && f > 0.6);
    BU.drive(t, { tunnel: !front, signAt: name === "brakes" ? at("brakes", 0.1) : null, speed: name === "cliff" ? 34 : 28 }); BU.sign("LAST STOP", "1 MILE");
    S.cliff.visible = name === "cliff" || name === "end"; if (S.cliff.visible) S.cliff.position.z = name === "cliff" ? lerp(-10, 25, f) : 25;
    BU.dash(name === "brakes" ? (100 + Math.floor(f * 40)) + " km/h" : name === "cliff" ? "140 km/h" : "92 km/h");
    const full = name === "end"; BU.count(full ? 32 : 18); S.maya.g.visible = full; S.pass.forEach(p => p.drawFace(full ? 1 : 0, full)); S.pass.forEach(p => p.head.rotation.x = full ? 0 : 0.45); S.maya.drawFace(full ? 1 : 0, full);
    S.me2.drawFace(0, false); S.end2L.intensity = 2.5;
    return V(0, 1, 10);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "eyes") return { pos: V(0.25, 1.5, 65.0), look: V(-0.4, 1.4, 64), fov: name === "eyes" ? lerp(40, 24, ease(f)) : lerp(52, 40, ease(f)) };
    if (name === "note" || name === "read") return { pos: V(-0.2, 1.0, 63.2), look: V(-0.4, 0.4, 64), fov: 46 };
    if (name === "take") return f < 0.6 ? { pos: V(0.05, 1.55 + Math.abs(Math.sin(t * 9)) * 0.06, lerp(60, -3, ease(f / 0.6))), look: V(0, 1.4, -20), fov: 66 } : { pos: V(-0.75, 1.55, -5.0), look: V(-0.6, 1.2, -20), fov: 62 };
    if (name === "brakes" || name === "cliff") return { pos: V(-0.75, 1.55, -5.0), look: V(-0.4, 1.0, -30), fov: name === "cliff" ? lerp(62, 48, ease(f)) : 62 };
    return { pos: V(-0.6, 1.6, -5.0), look: V(0, 1.3, 5), fov: lerp(64, 50, ease(f)) };
  },
  shake(name) { return name === "take" || name === "brakes" || name === "cliff" ? 0.007 : 0.003; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    BU.hud(name === "end" ? 32 : 18, 32, true);
    if (name === "hook" && f > 0.2) stamp("ME?", t, at("hook", 0.22), H * 0.27, "#ff2a2a", 150, 0);
    if (name === "note") BU.note(ease(f * 3), ["(under the seat)"]);
    if (name === "read") BU.note(1, ["It only stops", "if someone", "drives it.", "Don't fall asleep."]);
    if (name === "brakes" && f > 0.2) stamp("NO BRAKES", t, at("brakes", 0.22), H * 0.27, "#ff2a2a", 120, 0);
    if (name === "cliff" && f > 0.3) stamp("THE ROAD ENDS", t, at("cliff", 0.32), H * 0.27, "#ff2a2a", 100, 0);
    if (name === "end" && f > 0.3 && f < 0.82) stamp("ALL SMILING", t, at("end", 0.32), H * 0.27, "#ff2a2a", 110, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 11);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 6", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#141c34" });
  }
};
