// The Receipt From Tomorrow, Part 2: every line comes true, the last line (do not take the 7:42 bus), walking home, sirens,
// the bus slid off the bridge. Everyone got out. But my seat was crushed.
window.EP = {
  title: "THE RECEIPT  •  PART 2", renderScale: 0.62, vignette: 0.5, highlight: "#ffd23f",
  captionY(name) { return ["hook", "list", "last", "end"].includes(name) ? 0.86 : 0.64; },
  build() {
    ST.build(); S.woman.g.visible = false;
    const m = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); scene.add(o); return o; };
    m(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: "#1d1d22", roughness: 0.9 }), 0, -0.01, 40).rotation.x = -Math.PI / 2;
    m(new THREE.PlaneGeometry(3, 80), new THREE.MeshStandardMaterial({ color: "#3a3a40" }), 0, 0.0, 40).rotation.x = -Math.PI / 2;
    S.bus = new THREE.Group(); scene.add(S.bus); S.bus.position.set(-4, 0, 13);
    const busT = HW.canvasTex(512, 128, (g) => { g.fillStyle = "#e8e2d0"; g.fillRect(0, 0, 512, 128); g.fillStyle = "#1a5aa0"; g.fillRect(0, 96, 512, 14); for (let i = 0; i < 7; i++) { g.fillStyle = "#ffe8b0"; g.fillRect(14 + i * 70, 20, 56, 52); } g.fillStyle = "#c01010"; g.font = "900 34px DejaVu Sans"; g.fillText("742", 440, 120); });
    const b = new THREE.Mesh(new THREE.BoxGeometry(10, 3, 2.6), new THREE.MeshStandardMaterial({ color: "#e8e2d0" })); b.position.y = 1.6; S.bus.add(b);
    const side = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.5), new THREE.MeshBasicMaterial({ map: busT, toneMapped: false })); side.position.set(0, 1.7, -1.31); side.rotation.y = Math.PI; S.bus.add(side);
    S.stopL = new THREE.PointLight("#ffd0a0", 3, 14, 1.4); S.stopL.position.set(0, 4, 11); scene.add(S.stopL);
    S.siren = new THREE.PointLight("#ff2020", 0, 30, 1.2); S.siren.position.set(0, 3, 30); scene.add(S.siren);
    S.lemons = []; for (let i = 0; i < 3; i++) { const l = m(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshStandardMaterial({ color: "#f2d020", roughness: 0.6 }), 3.3 + i * 0.13, 1.06, 3.05); l.scale.set(1, 0.85, 0.85); S.lemons.push(l); }
  },
  route() {
    { const _l = TL.lines[TL.lines.length - 1]; S.endScare = Math.min(_l.end + 0.05, TL.total - 0.6); }
    ev(at("hook", 0.05), "paper"); ev(at("hook", 0.4), "sting_small");
    ev(at("list", 0.05), "ding"); ev(at("list", 0.45), "click"); ev(at("last", 0.1), "paper"); ev(at("last", 0.45), "sting");
    ev(at("bus", 0.2), "dread"); ev(at("walk", 0.1), "steps"); ev(at("walk", 0.6), "riser"); ev(at("end", 0.05), "boom"); ev(at("end", 0.1), "static"); ev(at("end", 0.7), "sting");
  },
  update(t, name, f) {
    ST.clock(name === "bus" ? 7 : 9, name === "bus" ? 38 : 5);
    S.lemons.forEach(l => l.visible = name === "list");
    S.bus.visible = name === "bus"; S.glass.visible = name !== "bus" && name !== "walk"; S.bus.position.x = name === "bus" ? lerp(-12, -2, ease(Math.min(1, f * 2.2))) : -40;
    S.siren.intensity = name === "walk" && f > 0.55 ? (Math.sin(t * 14) > 0 ? 8 : 0) : 0; S.siren.color.set(Math.sin(t * 7) > 0 ? "#ff2020" : "#2040ff");
    return V(2, 1, 2);
  },
  shot(name, f, t) {
    if (name === "list") return { pos: V(3.4, 1.5, 3.7), look: V(3.4, 1.05, 3.05), fov: 40 };
    if (name === "bus") return { pos: V(1.5, 1.6, 6.5), look: V(-2, 1.7, 13), fov: lerp(60, 48, ease(f)) };
    if (name === "walk") return { pos: V(0.4, 1.6 + Math.abs(Math.sin(t * 6)) * 0.04, lerp(8, 24, f)), look: V(0.4, 1.5, 40), fov: 62 };
    return { pos: V(3.0, 1.62, 4.05), look: V(2.6, 1.0, 3.0), fov: 50 };
  },
  shake(name) { return 0.0012; },
  overlay(t, name, f) {
    const all = (d, hiLast) => [{ t: "7:40  LIGHTS FLICKER", done: d > 0 }, { t: "8:02  3 LEMONS", done: d > 1 }, { t: "8:30  A DROPPED COIN", done: d > 2 }, { t: "9:00  A DOG BARKS", done: d > 3 }, { t: "7:42  DO NOT TAKE", red: true, hi: hiLast }, { t: "      THE BUS", red: true, hi: hiLast }];
    if (name === "hook") ST.receipt(1, all(Math.floor(f * 5), 0), { date: "DATE: TOMORROW", redDate: true });
    if (name === "list") { stamp(["3 LEMONS", "A DROPPED COIN", "A DOG BARKS"][Math.min(2, Math.floor(f * 3))], t, at("list", Math.floor(f * 3) / 3), H * 0.24, "#ffd23f", 96, 0); }
    if (name === "last") ST.receipt(1, all(4, ease(f * 2)), { date: "DATE: TOMORROW", redDate: true });
    if (name === "bus") stamp("7:42", t, at("bus", 0.3), H * 0.24, "#ff2a2a", 130, 0);
    if (name === "walk" && f > 0.55) tint(Math.sin(t * 7) > 0 ? "#ff0000" : "#0030ff", 0.12);
    if (name === "end") {
      ctx.fillStyle = "#0c0c12"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#c01010"; ctx.fillRect(0, 520, W, 120); ctx.fillStyle = "#fff"; ctx.font = "900 64px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("BREAKING NEWS", W / 2, 602);
      ctx.font = "800 56px DejaVu Sans"; ["BUS 742 SLIDES", "OFF BRIDGE"].forEach((l, i) => ctx.fillText(l, W / 2, 760 + i * 74));
      ctx.font = "600 44px DejaVu Sans"; ctx.fillStyle = "#cfd3dc"; ctx.fillText("All passengers safe", W / 2, 950);
      if (f > 0.55) { ctx.fillStyle = "#ff3030"; ctx.font = "900 54px DejaVu Sans"; ctx.fillText("ONE SEAT CRUSHED: MINE", W / 2, 1070); }
      ctx.textAlign = "left";
      if (f > 0.8) { darkness((f - 0.8) * 4); stamp("PART 3", t, at("end", 0.82), H * 0.3, "#ffd23f", 130, 0); }
    }
    if (S.endScare) HW.jumpScare((t - S.endScare) / 0.55, 182);
    HW.post(t, { glitch: name === "end" && f < 0.1 ? 1 : 0, grade: "#2a2a20" });
  }
};
