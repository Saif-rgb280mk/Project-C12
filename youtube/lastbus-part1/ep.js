// The Last Bus, Part 1: everyone asleep on the night bus; I walk up front: the driver's seat is empty, the wheel turns by
// itself; "Please stay in your seats. We are almost there."; we were due three hours ago; someone in the back row stands up.
window.EP = {
  title: "THE LAST BUS  •  PART 1", renderScale: 0.62, vignette: 0.55, highlight: "#ffd23f",
  captionY(name) { return name === "late" ? 0.8 : 0.64; },
  build() { BU.build(); S.stand = HW.person({ shirt: "#2a2a2a", pants: "#1a1a1a", skin: "#bdb5a8" }); S.stand.g.visible = false; S.stand.drawFace(0, true); },
  route() {
    const x = TL.extras || [];
    ev(at("hook", 0.05), "dread"); ev(at("hook", 0.45), "sting_small"); ev(at("trip", 0.1), "whoosh");
    ev(at("me", 0.1), "steps"); ev(at("empty", 0.15), "sting"); ev(at("empty", 0.2), "heartbeat"); ev(at("wheel", 0.3), "creak");
    ev(at("speaker", 0.4), "static"); if (x[0]) ev(x[0].end + 0.1, "dread");
    ev(at("late", 0.2), "ding"); ev(at("late", 0.55), "sting_small");
    ev(at("end", 0.2), "tremolo"); ev(at("end", 0.35), "sting"); S.scareAt = at("end", 0.78); ev(S.scareAt - 0.4, "riser_short"); ev(S.scareAt, "scare"); ev(S.scareAt + 0.6, "boom");
  },
  update(t, name, f) {
    BU.drive(t, { signAt: name === "late" ? at("late", 0.1) : null }); BU.showPassengers(31);
    BU.sign("ARRIVAL", "9:30 PM");
    const st = S.stand; st.g.visible = name === "end"; if (st.g.visible) { st.pose("standing"); st.g.position.set(0, 0, 5.4); st.g.rotation.y = Math.PI; st.g.scale.setScalar(lerp(0.86, 0.95, ease(f))); st.head.rotation.z = 0.35 * ease(f); }
    return V(0, 1, 0);
  },
  shot(name, f, t) {
    const bob = Math.sin(t * 2.2) * 0.012;
    if (name === "hook") return { pos: V(0.45, 1.65 + bob, -3.6), look: V(-0.55, 1.0, -6.2), fov: lerp(62, 50, ease(f)) };
    if (name === "trip") return { pos: V(0.15, 1.75 + bob, 5.2), look: V(0, 1.2, -6), fov: 64 };
    if (name === "me") return { pos: V(0.05, 1.6 + Math.abs(Math.sin(t * 5)) * 0.04, lerp(3.5, -3.6, ease(f))), look: V(0, 1.35, -7), fov: 62 };
    if (name === "empty") return { pos: V(0.35, 1.6 + bob, -4.0), look: V(-0.75, 0.75, -5.2), fov: lerp(56, 42, ease(f)) };
    if (name === "wheel") return { pos: V(0.1, 1.55, -4.5), look: V(-0.75, 1.15, -5.55), fov: lerp(46, 34, ease(f)) };
    if (name === "speaker") return { pos: V(0.1, 1.5, -2.6), look: V(0, 2.28, -3.2), fov: 50 };
    if (name === "late") return { pos: V(0.1, 1.55 + bob, -4.2), look: V(0, 1.5, -12), fov: 60 };
    return { pos: V(0.05, 1.55, -3.8), look: V(0, 1.4, 5.4), fov: lerp(62, 30, ease(f)) };
  },
  shake(name) { return 0.003; },
  overlay(t, name, f) {
    const x = TL.extras || [], speaking = x.some(e => t >= e.start && t < e.end);
    BU.hud(name === "end" ? 32 : 31, 32, name === "end");
    if (name === "hook" && f > 0.4) stamp("NO DRIVER", t, at("hook", 0.45), H * 0.27, "#ff2a2a", 120, -0.03);
    if (name === "empty" && f > 0.15) stamp("EMPTY", t, at("empty", 0.17), H * 0.27, "#ff2a2a", 130, 0);
    if (name === "wheel" && f > 0.3) stamp("BY ITSELF", t, at("wheel", 0.32), H * 0.27, "#ffffff", 110, 0);
    if (name === "late") { ctx.save(); ctx.fillStyle = "rgba(16,16,22,0.94)"; ctx.beginPath(); ctx.roundRect(90, 330, W - 180, 300, 40); ctx.fill(); ctx.fillStyle = "#9aa3b2"; ctx.font = "600 38px DejaVu Sans"; ctx.textAlign = "center"; ctx.fillText("SCHOOL TRIP  \u2022  ARRIVAL", W / 2, 400); ctx.fillStyle = "#fff"; ctx.font = "900 80px DejaVu Sans"; ctx.fillText("9:30 PM", W / 2, 490); ctx.fillStyle = "#ff4040"; ctx.font = "800 46px DejaVu Sans"; if (f > 0.5) ctx.fillText("NOW: 12:41 AM", W / 2, 580); ctx.restore(); }
    if (name === "end" && f > 0.35 && f < 0.78) stamp("WHO IS THAT?", t, at("end", 0.37), H * 0.27, "#ff2a2a", 100, 0);
    if (speaking) edgeGlow("rgba(90,120,255,0.8)", 0.5);
    if (S.scareAt) HW.jumpScare((t - S.scareAt) / 0.55, 131);
    if (S.scareAt && t > S.scareAt + 0.6) { darkness(0.85); stamp("PART 2", t, S.scareAt + 0.7, H * 0.3, "#ffd23f", 130, 0); }
    HW.post(t, { glitch: speaking ? 0.6 : 0, grade: "#141c34" });
  }
};
