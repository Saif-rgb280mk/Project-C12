"""Natural voices with the open-source Kokoro model. Usage: python3 voice_kokoro.py MODEL.onnx VOICES.bin ../lostfound-part1 ...
Writes voice_hq/*.wav; then run voice.py on each folder to build voice/ and timeline.json."""
import sys, json
from pathlib import Path
import soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro(sys.argv[1], sys.argv[2])
CAST = {"narrator": ("am_puck", 1.0), "bell": ("bf_emma", 0.86), "hale": ("af_nicole", 0.92), "cal": ("am_echo", 0.95), "mia": ("af_sky", 0.95)}
for d in map(Path, sys.argv[3:]):
    s = json.loads((d / "script.json").read_text()); o = d / "voice_hq"; o.mkdir(exist_ok=True)
    jobs = [(f"line_{i:02d}.wav", l["text"], "narrator") for i, l in enumerate(s["lines"])] + [(v["file"], v["text"], v["speaker"]) for v in s["voices"]]
    for f, t, who in jobs:
        v, sp = CAST[who]; a, sr = k.create(t, voice=v, speed=sp, lang="en-us"); sf.write(o / f, a, sr)
    print(d.name, len(jobs))
