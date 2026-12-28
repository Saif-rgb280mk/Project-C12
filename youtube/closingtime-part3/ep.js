// Closing Time, Part 3: I turn around with my light on: nothing; light is the rule; Leo's phone at the fountain, still
// recording: mannequins carrying Leo through a door ("Help! They're taking me into the..."); staff only; battery 20%.
window.EP = {
  title: "CLOSING TIME  •  PART 3", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  build() { MA.build(); MA.cast();
    S.lphone = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.01, 0.075), new THREE.MeshBasicMaterial({ map: textTexture("\u25CF REC", 256, 128, "#ff3030", "#000"), toneMapped: false })); S.lphone.position.set(0, 0.61, -9.5); S.lphone.rotation.y = 0.3; scene.add(S.lphone); },
  filter(t, name, f) { return name === "video" ? "contrast(1.25) saturate(0.6)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "tremolo"); ev(at("turn", 0.1), "whoosh"); ev(at("turn", 0.5), "click"); ev(at("light", 0.2), "sting_small");
    ev(at("fountain", 0.3), "beep"); ev(at("video", 0.05), "static"); ev(at("video", 0.2), "steps"); if (x[0]) { ev(x[0].start, "breath"); ev(x[0].end, "static"); }
    ev(at("door", 0.3), "sting"); ev(at("end", 0.1), "beep"); ev(at("end", 0.15), "sting_small"); S.scareAt = at("end", 0.72); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    MA.lightsOut(name === "light" ? 0.4 : 1); S.stepT.offset.y = -t * 0.6;
    const q = S.hallQ; q.forEach(m => m.g.visible = false);
    if (name === "hook") { S.officeL.intensity = 1.4; MA.place(q[0], 60.3, 1.4, Math.PI, "reach"); }
    S.flash.intensity = ["turn", "light", "fountain", "door", "end"].includes(name) && !(name === "turn" && f < 0.5) ? 4 : 0;
    if (name === "light") [[0.4, -8, 0], [-1.4, -11, 0.4], [1.8, -15, -0.3]].forEach(([x, z, r], i) => MA.place(q[i], x, z, r, "reach"));
    if (name === "video") { const k = ease(f); MA.place(q[0], lerp(1, 6, k) - 0.4, lerp(-34, -44, k), Math.PI); MA.place(q[1], lerp(1, 6, k) + 0.4, lerp(-34, -44, k), Math.PI);
      const L = S.leo; L.g.visible = true; L.pose("standing"); L.g.position.set(lerp(1, 6, k), 1.0, lerp(-34.3, -44.3, k)); L.g.rotation.set(Math.PI / 2, Math.PI, 0); L.drawFace(0.0, true); } else { S.leo.g.visible = false; S.leo.g.rotation.set(0, 0, 0); }
    return V(0, 1, -10);
  },
  shot(name, f, t) {
        if (name === "turn") return { pos: V(60, 1.6, 0.6), look: V(lerp(60, 60.2, ease(f)), 1.5, lerp(-2, 4, ease(f))), fov: 60 };
    if (name === "light") return { pos: V(0.3, 1.6, -3), look: V(0.2, 1.4, -14), fov: 56 };
    if (name === "fountain") return { pos: V(0.4, 1.3, -8.2), look: V(0, 0.61, -9.5), fov: lerp(55, 26, ease(f)) };
    if (name === "video") return { pos: V(-1, 1.55, -28), look: V(lerp(1, 6, ease(f)), 1.2, lerp(-34, -44, ease(f))), fov: 56 };
    if (name === "door") return { pos: V(4, 1.6, -37), look: V(7, 2, -46), fov: lerp(56, 46, ease(f)) };
    return { pos: V(4, 1.6, -37), look: V(7, 2, -46), fov: 46 };
  },
  shake(name) { return name === "video" ? 0.008 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    const bat = name === "end" ? 20 : 31; MA.hud(bat, S.flash.intensity > 0);
    if (name === "hook") { MA.monitors(t, [{ pos: V(0, 6, 8), look: V(0, 0, -12) }, { pos: V(10, 5, -10), look: V(-4, 0, -26) }, { pos: V(-10, 5, -20), look: V(4, 0, -36) }, { pos: V(60, 2.8, 2.6), look: V(60, 0.8, -1) }], 3); }
    if (name === "hook") stamp("BEHIND ME", t, at("hook", 0.1), H * 0.27, "#ff2a2a", 110, -0.03);
    if (name === "turn" && f > 0.5) stamp("NOTHING", t, at("turn", 0.52), H * 0.27, "#ffffff", 120, 0);
    if (name === "light" && f > 0.2) { stamp("LIGHT = THEY FREEZE", t, at("light", 0.22), H * 0.27, "#ffd23f", 74, 0); }
    if (name === "video") HW.camUI(t, { mode: "VIDEO", sec: t - at("video") });
    if (name === "door" && f > 0.3) stamp("STAFF ONLY", t, at("door", 0.32), H * 0.27, "#ff2a2a", 110, 0);
    if (name === "end" && f < 0.72) stamp("20% BATTERY", t, at("end", 0.12), H * 0.27, "#ffb020", 100, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.8)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 145);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 4", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 130, 0); }
    HW.post(t, { glitch: speaking || name === "video" && f > 0.8 ? 0.8 : 0, grade: "#1a1a30" });
  }
};
