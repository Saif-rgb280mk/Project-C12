// Unknown Number, Part 3: the closet is empty, the number is saved as "Me", the last text, and now the other me is in my bed.
window.EP = {
  title: "UNKNOWN NUMBER  •  PART 3 (FINAL)", renderScale: 0.6, vignette: 0.6, highlight: "#ff3b3b", hideExtraCaptions: true,
  captionY(name) { return ["hook", "contact", "name", "last"].includes(name) ? 0.27 : 0.64; },
  build() {
    HW.cctvBuild(); S.kid.g.visible = false; renderer.toneMappingExposure = 2.1;
    S.other = HW.person(); S.other.g.rotation.y = Math.PI * 0.9; S.other.g.position.set(1.0, 0.62, -1.6); S.other.pose("bed", 0.85); S.other.armL.rotation.x = S.other.armR.rotation.x = -1.2; S.other.g.visible = false;
    S.otherGlow = new THREE.PointLight("#bcd0ff", 0, 1.6, 2); S.otherGlow.position.set(1.0, 1.25, -1.2); scene.add(S.otherGlow);
  },
  route() {
    const x = TL.extras || [];
    S.msgs = [{ from: "them", text: "open it.", at: -2 }, { from: "them", text: "hi. it's me. open the closet.", at: -1 }];
    S.msgs3 = [{ from: "them", text: "thanks for letting me out. your turn to wait in the closet.", at: x[0] ? x[0].start : 20 }];
    ev(at("hook", 0.05), "dread"); ev(at("open", 0.2), "creak"); ev(at("open", 0.5), "riser_short"); ev(at("contact", 0.1), "click"); ev(at("name", 0.2), "sting");
    ev(S.msgs3[0].at, "buzz"); if (x[0]) ev(x[0].start, "whisper"); ev(at("end", 0.1), "creak"); ev(at("end", 0.5), "breath"); ev(at("end", 0.85), "boom");
  },
  update(t, name, f) {
    S.lamp.intensity = 0; S.moon.intensity = 2.6;
    S.closetDoor.rotation.y = name === "open" ? -1.6 * ease((f - 0.2) * 2) : name === "relief" ? -1.6 : name === "end" ? lerp(-0.6, -0.08, ease(f)) : -0.05;
    S.other.g.visible = name === "end"; S.otherGlow.intensity = name === "end" ? 1.4 : 0;
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const stand = V(0.6, 1.6, 0.2);
    if (name === "open") return { pos: stand, look: V(1.7, 1.3, 0.9), fov: 55 };
    if (name === "relief") return { pos: stand, look: V(lerp(1.7, 0, ease(f)), 1.3, lerp(0.9, -1.5, ease(f))), fov: 55 };
    if (name === "end") return { pos: V(1.52, 1.5, 0.55), look: V(1.0, 1.0, -1.5), fov: 50 };
    return { pos: stand, look: V(0, 1.2, -1.5), fov: 55 };
  },
  shake(name) { return name === "end" ? 0.002 : 0.0015; },
  overlay(t, name, f) {
    if (name === "hook") HW.drawChat(t, S.msgs, {});
    if (name === "contact") HW.drawContact(t, { name: "Unknown", initial: "?", number: "tap to see contact" });
    if (name === "name") HW.drawContact(t, { name: "Me", initial: "M", reveal: ease(f * 2) });
    if (name === "last") HW.drawChat(t, S.msgs3, { header: "Me" });
    if (name === "end") { edgeGlow("rgba(0,0,0,1)", 0.7); stamp("ARE YOU AWAKE?", t, at("end", 0.7), H * 0.26, "#ffffff", 100, -0.03); if (f > 0.9) darkness((f - 0.9) * 10); }
    HW.post(t, { glitch: name === "name" && Math.abs(f - 0.2) < 0.05 ? 1 : 0, grade: "#202028" });
  }
};
