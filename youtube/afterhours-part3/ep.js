// After Hours, Part 3 (final): it knocks with my knock, the speaker: "One student is still inside. Doors open at seven."
// Four hours of knocking. Seven: everyone normal. My best friend: "How did you get out first? You were right behind me."
window.EP = {
  title: "AFTER HOURS  •  PART 3 (FINAL)", renderScale: 0.62, vignette: 0.55, highlight: "#ff4a4a",
  build() {
    SC.build({ night: true }); SC.flashlight();
    S.friend = SC.student({ shirt: "#e8e8ea", skin: "#a87a58" }); S.friend.g.visible = false;
    S.walker = SC.student({ shirt: "#e8e8ea" }); S.walker.g.scale.setScalar(1.0); SC.markerFace(S.walker); S.walker.g.visible = false;
    S.crowd = []; for (let i = 0; i < 6; i++) { const p = SC.student({ shirt: "#e8e8ea", skin: ["#c9a68a", "#8a6248", "#e0c0a0"][i % 3] }); p.g.visible = false; S.crowd.push(p); }
  },
  route() {
    const x = TL.extras || [];
    for (let k = 0; k < 4; k++) ev(at("hook", 0.1 + k * 0.12 + (k > 1 ? 0.12 : 0)), "knock");
    ev(at("speaker", 0.15), "click"); ev(at("speaker", 0.2), "static"); if (x[0]) ev(x[0].end + 0.1, "dread");
    for (let k = 0; k < 6; k++) ev(at("wait", 0.1 + k * 0.14), "knock");
    ev(at("seven", 0.05), "doorbell"); ev(at("seven", 0.1), "birds"); ev(at("friend", 0.1), "steps"); ev(at("end", 0.35), "sting"); ev(at("end", 0.4), "tremolo");
    S.scareAt = at("end", 0.7); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    const day = name === "seven" || name === "friend" || name === "end";
    S.hallLights.forEach(l => { l.intensity = day ? 1.4 : 0; l.color.set("#fff4e0"); }); S.strips.forEach(s => s.material.color.set(day ? "#f4f6ff" : "#222428"));
    S.hemi.intensity = day ? 0.9 : 0.25; S.hemi.color.set(day ? "#fff8ee" : "#5a6a90"); scene.fog.color.set(day ? "#c8ccd0" : "#05070c"); scene.fog.density = day ? 0.012 : 0.06; S.exitL.intensity = day ? 0 : 1.6;
    S.flash.intensity = day ? 0 : 3.2; S.roomLight.intensity = name === "wait" ? 2.2 * ease(f) : 0;
    SC.clock(name === "wait" ? 3 + Math.floor(f * 4) : name === "hook" || name === "speaker" ? 3 : 7, name === "wait" ? Math.floor((f * 4 % 1) * 60) : 30);
    for (const n in S.lockers) S.lockers[n].rotation.y = day ? 0 : -1.3;
    S.cDoor.rotation.y = name === "hook" || name === "wait" ? (Math.sin(t * 60) * 0.008) : 0;
    S.crowd.forEach((p, i) => { p.g.visible = day && !(name === "end" && f > 0.35); p.pose("standing"); p.g.position.set(i % 2 ? 1.1 : -0.9, 0, -6 - i * 2.2); p.g.rotation.y = i % 2 ? 0 : Math.PI; p.legL.rotation.x = Math.sin(t * 5 + i) * 0.35; p.legR.rotation.x = -Math.sin(t * 5 + i) * 0.35; p.drawFace(0.2, true); });
    const fr = S.friend; fr.g.visible = name === "friend" || name === "end"; if (fr.g.visible) { fr.pose("standing"); fr.g.position.set(0.2, 0, -4.6); fr.g.rotation.y = Math.PI; fr.drawFace(0, true); fr.head.rotation.z = 0.15; }
    const w = S.walker; w.g.visible = name === "end" && f > 0.35; if (w.g.visible) { w.pose("standing"); w.g.position.set(1.15, 0, -13); w.g.rotation.y = Math.PI; w.grin = "marker"; w.armR.rotation.z = -2.4 + Math.sin(t * 8) * 0.3; }
    return V(0, 1, -5);
  },
  shot(name, f, t) {
    if (name === "hook" || name === "wait") return { pos: V(4.2, 1.5, -2.2), look: V(1.8, 1.4, -2.9), fov: name === "wait" ? 58 : lerp(58, 40, ease(f)) };
    if (name === "speaker") return { pos: V(3.2, 1.6, -0.9), look: V(1.86, 2.55, -0.6), fov: lerp(52, 30, ease(f)) };
    if (name === "seven") return { pos: V(0.3, 1.6, -2.5), look: V(0, 1.4, -20), fov: 60 };
    if (name === "friend") return { pos: V(0.25, 1.6, -3.0), look: V(0.2, 1.55, -4.6), fov: lerp(50, 38, ease(f)) };
    return { pos: V(0.25, 1.6, -3.0), look: V(lerp(0.2, 1.1, ease((f - 0.3) * 3)), lerp(1.55, 1.6, ease((f - 0.3) * 3)), lerp(-4.6, -13, ease((f - 0.3) * 3))), fov: lerp(38, 26, ease(f)) };
  },
  shake(name) { return 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("MY KNOCK", t, at("hook", 0.1), H * 0.24, "#ff2a2a", 120, -0.03);
    if (name === "wait") stamp(["4:00", "5:00", "6:00", "7:00"][Math.min(3, Math.floor(f * 4))] + " AM", t, at("wait", Math.floor(f * 4) / 4), H * 0.24, "#ffffff", 110, 0);
    if (name === "end" && f > 0.35 && f < 0.7) stamp("WHO IS THAT?", t, at("end", 0.37), H * 0.24, "#ff2a2a", 100, 0);
    if (speaking) edgeGlow("rgba(255,60,60,0.7)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 109);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("YOUR THEORY?", t, S.scareAt + 0.7, H * 0.3, "#ff4a4a", 100, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: name === "seven" || name === "friend" ? "#3a3a2a" : "#1a2030" });
  }
};
