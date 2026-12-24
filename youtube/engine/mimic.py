"""Bend a borrowed voice: lower, slightly wrong, with an echo of itself.  Usage: python3 mimic.py EPISODE   (every line spoken by 'm', once)"""
import sys, json, numpy as np, soundfile as sf, parselmouth
from pathlib import Path; from parselmouth.praat import call
ep = Path(sys.argv[1]); done = ep/'voice'/'mimic.json'; D = json.loads(done.read_text()) if done.exists() else []
for i, l in enumerate(json.loads((ep/'script.json').read_text())['lines']):
    if l[1] != 'm' or i in D: continue
    f = ep/'voice'/f'{i:02d}.wav'; x, sr = sf.read(f); s = parselmouth.Sound(x, sr); m = call(s.to_pitch(), 'Get quantile', 0, 0, .5, 'Hertz')
    a = call(s, 'Change gender', 65, 400, .86, m*.80, .75, 1.14).values[0]; b = call(s, 'Change gender', 65, 400, .72, m*.52, .5, 1.14).values[0]; n = max(len(a), len(b))+int(.35*sr); y = np.zeros(n); y[:len(a)] += a; y[:len(b)] += .38*b
    for d, g in ((.031, .28), (.083, .16), (.171, .10), (.29, .05)): k = int(d*sr); y[k:k+len(a)] += g*a[:n-k]
    y[-int(.1*sr):] *= np.linspace(1, 0, int(.1*sr)); sf.write(f, y/abs(y).max()*.8, sr); D.append(i); print('bent', i, l[2])
done.write_text(json.dumps(D))
