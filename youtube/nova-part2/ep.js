// NOVA, Part 2: the playback. Night vision from the speaker: me asleep... and someone standing beside the bed. "Don't wake up."
// "She asked me not to tell you." Unplugged. "Good night. Both of you."
window.EP = {
  title: "NOVA  •  PART 2", renderScale: 0.62, vignette: 0.6, highlight: "#5b8cff",
  captionY(name) { return name === "hook" ? 0.8 : 0.64; },
  build() { NV.build(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "click"); ev(at("hook", 0.3), "ding");
    ev(at("play", 0.0), "static"); ev(at("play", 0.1), "breath"); ev(at("second", 0.05), "breath"); ev(at("second", 0.35), "sting");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.25; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    if (x[1]) ev(x[1].start - 0.1, "static");
    ev(at("unplug", 0.45), "click"); ev(at("unplug", 0.47), "lamp_off"); ev(at("unplug", 0.5), "dark");
    if (x[2]) { ev(x[2].start - 0.1, "static"); S.lastAt = x[2].end + 0.1; ev(S.lastAt, "sting"); ev(S.lastAt + 0.7, "boom"); }
  },
  update(t, name, f) {
    const x = TL.extras || [], talking = x.some(e => t >= e.start && t < e.end);
    const cam = name === "play" || name === "second";
    S.lamp.intensity = name === "hook" ? 1.6 : 0; S.moon.intensity = cam ? 2.6 : name === "end" ? 2.6 : 2.0; HW.setClock(name === "hook" ? "8:12" : cam ? "3:07" : "3:12");
    S.sleeper.g.visible = cam; S.nvLight.intensity = cam ? 3.5 : 0;
    S.visitor.g.visible = (name === "second" && f > 0.3) || (S.lastAt && t > S.lastAt);
    if (name === "second") S.visitor.g.rotation.y = x[0] && t > x[0].end ? lerp(-Math.PI / 2, Math.PI / 2, ease((t - x[0].end) / 0.25)) : -Math.PI / 2;
    if (S.lastAt && t > S.lastAt) { S.visitor.g.position.set(0.0, 0, -0.95); S.visitor.g.rotation.y = -Math.PI / 2 - 0.9; } else S.visitor.g.position.set(0.05, 0, -1.95);
    const off = name === "unplug" ? f > 0.47 : name === "end";
    NV.ring(name === "end" ? "#ff2020" : "#3a7bff", off ? (talking ? 0.6 : 0) : 1, t, talking);
    return V(0, 1, -1);
  },
  shot(name, f, t) {
    const spk = V(-1.68, 0.88, -0.25);
    if (name === "hook") return { pos: V(-1.15, 1.1, -0.75), look: spk, fov: 36 };
    if (name === "play") return { pos: V(-1.6, 1.0, -0.3), look: V(0.9, 0.55, -1.75), fov: 62 };
    if (name === "second") return { pos: V(-1.6, 1.0, -0.3), look: V(lerp(0.9, 0.2, ease(f * 2)), lerp(0.55, 1.75, ease(f * 2)), lerp(-1.75, -1.9, ease(f * 2))), fov: lerp(62, 58, ease(f)) };
    if (name === "who") return { pos: V(-0.9, 1.25, -0.8), look: spk, fov: lerp(40, 26, ease(f)) };
    if (name === "unplug") return { pos: V(-1.2, 1.05, -0.6), look: spk, fov: 30 };
    if (S.lastAt && t > S.lastAt) return { pos: V(1.0, 0.95, -1.9), look: V(0.0, 1.5, -0.95), fov: lerp(55, 40, ease((t - S.lastAt) / 1.2)) };
    return { pos: V(1.0, 0.95, -1.9), look: spk, fov: 40 };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") { tint("#000", 0.45); NV.app(t, "playback", { prog: f * 0.2, alpha: ease(f * 5) }); }
    if (name === "play" || name === "second") { NV.nightVision(t, name === "play" ? "03:07:" + String(12 + Math.floor(f * 9)).padStart(2, "0") + " AM" : "03:07:24 AM"); }
    if (name === "second" && f > 0.3 && f < 0.6) stamp("WHO IS THAT?", t, at("second", 0.35), H * 0.24, "#ff2a2a", 100, 0);
    if (speaking) edgeGlow(name === "second" ? "rgba(200,0,10,0.9)" : "rgba(40,90,255,0.9)", 0.5);
    if (name === "unplug" && f > 0.47) darkness(Math.min(0.6, (f - 0.47) * 3));
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 79);
    if (S.lastAt && t > S.lastAt + 0.8) { darkness(Math.min(0.82, (t - S.lastAt - 0.8) * 2)); stamp("PART 3", t, S.lastAt + 0.9, H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: name === "end" ? "#3a0a10" : "#14204a" });
  }
};
