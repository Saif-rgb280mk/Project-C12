// Trail Cam, Part 2: the empty cabin, the memory card on the porch, forty photos, the thing staring at the camera,
// grandpa smiling in the window behind it, the porch light turns on. "Come inside. It's warm in here."
window.EP = {
  title: "TRAIL CAM  •  PART 2", renderScale: 0.62, vignette: 0.6, highlight: "#9fd36a",
  build() { WD.build(); const card = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.004, 0.035), new THREE.MeshStandardMaterial({ color: "#1a3a8a", emissive: "#223a80", emissiveIntensity: 0.6 })); card.position.set(0.6, 0.42, 2.9); scene.add(card); },
  filter(t, name, f) { return S.trail ? "grayscale(1) contrast(1.35) brightness(1.25)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.5), "creak"); ev(at("card", 0.3), "click");
    for (let k = 0; k < 6; k++) ev(at("photos", k / 6), "click"); ev(at("photos", 0.84), "sting_small");
    ev(at("look", 0.3), "sting"); ev(at("look", 0.35), "heartbeat"); ev(at("window", 0.25), "tremolo"); ev(at("window", 0.3), "sting");
    ev(at("end", 0.15), "lamp_off"); ev(at("end", 0.2), "sting_small");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom"); }
  },
  update(t, name, f) {
    S.trail = name === "photos" || name === "look" || name === "window";
    const th = S.thing.g; th.visible = false; S.grandpa.g.visible = false; WD.window(0); WD.window(0);
    let flash = 0;
    if (name === "photos") { const k = Math.floor(f * 6); th.visible = true; const p = [[-3.6, 0, 3.6], [-2.6, 0, 5.2], [-1.6, 0, 5.0], [-0.9, 0, 4.4], [-0.4, 0.35, 3.8], [0.1, 0.35, 3.3]][k]; th.position.set(...p); th.rotation.y = Math.PI - 0.35; flash = Math.max(0, 1 - ((f * 6) % 1) * 5); S.night = "PHOTO " + String(35 + k).padStart(2, "0") + "/40"; }
    if (name === "look" || name === "window") { th.visible = true; th.position.set(0.3, 0.35, 3.3); th.rotation.y = Math.PI - 0.32; S.night = "PHOTO 40/40"; }
    if (name === "window") { S.grandpa.g.visible = true; WD.window(0.9); }
    S.camFlash.intensity = S.trail ? 7 + 30 * flash : 0;
    S.porchLight.intensity = name === "end" && f > 0.15 ? 3.5 : 0; S.cabinLight.intensity = name === "hook" || name === "card" ? 0.2 : 1.2;
    if (name === "end" && f > 0.15) WD.window(0.9);
    return V(0, 1, 2);
  },
  shot(name, f, t) {
    const cam = V(4.4, 1.55, 14.9);
    if (name === "hook") return { pos: V(lerp(3, 1.5, f), 1.7, lerp(14, 9, f)), look: V(0, 1.5, 1), fov: 58 };
    if (name === "card") return { pos: V(0.9, 1.1, 4.2), look: V(0.6, 0.42, 2.9), fov: lerp(55, 30, ease(f)) };
    if (name === "photos") return { pos: cam, look: V(-0.6, 1.4, 2.5), fov: 62 };
    if (name === "look") return { pos: cam, look: V(0.3, 2.5, 3.3), fov: lerp(40, 14, ease(f)) };
    if (name === "window") return { pos: cam, look: V(lerp(0.3, 2.0, ease(f * 2)), lerp(2.5, 1.75, ease(f * 2)), lerp(3.3, 1.2, ease(f * 2))), fov: lerp(16, 12, ease(f)) };
    return { pos: V(1.2, 1.65, 8.5), look: V(1.2, 1.6, 1.5), fov: 55 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (S.trail) WD.trailHud(S.night, "04:4" + (name === "photos" ? Math.floor(f * 6) : 9) + " AM", "26°F");
    if (name === "photos") stamp("40 PHOTOS", t, at("photos", 0.02), H * 0.24, "#ffffff", 110, 0);
    if (name === "look" && f > 0.3) stamp("IT SEES THE CAMERA", t, at("look", 0.32), H * 0.24, "#ff2a2a", 76, 0);
    if (name === "window" && f > 0.5) stamp("GRANDPA?", t, at("window", 0.5), H * 0.24, "#ffffff", 100, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 43);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.82); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#9fd36a", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a2a1a" });
  }
};
