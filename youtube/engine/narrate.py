"""Stand-in boy narrator: a stock Kokoro voice (am_puck), livelier and sped up.  python3 narrate.py MODELDIR EPISODE [only,lines]   Files already there are kept."""
import sys, json, re, os, difflib, numpy as np, soundfile as sf, parselmouth
from pathlib import Path; from scipy.signal import resample_poly; from parselmouth.praat import call
ep = Path(sys.argv[2]).resolve(); os.chdir(sys.argv[1]); import sherpa_onnx as s; from kokoro_onnx import Kokoro
k = Kokoro('../tts/k.onnx', '../tts/v.bin'); D = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'; R, PIT, RNG = 1.22, 142., 1.12; PACE = float(os.environ.get('PACE', 1.14))
asr = s.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', joiner=D+'joiner.int8.onnx', tokens=D+'tokens.txt', model_type='nemo_transducer', num_threads=3); N = lambda x: re.sub('[^a-z ]', '', x.lower()).split()
for i, (b, w, t) in enumerate(json.loads((ep/'script.json').read_text())['lines']):
    f = ep/'voice'/f'{i:02d}.wav'
    if w != 'n' or f.exists(): continue
    a, sr = k.create(t, voice='am_puck', speed=PACE/R, lang='en-us'); a = np.asarray(a, 'f8'); p = parselmouth.Sound(a, sr).to_pitch(.01, 65, 400).selected_array['frequency']
    y = call(parselmouth.Sound(a, sr), 'Change gender', 65, 400, 1.0, PIT/R, RNG, 1.0).values[0]; y = resample_poly(y, 100, int(round(100*R))); e = np.where(abs(y) > abs(y).max()*.02)[0]; y = y[max(0, e[0]-600):e[-1]+1500]; y = y/abs(y).max()*.8; y[:200] *= np.linspace(0, 1, 200); y[-600:] *= np.linspace(1, 0, 600); sf.write(f, y, sr)
    z = asr.create_stream(); z.accept_waveform(16000, np.pad(resample_poly(y, 16000, sr), 4000).astype('f4')); asr.decode_stream(z); q = parselmouth.Sound(y, sr).to_pitch(.01, 65, 400).selected_array['frequency']; q = q[q > 0]
    print(i, b, round(len(y)/sr, 2), 's pitch', round(np.median(q)), 'wpm', round(len(t.split())/(len(y)/sr)*60), 'clear %.2f' % difflib.SequenceMatcher(None, N(z.result.text), N(t)).ratio(), z.result.text, flush=True)
