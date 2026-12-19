// Camera 4, Part 1: babysitting, the camera in his room, the door opens itself at 2:14, motion, she gets closer with every glitch.
window.EP = {
  title: "CAMERA 4  •  PART 1", renderScale: 0.6, vignette: 0.7, highlight: "#ff3b3b",
  build() { HW.cctvBuild(); },
  cctvBeats: ["hook", "normal", "door", "motion", "closer"],
  route() {
    ev(at("hook", 0.1), "static"); ev(at("hook", 0.55), "sting_small"); ev(at("setup", 0.2), "click");
    ev(at("normal", 0.1), "static"); ev(at("door", 0.1), "static"); ev(at("door", 0.35), "creak"); ev(at("door", 0.4), "dread");
    ev(at("motion", 0.1), "beep"); ev(at("motion", 0.4), "beep");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting_small"); ev(x[0].start, "whisper"); }
    S.jumps = []; for (let k = 0; k < 4; k++) { const tt = at("closer", 0.08 + k * 0.22); S.jumps.push(tt); ev(tt, "static"); }
    ev(at("closer", 0.0), "shepard"); ev(at("ran", 0.05), "steps"); ev(at("ran", 0.4), "creak");
    ev(at("end", 0.15), "sting"); ev(at("end", 0.2), "breath"); S.endScare = at("end", 0.55); ev(S.endScare, "scare"); ev(S.endScare + 0.6, "ring");
  },
  update(t, name, f) {
    const cctv = this.cctvBeats.includes(name);
    S.lamp.intensity = 0; S.moon.intensity = 2.5; S.ir.intensity = cctv ? 2.6 : 0;
    const cam = name === "door" ? HW.CAMS.door : name === "closer" ? HW.CAMS.closet : HW.CAMS.bed;
    S.ir.position.copy(cam.pos);
    S.doorPivot.rotation.y = name === "door" ? 0.6 * ease((f - 0.3) * 1.6) : after(t, "door") ? 0.6 : 0;
    // the lady: a flash in the hook, then by the closet getting closer each glitch; seen again in the phone at the end
    let lv = false, lp = V(1.25, 0, 1.0);
    if (name === "hook") lv = f > 0.5 && f < 0.62;
    if (name === "closer") { const k = S.jumps.filter(j => t >= j).length; lv = k > 0; lp = V(lerp(1.3, 1.05, k / 4), 0, lerp(0.9, -0.55, k / 4)); }
    if (name === "end") { lv = f > 0.35; lp = V(-0.75, 0, 0.55); }
    S.lady.g.visible = lv; S.lady.g.position.copy(lp); S.lady.g.rotation.set(0.06, name === "end" ? -2.6 : Math.atan2(-(1.0 - lp.x), -(-1.5 - lp.z)), 0);
    S.lady.g.traverse(o => o.layers.set(name === "end" ? 1 : 0));
    // POV with the phone: the feed from camera 4
    const phone = name === "setup" || name === "end";
    S.phone.visible = phone; S.phoneLight.intensity = phone ? 0.8 : 0;
    S.me.g.visible = name === "end"; S.me.pose("standing"); S.me.g.position.set(-0.4, 0, 1.35); S.me.g.rotation.y = 0;
    if (phone) {
      if (name === "setup") HW.snapshot(HW.CAMS.bed.pos, HW.CAMS.bed.look, 78); else HW.snapshot(V(-1.85, 2.4, -2.3), V(-0.4, 1.3, 1.2), 70);
      HW.cameraScreen(true, Math.floor(t) % 10);
    } else HW.cameraScreen(false);
    S.kid.g.visible = true;
    HW.setClock("2:14");
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (name === "door") return Object.assign({ snap: true }, HW.CAMS.door);
    if (name === "closer") return Object.assign({ snap: true }, HW.CAMS.closet);
    if (["hook", "normal", "motion"].includes(name)) return Object.assign({ snap: true }, HW.CAMS.bed);
    if (name === "setup") return { pos: V(-0.4, 1.55, 1.4), look: V(-0.4, 1.3, 0.6), fov: 55 };
    if (name === "ran") return { pos: V(lerp(-1.2, -0.6, ease(f)), 1.6 + Math.sin(t * 13) * 0.03, lerp(3.4, 1.2, ease(f))), look: V(1.0, 0.7, -1.5), fov: 60 };
    return { pos: V(-0.4, 1.55, 1.4), look: V(-0.4, 1.3, 0.6), fov: lerp(55, 32, ease(f)) };
  },
  filter(t, name) { return this.cctvBeats.includes(name) ? "grayscale(1) contrast(1.35) brightness(1.15)" : "none"; },
  shake(name) { return this.cctvBeats ? (["ran"].includes(name) ? 0.006 : this.cctvBeats.includes(name) ? 0 : 0.002) : 0; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end), cctv = this.cctvBeats.includes(name);
    const glitch = speaking || (S.jumps && S.jumps.some(j => t >= j && t < j + 0.18)) || (name === "hook" && f > 0.48 && f < 0.64);
    if (cctv) HW.cctvOverlay(t, name === "door" ? "CAM 4 - DOOR" : name === "closer" ? "CAM 4 - CLOSET" : "CAM 4", HW.clock(name === "normal" ? 23 * 3600 + 41 * 60 : 2 * 3600 + 14 * 60, t - at(name)), { motion: name === "motion" && Math.floor(t * 3) % 2 === 0 ? [420, 760, 260, 420] : null });
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 33);
    if (name === "end" && f > 0.75) { darkness(Math.min(0.85, (f - 0.75) * 4)); stamp("PART 2", t, at("end", 0.82), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: glitch ? 1 : 0, grade: cctv ? "#203020" : "#1a3a5a" });
  }
};
