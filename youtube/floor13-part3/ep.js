// Floor 13, Part 3: they all have my face, the close button, the drop, the lobby, the note, a reflection one second late.
window.EP = {
  title: "FLOOR 13  •  PART 3", renderScale: 0.62, vignette: 0.75, highlight: "#ff3b3b",
  build() {
    EL.build();
    // my apartment door with a note on it (placed far down the lobby so it is its own little set)
    S.aptDoor = new THREE.Mesh(new THREE.BoxGeometry(0.9, 2.1, 0.05), new THREE.MeshStandardMaterial({ color: "#5a3a26", roughness: 0.6 })); S.aptDoor.position.set(0, 1.05, 30); scene.add(S.aptDoor);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.6), new THREE.MeshStandardMaterial({ color: "#3b3631" })); wall.position.set(0, 1.3, 30.03); wall.rotation.y = Math.PI; scene.add(wall);
    S.noteM = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.14), new THREE.MeshStandardMaterial({ roughness: 0.9, map: HW.canvasTex(512, 360, (g) => { g.fillStyle = "#ece4cf"; g.fillRect(0, 0, 512, 360); g.fillStyle = "#5a0d0d"; g.font = "italic 700 40px DejaVu Serif"; g.textAlign = "center"; g.fillText("You left something", 256, 140); g.fillText("on floor 13.", 256, 210); }) }));
    S.noteM.position.set(0, 1.45, 29.97); S.noteM.rotation.y = Math.PI; scene.add(S.noteM);
    S.aptLight = new THREE.PointLight("#ffd9a0", 1.4, 4, 1.6); S.aptLight.position.set(0, 2.2, 29); scene.add(S.aptLight);
  },
  route() {
    ev(at("hook", 0.3), "sting_small"); ev(at("looked", 0.3), "sting"); for (let k = 0; k < 4; k++) ev(at("close", 0.1 + k * 0.2), "click");
    ev(at("close", 0.6), "doors"); ev(at("drop", 0.0), "drop"); ev(at("drop", 0.0), "dark"); ev(at("lobby", 0.1), "thud"); ev(at("lobby", 0.2), "ding"); ev(at("lobby", 0.25), "doors");
    ev(at("ran", 0.1), "steps"); ev(at("note", 0.1), "paper"); ev(at("text", 0.3), "riser_short");
    const x = TL.extras || []; if (x[0]) { ev(x[0].start - 0.05, "sting"); ev(x[0].start, "whisper"); }
    ev(at("end", 0.05), "tremolo"); ev(at("end", 0.6), "sting_small");
  },
  update(t, name, f) {
    const inHall20 = !after(t, "drop");
    EL.floor(inHall20 ? "hall20" : "lobby");
    S.doorFolk.forEach(p => { p.pose("standing"); p.g.rotation.y = 0; p.drawFace(1, true); });
    let doors = 1;
    if (name === "close") doors = 1 - ease((f - 0.6) / 0.35); else if (name === "drop") doors = 0; else if (name === "lobby") doors = ease((f - 0.25) / 0.5); else if (name === "end") doors = 0;
    EL.doors(clamp(doors, 0, 1));
    let disp = "20";
    if (name === "drop") disp = String(Math.max(1, 20 - Math.floor(f * 20)));
    else if (after(t, "lobby")) disp = "1";
    EL.display(disp); EL.buttons(null);
    S.light.intensity = name === "drop" ? (Math.sin(t * 50) > 0.9 ? 1.2 : 0.05) : 3.0; S.panelM.color.setScalar(name === "drop" ? 0.05 : 0.9);
    // the reflection, one second late (end)
    const pos = V(0, 1.6, 0.05);
    if (name === "end") { const lt = t - 1.0, yaw = Math.sin(lt * 1.6) * 0.5; EL.placeMe(pos, V(0, 1.4, -0.8)); S.me.g.rotation.y = Math.PI + yaw; S.me.head.rotation.y = 0; }
    else EL.placeMe(pos, V(0, 1.5, 0.8));
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const pos = V(0, 1.6, 0.05);
    switch (name) {
      case "hook": return { pos: V(0, 1.6, 0.6), look: V(0, 1.4, 6), fov: 50 };
      case "looked": return { pos: V(0, 1.6, 0.6), look: V(-0.82, 1.72, 2.2), fov: lerp(40, 14, ease(f)) };
      case "close": return { pos: V(0.35, 1.45, 0.3), look: V(0.8, 1.05, 0.55), fov: 40 };
      case "drop": return { pos: pos, look: V(0, 2.25, 0.8), fov: 50 };
      case "lobby": return { pos: pos, look: V(0, 1.5, 4), fov: 60 };
      case "ran": return { pos: V(0, 1.6 + Math.sin(t * 14) * 0.04, lerp(0.05, 5, ease(f))), look: V(0, 1.5, 12), fov: 64 };
      case "note": return { pos: V(0, 1.6, lerp(27.5, 28.6, ease(f))), look: V(0, 1.4, 30), fov: 55 };
      case "text": return { pos: V(0, 1.47, 29.45), look: V(0, 1.45, 30), fov: 40 };
      case "end": { const yaw = Math.sin(t * 1.6) * 0.5; return { pos: pos, look: V(Math.sin(yaw) * 1, 1.45, -Math.cos(yaw) * 1 + 0.05), fov: 55, snap: true }; }
    }
  },
  shake(name, f) { return name === "drop" ? 0.03 : name === "lobby" && f < 0.2 ? 0.02 : 0.0015; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    if (name === "hook") stamp("DON'T LOOK", t, at("hook", 0.4), H * 0.24, "#ff2a1a", 120, -0.04);
    if (name === "looked") { edgeGlow("rgba(0,0,0,1)", 0.5); stamp("MY FACE", t, at("looked", 0.55), H * 0.24, "#ffffff", 110, 0); }
    if (name === "drop") { darkness(0.3); stamp(String(Math.max(1, 20 - Math.floor(f * 20))), t, at("drop", 0.05), H * 0.26, "#ff2a1a", 150, 0); }
    if (speaking) edgeGlow("rgba(200,0,10,0.9)", 0.6);
    if (name === "end") { edgeGlow("rgba(0,0,0,1)", 0.4); if (f > 0.85) darkness((f - 0.85) * 5); }
    HW.post(t, { glitch: speaking || (name === "looked" && f > 0.9) ? 1 : 0, grade: name === "lobby" || name === "ran" ? "#4a3a20" : "#2a3040" });
  }
};
