// Emergency Alert, Part 3: the knocking stops, "you may now open your doors", every house has its door open, mom comes home... and smiles at the wall.
window.EP = {
  title: "EMERGENCY ALERT  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.65, highlight: "#ff3b3b",
  build() { HW.alertBuild(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.1), "static"); ev(at("hook", 0.4), "sting_small"); ev(at("quiet", 0.3), "dread");
    for (let k = 0; k < 3; k++) ev(at("tv3", 0.05 + k * 0.1), "beep"); ev(at("open", 0.1), "creak"); ev(at("open", 0.5), "tremolo");
    ev(at("home", 0.2), "birds"); ev(at("kitchen", 0.2), "riser");
    if (x[1]) { ev(x[1].start - 0.05, "sting"); ev(x[1].start, "whisper"); }
    S.turnAt = at("end", 0.35); ev(S.turnAt, "scare"); ev(S.turnAt + 0.6, "ring");
  },
  update(t, name, f) {
    const morning = name === "home";
    S.lamp.intensity = 0; S.moon.intensity = morning ? 0 : 1.6; S.sun.intensity = morning ? 3 : 0; S.sun.color.set("#ffe2b8"); S.hemi.intensity = morning ? 0.9 : 0.22;
    renderer.toneMappingExposure = morning ? 1.3 : 2.1; S.hallLight.intensity = morning ? 3 : 0;
    HW.eas(S.tvTex.canvas.getContext("2d"), 512, 384, t, name === "hook" ? ["", "", ""] : ["THE EVENT IS OVER", "YOU MAY NOW", "OPEN YOUR DOORS"], { bars: name === "hook" && Math.floor(t * 5) % 2 === 0, crawl: "THE EVENT IS OVER ... RETURN TO YOUR NORMAL LIVES ... " });
    S.tvTex.needsUpdate = true; S.tvLight.intensity = morning ? 0 : 2.2;
    S.doorPivot.rotation.y = name === "open" || morning ? 1.2 : 0;
    S.street.visible = name === "open"; S.kitchen.visible = name === "kitchen" || name === "end"; S.kitchenLight.intensity = S.kitchen.visible ? 1.6 : 0;
    // mom: at the door in the morning, then in the kitchen facing the wall, then turning to us
    S.mom.g.visible = morning || S.kitchen.visible; S.mom.pose("standing");
    if (morning) { S.mom.g.position.set(-1.2, 0, 3.3); S.mom.g.rotation.y = 0; S.momLight.intensity = 1.5; S.mom.drawFace(0.25, true); S.mom.armL.rotation.z = 0.9; S.mom.armR.rotation.z = -0.9; }
    else { S.mom.g.position.set(80.6, 0, -1.0); S.mom.g.rotation.y = 0; S.mom.drawFace(1, true); S.mom.head.rotation.z = t >= S.turnAt ? 0.5 : Math.sin(t * 0.8) * 0.05; }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "open") return { pos: V(60 + 0, 1.6, 6 - f * 1.5), look: V(60 + Math.sin(f * 2 - 1) * 4, 1.4, -20), fov: 62 };
    if (name === "home") return { pos: V(-1.2, 1.55, 1.9), look: V(-1.2, 1.5, 3.3), fov: 55 };
    if (name === "kitchen") return f < 0.45 ? { pos: V(78.6, 1.6, 1.8), look: V(80.6, 1.4, -1.2), fov: 55 } : { pos: V(80.6, 1.7, -1.85), look: V(80.6, 1.72, -1.0), fov: lerp(60, 45, ease((f - 0.45) * 2)), snap: true };
    if (name === "end") return { pos: V(80.6, 1.7, -1.85), look: V(80.6, 1.74, -1.0), fov: lerp(45, 30, ease(f)) };
    return { pos: V(-0.2, 1.15, -0.55), look: V(-1.6, 1.04, -0.55), fov: 50 };
  },
  shake(name) { return 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "tv3") edgeGlow("rgba(0,0,0,1)", 0.4);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.turnAt) HW.jumpScare((t - S.turnAt) / 0.55, 63);
    if (name === "end" && t > S.turnAt + 0.6) { edgeGlow("rgba(0,0,0,1)", 0.6); stamp("OPEN THE DOOR?", t, S.turnAt + 0.7, H * 0.26, "#ffffff", 96, -0.03); }
    HW.post(t, { glitch: (name === "hook") ? 1 : 0, grade: name === "home" ? "#5a3a1a" : "#1a2a5a" });
  }
};
