// The Last Bus, Part 3: the smiling driver in the mirror, nobody wakes up, the tunnel, every flicker another seat is empty
// (28, 24, 19), Maya: "Whatever happens, don't let go.", a long darkness... I'm still holding her hand. Maya is gone.
window.EP = {
  title: "THE LAST BUS  •  PART 3", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() { BU.build(); BU.cast(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "tremolo"); ev(at("wake", 0.2), "dread"); ev(at("tunnel", 0.1), "whoosh"); ev(at("tunnel", 0.5), "flicker");
    for (let k = 0; k < 3; k++) { ev(at("flicker", 0.15 + k * 0.3), "flicker"); ev(at("count", 0.05 + k * 0.32), "sting_small"); }
    if (x[0]) ev(x[0].start, "breath"); ev(at("dark", 0.05), "dark"); ev(at("dark", 0.3), "heartbeat"); ev(at("dark", 0.6), "whisper");
    ev(at("end", 0.05), "flicker"); ev(at("end", 0.3), "sting"); S.scareAt = at("end", 0.78); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const tun = !(name === "hook" || name === "wake"); BU.drive(t, { tunnel: tun });
    let on = true, n = 31;
    if (name === "flicker") { on = ((f * 3) % 1) > 0.25; n = [28, 26, 24][Math.min(2, Math.floor(f * 3))]; }
    if (name === "count") { n = [28, 24, 19][Math.min(2, Math.floor(f * 3))]; on = ((f * 3) % 1) > 0.15; }
    if (name === "grab") n = 19; if (name === "dark") { on = false; n = 19; } if (name === "end") { n = 18; on = f > 0.05; }
    BU.lights(on); BU.count(n); S.n = n;
    S.maya.g.visible = name !== "end"; S.maya.drawFace(0, true); S.maya.head.rotation.y = name === "grab" ? -1.1 : 0;
    S.driver.g.visible = name === "hook"; S.driverHead.rotation.y = Math.PI - 0.45;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const me = V(BU.MY.x + 0.05, 1.32, BU.MY.z), bob = Math.sin(t * 2.2) * 0.01;
    if (name === "hook") return { pos: V(0.2, 1.55, -4.2), look: V(0, 1.95, -5.78), fov: lerp(22, 13, ease(f)) };
    if (name === "wake") return { pos: V(0.1, 1.5, lerp(-2, 2, ease(f))), look: V(-0.95, 0.8, lerp(-1.5, 2.5, ease(f))), fov: 56 };
    if (name === "tunnel") return { pos: V(me.x, 1.35, me.z), look: V(-6, 2.5, me.z - 6), fov: 58 };
    if (name === "flicker" || name === "count") return { pos: V(0.1, 2.0, -4.6), look: V(0, 0.9, 4), fov: 62 };
    if (name === "grab" || name === "end") return { pos: V(me.x + 0.25, 1.25, me.z - 0.3), look: V(BU.MAYA.x, 0.85, BU.MAYA.z), fov: name === "end" ? lerp(52, 38, ease(f)) : 52 };
    return { pos: V(me.x + 0.25, 1.25, me.z - 0.3), look: V(BU.MAYA.x, 0.85, BU.MAYA.z), fov: 52 };
  },
  shake(name) { return name === "dark" ? 0.005 : 0.003; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") BU.mirrorShot(1, { fov: lerp(30, 18, ease(f)), look: V(-0.75, 1.5, -5.0) });
    BU.hud(S.n || 31, 32, (S.n || 31) < 31);
    if (name === "wake" && f > 0.3) stamp("THEY WON'T WAKE UP", t, at("wake", 0.32), H * 0.27, "#ff2a2a", 76, 0);
    if (name === "count") stamp(String(S.n), t, at("count", Math.floor(f * 3) / 3), H * 0.27, "#ff2a2a", 160, 0);
    if (name === "dark") darkness(0.75);
    if (name === "end" && f > 0.3 && f < 0.78) stamp("MAYA?", t, at("end", 0.32), H * 0.27, "#ff2a2a", 140, 0);
    if (speaking) edgeGlow("rgba(255,210,60,0.6)", 0.45);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 7);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 4", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.3 : 0, grade: "#141c34" });
  }
};
