"""Brings the main narrator closer to the sound the channel wants: a touch higher and quicker, less boom, more body in the middle.  Plain resampling, so nothing sounds processed.
Usage: python3 tone.py EPISODE   tunes files recorded before voice_cast.py did this itself (once; leaves a marker)."""
import sys, json, numpy as np, soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly, lfilter
def bell(x, sr, f, g, q): A = 10**(g/40); w = 2*np.pi*f/sr; a = np.sin(w)/2/q; c = np.cos(w); return lfilter([(1+a*A)/(1+a/A), -2*c/(1+a/A), (1-a*A)/(1+a/A)], [1, -2*c/(1+a/A), (1-a/A)/(1+a/A)], x)
def tune(x, sr, who):
    if who != 'boy': return x
    y = resample_poly(x.astype('f8'), 29, 31)
    for f, g, q in ((250, -3, 1), (420, -2, 1.3), (760, 3.5, 1), (3200, -1.5, 1)): y = bell(y, sr, f, g, q)
    return (y*np.sqrt((x**2).mean()/max(1e-12, (y**2).mean()))).clip(-.99, .99).astype('f4')
if __name__ == '__main__':
    ep = Path(sys.argv[1]); s = json.loads((ep/'script.json').read_text()); m = ep/'voice'/'.tuned'
    if not m.exists():
        for i, l in enumerate(s['lines']):
            p = ep/'voice'/f'{i:02d}.wav'
            if p.exists(): x, sr = sf.read(p, dtype='float32'); sf.write(p, tune(x, sr, s.get('cast', {}).get(l[1], l[1])), sr)
        m.write_text('1')
