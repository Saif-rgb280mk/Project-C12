// Level 0, Part 2: don't run (I ran), the same room over and over, lights dying behind me, clicking, the exit sign, the old man.
window.EP = {
  title: "LEVEL 0  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() {
    BR.build();
    // the old man's room: four walls around him
    const wm = new THREE.MeshStandardMaterial({ color: "#c9b45e", roughness: 0.95 });
    for (const [x, z, w, d] of [[30, -53, 6, 0.2], [27, -50, 0.2, 6], [33, -50, 0.2, 6]]) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 2.7, d), wm); b.position.set(x, 1.35, z); scene.add(b); }
    S.roomLight = new THREE.PointLight("#fff3c0", 0, 8, 1.4); S.roomLight.position.set(30, 2.4, -49); scene.add(S.roomLight);
  },
  route() {
    ev(at("hook", 0.1), "steps"); ev(at("hook", 0.5), "dread"); ev(at("ran", 0.0), "riser_short"); ev(at("ran", 0.0), "steps");
    ev(at("doors", 0.2), "creak"); ev(at("doors", 0.6), "creak"); ev(at("lights", 0.0), "shepard");
    for (let k = 0; k < 5; k++) ev(at("lights", 0.1 + k * 0.17), "flicker");
    for (let k = 0; k < 8; k++) ev(at("click", 0.05 + k * 0.11), "click"); ev(at("click", 0.5), "tremolo");
    ev(at("exit", 0.1), "sting_small"); ev(at("door", 0.1), "creak"); ev(at("door", 0.55), "sting");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
  },
  pathZ(t) {
    if (!after(t, "ran")) return 2;
    if (after(t, "door")) return -49;
    return lerp(2, -46, ease((t - at("ran")) / (at("door") - at("ran"))));
  },
  update(t, name, f) {
    const z = this.pathZ(t), inRoom = after(t, "door", 0.4);
    // lights switch off one by one behind me during "lights" and "click"
    const killZ = after(t, "lights") ? z + lerp(14, 2, ease(local(t, "lights") * 1.2)) : 99;
    S.panels.forEach(p => { const off = p.position.z > killZ && (after(t, "lights") && !inRoom); p.material.color.set(off ? "#0a0904" : "#fffbe0"); });
    BR.lights(V(0, 0, z), inRoom ? 0.2 : name === "click" ? 0.6 : 1); S.roomLight.intensity = inRoom ? 2.5 : 0;
    S.fig.g.visible = name === "click" || name === "lights"; S.fig.g.position.set(0, 0, z + lerp(10, 4, local(t, name))); S.fig.g.rotation.y = Math.PI;
    S.exitLight.intensity = after(t, "exit") ? 1.6 : 0.4;
    S.exitLeaf.rotation.y = name === "door" ? -1.3 * ease(f * 2.5) : 0;
    S.oldman.g.visible = inRoom; S.oldman.pose("bed", 1); S.oldman.drawFace(name === "end" ? 0.3 : 0, true);
    S.oldman.head.rotation.x = name === "end" ? lerp(0.5, 0, ease(f * 2)) : 0.5;
    return V(0, 1, z);
  },
  shot(name, f, t) {
    const z = this.pathZ(t), run = name === "ran" || name === "doors" || name === "lights" || name === "click" || name === "exit";
    const bob = run ? Math.sin(t * 12) * 0.05 : 0;
    if (name === "hook") return { pos: V(0, 1.6, z), look: V(0, 1.5, z + 6), fov: 60 };
    if (name === "click") return { pos: V(0, 1.6 + bob, z), look: V(0, 1.4, z + 8), fov: 64 };
    if (name === "exit") return { pos: V(0, 1.6 + bob, z), look: V(0, 2.0, -50), fov: lerp(64, 40, ease(f)) };
    if (name === "door") return f < 0.4 ? { pos: V(0, 1.6, -48.5), look: V(0, 1.5, -51), fov: 60 } : { pos: V(30, 1.6, -46.5), look: V(31, 0.9, -51), fov: 55, snap: true };
    if (name === "end") return { pos: V(30, 1.6, -46.5), look: V(30.8, 1.2, -50.8), fov: lerp(55, 24, ease(f)) };
    return { pos: V(Math.sin(t * 1.3) * 0.2, 1.6 + bob, z), look: V(0, 1.5, z - 6), fov: 66 };
  },
  shake(name, f) { return ["ran", "doors", "lights", "click", "exit"].includes(name) ? 0.012 : 0.004; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    BR.vhs(t, {});
    if (name === "hook") stamp("RULE 1: DON'T RUN", t, at("hook", 0.5), H * 0.24, "#ffd23f", 84, -0.03);
    if (name === "click") edgeGlow("rgba(0,0,0,1)", 0.6);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 53);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.8); stamp("PART 3", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "lights" && Math.floor(t * 6) % 5 === 0) ? 1 : 0, grade: "#4a3a10" });
  }
};
