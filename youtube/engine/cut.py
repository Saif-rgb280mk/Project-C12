"""Cut one narration recording into the narrator's lines.  Usage: python3 cut.py AUDIO.wav EPISODE t0,t1,...  (rough start of every narrator piece plus the end; a piece marked x is dropped)"""
import sys, json, numpy as np, soundfile as sf
from pathlib import Path
x, sr = sf.read(sys.argv[1], dtype='float32'); ep = Path(sys.argv[2]); T = sys.argv[3].split(','); L = json.loads((ep/'script.json').read_text())['lines']; n = [i for i, l in enumerate(L) if l[1] == 'n']; (ep/'voice').mkdir(exist_ok=True); h = sr//200
e = np.array([np.sqrt((x[i:i+2*h]**2).mean()) for i in range(0, len(x)-2*h, h)]); print('noise floor dB', round(20*np.log10(np.percentile(e, 2)+1e-9), 1), 'speech dB', round(20*np.log10(np.percentile(e, 80)), 1))
def quiet(t): a, b = int((t-.34)*200), int((t+.06)*200); a = max(0, a); return a+int(np.argmin(e[a:b]))      # the quietest point just before a word starts
C = [quiet(float(t.strip('x'))) for t in T]; k = 0
for t, a, b in zip(T, C, C[1:]):
    if t.endswith('x'): continue
    y = x[a*h:b*h].copy(); q = np.array([np.sqrt((y[i:i+h]**2).mean()) for i in range(0, len(y)-h, h)]); on = np.where(q > q.max()*.035)[0]; y = y[max(0, on[0]-6)*h:(on[-1]+12)*h]; f = int(.008*sr); y[:f] *= np.linspace(0, 1, f); y[-3*f:] *= np.linspace(1, 0, 3*f); sf.write(ep/'voice'/f'{n[k]:02d}.wav', y, sr); print(n[k], L[n[k]][2][:40], round(len(y)/sr, 2)); k += 1
assert k == len(n), (k, len(n))
