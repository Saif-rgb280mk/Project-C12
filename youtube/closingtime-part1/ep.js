// Closing Time, Part 1: hide and seek with Leo at closing time, asleep in a changing room, 2 AM, the mall is dark,
// the escalators still running, a window mannequin facing me, "The mall is closed. Please stay where you are.",
// and every mannequin in the window turns its head.
window.EP = {
  title: "CLOSING TIME  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  build() { MA.build(); MA.cast(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.45), "sting_small"); ev(at("hide", 0.1), "steps"); ev(at("asleep", 0.5), "lamp_off");
    ev(at("wake", 0.05), "dark"); ev(at("wake", 0.35), "sting_small"); ev(at("escalator", 0.1), "tremolo"); ev(at("window", 0.4), "sting"); ev(at("window", 0.45), "heartbeat");
    ev(at("speaker", 0.2), "ding"); if (x[0]) ev(x[0].end + 0.1, "dread");
    ev(at("end", 0.2), "creak"); ev(at("end", 0.3), "sting"); S.scareAt = at("end", 0.78); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const day = name === "hide"; MA.lightsOut(day ? 3 : 1); S.hemi.intensity = day ? 0.9 : 0.3;
    S.stepT.offset.y = -t * 0.6;
    // store 0's window: two face the back wall, one faces me; at the end all heads turn
    S.windowMannequins.slice(0, 3).forEach((q, k) => { q.g.rotation.y = k === 1 || name === "hook" && k === 1 ? Math.PI : 0; q.head.rotation.y = name === "end" && k !== 1 ? lerp(0, Math.PI, ease((f - 0.2) * 3)) : 0; });
    const L = S.leo; L.g.visible = day; if (day) { L.pose("standing"); L.g.position.set(lerp(1, 4, f), 0, lerp(2, -6, f)); L.g.rotation.y = 2.8; L.legL.rotation.x = Math.sin(t * 8) * 0.5; L.legR.rotation.x = -Math.sin(t * 8) * 0.5; L.drawFace(0.4, true); }
    S.changeL.intensity = name === "asleep" ? lerp(1.6, 0, ease(f)) : name === "wake" ? 0.5 : 0.9;
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    const win = { pos: V(-7.5, 1.55, -2.2), look: V(-13.4, 1.4, -2) };
    if (name === "hook") return { pos: win.pos, look: win.look, fov: lerp(50, 30, ease(f)) };
    if (name === "hide") return { pos: V(-1, 1.6, 6), look: V(3, 1.3, -8), fov: 62 };
    if (name === "asleep" || name === "wake") return { pos: V(40, 1.0, -0.3), look: V(40, 1.3, 1.0), fov: 62 };
    if (name === "escalator") return { pos: V(0, 1.6, -30), look: V(0, 4, -46), fov: 60 };
    if (name === "window") return { pos: win.pos, look: win.look, fov: lerp(44, 28, ease(f)) };
    if (name === "speaker") return { pos: V(3, 2.2, 6), look: V(-6, 2.2, -20), fov: lerp(62, 54, ease(f)) };
    return { pos: win.pos, look: win.look, fov: lerp(38, 28, ease(f)) };
  },
  shake(name) { return 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name !== "hide") MA.hud(64, false);
    if (name === "hook" && f > 0.4) stamp("IT'S FACING ME", t, at("hook", 0.45), H * 0.27, "#ff2a2a", 92, -0.03);
    if (name === "asleep" && f > 0.6) darkness((f - 0.6) * 2.5);
    if (name === "wake") stamp("2:00 AM", t, at("wake", 0.3), H * 0.27, "#ff6aa0", 130, 0);
    if (name === "escalator" && f > 0.4) stamp("STILL RUNNING", t, at("escalator", 0.42), H * 0.27, "#ffffff", 96, 0);
    if (name === "end" && f > 0.3 && f < 0.78) stamp("THEY ALL TURNED", t, at("end", 0.32), H * 0.27, "#ff2a2a", 90, 0);
    if (speaking) edgeGlow("rgba(255,106,160,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 141);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a1a30" });
  }
};
