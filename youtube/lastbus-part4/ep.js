// The Last Bus, Part 4: Maya's phone on her seat, recording: she walks to the back alone; the aisle doesn't end
// (row 40, 80, 120); her voice far behind the seats: "Don't come back here! Go drive the bus!"; at the end, another
// driver's seat, and someone in it.
window.EP = {
  title: "THE LAST BUS  •  PART 4", renderScale: 0.62, vignette: 0.6, highlight: "#ffd23f",
  build() { BU.build(); BU.cast(); S.maya.g.visible = false; S.longAisle.visible = true; S.backWall.visible = false;
    S.phoneObj = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.01, 0.15), new THREE.MeshBasicMaterial({ map: textTexture("\u25CF REC", 128, 256, "#ff3030", "#000"), toneMapped: false })); S.phoneObj.position.set(BU.MAYA.x, 0.52, BU.MAYA.z); scene.add(S.phoneObj);
    S.phL = new THREE.PointLight("#ffffff", 0.8, 1.2, 2); S.phL.position.set(BU.MAYA.x, 0.7, BU.MAYA.z); scene.add(S.phL);
    S.walker = HW.person({ shirt: "#d8a020", pants: "#2a2a44", skin: "#d8b49a" }); S.walker.g.scale.setScalar(0.86); S.walker.g.visible = false; },
  filter(t, name, f) { return name === "video" ? "contrast(1.2) saturate(0.6)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("phone", 0.2), "beep"); ev(at("video", 0.1), "static"); ev(at("video", 0.2), "steps");
    ev(at("aisle", 0.1), "steps"); ev(at("aisle", 0.6), "shepard"); for (let k = 0; k < 3; k++) ev(at("rows", 0.1 + k * 0.3), "sting_small");
    if (x[0]) ev(x[0].start - 0.1, "whoosh"); ev(at("end", 0.3), "sting"); ev(at("end", 0.35), "heartbeat");
    S.scareAt = at("end", 0.82); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    BU.drive(t, { tunnel: true }); BU.count(18); BU.lights(true);
    const rowN = name === "rows" ? [40, 80, 120][Math.min(2, Math.floor(f * 3))] : 12; BU.rows(rowN);
    S.rowSign.position.z = name === "rows" ? 6 + [14, 30, 46][Math.min(2, Math.floor(f * 3))] : 16;
    const w = S.walker; w.g.visible = name === "video"; if (w.g.visible) { w.pose("standing"); w.g.position.set(0.05, 0, lerp(2.5, 9, f)); w.g.rotation.y = Math.PI; w.legL.rotation.x = Math.sin(t * 6) * 0.4; w.legR.rotation.x = -Math.sin(t * 6) * 0.4; }
    S.me2.drawFace(0, false); S.end2L.intensity = 2.5 + Math.sin(t * 20) * 0.5;
    return V(0, 1, 10);
  },
  shot(name, f, t) {
    const me = V(BU.MY.x + 0.05, 1.32, BU.MY.z);
    if (name === "hook" || name === "phone") return { pos: V(me.x + 0.15, 1.4, me.z - 0.2), look: V(BU.MAYA.x, 0.52, BU.MAYA.z), fov: name === "phone" ? lerp(46, 26, ease(f)) : 50 };
    if (name === "video") return { pos: V(0.1, 1.5, lerp(1.5, 6.5, f)), look: V(0, 1.3, 20), fov: 62 };
    if (name === "aisle") return { pos: V(0.05, 1.55 + Math.abs(Math.sin(t * 5)) * 0.04, lerp(3, 18, ease(f))), look: V(0, 1.35, 60), fov: 60 };
    if (name === "rows") return { pos: V(0.05, 1.55 + Math.abs(Math.sin(t * 7)) * 0.05, lerp(18, 50, ease(f))), look: V(0.3, 1.4, 70), fov: 60 };
    if (name === "voice") return { pos: V(0.05, 1.55, lerp(50, 54, f)), look: V(0, 1.2, 70), fov: 56 };
    return { pos: V(0.05, 1.55, lerp(54, 61, ease(Math.min(1, f * 1.3)))), look: V(-0.4, 1.15, 64), fov: lerp(56, 36, ease(f)) };
  },
  shake(name) { return name === "rows" ? 0.005 : 0.003; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    BU.hud(18, 32, true);
    if (name === "phone" && f > 0.3) stamp("STILL RECORDING", t, at("phone", 0.32), H * 0.27, "#ff2a2a", 84, 0);
    if (name === "video") HW.camUI(t, { mode: "VIDEO", sec: (t - at("video")) });
    if (name === "aisle" && f > 0.55) stamp("IT DOESN'T END", t, at("aisle", 0.57), H * 0.27, "#ffffff", 86, 0);
    if (name === "rows") stamp("ROW " + [40, 80, 120][Math.min(2, Math.floor(f * 3))], t, at("rows", Math.floor(f * 3) / 3), H * 0.27, "#ffd23f", 120, 0);
    if (name === "end" && f > 0.3 && f < 0.82) stamp("SOMEONE'S IN IT", t, at("end", 0.32), H * 0.27, "#ff2a2a", 86, 0);
    if (speaking) edgeGlow("rgba(255,210,60,0.6)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 9);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 5", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.4 : 0, grade: "#141c34" });
  }
};
