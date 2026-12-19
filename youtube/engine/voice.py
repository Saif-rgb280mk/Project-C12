"""Step 1: make the voiceover.  Usage: python3 voice.py ../bloxy-part2 Writes voice/line_XX.wav and timeline.json.

Default voice: espeak-ng + mbrola (works offline).
Better voice: if piper-tts and voices/en_US-ryan-high.onnx exist, Piper is used instead.
"""
import json, subprocess, wave, os
from pathlib import Path
import sys
HERE = Path(sys.argv[1]).resolve()
SCRIPT = json.loads((HERE / "script.json").read_text())
lines = SCRIPT["lines"]
VS = SCRIPT.get("voice", {})
out = HERE / "voice"; out.mkdir(exist_ok=True)
PIPER = Path(__file__).parent / "voices" / "en_US-ryan-high.onnx"
GAP = 0.32      # silence between lines
LEAD = 0.35     # silence before the first line

def synth(text, path):
    raw = path.with_suffix(".raw.wav")
    hq = HERE / "voice_hq" / path.name
    if hq.exists():
        raw.write_bytes(hq.read_bytes())
    elif PIPER.exists():
        subprocess.run(["python3", "-m", "piper", "-m", str(PIPER), "-f", str(raw), "--length-scale", "0.92"], input=text.encode(), check=True)
    else:
        subprocess.run(["espeak-ng", "-v", "mb-us2", "-s", str(VS.get("speed", 158)), "-p", str(VS.get("pitch", 52)), "-w", str(raw), text], check=True)
    # clean up: 48 kHz mono, trim silence, a touch of warmth, even loudness
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw), "-af",
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "highpass=f=70,equalizer=f=180:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1:g=2,aecho=0.8:0.6:28:0.12,loudnorm=I=-16:TP=-1.5",
        "-ar", "48000", "-ac", "1", str(path)], check=True)
    raw.unlink()
    with wave.open(str(path)) as w:
        return w.getnframes() / w.getframerate()

t = LEAD; timeline = []
for i, line in enumerate(lines):
    p = out / f"line_{i:02d}.wav"
    d = synth(line["text"], p)
    timeline.append({"beat": line["beat"], "text": line["text"], "start": round(t, 3), "end": round(t + d, 3), "file": p.name})
    t += d + GAP
total = t + 1.6  # hold the last shot
json.dump({"lines": timeline, "total": round(total, 3), "voice": "hq" if (HERE / "voice_hq").exists() else "piper" if PIPER.exists() else "espeak-mbrola"}, open(HERE / "timeline.json", "w"), indent=1)
print("voice:", "hq" if (HERE / "voice_hq").exists() else "espeak-mbrola", "total %.2fs" % total)
for l in timeline: print("%5.2f-%5.2f %s" % (l["start"], l["end"], l["text"]))
