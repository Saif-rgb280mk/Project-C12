"""Every voice of an episode, from stock Kokoro voices (Apache 2.0) that are left natural.  python3 cast.py MODELDIR EPISODE [keep]
n narrator, m monster, c machine on a small speaker, b/p/... see WHO.  Files are rewritten unless "keep" is given."""
import sys, json, re, os, difflib, numpy as np, soundfile as sf, parselmouth
from pathlib import Path; from scipy.signal import resample_poly, butter, sosfilt, fftconvolve; from parselmouth.praat import call
DEEP = (('am_onyx', .4), ('bm_lewis', .2), ('am_liam', .4))      # Sam telling it: deep and controlled, but still moving
WHO = dict(e=(DEEP, 1.0, 'echo'), u=(DEEP, .80, ''), v=('bf_emma', .86, None), h=('bm_daniel', .86, 'old'), k=((('bm_george', .6), ('am_onyx', .4)), .80, 'old'), y=('am_michael', .92, ''), r=('af_sarah', .92, ''), a=('bf_isabella', .84, 'old'), n=(DEEP, 1.0, ''), o=(DEEP, .86, 'old'), c=('af_heart', 1.0, 'speaker'), w=('af_bella', 1.0, ''), b=('am_michael', 1.10, 'phone'), m=(DEEP, .84, 'monster'), f=('af_bella', .92, 'fake'), t=('bf_emma', 1.0, ''), q=('af_bella', 1.0, 'phone'), g=('af_sky', 1.05, ''), s=('af_sky', 1.05, ''), d=('am_fenrir', .92, 'fake'), p=('af_sarah', 1.02, 'phone'))
def band(x, sr, a, b): return sosfilt(butter(2, [a, b], 'band', fs=sr, output='sos'), x)
def fx(y, sr, kind):
    if kind in ('speaker', 'phone'): z = band(y, sr, 260 if kind == 'speaker' else 330, 6000 if kind == 'speaker' else 3600); z = np.tanh(z/abs(z).max()*1.5); return .85*z+.15*y/abs(y).max()
    if not kind: return y
    if kind == 'echo': z = np.r_[y, np.zeros(int(.9*sr))]; o = z.copy(); [np.add(o[int(d*sr):], g*band(z, sr, 250, 3400)[:len(z)-int(d*sr)], out=o[int(d*sr):]) for d, g in ((.21, .34), (.43, .22), (.68, .12))]; return o      # a voice that runs along the cliffs
    s = parselmouth.Sound(y, sr); m = call(s.to_pitch(.01, 60, 400), 'Get quantile', 0, 0, .5, 'Hertz')
    if kind == 'fake': a = call(s, 'Change gender', 60, 400, .96, m*.93, .75, 1.05).values[0]; b = call(s, 'Change gender', 60, 400, .76, m*.5, .6, 1.05).values[0]; n = min(len(a), len(b)); return a[:n]+.22*b[:n]
    if kind == 'old': a = call(s, 'Change gender', 60, 400, .95, m*.90, .9, 1.04).values[0]; e = np.convolve(abs(a), np.ones(400)/400, 'same'); r = band(np.random.default_rng(5).normal(size=len(a)), sr, 1200, 6000); return a/abs(a).max()+.35*r/abs(r).max()*e/e.max()
    a = call(s, 'Change gender', 60, 400, .80, max(62, m*.70), .9, 1.0).values[0]; b = call(s, 'Change gender', 60, 400, .64, 46, .4, 1.0).values[0]; n = min(len(a), len(b)); a, b = a[:n]/abs(a).max(), b[:n]/abs(b).max()
    e = np.convolve(abs(a), np.ones(400)/400, 'same'); r = np.random.default_rng(3); air = band(r.normal(size=n), sr, 1500, 6500); air = air/abs(air).max()*e*1.1; rough = 1+.28*np.sin(2*np.pi*38*np.arange(n)/sr)      # a wet, breathing growl under words that stay clear
    y = np.r_[(a*rough+.38*b+air), np.zeros(int(.5*sr))]; k = int(.5*sr); ir = r.normal(size=k)*np.exp(-np.arange(k)/sr*9); ir /= np.sqrt((ir**2).sum()); w = fftconvolve(y, ir)[:len(y)]; return y+.20*w
if __name__ == '__main__':
    ep = Path(sys.argv[2]).resolve(); keep = 'keep' in sys.argv; (ep/'voice').mkdir(exist_ok=True); os.chdir(sys.argv[1]); import sherpa_onnx as so; from kokoro_onnx import Kokoro
    K = Kokoro('../tts/k.onnx', '../tts/v.bin'); D = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'; asr = so.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', joiner=D+'joiner.int8.onnx', tokens=D+'tokens.txt', model_type='nemo_transducer', num_threads=2); N = lambda x: re.sub('[^a-z ]', '', x.lower()).split()
    SC = json.loads((ep/'script.json').read_text()); SAY = SC.get('say', [1]*99)
    for i, l in enumerate(SC['lines']):
        f = ep/'voice'/f'{i:02d}.wav'; b, w, t = l[:3]; v, sp, kind = WHO[w]
        if keep and f.exists(): continue
        v = v if isinstance(v, str) else sum(g*K.get_voice_style(x) for x, g in v); a, sr = K.create(t, voice=v, speed=sp*SAY[i], lang='en-us'); y = np.asarray(a, 'f8'); e = np.where(abs(y) > abs(y).max()*.02)[0]; y = y[max(0, e[0]-500):e[-1]+1500]; y = fx(y, sr, kind); y = y/abs(y).max()*.8; y[:120] *= np.linspace(0, 1, 120); y[-600:] *= np.linspace(1, 0, 600); sf.write(f, y, sr)
        z = asr.create_stream(); z.accept_waveform(16000, np.pad(resample_poly(y, 2, 3), 4000).astype('f4')); asr.decode_stream(z); print(f'{i:2d} {b:8s} {w} {len(y)/sr:.2f}s clear {difflib.SequenceMatcher(None, N(z.result.text), N(t)).ratio():.2f} | {z.result.text}', flush=True)
