// Level 0, Part 1: lean on a wall at work, fall into the Backrooms, the hum, a camcorder still recording, something following.
window.EP = {
  title: "LEVEL 0  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  build() { BR.build(); S.me = HW.person({ shirt: "#3a4a6a" }); S.me.g.visible = false; },
  route() {
    ev(at("hook", 0.55), "dread"); ev(at("hook", 0.8), "boom"); ev(at("fall", 0.0), "drop"); ev(at("fall", 0.6), "thud");
    ev(at("hum", 0.1), "flicker"); ev(at("hum", 0.5), "flicker"); ev(at("walk", 0.1), "steps"); ev(at("walk", 0.55), "steps");
    ev(at("tape", 0.4), "click"); ev(at("watch", 0.05), "static"); ev(at("watch", 0.5), "tremolo"); ev(at("behind", 0.0), "sting");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting_small"); ev(x[0].start, "whisper"); }
    ev(at("end", 0.1), "riser"); S.scareAt = at("end", 0.45); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "ring");
  },
  pathZ(t) { // walking position along the corridor
    if (!after(t, "fall")) return 6;
    if (after(t, "walk")) return lerp(4, -10, ease(local(t, "walk"))) - (after(t, "tape") ? 1.5 : 0);
    return 4;
  },
  update(t, name, f) {
    const office = name === "hook";
    S.office.visible = office; S.officeLight.intensity = office ? 3 : 0; scene.fog.density = office ? 0.02 : 0.055;
    scene.fog.color.set(office ? "#30343a" : "#b8a35a");
    S.coworkers.forEach(p => { p.pose("standing"); p.g.rotation.y = p.baseYaw; p.drawFace(0, true); });
    const z = this.pathZ(t); BR.lights(V(0, 0, z), office ? 0 : (name === "hum" && Math.sin(t * 40) > 0.85 ? 0.3 : 1));
    S.panels.forEach(p => p.material.color.set(name === "hum" && Math.sin(t * 40 + p.position.z) > 0.9 ? "#6a6650" : "#fffbe0"));
    S.cam.visible = name === "tape"; S.cam.position.set(0.2, 0, z - 1.4); S.cam.rotation.y = 0.6; S.recDot.visible = Math.floor(t * 2) % 2 === 0;
    // the playback shows me from behind with the thing following; at the end it stands at the far end of the hall
    const playback = name === "watch" || name === "behind";
    S.me.g.visible = playback; S.me.g.position.set(0, 0, z - 4); S.me.g.rotation.y = 0; if (playback) { const ph = t * 6; S.me.legL.rotation.x = Math.sin(ph) * 0.5; S.me.legR.rotation.x = -Math.sin(ph) * 0.5; }
    S.fig.g.visible = playback || name === "end";
    S.fig.g.position.set(0.15, 0, playback ? z + lerp(3.5, 1.6, local(t, name)) : z + 12); S.fig.g.rotation.y = playback ? 0 : Math.PI;
    return V(0, 1, z);
  },
  shot(name, f, t) {
    const z = this.pathZ(t), bob = Math.sin(t * 7) * 0.025;
    switch (name) {
      case "hook": return { pos: V(-60 + lerp(1.5, 0.4, ease(f)), 1.6, lerp(2.4, -2.5, ease(f))), look: V(-60 + lerp(-1.0, 0.4, ease(f)), lerp(1.2, 1.3, f), -3.5), fov: 62 };
      case "fall": return { pos: V(0, lerp(0.35, 1.3, ease((f - 0.5) * 2)), z), look: V(lerp(0.5, 0, f), lerp(2.6, 1.4, ease(f)), z - 4), fov: 66 };
      case "hum": return { pos: V(0, 1.6, z), look: V(0, 2.65, z - 2.5 + f), fov: 66 };
      case "walk": return { pos: V(0, 1.6 + bob, z), look: V(Math.sin(t * 0.7) * 0.4, 1.5, z - 6), fov: 66 };
      case "tape": return { pos: V(0, 1.6, z), look: V(0.2, 0.05, z - 1.4), fov: 60 };
      case "watch": case "behind": return { pos: V(0.6, 1.9, z + 6.5), look: V(0, 1.2, z - 4), fov: 55 };
      case "end": return { pos: V(0, 1.6, z), look: V(Math.sin(lerp(0, Math.PI, ease(f * 2.2))) * 0.01 + 0, 1.5, z + lerp(-1, 1, ease(f * 2.2)) * 6), fov: 60 };
    }
  },
  shake(name, f) { return name === "fall" && f < 0.6 ? 0.05 : name === "end" ? 0.01 : 0.004; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook" && f > 0.78) tint("#ffffff", Math.min(1, (f - 0.78) * 6));
    if (name === "fall" && f < 0.25) tint("#ffffff", 1 - f * 4);
    if (name !== "hook") BR.vhs(t, { play: name === "watch" || name === "behind" });
    if (name === "watch" || name === "behind") stamp("TAPE 1", t, at("watch", 0.1), H * 0.24, "#ffffff", 80, 0);
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 51);
    if (name === "end" && t > S.scareAt + 0.6) { darkness(0.8); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking || (name === "watch" && f < 0.08) ? 1 : 0, grade: name === "hook" ? "#203040" : "#4a3a10" });
  }
};
