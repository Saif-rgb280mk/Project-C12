// Trail Cam, Part 1: grandpa's trail camera, one photo a night, the thing gets closer every night, a whispered midnight call.
window.EP = {
  title: "TRAIL CAM  •  PART 1", renderScale: 0.62, vignette: 0.6, highlight: "#9fd36a",
  captionY(name) { return name === "call" || name === "end" ? 0.6 : 0.64; },
  build() { WD.build(); },
  filter(t, name, f) { return S.trail ? "grayscale(1) contrast(1.35) brightness(1.25)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.0), "click"); ev(at("hook", 0.05), "sting_small"); ev(at("hook", 0.6), "dread");
    ev(at("cabin", 0.1), "birds");
    for (const k of [0.02, 0.36, 0.69]) ev(at("photos", k), "click"); ev(at("photos", 0.7), "sting");
    for (const k of [0.02, 0.27, 0.52, 0.77]) ev(at("closer", k), "click"); ev(at("closer", 0.78), "heartbeat");
    ev(at("call", 0.02), "ring"); if (x[0]) ev(x[0].start, "breath");
    ev(at("end", 0.3), "static"); ev(at("end", 0.42), "whisper"); S.scareAt = at("end", 0.62); ev(S.scareAt - 0.35, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    S.trail = name === "hook" || name === "photos" || name === "closer";
    const th = S.thing.g; th.visible = false; S.deerEyes.visible = false; S.night = "";
    let flash = 0;
    if (name === "hook") { th.visible = true; th.position.set(-0.4, 0.35, 3.5); th.rotation.y = Math.PI - 0.35; S.night = "NIGHT 08"; flash = Math.max(0, 1 - f * 6); }
    if (name === "photos") { const k = Math.floor(f * 3); S.night = "NIGHT 0" + (k + 1); S.deerEyes.visible = k === 0; if (k === 2) { th.visible = true; th.position.set(-3.9, 0, 1.8); th.rotation.y = Math.PI - 0.4; } flash = Math.max(0, 1 - ((f * 3) % 1) * 5); }
    if (name === "closer") { const k = Math.floor(f * 4); S.night = "NIGHT 0" + (k + 4); th.visible = true; const p = [[-3.6, 0, 3.6], [-2.8, 0, 5.4], [-1.9, 0, 5.0], [-1.0, 0, 4.4]][k]; th.position.set(...p); th.rotation.y = Math.PI - 0.35; flash = Math.max(0, 1 - ((f * 4) % 1) * 5); }
    S.camFlash.intensity = S.trail ? 7 + 30 * flash : 0;
    S.porchLight.intensity = 0; S.cabinLight.intensity = 1.2;
    return V(0, 1, 2);
  },
  shot(name, f, t) {
    const cam = { pos: V(4.4, 1.55, 14.9), look: V(-0.6, 1.4, 2.5), fov: 62 };
    if (name === "hook") return { pos: cam.pos, look: V(-0.8, 1.5, 4.2), fov: lerp(56, 30, ease(f)) };
    if (name === "photos" || name === "closer") return cam;
    if (name === "cabin") return { pos: V(lerp(2.5, 1.5, f), 1.9, lerp(12, 9.5, f)), look: V(0.5, 1.7, 0), fov: 58 };
    return { pos: V(9, 2.4, 17), look: V(0, 1.6, 0), fov: 50 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (S.trail) WD.trailHud(S.night, name === "hook" ? "03:17 AM" : "0" + (2 + Math.floor(f * 3)) + ":1" + Math.floor(f * 9) + " AM", "28°F");
    if (name === "hook" && f > 0.25) stamp("NIGHT 8", t, at("hook", 0.3), H * 0.24, "#ffffff", 120, -0.03);
    if (name === "closer") stamp("CLOSER", t, at("closer", 0.05), H * 0.24, "#ff2a2a", 110, 0);
    if (name === "call" || name === "end") { HW.drawCall(t, { name: "Grandpa", connected: true, sec: Math.floor((t - at("call")) % 10) }); if (name === "end" && f > 0.3) { tint("#000", 0.5); } }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 41);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.82); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#9fd36a", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a2a1a" });
  }
};
