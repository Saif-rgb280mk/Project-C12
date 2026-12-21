// The Last Bus, Part 6 (final): one mile, no brakes; in the mirror: "If you stop, you stay."; I turn the wheel into the
// tunnel wall; I wake up in my seat in sunlight at the hotel; Maya: "You were talking in your sleep the whole ride.";
// the teacher counts 32... 33; the driver turns around: "See you on the way home."
window.EP = {
  title: "THE LAST BUS  •  PART 6 (FINAL)", renderScale: 0.62, vignette: 0.5, highlight: "#ffd23f",
  build() { BU.build(); BU.cast();
    S.teacher = HW.person({ shirt: "#3a5a3a", pants: "#2a2a2a", skin: "#d0b090" }); S.teacher.g.visible = false;
    S.dayDriver = HW.person({ shirt: "#1e2a3a", pants: "#141820", skin: "#c8a890" }); S.dayDriver.g.position.set(-0.75, -0.3, -5.1); S.dayDriver.legL.rotation.x = S.dayDriver.legR.rotation.x = -Math.PI / 2; S.dayDriver.g.visible = false;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.08, 16), new THREE.MeshStandardMaterial({ color: "#141c28" })); cap.position.y = 0.19; S.dayDriver.head.add(cap);
    S.sunL = new THREE.DirectionalLight("#fff2d8", 0); S.sunL.position.set(-10, 20, 5); scene.add(S.sunL); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "riser"); if (x[0]) { ev(x[0].start - 0.1, "tremolo"); ev(x[0].start, "whisper"); }
    ev(at("turn", 0.2), "whoosh"); ev(at("turn", 0.5), "crack"); ev(at("turn", 0.52), "boom"); ev(at("turn", 0.55), "shatter");
    ev(at("wake", 0.05), "birds"); if (x[1]) ev(x[1].start - 0.2, "breath"); ev(at("count", 0.6), "sting"); ev(at("count", 0.65), "heartbeat");
    ev(at("driver", 0.2), "creak"); if (x[2]) ev(x[2].end + 0.1, "sting");
    S.scareAt = at("end", 0.55); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const day = ["wake", "maya", "count", "driver", "end"].includes(name);
    if (!day) { BU.drive(t, { speed: 34, tunnel: name !== "hook", turn: name === "turn" ? -ease(f * 2) * 2.5 : 0 }); S.cliff.visible = name === "hook"; S.cliff.position.z = 15; }
    else { BU.drive(0, { speed: 0, day: true }); S.cliff.visible = false; S.tunnel.visible = false; }
    S.hotel.visible = day; S.outside.visible = true; S.sunL.intensity = day ? 2.4 : 0; S.hemi.intensity = day ? 1.1 : 0.35; S.hemi.color.set(day ? "#fff8ee" : "#6a7ab0");
    setSky(day ? "#7ab0e8" : "#04060c", day ? "#d8ecff" : "#0a0f1c"); scene.fog.color.set(day ? "#cfe0f0" : "#070a12"); scene.fog.density = day ? 0.004 : 0.022;
    BU.lights(!day); BU.count(32); S.maya.drawFace(name === "maya" ? 0.3 : 0, true); S.maya.head.rotation.y = name === "maya" ? -1.1 : 0;
    S.pass.forEach(p => { p.head.rotation.x = day ? 0 : 0.45; p.drawFace(0, day); });
    S.driver.g.visible = !day; S.driverHead.rotation.y = Math.PI - 0.45; if (name === "mirror") { S.driver.g.position.z = -5.1 + 0.15 * ease(f); } S.dayDriver.g.visible = day && (name === "driver" || name === "end");
    if (S.dayDriver.g.visible) { S.dayDriver.g.rotation.y = name === "driver" ? lerp(0, Math.PI * 0.85, ease(f * 1.5)) : Math.PI * 0.85; S.dayDriver.drawFace(name === "end" || f > 0.5 ? 1 : 0.2, true); }
    const tc = S.teacher; tc.g.visible = name === "count"; if (tc.g.visible) { tc.pose("standing"); tc.g.position.set(0.1, 0, -3.9); tc.g.rotation.y = Math.PI; tc.drawFace(0, true); tc.armR.rotation.x = -1.4; }
    S.extra = name === "count" && f > 0.55; if (!S.kid33) { S.kid33 = HW.person({ shirt: "#2a2a2a", pants: "#1a1a1a", skin: "#bdb5a8" }); S.kid33.g.scale.setScalar(0.9); } const k3 = S.kid33; k3.g.visible = S.extra || name === "driver" || name === "end"; if (k3.g.visible) { k3.pose("standing"); k3.g.position.set(0, 0, 4.6); k3.g.rotation.y = Math.PI; k3.drawFace(1, true); k3.head.rotation.z = 0.3; }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const me = V(BU.MY.x + 0.05, 1.32, BU.MY.z);
    if (name === "hook") return { pos: V(-0.75, 1.55, -5.0), look: V(-0.4, 1.0, -30), fov: 56 };
    if (name === "mirror") return { pos: V(-0.6, 1.6, -5.1), look: V(0, 1.95, -5.78), fov: lerp(28, 14, ease(f)) };
    if (name === "turn") return { pos: V(-0.75, 1.55, -5.0), look: V(lerp(-0.4, -12, ease(f * 2)), 1.0, -30), fov: 60 };
    if (name === "wake") return { pos: me, look: V(-6, 2.5, me.z - 4), fov: 60 };
    if (name === "maya") return { pos: V(me.x + 0.25, 1.3, me.z - 0.35), look: V(BU.MAYA.x, 1.15, BU.MAYA.z), fov: 48 };
    if (name === "count") return { pos: V(me.x + 0.4, 1.35, me.z), look: f < 0.55 ? V(0.1, 1.5, -3.9) : V(0, 1.5, 4.6), fov: f < 0.55 ? 56 : 40 };
    return { pos: V(me.x + 0.4, 1.4, me.z), look: V(-0.75, 1.5, -5.1), fov: name === "end" ? lerp(40, 22, ease(f)) : lerp(56, 40, ease(f)) };
  },
  shake(name) { return name === "turn" ? 0.012 : name === "hook" ? 0.007 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    BU.hud(S.extra || ["driver", "end"].includes(name) ? 33 : 32, 32, S.extra || ["driver", "end"].includes(name));
    if (name === "mirror") BU.mirrorShot(1, { fov: lerp(30, 16, ease(f)), look: V(-0.7, 1.45, -4.9) });
    if (name === "hook") stamp("1 MILE", t, at("hook", 0.1), H * 0.27, "#ff2a2a", 130, -0.03);
    if (name === "turn" && f > 0.5 && f < 0.62) tint("#fff", 1);
    if (name === "turn" && f > 0.62) darkness(1);
    if (name === "wake" && f < 0.2) tint("#fff", 1 - f * 5);
    if (name === "count" && f > 0.55) stamp("33?", t, at("count", 0.57), H * 0.27, "#ff2a2a", 150, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.8)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 13);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("WOULD YOU GET", t, S.scareAt + 0.7, H * 0.28, "#ffd23f", 96, 0); stamp("BACK ON?", t, S.scareAt + 0.75, H * 0.35, "#ffd23f", 96, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: ["wake", "maya", "count", "driver", "end"].includes(name) ? "#3a3428" : "#141c34" });
  }
};
