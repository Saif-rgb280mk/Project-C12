// The $1 Mirror, Part 4: the hammer, the shards that smile, lights out, the morning after, the selfie camera, a black screen.
window.EP = {
  title: "THE $1 MIRROR  •  PART 4 (FINAL)", renderScale: 0.62, vignette: 0.8, highlight: "#ff3b3b",
  build() {
    HW.build();
    S.me.g.rotation.y = Math.PI; S.me.g.position.set(1.0, 0, 0.95); S.me.pose("standing");
    S.dayWin = HW.canvasTex(256, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#9cc7ff"); gr.addColorStop(1, "#fff1d6"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); g.fillStyle = "#6f9a5a"; g.fillRect(0, 200, 256, 56); g.fillStyle = "#2a1f18"; g.fillRect(124, 0, 8, 256); g.fillRect(0, 124, 256, 8); });
    S.nightWin = S.windowM.map; S.box.visible = false;
  },
  route() {
    S.hit = at("smash", 0.28);
    ev(at("hook", 0.5), "sting_small"); ev(at("hammer", 0.2), "riser"); ev(S.hit, "crack"); ev(S.hit, "shatter"); ev(S.hit, "boom"); ev(S.hit + 0.1, "ring");
    ev(at("shards", 0.1), "whisper"); ev(at("shards", 0.5), "heartbeat"); ev(at("dark", 0.1), "dark"); ev(at("morning", 0.1), "birds");
    ev(at("phone", 0.2), "click"); ev(at("smile", 0.0), "riser"); ev(at("smile", 0.6), "sting");
    const x = TL.extras || [];
    if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring"); }
    ev(at("end", 0.05), "dark");
  },
  update(t, name, f) {
    const morning = after(t, "morning");
    // light: night, a white flash on the hit, then a warm morning
    S.lamp.intensity = 0; S.moon.intensity = morning ? 0 : 5; S.mirrorFill.intensity = morning ? 0 : 1.4;
    S.sun.intensity = morning ? 3.2 : 0; S.sun.color.set("#ffe2b8"); S.hemi.intensity = morning ? 0.9 : 0.22; S.hemi.color.set(morning ? "#fff1dc" : "#5c6b8a");
    S.windowM.map = morning ? S.dayWin : S.nightWin; scene.fog.density = morning ? 0.02 : 0.06;
    renderer.toneMappingExposure = morning ? 1.3 : 2.1;
    // the hammer: up, then a swing into the glass
    S.hammer.visible = ["hook", "hammer", "smash"].includes(name);
    const up = name === "hook" ? 0 : name === "hammer" ? ease(f * 1.4) : 1;
    const swing = name === "smash" ? clamp((t - (S.hit - 0.18)) / 0.18, 0, 1) : 0;
    S.hammer.position.set(0.16 - 0.08 * swing, -0.2 + 0.16 * up - 0.1 * swing, -0.42 - 0.25 * swing);
    S.hammer.rotation.set(-0.3 + 0.9 * up - 2.0 * swing, 0, -0.2);
    // the mirror cracks, then is gone; shards hang in the air
    const broken = t >= S.hit;
    HW.crack(broken ? Math.min(1, (t - S.hit) / 0.12) : 0);
    S.mirror.visible = !morning && !(after(t, "shards")); S.patch.visible = morning;
    S.shards.forEach((m, i) => {
      const d = m.userData, show = after(t, "shards") && !after(t, "dark", 0.5); m.visible = show;
      if (show) { const k = t - at("shards"); m.position.set(1.0 + Math.cos(d.a + k * d.sp * 0.3) * d.r, 1.4 + d.y + Math.sin(k * d.sp + i) * 0.05, 1.7 + Math.sin(d.a + k * d.sp * 0.3) * d.r * 0.4); m.rotation.set(k * d.sp * 0.6 + i, Math.PI + Math.sin(k * 0.5 + i) * 0.6, k * 0.2); }
    });
    // "me" in the reflection / in the selfie camera
    const selfie = name === "phone" || name === "smile" || (TL.extras && TL.extras[0] && t >= TL.extras[0].start && !after(t, "end"));
    S.me.g.visible = !morning || selfie; S.me.pose("standing");
    if (selfie) { S.me.g.position.set(1.0, -0.15, 0.95); S.me.g.rotation.y = Math.PI; }
    const grin = after(t, "smile") ? Math.min(1, local(t, "smile") * 1.6) : 0; S.me.drawFace(grin, grin > 0.5);
    S.phone.visible = selfie; S.phoneLight.intensity = selfie ? 0.6 : 0; if (!selfie) HW.cameraScreen(false);
    if (selfie) {
      const pw = new THREE.Vector3(); camera.updateMatrixWorld(); S.phone.getWorldPosition(pw);
      HW.snapshot(pw, V(1.0, 1.58, 0.95), 52);
      HW.cameraScreen(true, Math.floor(t - at("phone")));
    }
    HW.setClock(name === "hook" ? "3:01" : "3:02");
    return V(1, 1, 1);
  },
  shot(name, f, t) {
    const mirror = V(1.0, 1.35, 2.47), stand = V(1.0, 1.6, 0.75);
    switch (name) {
      case "hook": return { pos: stand, look: mirror, fov: 55 };
      case "hammer": return { pos: stand, look: mirror, fov: lerp(55, 48, f) };
      case "smash": return { pos: stand.clone().add(V(0, 0, 0.25 * ease(f * 3))), look: mirror, fov: 48 };
      case "shards": return { pos: V(1.0, 1.55, lerp(0.9, 1.15, f)), look: V(1.0, 1.4, 1.8), fov: 55 };
      case "dark": return { pos: V(1.0, 1.55, 1.0), look: V(1.0, 1.4, 1.8), fov: 55 };
      case "morning": return { pos: V(1.0, 0.85, -2.0), look: V(1.0, 1.3, 2.47), fov: 55, snap: true };
      case "phone": return { pos: V(1.0, 1.55, 0.55), look: V(1.0, 1.45, 1.6), fov: 55 };
      case "smile": return { pos: V(1.0, 1.55, 0.55), look: V(1.0, 1.5, 0.3 + 0.0), fov: lerp(55, 30, ease(f)) };
      case "end": return { pos: V(1.0, 1.55, 0.55), look: V(1.0, 1.5, 0.3), fov: 30 };
    }
  },
  shake(name, f) { return name === "smash" ? 0.02 * Math.max(0, 1 - f * 2) : name === "shards" ? 0.004 : 0.002; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hammer") stamp("3:02 AM", t, at("hammer", 0.4), H * 0.25, "#ff2a1a", 104, 0);
    if (t >= S.hit && t < S.hit + 0.35) tint("#ffffff", 0.85 * (1 - (t - S.hit) / 0.35));
    if (name === "dark") darkness(f < 0.2 ? (Math.sin(t * 80) > 0 ? 0.95 : 0.4) : 1);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 11);
    if (name === "end") darkness(Math.min(1, f * 4));
    if (name !== "end" || f < 0.25) HW.post(t, { glitch: speaking || (name === "smash" && t >= S.hit && t < S.hit + 0.3) ? 1 : 0, grade: after(t, "morning") && !speaking ? "#5a3a1a" : "#1a3a5a" });
  }
};
