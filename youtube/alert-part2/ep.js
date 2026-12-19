// Emergency Alert, Part 2: it sounds exactly like mom, the peephole, "they are learning your face", the smile gets wider, the real mom calls.
window.EP = {
  title: "EMERGENCY ALERT  •  PART 2", renderScale: 0.62, vignette: 0.65, highlight: "#ff3b3b",
  captionY(name) { return name === "call" ? 0.27 : 0.64; },
  build() { HW.alertBuild(); },
  peepBeats: ["hook", "peep", "smile"],
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); S.knocks = [at("voice", 0.1), at("voice", 0.1) + 0.42, at("voice", 0.1) + 0.84]; ev(S.knocks[0], "knock");
    if (x[0]) ev(x[0].start - 0.05, "sting_small");
    ev(at("peep", 0.1), "creak"); ev(at("peep", 0.4), "heartbeat"); for (let k = 0; k < 3; k++) ev(at("tv2", 0.05 + k * 0.1), "beep");
    ev(at("smile", 0.0), "riser"); S.scareAt = at("smile", 0.7); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring");
    ev(at("call", 0.05), "doorbell"); ev(at("call", 0.5), "doorbell"); ev(at("end", 0.3), "knock"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.8; S.hallLight.intensity = this.peepBeats.includes(name) ? 1.2 : 0; S.momLight.intensity = this.peepBeats.includes(name) ? 2.2 : 0;
    const red = after(t, "tv2");
    HW.eas(S.tvTex.canvas.getContext("2d"), 512, 384, t, red ? ["DO NOT LOOK AT THEM", "THEY ARE LEARNING", "YOUR FACE"] : ["THIS IS NOT A TEST", "STAY INSIDE", "LOCK YOUR DOORS"], { red });
    S.tvTex.needsUpdate = true; S.tvLight.intensity = 2.2; S.tvLight.color.set(red ? "#ff3040" : "#5a7aff");
    let kick = 0; for (const k of S.knocks) { const d = t - k; if (d > 0 && d < 0.15) kick = 1 - d / 0.15; } S.doorPivot.rotation.y = 0.015 * kick;
    const grin = name === "smile" ? Math.min(1, 0.3 + f * 1.3) : name === "peep" || name === "hook" ? 0.3 : 0;
    S.mom.pose("standing"); S.mom.drawFace(grin, name === "smile" && f > 0.4 ? true : grin > 0); S.mom.head.rotation.z = name === "smile" ? Math.sin(t * 2) * 0.12 : 0;
    S.mom.g.position.z = name === "smile" ? lerp(3.75, 3.0, ease(f)) : 3.75;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    if (this.peepBeats.includes(name)) return { pos: V(-1.2, 1.62, 2.62), look: V(-1.2, 1.55, 4.0), fov: name === "smile" ? lerp(95, 80, f) : 95, snap: true };
    if (name === "tv2") return { pos: V(-0.2, 1.15, -0.55), look: V(-1.6, 1.04, -0.55), fov: 50 };
    return { pos: V(-1.0, 1.6, 1.4), look: V(-1.2, 1.2, 2.5), fov: 55 };
  },
  shake(name) { return name === "smile" ? 0.005 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (this.peepBeats.includes(name)) HW.peephole();
    if (name === "call") HW.drawCall(t, { name: "Mom ❤", connected: f > 0.55, sec: (f - 0.55) * 8 });
    if (name === "tv2") edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.4);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 61);
    if (name === "end" && f > 0.6) { darkness(Math.min(0.85, (f - 0.6) * 3)); stamp("PART 3", t, at("end", 0.65), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking && name === "tv2" ? 1 : 0, grade: "#1a2a5a" });
  }
};
