"""Checkout-machine voice: the 'c' lines through a small speaker, once.  Usage: python3 machine.py EPISODE"""
import sys, json, numpy as np, soundfile as sf
from pathlib import Path; from scipy.signal import butter, sosfilt
ep = Path(sys.argv[1]); done = ep/'voice'/'machine.json'; D = json.loads(done.read_text()) if done.exists() else []
for i, l in enumerate(json.loads((ep/'script.json').read_text())['lines']):
    if l[1] != 'c' or i in D: continue
    f = ep/'voice'/f'{i:02d}.wav'; x, sr = sf.read(f); y = sosfilt(butter(2, [330, min(5200, sr*.45)], 'band', fs=sr, output='sos'), x); y = np.tanh(y/abs(y).max()*2.0); n = len(y); z = y.copy()
    for d, g in ((.011, .35), (.023, .20), (.061, .10)): k = int(d*sr); z[k:] += g*y[:n-k]
    sf.write(f, z/abs(z).max()*.8, sr); D.append(i); print('machine', i, l[2])
done.write_text(json.dumps(D))
