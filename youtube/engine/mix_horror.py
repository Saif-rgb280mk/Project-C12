"""Horror soundtrack: room tone, low drones, a sparse detuned piano, risers into stingers, a heartbeat,
knocks, whispers, glass, jump-scare screeches, all through a long dark reverb. Then the narrator and the
character voice on top, with the music ducked under the voice. Joins the result to video_silent.mp4.

Usage: python3 mix_horror.py ../mirror-part1
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

HERE = Path(sys.argv[1]).resolve()
SR = 48000
SCRIPT = json.loads((HERE / "script.json").read_text())
tl = json.loads((HERE / "timeline.json").read_text())
events = json.loads((HERE / "events.json").read_text())
OUT = SCRIPT.get("out", HERE.name + ".mp4")
T = tl["total"]; N = int(T * SR) + SR
rng = np.random.default_rng(13)
ts = lambda n: np.arange(n) / SR


def place(buf, sig, t, gain=1.0):
    i = int(t * SR)
    if i < 0:
        sig, i = sig[-i:], 0
    if i >= len(buf):
        return
    sig = sig[: len(buf) - i]
    buf[i:i + len(sig)] += sig * gain


def lp(x, k):  # simple one-pole lowpass, k in (0,1)
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += k * (x[i] - acc); y[i] = acc
    return y


def smooth_noise(n, width):
    return np.convolve(rng.standard_normal(n), np.ones(width) / width, mode="same")


def reverb(x, secs=2.6, wet=0.35):
    n = int(secs * SR); tt = ts(n)
    ir = rng.standard_normal(n) * np.exp(-tt * 6.9 / secs)
    ir = np.convolve(ir, np.ones(6) / 6, mode="same")  # darker tail
    ir /= np.sqrt(np.sum(ir ** 2))
    L = 1 << int(np.ceil(np.log2(len(x) + n)))
    y = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)[: len(x)]
    return x * (1 - wet) + y * wet


def env(n, a, r):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e


# ---------------------------------------------------------------- music bed
music = np.zeros(N)
tt = ts(N)
# room tone + wind
room = smooth_noise(N, 60) * 0.5
music += room * 0.08
# low drone: detuned pair + slow swell
swell = 0.6 + 0.4 * np.sin(tt * 0.35)
music += (np.sin(2 * np.pi * 43.65 * tt) + 0.7 * np.sin(2 * np.pi * 44.1 * tt) + 0.25 * np.sin(2 * np.pi * 87.3 * tt + np.sin(tt * 0.5))) * 0.11 * swell
# high eerie tone that comes and goes
music += np.sin(2 * np.pi * 1244.5 * tt + 3 * np.sin(2 * np.pi * 5.5 * tt)) * 0.006 * (0.5 + 0.5 * np.sin(tt * 0.21))
# sparse detuned piano: A minor with a flat second (very horror)
notes = [57, 60, 58, 64, 57, 63, 60, 56]
def piano(f, dur=3.0):
    n = int(dur * SR); x = ts(n)
    s = sum(np.sin(2 * np.pi * f * h * x * (1 + 0.0007 * h)) * np.exp(-x * (1.2 + h * 0.9)) / h for h in (1, 2, 3, 4, 6))
    s += 0.5 * np.sin(2 * np.pi * f * 1.004 * x) * np.exp(-x * 1.4)  # out-of-tune string
    return s * np.minimum(1, x / 0.004)
t = 1.2; k = 0
while t < T - 1:
    f = 440 * 2 ** ((notes[k % len(notes)] - 69) / 12)
    place(music, piano(f), t, 0.09)
    if k % 3 == 2:
        place(music, piano(f / 2), t, 0.06)
    t += 2.4 if k % 2 == 0 else 1.6; k += 1

# "drive" bed: an original, faster track (plucked minor hook, kick, ticks, bass) that builds beat by beat.
# script.json: "music": "drive"; optional "drops": [[t0, t1], ...] = seconds where the music cuts to near silence.
if SCRIPT.get("music") == "drive":
    BPM = SCRIPT.get("bpm", 118); st = 60 / BPM / 4; steps = int(T / st) + 1
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    music = smooth_noise(N, 60) * 0.02
    drums, tune, bass = np.zeros(N), np.zeros(N), np.zeros(N)
    def pluck(f, d=0.55):
        n = int(d * SR); x = ts(n); s = sum(np.sin(2 * np.pi * f * h * x) * np.exp(-x * (5 + 3.2 * h)) / h ** 1.1 for h in (1, 2, 3, 5)); s += 0.35 * np.sin(2 * np.pi * f * 4.02 * x) * np.exp(-x * 24)
        return s * np.minimum(1, x / 0.003)
    def kick():
        n = int(0.3 * SR); x = ts(n); return np.sin(2 * np.pi * (46 * x + 7.5 * (1 - np.exp(-x * 34)) )) * np.exp(-x * 11) + rng.standard_normal(n) * np.exp(-x * 400) * 0.25
    def tick(d=0.03): n = int(0.08 * SR); return np.diff(rng.standard_normal(n + 1)) * np.exp(-ts(n) / d * 1.6)
    def clap(): n = int(0.22 * SR); x = ts(n); return np.diff(smooth_noise(n + 1, 3)) * 3 * (np.exp(-x * 22) + 0.6 * np.exp(-np.abs(x - 0.014) * 260))
    roots = [38, 38, 34, 33]                                  # D D Bb A
    hook = [0, None, 12, None, 15, 14, None, 7, None, 12, None, 14, 15, None, 19, None]
    alt = [0, None, 12, None, 15, 14, None, 7, None, 20, None, 19, 15, None, 13, None]
    for i in range(steps):
        t0 = i * st; bar, k = divmod(i, 16); prog = t0 / T; root = roots[bar % 4]
        nt = (alt if bar % 4 == 3 else hook)[k]
        if nt is not None:
            q = pluck(hz(root + 24 + nt)); place(tune, q, t0, 0.115); place(tune, q, t0 + 3 * st, 0.03)
        if k % 4 == 0: place(drums, kick(), t0, 0.42)
        if k % 8 == 4 and prog > 0.13: place(drums, clap(), t0, 0.3)
        if prog > 0.26 and (k % 2 == 0): place(drums, tick(), t0, 0.05 if k % 4 == 0 else 0.09)
        if prog > 0.5 and k % 2: place(drums, tick(0.018), t0, 0.04)
        if k in (0, 3, 6, 8, 11, 14):
            n = int(st * 2.2 * SR); x = ts(n); f = hz(root); b = np.tanh(2.2 * (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(4 * np.pi * f * x) + 0.2 * np.sin(6 * np.pi * f * x))) * env(n, 0.006, 0.07); place(bass, b, t0, 0.13)
        if k == 0:                                             # soft pad so the harmony changes are felt
            n = int(st * 16 * SR); x = ts(n); place(tune, sum(np.sin(2 * np.pi * hz(root + 24 + iv) * x * (1 + d)) for iv in (0, 3 if root != 34 else 4, 7) for d in (-0.002, 0.002)) * env(n, 0.3, 0.3), t0, 0.012)
    pump = np.ones(N); L = int(st * 4 * SR); shape = 1 - 0.5 * np.exp(-ts(L) * 9)
    for i in range(0, N - L, L): pump[i:i + L] = shape
    music += (tune + bass) * pump + drums
gate = np.ones(N)
for a, b in SCRIPT.get("drops", []): gate[int(a * SR):int(b * SR)] = 0.0
gate = np.convolve(gate, np.ones(1200) / 1200, mode="same"); music = music * gate

# world ambience
world = SCRIPT.get("world", "horror")
if world == "elevator":   # mains hum, fan, cable creaks
    music += (np.sin(2 * np.pi * 60 * tt) * 0.5 + np.sin(2 * np.pi * 120 * tt) * 0.25) * 0.02 + smooth_noise(N, 12) * 0.05
elif world == "cctv":     # tape hiss + a faint camera whine
    music += np.diff(smooth_noise(N, 2), prepend=0) * 0.06 + np.sin(2 * np.pi * 15734 * tt) * 0.002 + np.sin(2 * np.pi * 50 * tt) * 0.008

# ---------------------------------------------------------------- sound effects
sfx = np.zeros(N)
duck_music = np.ones(N)   # silence the music right before big scares
for e in events:
    t, kind = e["t"], e["type"]
    if kind == "whoosh":
        n = int(0.5 * SR); w = smooth_noise(n, 40) * np.sin(np.linspace(0, np.pi, n)) ** 2
        place(sfx, w * 3, t - 0.25, 0.10)
    elif kind == "click":
        n = int(0.03 * SR); place(sfx, rng.standard_normal(n) * np.exp(-ts(n) * 300), t, 0.25)
    elif kind == "box":
        for j in range(6):
            n = int(0.09 * SR); place(sfx, smooth_noise(n, 8) * 4 * np.exp(-ts(n) * 30), t + j * 0.11 + rng.random() * 0.05, 0.25)
    elif kind == "paper":
        n = int(0.6 * SR); place(sfx, np.diff(smooth_noise(n, 3), prepend=0) * 6 * env(n, 0.05, 0.3), t, 0.35)
    elif kind == "teacup":  # Mrs. Hale: a china cup rattling on its saucer
        for j in range(5):
            n = int(0.35 * SR); x = ts(n); f = 2900 + 260 * (j % 3)
            place(sfx, (np.sin(2 * np.pi * f * x) + 0.5 * np.sin(2 * np.pi * f * 1.52 * x) + 0.3 * np.sin(2 * np.pi * f * 2.31 * x)) * np.exp(-x * 34), t + j * (0.085 - 0.006 * j), 0.05 * (1 - j * 0.13))
    elif kind == "thud":
        n = int(0.4 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * (60 + 80 * np.exp(-x * 30)) * x) * np.exp(-x * 12), t, 0.6)
    elif kind == "lamp_off":
        n = int(0.04 * SR); place(sfx, rng.standard_normal(n) * np.exp(-ts(n) * 200), t, 0.4)
        n = int(0.8 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * 120 * x) * np.exp(-x * 4), t, 0.05)
    elif kind == "creak":
        n = int(1.2 * SR); x = ts(n); f = 180 + 120 * np.sin(x * 2.6) + 40 * np.sin(x * 17)
        s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.5; s = lp(s, 0.08)
        place(sfx, s * env(n, 0.1, 0.4) * (0.6 + 0.4 * np.sin(x * 23)), t, 0.22)
    elif kind in ("riser", "riser_short"):
        d = 2.0 if kind == "riser" else 1.1; n = int(d * SR); x = ts(n); p = x / d
        s = sum(np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2.5 * p ** 2)) / SR) for f0 in (220, 233, 330, 349)) / 4
        s += np.diff(smooth_noise(n, 2), prepend=0) * 4 * p
        place(sfx, s * p ** 2.2, t, 0.35 if kind == "riser" else 0.22)
    elif kind in ("sting", "sting_small", "scare"):
        big = kind != "sting_small"; d = 2.2 if big else 1.2; n = int(d * SR); x = ts(n)
        cluster = sum(np.sign(np.sin(2 * np.pi * f * x + 2 * np.sin(2 * np.pi * 6.5 * x))) for f in (622, 659, 698, 740, 1245)) / 5
        cluster = lp(cluster, 0.25) * np.exp(-x * (1.6 if big else 3.5))
        sub = np.sin(2 * np.pi * (32 + 70 * np.exp(-x * 9)) * x) * np.exp(-x * 2.2)
        hit = rng.standard_normal(n) * np.exp(-x * 25)
        s = cluster * 0.7 + sub * (1.0 if big else 0.6) + hit * 0.5
        if kind == "scare":  # a screech for the jump scare
            f = 900 + 1800 * np.exp(-x * 1.5); s += lp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR + 3 * np.sin(2 * np.pi * 37 * x))), 0.3) * np.exp(-x * 2.5) * 0.8
        place(sfx, s, t, 0.75 if big else 0.4)
        if big:  # a beat of silence before the hit makes it land
            a, b = int((t - 0.45) * SR), int(t * SR); duck_music[max(0, a):max(0, b)] = 0.05
    elif kind == "heartbeat":
        for j in range(5):
            for off, g in ((0, 0.9), (0.26, 0.6)):
                n = int(0.18 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * (42 + 30 * np.exp(-x * 25)) * x) * np.exp(-x * 18) * g, t + j * 0.62 + off, 0.7)
    elif kind == "whisper":
        n = int(1.8 * SR); x = ts(n); w = np.diff(smooth_noise(n, 2), prepend=0) * 6
        syl = np.clip(np.sin(2 * np.pi * 3.2 * x + np.sin(x * 7)), 0, 1) ** 2
        place(sfx, reverb(w * syl * env(n, 0.2, 0.6), 1.5, 0.5), t, 0.12)
    elif kind == "knock":
        for j in range(3):
            n = int(0.25 * SR); x = ts(n); s = np.sin(2 * np.pi * 95 * x) * np.exp(-x * 30) + np.sin(2 * np.pi * 210 * x) * np.exp(-x * 45) * 0.5 + rng.standard_normal(n) * np.exp(-x * 120) * 0.4
            place(sfx, s, t + j * 0.42, 0.9)
    elif kind == "doorbell":
        for f, off in ((659.3, 0), (523.3, 0.55)):
            n = int(2.0 * SR); x = ts(n); place(sfx, (np.sin(2 * np.pi * f * x) + 0.4 * np.sin(2 * np.pi * f * 2.01 * x)) * np.exp(-x * 1.8), t + off, 0.3)
    elif kind == "glitch":
        n = int(0.35 * SR); s = np.sign(np.sin(2 * np.pi * 3000 * ts(n))) * (rng.random(n) > 0.6) * 0.3 + rng.standard_normal(n) * 0.3
        place(sfx, s * env(n, 0.005, 0.05), t, 0.25)
    elif kind == "dark":
        n = int(1.4 * SR); x = ts(n); f = 120 * np.exp(-x * 2.2) + 20
        place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * 1.5), t, 0.4)
        a = int(t * SR); duck_music[a:a + int(1.5 * SR)] = np.minimum(duck_music[a:a + int(1.5 * SR)], 0.15)
    elif kind == "boom":
        n = int(2.5 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * (28 + 50 * np.exp(-x * 5)) * x) * np.exp(-x * 1.4), t, 0.8)
    elif kind == "crack":
        for j in range(5):
            n = int(0.06 * SR); place(sfx, rng.standard_normal(n) * np.exp(-ts(n) * 60), t + j * 0.04, 0.4)
    elif kind == "shatter":
        for j in range(70):
            f = 2500 + rng.random() * 5000; d = 0.05 + rng.random() * 0.35; n = int(d * SR)
            place(sfx, np.sin(2 * np.pi * f * ts(n)) * np.exp(-ts(n) * 18), t + rng.random() * 0.9, 0.06)
        n = int(0.3 * SR); place(sfx, rng.standard_normal(n) * np.exp(-ts(n) * 12), t, 0.6)
    elif kind == "ring":  # tinnitus after a loud hit
        n = int(3 * SR); place(sfx, np.sin(2 * np.pi * 4200 * ts(n)) * env(n, 0.3, 2.0), t, 0.02)
    elif kind == "shepard":  # a tone that seems to rise forever (stacked octaves, fading in and out)
        d = 4.0; n = int(d * SR); x = ts(n); sig = np.zeros(n)
        for o in range(6):
            pos = (o / 6 + x / d / 2) % 1.0; f = 55 * 2 ** (pos * 6); amp = np.sin(np.pi * pos) ** 2
            sig += np.sin(2 * np.pi * np.cumsum(f) / SR) * amp
        place(sfx, sig / 3 * np.minimum(1, x / 0.8) * (0.4 + 0.6 * x / d), t, 0.22)
    elif kind == "breath":  # slow breathing close to the mic
        for j in range(3):
            n = int(1.1 * SR); x = ts(n); w = smooth_noise(n, 3) * 3
            shape = np.sin(np.pi * x / 1.1) ** 3
            place(sfx, lp(w, 0.35) * shape, t + j * 1.25, 0.18)
    elif kind == "dread":  # felt more than heard
        n = int(5 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * 29 * x) * np.sin(np.pi * x / 5) ** 2, t, 0.5)
    elif kind == "tremolo":  # nervous string tremolo
        n = int(3.5 * SR); x = ts(n); sig = sum(lp(np.sign(np.sin(2 * np.pi * f * x)), 0.15) for f in (220, 233.1, 311.1)) / 3
        place(sfx, sig * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 14 * x))) * env(n, 0.8, 0.8), t, 0.12)
    elif kind == "ding":
        n = int(2.2 * SR); x = ts(n); place(sfx, (np.sin(2 * np.pi * 1318.5 * x) + 0.3 * np.sin(2 * np.pi * 2637 * x)) * np.exp(-x * 2.2), t, 0.25)
    elif kind == "doors":  # elevator doors sliding
        n = int(1.4 * SR); x = ts(n); w = lp(smooth_noise(n, 4) * 4, 0.2) * env(n, 0.15, 0.3) + np.sin(2 * np.pi * 90 * x) * 0.3 * env(n, 0.1, 0.2)
        place(sfx, w, t, 0.3); place(sfx, np.sin(2 * np.pi * 70 * ts(int(0.2 * SR))) * np.exp(-ts(int(0.2 * SR)) * 20), t + 1.35, 0.5)
    elif kind == "drop":  # elevator free fall: rushing air + a falling tone
        n = int(3.0 * SR); x = ts(n); f = 400 * np.exp(-x * 0.9) + 40
        place(sfx, smooth_noise(n, 3) * 3 * (x / 3) + np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4, t, 0.4)
    elif kind == "beep":  # motion alert
        for j in range(2):
            n = int(0.12 * SR); place(sfx, np.sin(2 * np.pi * 2200 * ts(n)) * env(n, 0.005, 0.02), t + j * 0.18, 0.2)
    elif kind == "steps":
        for j in range(6):
            n = int(0.12 * SR); x = ts(n); place(sfx, (np.sin(2 * np.pi * 85 * x) * np.exp(-x * 40) + smooth_noise(n, 3) * np.exp(-x * 60)), t + j * 0.55, 0.45 * (0.6 + 0.4 * j / 5))
    elif kind == "unlock":
        for off in (0, 0.09):
            n = int(0.05 * SR); place(sfx, rng.standard_normal(n) * np.exp(-ts(n) * 150), t + off, 0.4)
    elif kind == "buzz":
        n = int(0.5 * SR); x = ts(n); place(sfx, np.sign(np.sin(2 * np.pi * 160 * x)) * 0.3 * env(n, 0.01, 0.05), t, 0.2); place(sfx, np.sign(np.sin(2 * np.pi * 160 * x)) * 0.3 * env(n, 0.01, 0.05), t + 0.7, 0.2)
    elif kind == "flicker":
        n = int(0.6 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * 120 * x) * (rng.random(n) > 0.4) * 0.5, t, 0.15)
    elif kind == "static":
        n = int(0.4 * SR); place(sfx, rng.standard_normal(n) * env(n, 0.005, 0.1), t, 0.22)
    elif kind == "pop":
        n = int(0.14 * SR); x = ts(n); place(sfx, np.sin(2 * np.pi * (260 * x + 2600 * x * x)) * np.exp(-x * 26), t, 0.5)
    elif kind == "coin":   # keys: a few bright metal partials
        for off, g in ((0, 1), (0.07, 0.6), (0.16, 0.35)):
            n = int(0.5 * SR); x = ts(n); place(sfx, sum(np.sin(2 * np.pi * f * (1 + off) * x) * np.exp(-x * d) for f, d in ((3150, 16), (4720, 20), (6890, 28))) / 3, t + off, 0.16 * g)
    elif kind == "pendrop":  # a pen stops and is put down
        n = int(0.09 * SR); x = ts(n); place(sfx, (np.sin(2 * np.pi * 900 * x) + rng.standard_normal(n) * 0.5) * np.exp(-x * 90), t, 0.4)
    elif kind == "hush":   # cloth shifting, close
        n = int(0.9 * SR); x = ts(n); place(sfx, np.diff(smooth_noise(n + 1, 5)) * 9 * np.sin(np.pi * x / 0.9) ** 2, t, 0.012)
    elif kind == "hanger":   # the Keeper: a wire hanger dragged along a metal rail
        n = int(0.75 * SR); x = ts(n); wob = 1 + 0.03 * np.sin(2 * np.pi * 7 * x); s = sum(np.sin(2 * np.pi * np.cumsum(f * wob) / SR) for f in (1480, 2210, 2975)) / 3
        place(sfx, (s * (0.5 + 0.5 * rng.random(n)) + np.diff(rng.standard_normal(n + 1)) * 0.2) * env(n, 0.12, 0.3) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 31 * x))), t, 0.055)
    elif kind == "cloth":
        for j in range(4):
            n = int(0.09 * SR); x = ts(n); place(sfx, (np.sin(2 * np.pi * 120 * x) + smooth_noise(n, 4) * 2) * np.exp(-x * 45), t + j * 0.12, 0.1)
    elif kind == "birds":
        for j in range(8):
            n = int(0.18 * SR); x = ts(n); f = 3000 + 1200 * np.sin(x * 60)
            place(sfx, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.01, 0.08), t + j * 0.35 + rng.random() * 0.2, 0.05)

duck_music = np.convolve(duck_music, np.ones(2400) / 2400, mode="same")
bed = (music * 0.95 * duck_music + reverb(sfx * 1.3, 1.6, 0.2)) if SCRIPT.get("music") == "drive" else reverb(music * 1.3 * duck_music + sfx * 1.5, 2.8, 0.32)  # music and sound effects up front, as in the playbook

# ---------------------------------------------------------------- voices
voice = np.zeros(N); duck = np.ones(N)
for l in tl["lines"] + tl.get("extras", []):
    with wave.open(str(HERE / "voice" / l["file"])) as w:
        v = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16) / 32768
    if l in tl.get("extras", []):
        v = reverb(np.concatenate([v, np.zeros(SR)]), 2.0, 0.45)
    place(voice, v, l["start"], 1.0)
    a, b = int(l["start"] * SR), int(l["end"] * SR); duck[max(0, a - 2400):b + 4800] = 0.5 if SCRIPT.get("music") == "drive" else 0.6
duck = np.convolve(duck, np.ones(2400) / 2400, mode="same")
voice = reverb(voice, 0.9, 0.08)  # a little room around the narrator

mix = bed * duck + voice
mix = mix[: int(T * SR)]
mix = np.tanh(mix * 1.2) / np.tanh(1.2)  # gentle saturation, keeps peaks in check
mix /= max(1e-9, np.abs(mix).max()) / 0.9
pcm = (mix * 32767).astype(np.int16)
with wave.open(str(HERE / "soundtrack.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(HERE / "video_silent.mp4"), "-i", str(HERE / "soundtrack.wav"),
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-shortest", "-movflags", "+faststart", str(HERE / OUT)], check=True)
print("wrote", OUT)
