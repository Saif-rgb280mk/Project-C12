"""Natural storyteller voices (open Pocket TTS model, reading in the style of a synthetic sample voice).
Makes several takes of every line, keeps the clearest, and writes voice/NN.wav + timing.json (word times).  Usage: python3 voice_natural.py MODELDIR EPISODE [first line]"""
import sys, json, re, difflib, numpy as np, soundfile as sf, os
from pathlib import Path
from scipy.signal import resample_poly
sys.path.insert(0, str(Path(__file__).resolve().parent)); os.chdir(sys.argv[1]); import gen, sherpa_onnx as s
ep = Path(sys.argv[2]); sc = json.loads((ep/'script.json').read_text()); t = gen.pocket(); D = 'sherpa-onnx-whisper-base.en/base.en-'
asr = s.OfflineRecognizer.from_whisper(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', tokens=D+'tokens.txt', num_threads=4)
REF = {'n': sc.get('ref', 'out/kok_am_michael.wav'), 'h': 'out/kok_hale.wav'}
norm = lambda x: re.sub(r'[^a-z ]', '', x.lower().replace('9', 'nine').replace('2nd', 'second')).split()
first = int(sys.argv[3]) if len(sys.argv) > 3 else 0
for i, (beat, who, text) in enumerate(sc['lines']):
    if i < first: continue
    best = None
    for k in range(6):
        a = t.generate(text, gen.cfg(REF[who], steps=6, extra={'seed': str(100*i+k), 'temperature': '0.7'})); x = np.array(a.samples, 'f4'); y = resample_poly(x, 2, 3); z = asr.create_stream(); z.accept_waveform(16000, y); asr.decode_stream(z); got = z.result.text
        sc_ = difflib.SequenceMatcher(None, norm(got), norm(text)).ratio()
        if best is None or sc_ > best[0]+.001: best = (sc_, x, a.sample_rate, got)
    e = np.where(np.abs(best[1]) > .012)[0]; x = best[1][max(0, e[0]-600):e[-1]+1800]; sf.write(ep/'voice'/f'{i:02d}.wav', x, best[2]); print(f'{i} {beat} {best[0]:.2f} {len(x)/best[2]:.2f}s | {best[3]}', flush=True)
