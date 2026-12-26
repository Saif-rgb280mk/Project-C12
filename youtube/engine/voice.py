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
GAP = 0.45 if SCRIPT.get("music") in ("horror2", "drive") else 0.32      # silence between lines
LEAD = 0.35     # silence before the first line

def synth(text, path, creepy=False):
    keep = None   # KEEP_LEN=1: a re-voiced character line keeps the exact length of the old file, so the video timing stays identical
    if os.environ.get("KEEP_LEN") and creepy and path.exists():
        with wave.open(str(path)) as w0: keep = w0.getnframes() / w0.getframerate()
    raw = path.with_suffix(".raw.wav")
    hq2, hq = HERE / "voice_hq2" / path.name, HERE / "voice_hq" / path.name
    if hq2.exists():
        hq = hq2
    if creepy == "tv":   # the emergency broadcast voice is always the robotic one
        hq = HERE / "__no_such_file__"
    if hq.exists():
        raw.write_bytes(hq.read_bytes())
    elif PIPER.exists():
        subprocess.run(["python3", "-m", "piper", "-m", str(PIPER), "-f", str(raw), "--length-scale", "0.92"], input=text.encode(), check=True)
    else:
        if creepy == "tv":
            subprocess.run(["espeak-ng", "-v", "mb-us1", "-s", "138", "-p", "38", "-w", str(raw), text], check=True)
        else:
            subprocess.run(["espeak-ng", "-v", "mb-us2", "-s", str(130 if creepy else VS.get("speed", 158)), "-p", str(VS.get("pitch", 52)), "-w", str(raw), text], check=True)
    if creepy:  # character voices: "it" (deep layered whisper), "her" (breathy unsettling whisper), "kid" (a child)
        trim = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse"
        who = creepy if isinstance(creepy, str) else "it"
        if who == "tv":   # emergency broadcast: robotic, narrow TV speaker, a little crushed, a short room slap
            fc = (f"[0]{trim},aresample=48000,highpass=f=280,lowpass=f=3300,acrusher=bits=10:mix=0.25,"
                  "equalizer=f=1800:t=q:w=1:g=5,aecho=0.6:0.3:22|40:0.25|0.15,apad=pad_dur=0.3,loudnorm=I=-15:TP=-1.5[out]")
        elif who in ("friend", "friend2", "bell", "hale", "cal", "mia"):   # a normal friend talking: clean, close, natural (friend2 = a second, younger-sounding voice)
            fc = (f"[0]{trim},aresample=48000," + ("rubberband=pitch=1.12:formant=preserved," if who in ("friend2", "mia") else "") + "highpass=f=90,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=2.5,"
                  "apad=pad_dur=0.25,loudnorm=I=-15:TP=-1.5[out]")
        elif who == "kid":   # a child... with something much deeper speaking underneath, a reversed swell, a music-box wobble
            fc = (f"[0]{trim},aresample=48000,asplit=3[a][b][c];"
                  "[a]rubberband=pitch=1.32:formant=shifted:tempo=0.92,highpass=f=140,vibrato=f=5.5:d=0.12[k];"
                  "[b]rubberband=pitch=0.55:tempo=0.92,lowpass=f=900,volume=0.35[u];"
                  "[c]rubberband=pitch=1.32:tempo=0.92,areverse,aecho=0.8:0.85:70|150|240:0.5|0.35|0.2,areverse,volume=0.45[pre];"
                  "[k][u][pre]amix=inputs=3:normalize=0,aecho=0.8:0.45:60|140:0.25|0.12,"
                  "apad=pad_dur=0.5,acompressor=threshold=-20dB:ratio=3,loudnorm=I=-15:TP=-1.5[out]")
        elif who == "her":   # three detuned whispers at once, a reversed swell into every word, a trembling echo
            fc = (f"[0]{trim},aresample=48000,asplit=4[a][b][c][d];"
                  "[a]rubberband=pitch=0.9:tempo=0.85,lowpass=f=5000[v];"
                  "[b]rubberband=pitch=1.05:tempo=0.85,highpass=f=2500,volume=0.75[w];"
                  "[c]rubberband=pitch=0.82:tempo=0.85,highpass=f=1200,volume=0.45[x];"
                  "[d]rubberband=pitch=0.9:tempo=0.85,areverse,aecho=0.8:0.88:90|180|300:0.55|0.4|0.25,areverse,volume=0.55[pre];"
                  "[v][w][x][pre]amix=inputs=4:normalize=0,tremolo=f=6:d=0.25,aecho=0.8:0.55:120|260|500:0.35|0.25|0.15,"
                  "apad=pad_dur=0.7,acompressor=threshold=-22dB:ratio=4,loudnorm=I=-15:TP=-1.5[out]")
        else:   # "it": one voice in four layers (deep, whisper, sub, reversed pre-swell), frequency-shifted so it beats, a slight wobble
            fc = (f"[0]{trim},aresample=48000,asplit=4[a][b][c][d];"
              "[a]rubberband=pitch=0.68:formant=shifted:tempo=0.9,lowpass=f=3200,volume=1.0[low];"
              "[b]rubberband=pitch=1.0:tempo=0.9,highpass=f=1800,volume=0.5[hi];"
              "[c]rubberband=pitch=0.48:tempo=0.9,lowpass=f=650,volume=0.55[sub];"
              "[d]rubberband=pitch=0.68:tempo=0.9,areverse,aecho=0.8:0.88:70|160|280:0.55|0.4|0.25,areverse,volume=0.5[pre];"
              "[low][hi][sub][pre]amix=inputs=4:normalize=0,afreqshift=shift=-18,vibrato=f=4.5:d=0.06,acrusher=bits=12:mix=0.12,"
              "aecho=0.8:0.5:90|210|420:0.35|0.22|0.12,"
              "apad=pad_dur=0.6,acompressor=threshold=-20dB:ratio=4,loudnorm=I=-15:TP=-1.5[out]")
        if keep: fc = fc[:-len("[out]")] + f",apad=whole_dur={keep:.4f},atrim=end={keep:.4f}[out]"
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw), "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-ac", "1", str(path)], check=True)
        raw.unlink()
        with wave.open(str(path)) as w:
            return w.getnframes() / w.getframerate()
    # clean up: 48 kHz mono, trim silence, a touch of warmth, even loudness
    trim = "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
    tempo = ""
    if hq.exists() and SCRIPT.get("music") in ("horror2", "drive"):  # horror: slow down rushed lines (pitch unchanged), never below 0.8x
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(raw)], capture_output=True, text=True).stdout)
        rate = dur / max(1, len(text.split()))
        if rate < 0.32:
            tempo = "rubberband=tempo=%.3f," % max(0.8, rate / 0.32)
    if hq.exists():  # studio AI voice: natural pitch, just cleaned up and evened out
        chain = trim + tempo + "highpass=f=60,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=4200:t=q:w=1.2:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-15:TP=-1.5"
    else:
        chain = trim + "highpass=f=70,equalizer=f=180:t=q:w=1:g=3,equalizer=f=3500:t=q:w=1:g=2,aecho=0.8:0.6:28:0.12,loudnorm=I=-16:TP=-1.5"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw), "-af", chain, "-ar", "48000", "-ac", "1", str(path)], check=True)
    raw.unlink()
    with wave.open(str(path)) as w:
        return w.getnframes() / w.getframerate()

t = LEAD; timeline = []; extras = []
for i, line in enumerate(lines):
    p = out / f"line_{i:02d}.wav"
    d = synth(line["text"], p)
    timeline.append({"beat": line["beat"], "text": line["text"], "start": round(t, 3), "end": round(t + d, 3), "file": p.name})
    t += d + GAP
    for e in SCRIPT.get("voices", []):  # lines spoken by a character, right after this narrator line
        if e["after"] != line["beat"]:
            continue
        pe = out / e["file"]
        de = synth(e["text"], pe, creepy=e.get("speaker", "it"))
        extras.append({"after": e["after"], "text": e["text"], "speaker": e.get("speaker", "it"), "start": round(t, 3), "end": round(t + de, 3), "file": pe.name})
        t += de + GAP
total = t + 1.6  # hold the last shot
json.dump({"lines": timeline, "extras": extras, "total": round(total, 3), "voice": "hq" if (HERE / "voice_hq").exists() else "piper" if PIPER.exists() else "espeak-mbrola"}, open(HERE / "timeline.json", "w"), indent=1)
print("voice:", "hq" if (HERE / "voice_hq").exists() else "espeak-mbrola", "total %.2fs" % total)
for l in timeline: print("%5.2f-%5.2f %s" % (l["start"], l["end"], l["text"]))
