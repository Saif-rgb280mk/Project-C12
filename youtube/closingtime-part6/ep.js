// Closing Time, Part 6 (finale): dead phone at the bottom of the escalator; plastic feet in the dark; we climb; the sun
// comes up on the roof; a guard plays back the cameras: only one kid, me; Leo smiles ("What's wrong? It's me."), a seam on his neck.
window.EP = {
  title: "CLOSING TIME  •  PART 6", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  build() { MA.build(); MA.cast(); S.me = HW.person({ shirt: "#7a2a2a", pants: "#22222a", skin: "#c9a68a" }); S.me.g.visible = false;
    // a visible stitched seam where the jaw meets the neck (replaces the hidden one inside the torso)
    S.seam2 = new THREE.Group(); S.seam2.position.y = -0.065; S.leo.head.add(S.seam2); S.seam2.visible = false;
    const sm = new THREE.MeshBasicMaterial({ color: "#3a0c0c" });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.0065, 6, 40), sm); ring.rotation.x = Math.PI / 2; ring.scale.set(0.92, 1, 1); S.seam2.add(ring);
    for (let i = 0; i < 14; i++) { const a = -0.9 + i * 0.14 - Math.PI / 2; const st = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.03, 0.004), new THREE.MeshBasicMaterial({ color: "#1a0606" })); st.position.set(Math.cos(a) * 0.088 * 0.92, 0, -Math.sin(a) * 0.088 * -1); st.position.z = Math.sin(a) * 0.088; st.rotation.z = 0.35; S.seam2.add(st); }
  },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dark"); ev(at("dark", 0.1), "steps"); ev(at("dark", 0.5), "steps"); ev(at("dark", 0.6), "heartbeat");
    ev(at("climb", 0.1), "tremolo"); ev(at("climb", 0.6), "breath"); ev(at("sun", 0.2), "flicker"); ev(at("sun", 0.25), "whoosh");
    ev(at("guard", 0.3), "click"); ev(at("camera", 0.1), "static"); ev(at("camera", 0.5), "sting"); ev(at("leo", 0.3), "dread"); if (x[0]) ev(x[0].end, "sting_small");
    ev(at("end", 0.1), "sting"); S.scareAt = at("end", 0.5); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const dawn = ["sun", "guard", "camera", "leo", "end"].includes(name);
    S.roof.visible = name === "sun" || name === "leo" || name === "end";
    scene.background = new THREE.Color(S.roof.visible ? "#d88a5a" : "#000000");
    MA.lightsOut(dawn ? 2.5 : 0); S.hemi.intensity = S.roof.visible ? 1.2 : 0.25; S.sun.intensity = S.roof.visible ? 1.6 : 0; S.sun.position.set(30, 34, -40);
    S.stepT.offset.y = -t * 0.6; S.flash.intensity = 0;
    const q = S.hallQ; q.forEach(m => m.g.visible = false);
    if (name === "dark") for (let i = 0; i < 6; i++) MA.place(q[i], [-2, 2, -1, 1.5, -2.5, 0.5][i], -28 + i * 2.2, Math.PI, "reach");
    const L = S.leo; L.g.visible = name === "leo" || name === "end" || name === "sun"; S.seam.visible = false; S.seam2.visible = name === "leo" ? f > 0.45 : name === "end";
    if (L.g.visible) { L.pose("standing"); L.g.position.set(name === "sun" ? 2 : 0.2, 30, name === "sun" ? -4 : -2); L.g.rotation.y = name === "sun" ? Math.PI * 0.8 : Math.PI; L.head.rotation.x = name === "leo" ? lerp(0, 0.4, ease(f)) : 0; L.drawFace(name === "leo" ? 1 : 0.3, true); }
    S.guard.g.visible = name === "guard"; if (S.guard.g.visible) { S.guard.pose("standing"); S.guard.g.position.set(60.6, 0, -1.4); S.guard.g.rotation.y = -0.4; }
    S.me.g.visible = name === "camera"; if (S.me.g.visible) { S.me.pose("standing"); S.me.g.position.set(0.8, 0, -36); S.me.g.rotation.y = Math.PI; S.me.drawFace(0.2, true); }
    return V(0, 1, -10);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(0, 1.6, -38), look: V(0, 5, -46), fov: 60 };
    if (name === "dark") return { pos: V(0, 1.7, -38), look: V(0, 1.2, -20), fov: 58 };
    if (name === "climb") return { pos: V(0, lerp(1.6, 7.6, ease(f)), lerp(-40, -45, ease(f))), look: V(0, 12, -52), fov: 62 };
    if (name === "sun") return { pos: V(-2, 31.6, 4), look: V(6, 32, -30), fov: 62 };
    if (name === "guard") return { pos: V(59.6, 1.6, 0.8), look: V(60.6, 1.5, -1.4), fov: 52 };
    if (name === "leo") return { pos: V(0.2, 31.85, -0.1), look: V(0.2, 31.7, -2), fov: lerp(50, 26, ease(f)) };
    return { pos: V(0.2, 31.85, -0.1), look: V(0.2, 31.7, -2), fov: 24 };
  },
  shake(name) { return name === "climb" ? 0.007 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" || name === "dark") darkness(name === "hook" ? 0.75 : 0.45);
    if (name === "hook" && f > 0.3) stamp("0%", t, at("hook", 0.32), H * 0.27, "#ff3030", 170, 0);
    if (name === "dark" && f > 0.3) stamp("DON'T LOOK BACK", t, at("dark", 0.32), H * 0.27, "#ff2a2a", 90, 0);
    if (name === "sun" && f > 0.3) stamp("6:04 AM", t, at("sun", 0.32), H * 0.27, "#ffd23f", 130, 0);
    if (name === "camera") { MA.monitors(t, [{ pos: V(0, 6, -26), look: V(0.8, 0.5, -38) }, { pos: V(10, 5, -10), look: V(-4, 0, -26) }, { pos: V(-6, 6, -30), look: V(0.8, 1, -38) }, { pos: V(6, 6, -30), look: V(0.8, 1, -38) }], 0);
      if (f > 0.4) stamp("ONLY ME", t, at("camera", 0.42), H * 0.2, "#ff2a2a", 120, 0); }
    if (name === "leo" && f > 0.55) stamp("A SEAM", t, at("leo", 0.56), H * 0.22, "#ff2a2a", 120, 0);
    if (name === "end" && f < 0.5) stamp("WAS THAT LEO?", t, at("end", 0.05), H * 0.22, "#ffffff", 100, 0);
    if (speaking) edgeGlow("rgba(255,106,160,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 151);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("COMMENT YOUR THEORY", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 76, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: name === "sun" || name === "leo" ? "#3a2418" : "#1a1a30" });
  }
};
