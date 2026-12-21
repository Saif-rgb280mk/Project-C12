// The Last Bus, Part 2: wake Maya ("What? Why is it so dark?"), the standing kid is gone, count: 32... now 31,
// sign: next exit none, the mirror: "There's someone in the driver's seat." The seat is empty. In the mirror, he smiles.
window.EP = {
  title: "THE LAST BUS  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() { BU.build(); BU.cast(); S.stand = HW.person({ shirt: "#2a2a2a", pants: "#1a1a1a", skin: "#bdb5a8" }); S.stand.g.visible = false; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("maya", 0.1), "breath"); ev(at("point", 0.4), "sting_small");
    ev(at("count", 0.1), "heartbeat"); ev(at("thirty", 0.2), "sting"); ev(at("sign", 0.4), "whoosh"); ev(at("sign", 0.55), "sting_small");
    ev(at("mirror", 0.6), "tremolo"); ev(at("end", 0.45), "sting");
    S.scareAt = at("end", 0.8); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    BU.drive(t, { signAt: name === "sign" ? at("sign", 0.15) : null }); BU.sign("NEXT EXIT", "NONE");
    BU.count(name === "thirty" || after(t, "thirty") ? 31 : 32);
    const st = S.stand; st.g.visible = name === "hook"; if (st.g.visible) { st.pose("standing"); st.g.position.set(0, 0, 5.4); st.g.rotation.y = Math.PI; st.g.scale.setScalar(0.92); st.head.rotation.z = 0.35; st.drawFace(0, true); }
    const my = S.maya; my.head.rotation.set(name === "maya" ? 0.2 * (1 - ease(f)) : 0, name === "maya" ? -1.1 : 0, 0); my.drawFace(name === "maya" ? 0.0 : 0, true);
    S.driverHead.rotation.y = Math.PI - 0.45; S.driver.g.visible = true; S.driverHead.rotation.y = Math.PI - 0.45;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const me = V(BU.MY.x + 0.05, 1.32, BU.MY.z), bob = Math.sin(t * 2.2) * 0.01;
    if (name === "hook" || name === "point") return { pos: V(me.x + 0.4, 1.45 + bob, me.z), look: V(0, 1.3, 5.6), fov: lerp(56, 40, ease(f)) };
    if (name === "maya") return { pos: V(me.x + 0.2, 1.3 + bob, me.z - 0.35), look: V(BU.MAYA.x, 1.15, BU.MAYA.z), fov: 48 };
    if (name === "count" || name === "thirty") return { pos: V(0.1, 2.0, -4.6), look: V(lerp(-0.6, 0.6, ease(f)), 0.9, 4), fov: 62 };
    if (name === "sign") return { pos: V(me.x, 1.35, me.z), look: V(-6, 3.5, me.z - 14), fov: 52 };
    if (name === "mirror") return { pos: V(0.2, 1.55, -4.2), look: V(0, 1.95, -5.78), fov: lerp(50, 24, ease(f)) };
    // end: seat (empty) ... then the mirror (smiling)
    if (f < 0.45) return { pos: V(0.35, 1.6, -4.0), look: V(-0.75, 0.75, -5.2), fov: 46 };
    return { pos: V(0.2, 1.55, -4.2), look: V(0, 1.95, -5.78), fov: lerp(24, 14, ease((f - 0.45) * 2)) };
  },
  shake(name) { return 0.003; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    const n = name === "thirty" || after(t, "thirty") ? 31 : 32; BU.hud(n, 32, n < 32);
    if (name === "point" && f > 0.4) stamp("GONE", t, at("point", 0.42), H * 0.27, "#ff2a2a", 130, 0);
    if (name === "count") stamp(String(32), t, at("count", 0.1), H * 0.27, "#ffffff", 140, 0);
    if (name === "thirty") stamp("31?!", t, at("thirty", 0.2), H * 0.27, "#ff2a2a", 150, 0);
    if (name === "mirror") BU.mirrorShot(ease((f - 0.3) * 4), { fov: lerp(40, 26, ease(f)), look: V(-0.72, 1.45, -5.0) });
    if (name === "end" && f > 0.45) BU.mirrorShot(1, { fov: lerp(34, 18, ease((f - 0.45) * 2)), look: V(-0.75, 1.5, -5.0) });
    if (name === "end" && f > 0.45 && f < 0.8) stamp("ONLY IN THE MIRROR", t, at("end", 0.47), H * 0.27, "#ff2a2a", 76, 0);
    if (speaking) edgeGlow("rgba(255,210,60,0.6)", 0.45);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 5);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: 0, grade: "#141c34" });
  }
};
