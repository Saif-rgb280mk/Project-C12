// Trail Cam, Part 3 (final): grandpa's smile (he never smiled), running, the flash, "Leaving so soon?", driving till sunrise,
// one more photo a week later... taken from my back seat.
window.EP = {
  title: "TRAIL CAM  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.6, highlight: "#9fd36a",
  build() { WD.build({ car: true }); },
  filter(t, name, f) { return S.trail ? "grayscale(1) contrast(1.35) brightness(1.25)" : "none"; },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("smile", 0.3), "sting");
    ev(at("run", 0.05), "steps"); ev(at("run", 0.5), "click");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.1; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    ev(at("drive", 0.1), "whoosh"); ev(at("photo", 0.1), "ding"); ev(at("photo", 0.55), "click"); ev(at("photo", 0.6), "sting");
    ev(at("end", 0.2), "heartbeat"); S.scare2 = at("end", 0.72); ev(S.scare2 - 0.4, "riser_short"); ev(S.scare2, "scare"); ev(S.scare2 + 0.6, "boom");
  },
  update(t, name, f) {
    S.trail = (name === "photo" && f > 0.55) || name === "end";
    S.grandpa.g.visible = false; WD.window(name === "hook" || name === "smile" || name === "run" ? (name === "smile" ? 0.6 + 0.4 * ease(f) : 0.7) : 0);
    S.porchLight.intensity = name === "hook" || name === "smile" || name === "run" ? 3.5 : 0;
    S.thing.g.visible = false;
    const runFlash = name === "run" && f > 0.5 && f < 0.56;
    S.camFlash.intensity = runFlash ? 40 : S.trail ? 14 : 0; if (S.trail) S.camFlash.position.set(S.car.position.x + 0.35, 1.6, S.car.position.z + 1.2); else S.camFlash.position.set(4.4, 1.7, 14.6);
    // the car: driving (drive) or parked at a rest stop (photo/end)
    const car = name === "drive" || name === "photo" || name === "end";
    S.car.visible = car; S.driver.g.visible = name === "end" || (name === "photo" && f > 0.55);
    if (car) WD.drive(name === "drive" ? 30 - f * 40 : -30);
    S.head1.intensity = S.head2.intensity = car ? 6 : 0;
    if (car) WD.gps(t, name === "drive" ? "Continue 84 mi" : "Rest stop");
    return V(0, 1, 2);
  },
  shot(name, f, t) {
    if (name === "hook") return { pos: V(1.6, 1.65, 7.5), look: V(2.0, 1.75, 1.2), fov: lerp(40, 22, ease(f)) };
    if (name === "smile") return { pos: V(1.6, 1.65, 7.5), look: V(2.0, 1.95, 1.2), fov: lerp(16, 10, ease(f)) };
    if (name === "run") return { pos: V(lerp(1.6, 3.5, f), 1.6 + Math.abs(Math.sin(t * 9)) * 0.08, lerp(7.5, 20, f)), look: V(lerp(2, 8, f), 1.4, lerp(1, 40, f)), fov: 66 };
    const c = S.car.position;
    if (name === "drive" || (name === "photo" && f < 0.55)) return { pos: V(c.x - 0.4, 1.38, c.z + 0.05), look: V(c.x - 0.3, 1.1, c.z - 20), fov: 62 };
    return { pos: V(c.x + 0.35, 1.45, c.z + 1.05), look: V(c.x - 0.3, 1.25, c.z - 0.6), fov: name === "end" ? lerp(60, 40, ease(f)) : 60 };
  },
  shake(name) { return name === "run" ? 0.006 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (S.trail) WD.trailHud("PHOTO 41", "03:17 AM", "31°F");
    if (name === "smile" && f > 0.3) stamp("HE NEVER SMILED", t, at("smile", 0.32), H * 0.24, "#ff2a2a", 84, 0);
    if (name === "run" && f > 0.5 && f < 0.6) tint("#fff", 1 - (f - 0.5) / 0.1);
    if (name === "photo" && f < 0.55) { ctx.save(); ctx.fillStyle = "rgba(20,20,26,0.92)"; ctx.beginPath(); ctx.roundRect(60, 330, W - 120, 170, 36); ctx.fill(); ctx.fillStyle = "#9fd36a"; ctx.font = "800 40px DejaVu Sans"; ctx.fillText("TRAILCAM", 110, 400); ctx.fillStyle = "#fff"; ctx.font = "500 40px DejaVu Sans"; ctx.fillText("1 new photo  \u2022  1 week later", 110, 460); ctx.restore(); }
    if (name === "photo" && f > 0.55 && f < 0.62) tint("#fff", 1 - (f - 0.55) / 0.07);
    if (name === "end" && f > 0.2 && f < 0.72) stamp("MY BACK SEAT", t, at("end", 0.22), H * 0.24, "#ff2a2a", 100, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 45);
    if (S.scare2) HW.jumpScare((t - S.scare2) / 0.55, 47);
    if (S.scare2 && t > S.scare2 + 0.6) { darkness(0.8); stamp("CHECK YOURS", t, S.scare2 + 0.7, H * 0.3, "#ff2a2a", 100, 0); }
    HW.post(t, { glitch: speaking ? 0.5 : 0, grade: "#1a2a1a" });
  }
};
