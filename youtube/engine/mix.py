"""Step 3: build the soundtrack (voice + music + sound effects) and join it to the video.

Needs timeline.json + voice/ (from voice.py) and video_silent.mp4 + events.json (from render.js).
Writes Bloxy_Part1.mp4.
"""
import json, subprocess, wave
from pathlib import Path
import numpy as np

import sys
HERE = Path(sys.argv[1]).resolve()
STYLE = json.loads((HERE / "script.json").read_text()).get("music", "chiptune")
OUT = json.loads((HERE / "script.json").read_text()).get("out") or HERE.name.replace("bloxy-part", "Bloxy_Part") + ".mp4"
SR = 48000
tl = json.loads((HERE / "timeline.json").read_text())
events = json.loads((HERE / "events.json").read_text())
N = int(tl["total"] * SR) + SR
mix = np.zeros(N)
t_of = lambda name: next(l["start"] for l in tl["lines"] if l["beat"] == name)
rng = np.random.default_rng(7)


def add(sig, t, gain=1.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    mix[i:i + len(sig)] += sig * gain


def env(n, a=0.005, r=0.1):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def tone(freq, dur, kind="sine"):
    tt = np.arange(int(dur * SR)) / SR
    ph = 2 * np.pi * freq * tt
    if kind == "square":  # soft square: a few odd harmonics
        return sum(np.sin(ph * h) / h for h in (1, 3, 5, 7)) * 0.8
    if kind == "tri":
        return sum(((-1) ** k) * np.sin(ph * (2 * k + 1)) / (2 * k + 1) ** 2 for k in range(4)) * 0.8
    return np.sin(ph)


# ---- music: upbeat chiptune loop, gets drums when the lava rises, drops to a drone at the door
BPM = 128
beat = 60 / BPM
prog = [(57, 64, 69), (53, 60, 65), (48, 55, 60), (55, 62, 67)]  # Am F C G
midi = lambda m: 440 * 2 ** ((m - 69) / 12)
music = np.zeros(N)
t_rise = t_of("rise") if STYLE == "chiptune" else 1e9
t_door = t_of("door") if STYLE == "chiptune" else 0.0
t_end = tl["total"]
step = beat / 2
t = 0.0
i = 0
while t < t_door:
    bar = int(t / (beat * 4)) % 4
    chord = prog[bar]
    # arpeggio
    note = chord[i % 3] + (12 if (i // 3) % 2 else 0)
    s = tone(midi(note), step * 0.9, "square") * env(int(step * 0.9 * SR), 0.004, 0.08) * 0.10
    j = int(t * SR); music[j:j + len(s)] += s[: max(0, N - j)]
    # bass on every beat
    if i % 2 == 0:
        b = tone(midi(chord[0] - 24), beat * 0.8, "tri") * env(int(beat * 0.8 * SR), 0.004, 0.15) * 0.22
        music[j:j + len(b)] += b[: max(0, N - j)]
    # drums after the lava starts rising
    if t >= t_rise:
        if i % 2 == 0:  # kick
            n = int(0.18 * SR); tt = np.arange(n) / SR
            k = np.sin(2 * np.pi * (50 + 120 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14) * 0.5
            music[j:j + n] += k[: max(0, N - j)]
        n = int(0.05 * SR)  # hat
        h = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 80) * 0.06
        h = np.diff(h, prepend=0)
        music[j:j + n] += h[: max(0, N - j)]
    t += step
    i += 1
# fade the beat out into the door, then a low mysterious drone
if STYLE == "chiptune":
    fade = int(0.4 * SR); jd = int(t_door * SR)
    music[jd - fade:jd] *= np.linspace(1, 0, fade)
    music[jd:] = 0
    dl = N - jd
    tt = np.arange(dl) / SR
    drone = (np.sin(2 * np.pi * 55 * tt) * 0.25 + np.sin(2 * np.pi * 82.4 * tt + np.sin(tt * 0.7)) * 0.15 + np.sin(2 * np.pi * 110.3 * tt) * 0.08)
    drone *= np.minimum(1, tt / 1.2) * 0.6
    music[jd:] += drone
if STYLE == "horror":
    tt = np.arange(N) / SR
    music = (np.sin(2 * np.pi * 49 * tt) * 0.22 + np.sin(2 * np.pi * 51.9 * tt) * 0.16 + np.sin(2 * np.pi * 73.4 * tt + 2 * np.sin(tt * 0.3)) * 0.07
             + np.sin(2 * np.pi * 311 * tt) * 0.012 * (0.5 + 0.5 * np.sin(tt * 0.9)))
    music *= np.minimum(1, tt / 1.0)
    # heartbeat, speeding up over the video
    hb = 0.0
    while hb < tl["total"]:
        for off, g in ((0, 0.55), (0.24, 0.38)):
            n = int(0.16 * SR); x = np.arange(n) / SR
            th = np.sin(2 * np.pi * (45 + 40 * np.exp(-x * 25)) * x) * np.exp(-x * 20) * g
            j = int((hb + off) * SR); music[j:j + n] += th[: max(0, N - j)]
        hb += 60 / (68 + 40 * hb / tl["total"])
mix += music * 0.55

# ---- sound effects from the animation's events
for e in events:
    t = e["t"]
    if e["type"] == "jump":
        n = int(0.16 * SR); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * (300 + 900 * tt / 0.16) * tt) * np.exp(-tt * 18) * 0.18, t)
    elif e["type"] == "coin":
        add(tone(1319, 0.08) * env(int(0.08 * SR), 0.002, 0.03) * 0.18, t)
        add(tone(1760, 0.22) * env(int(0.22 * SR), 0.002, 0.18) * 0.18, t + 0.07)
    elif e["type"] == "whoosh":
        n = int(0.35 * SR); w = rng.standard_normal(n)
        w = np.convolve(w, np.ones(30) / 30, mode="same") * np.sin(np.linspace(0, np.pi, n)) ** 2 * 0.25
        add(w, t - 0.12)
    elif e["type"] == "crack":
        n = int(0.12 * SR); add(rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 40) * 0.2, t)
    elif e["type"] == "rumble":
        n = int(4.5 * SR); tt = np.arange(n) / SR
        r = np.convolve(rng.standard_normal(n), np.ones(400) / 400, mode="same") * 6
        add(r * np.minimum(1, tt / 1.5) * np.exp(-np.maximum(0, tt - 3) * 2) * 0.35, t)
    elif e["type"] == "ding":
        for f, g in ((1047, 0.2), (1568, 0.12), (2093, 0.08)):
            add(tone(f, 1.4) * np.exp(-np.arange(int(1.4 * SR)) / SR * 3) * g, t)
    elif e["type"] == "sting":
        n = int(1.6 * SR); tt = np.arange(n) / SR
        s = sum(np.sin(2 * np.pi * f * tt + np.sin(tt * 30) * 0.4) for f in (622, 659, 698, 932)) / 4
        s += rng.standard_normal(n) * 0.25
        add(s * np.exp(-tt * 2.5) * np.minimum(1, tt / 0.01) * 0.45, t)
    elif e["type"] == "step":
        n = int(0.09 * SR); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * 90 * tt) * np.exp(-tt * 45) * 0.5 + rng.standard_normal(n) * np.exp(-tt * 70) * 0.08, t)
    elif e["type"] == "shatter":
        for k in range(40):
            f = 2000 + rng.random() * 4000; d = 0.08 + rng.random() * 0.2
            add(tone(f, d) * np.exp(-np.arange(int(d * SR)) / SR * 25) * 0.05, t + rng.random() * 0.5)
    elif e["type"] == "flicker":
        n = int(0.05 * SR); add(rng.standard_normal(n) * 0.15, t)
    elif e["type"] == "boom":
        n = int(2.0 * SR); tt = np.arange(n) / SR
        add(np.sin(2 * np.pi * (35 + 60 * np.exp(-tt * 6)) * tt) * np.exp(-tt * 1.8) * 0.6, t)

# ---- voice on top; duck the music under it
duck = np.ones(N)
for l in tl["lines"] + tl.get("extras", []):
    with wave.open(str(HERE / "voice" / l["file"])) as w:
        v = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768
    add(v * 1.0, l["start"])
    a, b = int(l["start"] * SR), int(l["end"] * SR)
    duck[max(0, a - 2400):b + 4800] = 0.55
duck = np.convolve(duck, np.ones(2400) / 2400, mode="same")
# apply duck to music+sfx only: rebuild = voice is added after scaling previous mix
voice = np.zeros(N)
for l in tl["lines"] + tl.get("extras", []):
    with wave.open(str(HERE / "voice" / l["file"])) as w:
        v = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768
    i = int(l["start"] * SR); voice[i:i + len(v)] += v[: N - i]
mix = (mix - voice) * duck + voice  # take the voice out, duck the rest, put the voice back
mix = mix[: int(tl["total"] * SR)]
mix /= max(1e-9, np.abs(mix).max()) / 0.89

pcm = (mix * 32767).astype(np.int16)
with wave.open(str(HERE / "soundtrack.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(HERE / "video_silent.mp4"), "-i", str(HERE / "soundtrack.wav"),
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-shortest", "-movflags", "+faststart",
                str(HERE / OUT)], check=True)
print("wrote", OUT)
