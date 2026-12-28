"""Hear each character line on its own in the finished mix.  python3 hear_lines.py ASRDIR EPISODE [who letters]"""
import sys, json, numpy as np, soundfile as sf, sherpa_onnx as s; from pathlib import Path; from scipy.signal import resample_poly
D, ep, who = Path(sys.argv[1]), Path(sys.argv[2]), (sys.argv[3] if len(sys.argv) > 3 else 'mwbtgsdfpc'); r = s.OfflineRecognizer.from_transducer(encoder=str(D/'encoder.int8.onnx'), decoder=str(D/'decoder.int8.onnx'), joiner=str(D/'joiner.int8.onnx'), tokens=str(D/'tokens.txt'), model_type='nemo_transducer', num_threads=2)
sc = json.loads((ep/'script.json').read_text()); x, sr = sf.read(ep/'mix.wav'); x = x.mean(1)
for i, l in enumerate(sc['lines']):
    if l[1] not in who: continue
    d = sf.info(ep/'voice'/f'{i:02d}.wav').duration; a = int((sc['starts'][i]-.05)*sr); y = resample_poly(x[a:a+int((d+.1)*sr)], 16000//100, sr//100); z = r.create_stream(); z.accept_waveform(16000, np.pad(y, 6000).astype('f4')); r.decode_stream(z); print(ep.name, l[1], round(sc['starts'][i], 2), '|', l[2], '=>', z.result.text)
