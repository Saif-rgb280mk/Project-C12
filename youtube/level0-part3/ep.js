// Level 0, Part 3: forty years, the only way out, the wall that hums lower, falling back to the office, nobody blinks.
window.EP = {
  title: "LEVEL 0  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() {
    BR.build();
    const wm = new THREE.MeshStandardMaterial({ color: "#c9b45e", roughness: 0.95 });
    for (const [x, z, w, d] of [[30, -53, 6, 0.2], [27, -50, 0.2, 6], [33, -50, 0.2, 6]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 2.7, d), wm); b.position.set(x, 1.35, z); scene.add(b); }
    S.roomLight = new THREE.PointLight("#fff3c0", 2.5, 8, 1.4); S.roomLight.position.set(30, 2.4, -49); scene.add(S.roomLight);
    S.humWall = new THREE.Mesh(new THREE.BoxGeometry(0.2, 2.7, 4), new THREE.MeshStandardMaterial({ color: "#c9b45e", emissive: "#5a4a10", emissiveIntensity: 0, roughness: 0.95 })); S.humWall.position.set(1.62, 1.35, -26); scene.add(S.humWall);
  },
  route() {
    ev(at("hook", 0.1), "dread"); ev(at("told", 0.3), "tremolo");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting_small"); ev(x[0].start, "whisper"); }
    ev(at("wall", 0.3), "shepard"); ev(at("search", 0.1), "steps"); ev(at("search", 0.6), "dread"); ev(at("lean", 0.5), "drop"); ev(at("lean", 0.85), "boom");
    ev(at("back", 0.1), "thud"); ev(at("turn", 0.1), "riser"); ev(at("turn", 0.7), "sting"); ev(at("end", 0.3), "heartbeat");
  },
  update(t, name, f) {
    const office = after(t, "back");
    S.office.visible = office; S.officeLight.intensity = office ? 3 : 0; scene.fog.density = office ? 0.02 : 0.055; scene.fog.color.set(office ? "#30343a" : "#b8a35a");
    const z = name === "search" ? lerp(-10, -24, ease(f)) : name === "lean" ? -26 : -49;
    BR.lights(V(0, 0, z), office ? 0 : 1); S.roomLight.intensity = (name === "hook" || name === "told" || name === "wall") ? 2.5 : 0;
    S.oldman.g.visible = ["hook", "told", "wall"].includes(name); S.oldman.pose("bed", 1); S.oldman.drawFace(0.2, true); S.oldman.head.rotation.x = 0;
    S.humWall.material.emissiveIntensity = (name === "search" && f > 0.6) || name === "lean" ? 0.4 + Math.sin(t * 20) * 0.2 : 0;
    // the coworkers turn around and stare
    const turn = after(t, "turn") ? ease(local(t, "turn") * 1.5) : 0;
    S.coworkers.forEach((p, i) => { p.pose("standing"); p.g.rotation.y = lerp(0, Math.PI, turn); p.drawFace(after(t, "end") ? 0.25 : 0, true); p.head.rotation.y = 0; });
    return V(0, 1, z);
  },
  shot(name, f, t) {
    if (["hook", "told", "wall"].includes(name)) return { pos: V(30, 1.5, -47.2), look: V(30.8, 1.15, -50.8), fov: name === "told" ? lerp(50, 30, f) : 50 };
    if (name === "search") { const z = lerp(-10, -24, ease(f)); return { pos: V(0, 1.6 + Math.sin(t * 7) * 0.03, z), look: V(f > 0.6 ? 1.6 : 0, 1.5, z - 4), fov: 64 }; }
    if (name === "lean") return { pos: V(lerp(0.4, 1.5, ease(f)), 1.55, -26), look: V(2, 1.4, -26), fov: 60 };
    if (name === "back") return { pos: V(-60 + 1.3, 1.25, 2.2), look: V(-60 + 1.3, 1.1, 0.5), fov: 58, snap: true };
    return { pos: V(-60 + 0.3, 1.25, 1.6), look: V(-60 - 0.3, 1.2, -1.2), fov: name === "end" ? lerp(58, 34, ease(f)) : 58 };
  },
  shake(name, f) { return name === "lean" && f > 0.5 ? 0.04 : 0.004; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end), office = after(t, "back");
    if (name === "lean" && f > 0.6) tint("#ffffff", Math.min(1, (f - 0.6) * 4));
    if (name === "back" && f < 0.2) tint("#ffffff", 1 - f * 5);
    if (!office) BR.vhs(t, {});
    if (name === "hook") stamp("40 YEARS", t, at("hook", 0.5), H * 0.24, "#ffd23f", 92, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (name === "end") { edgeGlow("rgba(0,0,0,1)", 0.5); stamp("GO BACK?", t, at("end", 0.6), H * 0.26, "#ffffff", 110, -0.03); }
    HW.post(t, { glitch: speaking || (name === "turn" && f > 0.68 && f < 0.75) ? 1 : 0, grade: office ? "#203040" : "#4a3a10" });
  }
};
