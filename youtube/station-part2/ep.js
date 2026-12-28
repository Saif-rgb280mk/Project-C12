// Station Zero, Part 2: turn back (the number goes to 1), lap two (an extra door nobody mentions), the man stops and smiles,
// "Wrong way.", the number drops back to 0, and the lights turn red.
window.EP = {
  title: "STATION ZERO  •  PART 2", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() { SZ.build(); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.02), "dread"); ev(at("hook", 0.45), "whoosh"); ev(at("hook", 0.5), "sting_small");
    ev(at("count", 0.45), "ding"); ev(at("walk", 0.05), "steps"); ev(at("stop", 0.1), "steps"); ev(at("stop", 0.5), "tremolo");
    ev(at("smile", 0.2), "sting");
    if (x[0]) { ev(x[0].start, "whisper"); S.scareAt = x[0].end + 0.05; ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); }
    ev(at("mistake", 0.5), "beep"); ev(at("mistake", 0.52), "dread");
    ev(at("end", 0.05), "flicker"); ev(at("end", 0.2), "shepard"); ev(at("end", 0.6), "boom");
  },
  update(t, name, f) {
    S.train.position.z = -60;
    const posterEyes = name === "hook" && f < 0.45; S.posters[1].material.map = posterEyes ? S.posterEyes : S.posterTex[1]; S.posters[1].material.emissiveMap = S.posters[1].material.map;
    S.extraDoor.visible = name === "walk" || name === "stop";   // anomaly #2: a door that was not there on lap one
    SZ.number(name === "hook" || (name === "count" && f < 0.45) ? 0 : (name === "mistake" || name === "end") ? 0 : 1, name === "mistake" || name === "end");
    const red = name === "end" ? ease(f * 1.6) : 0; SZ.red(red); SZ.flicker(t, name === "end" ? 1 : 0.4);
    // the man: walks, stops, lifts his head, smiles
    const w = S.walker;
    if (name === "stop") { SZ.walk(w, 0.8, -17, -10, Math.min(1, f / 0.5), t); if (f > 0.5) { w.legL.rotation.x = w.legR.rotation.x = 0; w.armL.rotation.x = w.armR.rotation.x = 0; } w.head.rotation.x = lerp(0.4, 0, ease((f - 0.55) / 0.4)); w.drawFace(0, f > 0.6); }
    else if (name === "smile") { w.g.visible = true; w.pose("standing"); w.g.position.set(0.8, 0, -10); w.g.rotation.y = Math.PI; w.head.rotation.z = 0.12 * ease(f); w.drawFace(ease(f * 1.3), true); }
    else w.g.visible = false;
    return V(0, 1, -8);
  },
  shot(name, f, t) {
    const bob = Math.sin(t * 7) * 0.025;
    if (name === "hook") return f < 0.45 ? { pos: V(0.6, 1.6, -8.8), look: V(-1.58, 1.5, -10), fov: 32 } : { pos: V(0.2, 1.6, lerp(-8.8, -6, ease((f - 0.45) * 2))), look: V(lerp(-1.5, 0, ease((f - 0.45) * 4)), 1.55, lerp(-10, 6, ease((f - 0.45) * 4))), fov: 60 };
    if (name === "count") return { pos: V(0, 1.65, 0.6), look: V(1.585, 1.9, -1.6), fov: lerp(55, 36, ease(f)) };
    if (name === "walk") return { pos: V(-0.2, 1.6 + bob, lerp(1.2, -6.5, f)), look: V(0.25, 1.5, -20), fov: 62 };
    if (name === "stop") return { pos: V(-0.3, 1.6 + (f < 0.5 ? bob : 0), lerp(-6.5, -7.2, Math.min(1, f / 0.5))), look: V(0.7, 1.65, -10), fov: lerp(58, 40, ease((f - 0.5) * 2)) };
    if (name === "smile") return { pos: V(0.55, 1.75, -8.6), look: V(0.8, 1.74, -10), fov: lerp(34, 22, ease(f)) };
    if (name === "mistake") return f < 0.4 ? { pos: V(-0.3, 1.6 + bob, lerp(-11, -19, f / 0.4)), look: V(1, 1.5, -21.2), fov: 62 } : { pos: V(0, 1.65, 0.6), look: V(1.585, 1.9, -1.6), fov: 38 };
    return { pos: V(0, 1.6, 1.3), look: V(0, 1.5, -12), fov: 60 };
  },
  shake(name) { return name === "end" ? 0.004 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    const n = name === "hook" || (name === "count" && f < 0.45) || name === "mistake" && f > 0.45 || name === "end" ? 0 : 1;
    SZ.hud(n, name === "mistake" || name === "end");
    if (name === "hook") stamp("RULE 1: TURN BACK", t, at("hook", 0.5), H * 0.24, "#ff2a2a", 84, -0.03);
    if (name === "mistake" && f > 0.45) stamp("WRONG WAY", t, at("mistake", 0.5), H * 0.24, "#ff2a2a", 110, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 93);
    if (name === "end" && f > 0.5) { darkness(Math.min(0.8, (f - 0.5) * 2)); stamp("PART 3", t, at("end", 0.6), H * 0.3, "#ff2a2a", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "hook" && f > 0.43 && f < 0.5) ? 1 : 0, grade: name === "end" ? "#401010" : "#1c2430" });
  }
};
