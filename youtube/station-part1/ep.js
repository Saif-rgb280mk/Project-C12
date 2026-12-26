// Station Zero, Part 1: the last train leaves, the notice ("if anything is strange, turn back"), the man in the suit,
// the hallway loops back to the start, and the poster is looking at you. "You noticed."
window.EP = {
  title: "STATION ZERO  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  captionY(name) { return name === "sign" ? 0.82 : 0.64; },
  build() { SZ.build(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.02), "dread"); ev(at("hook", 0.1), "doors"); ev(at("hook", 0.7), "boom");
    ev(at("sign", 0.15), "sting_small"); ev(at("walk", 0.05), "steps"); ev(at("walker", 0.1), "steps");
    ev(at("loop", 0.4), "riser_short"); ev(at("loop", 0.86), "sting");
    ev(at("poster", 0.4), "sting"); ev(at("poster", 0.42), "heartbeat");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    ev(at("end", 0.55), "boom");
  },
  update(t, name, f) {
    SZ.flicker(t, name === "poster" ? 1 : 0.4);
    // the train pulls away
    S.train.position.z = name === "hook" ? -ease((f - 0.35) / 0.65) * 45 : -60;
    // the man in the suit walks past during "walker"
    if (name === "walker") { SZ.walk(S.walker, 0.85, -17, -5, f, t); S.walker.head.rotation.x = 0.35; S.walker.drawFace(0, false); }
    else S.walker.g.visible = false;
    // the poster that watches
    const eyes = (name === "poster" && f > 0.4) || name === "end";
    S.posters[1].material.map = eyes ? S.posterEyes : S.posterTex[1]; S.posters[1].material.emissiveMap = S.posters[1].material.map;
    return V(0, 1, -8);
  },
  shot(name, f, t) {
    const bob = Math.sin(t * 7) * 0.025;
    if (name === "hook") return { pos: V(40.6, 1.6, 4.5), look: V(lerp(36.5, 37.5, ease(f)), 1.3, lerp(-1, -12, ease(f))), fov: lerp(62, 50, ease(f)) };
    if (name === "sign") return { pos: V(0, 1.6, 1.4), look: V(0, 1.5, -10), fov: 62 };
    if (name === "walk") return { pos: V(0, 1.6 + bob, lerp(1.2, -5, f)), look: V(0, 1.5, -20), fov: 62 };
    if (name === "walker") return { pos: V(-0.3, 1.6 + bob, lerp(-5, -9, f)), look: V(lerp(0.2, 0.7, f), 1.6, -20), fov: 58 };
    if (name === "loop") {
      if (f < 0.72) return { pos: V(0, 1.6 + bob, lerp(-10, -20.6, f / 0.72)), look: V(lerp(0, 3, ease((f - 0.5) / 0.22)), 1.5, -21.2), fov: 62 };
      if (f < 0.86) return { pos: V(lerp(0, 1.4, (f - 0.72) / 0.14), 1.6, -21.1), look: V(8, 1.5, -21.2), fov: 62 };
      return { pos: V(0, 1.6, 1.3), look: V(0.6, 1.6, -6), fov: 60 };
    }
    if (name === "poster") return { pos: V(0.6, 1.6, -8.8), look: V(-1.58, 1.5, -10), fov: f < 0.4 ? 55 : lerp(55, 30, ease((f - 0.4) / 0.4)) };
    return { pos: V(0.6, 1.6, -8.8), look: V(-1.58, 1.5, -10), fov: 30 };
  },
  shake(name) { return name === "poster" ? 0.003 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name !== "hook") SZ.hud(0);
    if (name === "hook") stamp("NO EXIT", t, at("hook", 0.7), H * 0.24, "#ff2a2a", 120, -0.03);
    if (name === "sign") SZ.sign(ease(f * 4));
    if (name === "loop" && f > 0.86) { tint("#fff", 1 - (f - 0.86) / 0.06); stamp("BACK AT THE START", t, at("loop", 0.87), H * 0.24, "#ffffff", 84, 0); }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 91);
    if (name === "end" && f > 0.35) { darkness(Math.min(0.85, (f - 0.35) * 2)); stamp("PART 2", t, at("end", 0.55), H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "loop" && f > 0.84 && f < 0.88) ? 1 : 0, grade: "#1c2430" });
  }
};
