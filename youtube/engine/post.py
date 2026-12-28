"""Finishing pass for an episode (run after its mix):
  1. a 1-second cold open: a flash-forward to the scariest reveal, then the story starts
  2. a small subscribe prompt mid-video, right after a reveal (never during a scare or a character line)
  3. an end card after the story: "SUBSCRIBE FOR PART X" with a tap and a bell
Usage: python3 post.py ../floor13-part1 <final.mp4> <part number> <parts in series> <cta frames dir>
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np

HERE = Path(sys.argv[1]).resolve(); FINAL = HERE / sys.argv[2]; PART, OF = int(sys.argv[3]), int(sys.argv[4]); CTA = Path(sys.argv[5])
SR, FPS, TEASE, ENDC, MIDC = 48000, 30, 1.0, 1.9, 2.1
tl = json.loads((HERE / "timeline.json").read_text())
events = json.loads((HERE / "events.json").read_text()) if (HERE / "events.json").exists() else []
D = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(FINAL)], capture_output=True, text=True).stdout)
scares = [e["t"] for e in events if e["type"] in ("scare",)]
stings = [e["t"] for e in events if e["type"] in ("sting", "boom") and 0.3 * D < e["t"] < (min(scares) - 0.3 if scares else D - 2)]
extras = [(x["start"], x["end"]) for x in tl.get("extras", [])]
reveals = [e["t"] for e in events if e["type"] in ("sting", "sting_small", "boom", "riser", "dread", "shepard")]

# 1. cold open: the first big reveal after a third of the video (before any jump scare), else 70% in
tt = (stings[0] - 0.15) if stings else 0.7 * D
tt = max(0.0, min(tt, D - TEASE - 0.1))

# 2. mid prompt: in a gap between narrator lines near 60%, away from scares and character lines
def clear(t0):
    t1 = t0 + MIDC
    if any(t0 - 0.8 < s < t1 + 0.4 for s in scares): return False
    if any(t0 - 1.2 < s < t1 + 0.6 for s in reveals): return False  # never on top of a reveal
    if any(a < t1 and b > t0 for a, b in extras): return False
    return True
gaps = [l["end"] - 0.1 for l in tl["lines"][:-1]]
cands = [g for g in gaps if 0.35 * D < g < 0.8 * D and clear(g)]
tm = min(cands, key=lambda g: abs(g - 0.6 * D)) if cands else 0.6 * D
# manual picks: an episode folder may hold post.json {"tease": seconds, "cta": seconds} when the automatic choice is weak
over = json.loads((HERE / "post.json").read_text()) if (HERE / "post.json").exists() else {}
if "tease" in over: tt = max(0.0, min(float(over["tease"]), D - TEASE - 0.1))
if "cta" in over: tm = float(over["cta"])
nxt = f"p{PART + 1}" if PART < OF else "final"
mid, end = CTA / f"mid_{nxt}", CTA / f"end_{nxt}"

# ---- audio: teaser + main + tail, with the prompt sounds
raw = HERE / "post_audio_in.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(FINAL), "-ac", "1", "-ar", str(SR), str(raw)], check=True)
with wave.open(str(raw)) as w:
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
raw.unlink()
ts = lambda n: np.arange(n) / SR
rng = np.random.default_rng(5)
def env(n, at, rt):
    e = np.ones(n); na, nr = max(1, int(at * SR)), max(1, int(rt * SR)); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
tz = a[int(tt * SR): int((tt + TEASE) * SR)].copy(); tz *= env(len(tz), 0.01, 0.06)
static = rng.standard_normal(int(0.14 * SR)) * 0.25 * env(int(0.14 * SR), 0.005, 0.05)
tz[-len(static):] += static
main = np.concatenate([a, np.zeros(int(ENDC * SR))])
def put(sig, t, g):
    i = int(t * SR); sig = sig[: max(0, len(main) - i)]; main[i:i + len(sig)] += sig * g
def tap():
    n = int(0.05 * SR); return rng.standard_normal(n) * np.exp(-ts(n) * 160)
def pop():
    n = int(0.12 * SR); x = ts(n); return np.sin(2 * np.pi * (500 + 900 * x / 0.12) * x) * np.exp(-x * 30)
def ding():
    n = int(1.4 * SR); x = ts(n); return (np.sin(2 * np.pi * 1568 * x) + 0.5 * np.sin(2 * np.pi * 2093 * x) + 0.25 * np.sin(2 * np.pi * 3136 * x)) * np.exp(-x * 3.2)
put(pop(), tm, 0.25); put(tap(), tm + 0.84, 0.35); put(ding(), tm + 0.86, 0.08)
n = int(0.5 * SR); put(np.convolve(rng.standard_normal(n), np.ones(30) / 30, mode="same") * np.sin(np.linspace(0, np.pi, n)) ** 2 * 3, D - 0.2, 0.25)
put(pop(), D + 0.06, 0.3); put(tap(), D + 0.79, 0.45); put(ding(), D + 0.81, 0.22)
x = ts(int(ENDC * SR)); put((np.sin(2 * np.pi * 55 * x) * 0.5 + np.sin(2 * np.pi * 82.4 * x) * 0.3) * env(len(x), 0.3, 1.0), D, 0.12)
out = np.concatenate([tz, main]); out /= max(1e-9, np.abs(out).max()) / 0.9
wav = HERE / "post_audio.wav"
with wave.open(str(wav), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes())

# ---- video: teaser clip, then the episode with the two prompts, then a held last frame under the end card
fc = (f"[0:v]trim=start={tt:.3f}:end={tt + TEASE:.3f},setpts=PTS-STARTPTS,eq=saturation=1.25:contrast=1.1[tz];"
      f"[0:v]tpad=stop_mode=clone:stop_duration={ENDC},setpts=PTS-STARTPTS[mv];"
      f"[1:v]format=rgba,setpts=PTS-STARTPTS+{tm:.3f}/TB[mid];"
      f"[mv][mid]overlay=0:0:eof_action=pass:repeatlast=0[m1];"
      f"[2:v]format=rgba,setpts=PTS-STARTPTS+{D:.3f}/TB[endc];"
      f"[m1][endc]overlay=0:0:eof_action=pass:repeatlast=0[m2];"
      f"[tz][m2]concat=n=2:v=1:a=0,format=yuv420p[v]")
tmp = HERE / ("_post_" + FINAL.name)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(FINAL), "-framerate", str(FPS), "-i", str(mid / "%03d.png"), "-framerate", str(FPS), "-i", str(end / "%03d.png"),
                "-i", str(wav), "-filter_complex", fc, "-map", "[v]", "-map", "3:a", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
                "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-movflags", "+faststart", "-shortest", str(tmp)], check=True)
wav.unlink(); tmp.replace(FINAL)
print(f"{HERE.name}: teaser@{tt:.1f}s mid@{tm:.1f}s ({nxt}) total {TEASE + D + ENDC:.1f}s")
