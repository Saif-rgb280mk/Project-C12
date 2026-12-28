// Closing Time, Part 4: behind the staff door, hundreds of mannequins with name tags; the same names as the missing
// posters; Leo at the end of the row, standing perfectly still; his arm turning white and smooth like plastic
// ("I can't feel my legs. Get me out of here."); the power goes out; battery 9%.
window.EP = {
  title: "CLOSING TIME  •  PART 4", renderScale: 0.62, vignette: 0.55, highlight: "#ff6aa0",
  captionY(name) { return name === "posters" ? 0.86 : 0.64; },
  build() { MA.build(); MA.cast(); S.gloss = new THREE.MeshStandardMaterial({ color: "#ece6da", roughness: 0.22 }); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "creak"); ev(at("hook", 0.4), "sting"); ev(at("tags", 0.3), "sting_small"); ev(at("posters", 0.1), "paper"); ev(at("posters", 0.6), "sting");
    ev(at("leo", 0.2), "dread"); ev(at("leo", 0.5), "heartbeat"); ev(at("arm", 0.3), "tremolo"); if (x[0]) ev(x[0].start - 0.1, "breath");
    ev(at("lights", 0.3), "lamp_off"); ev(at("lights", 0.32), "dark"); ev(at("end", 0.1), "beep"); S.scareAt = at("end", 0.6); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const dark = (name === "lights" && f > 0.3) || name === "end";
    S.staffL.forEach(l => l.intensity = dark ? 0 : 1.3); S.flash.intensity = dark ? 2.5 : 0;
    const L = S.leo; L.g.visible = ["leo", "arm", "lights", "end"].includes(name);
    if (L.g.visible) { L.pose("standing"); L.g.position.set(90, 0, -27); L.g.rotation.y = Math.PI; L.drawFace(0, true);
      const k = name === "arm" ? ease(f) : name === "leo" ? 0 : 1; const sm = L.armR.children[0]; if (sm && sm.material) { if (!S.leoArmM) { S.leoArmM = sm.material.clone(); sm.material = S.leoArmM; } S.leoArmM.color.set(new THREE.Color("#3a6a8a").lerp(new THREE.Color("#ece6da"), k)); S.leoArmM.roughness = lerp(0.85, 0.2, k); } }
    return V(90, 1, -12);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(90, 1.6, lerp(1, -6, ease(f))), look: V(90, 1.4, -26), fov: 60 };
    if (name === "tags") return { pos: V(90.5, 1.5, -4.9), look: V(91.0, 1.45, -6.4), fov: lerp(46, 26, ease(f)) };
    if (name === "leo") return { pos: V(90, 1.6, lerp(-14, -22, ease(f))), look: V(90, 1.5, -27), fov: lerp(56, 40, ease(f)) };
    if (name === "arm") return { pos: V(89.4, 1.3, -25.6), look: V(90.25, 1.0, -27), fov: lerp(50, 32, ease(f)) };
    return { pos: V(90, 1.6, -23), look: V(90, 1.5, -27), fov: 46 };
  },
  shake(name) { return 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    MA.hud(name === "end" ? 9 : 15, S.flash.intensity > 0);
    if (name === "hook" && f > 0.4) stamp("HUNDREDS", t, at("hook", 0.42), H * 0.27, "#ff2a2a", 120, 0);
    if (name === "tags" && f > 0.3) stamp("REAL NAMES", t, at("tags", 0.32), H * 0.27, "#ffffff", 110, 0);
    if (name === "posters") { MA.posters(ease(f * 2), f > 0.6 ? 1 : -1); if (f > 0.6) stamp("SAME NAMES", t, at("posters", 0.62), H * 0.16, "#ff2a2a", 100, 0); }
    if (name === "arm" && f > 0.4) stamp("PLASTIC", t, at("arm", 0.42), H * 0.27, "#ff2a2a", 130, 0);
    if (name === "lights" && f > 0.3) darkness(0.4);
    if (name === "end" && f < 0.6) stamp("9%", t, at("end", 0.1), H * 0.27, "#ff3030", 160, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.8)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 147);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 5", t, S.scareAt + 0.7, H * 0.3, "#ff6aa0", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#1a1a30" });
  }
};
