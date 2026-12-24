"""Cast voices: 6 takes of every line, keep the clearest and liveliest, tighten the pauses.  Usage: python3 voice_cast.py MODELDIR EPISODE [takes]
"who" in script.json picks engine/voices/WHO.wav (own designed, synthetic voices) as the speaking style."""
import sys, json, re, difflib, os, numpy as np, soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
HERE = Path(__file__).resolve().parent; ep = Path(sys.argv[2]).resolve(); os.chdir(sys.argv[1]); sys.path.insert(0, '.'); import gen, sherpa_onnx as s, parselmouth
sys.path.insert(1, str(HERE)); import tone
from speechmos import dnsmos
sc = json.loads((ep/'script.json').read_text()); takes = int(sys.argv[3]) if len(sys.argv) > 3 else 6; (ep/'voice').mkdir(exist_ok=True); t = gen.pocket(); D = 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
asr = s.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', joiner=D+'joiner.int8.onnx', tokens=D+'tokens.txt', model_type='nemo_transducer', num_threads=2)
norm = lambda x: re.sub(r"[^a-z ]", '', x.lower().replace('-', ' ')).split()
def tidy(x, sr, gap=.26):       # cut silence at the ends and squeeze long pauses
    h = int(.01*sr); e = np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0, len(x)-h, h)]); on = e > max(.006, e.max()*.03); k = np.where(on)[0]; keep = np.zeros(len(e), bool); keep[max(0, k[0]-2):k[-1]+6] = True; i = k[0]
    while i < k[-1]:
        if not on[i]:
            j = i
            while not on[j]: j += 1
            if (j-i)*.01 > gap: m = int(gap*50); keep[i+m:j-m] = False
            i = j
        else: i += 1
    segs = np.flatnonzero(np.diff(np.r_[0, keep.astype(int), 0])).reshape(-1, 2); out = np.zeros(0, 'f4'); f = int(.004*sr)
    for a, b in segs:
        y = x[a*h:b*h].copy(); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f); out = np.r_[out, y]
    return out
def hear(x, sr):
    z = asr.create_stream(); z.accept_waveform(16000, resample_poly(np.r_[np.zeros(sr//4, 'f4'), x, np.zeros(sr//4, 'f4')], 16000, sr)); asr.decode_stream(z); return z.result
def lead(x, sr):      # the model swallows a weak first word, so it says "So," first, and that is cut off here at the quietest point before the real first word
    R = hear(x, sr); st = [t-.25 for tk, t in zip(R.tokens, R.timestamps) if tk.startswith(' ') or t == R.timestamps[0]]
    if len(st) < 2 or not R.text.lower().startswith('so'): return None
    h = int(.01*sr); a, b = int((st[0]+.10)*100), int((st[1]+.05)*100); e = [np.sqrt((x[i*h:i*h+h]**2).mean()) for i in range(a, max(a+2, b))]; m = min(e); k = max(i for i, v in enumerate(e) if v <= m*1.5+1e-4); return x[(a+k)*h:]
tot = 0
for i, (beat, who, text) in enumerate(sc['lines']):
    best = None
    if 'ONLY' in os.environ and i != int(os.environ['ONLY']): continue
    if 'ONLY' not in os.environ and (ep/'voice'/f'{i:02d}.wav').exists(): continue      # resumes; delete a file to redo it
    pre = False; good = 0
    for k in range(takes*2):
        if good >= max(1, takes//2) or (k >= takes and best): break
        a = t.generate(('So, '+(text if text.startswith(('I ', "I'")) else text[0].lower()+text[1:])) if pre else text, gen.cfg(str(HERE/'voices'/f'{sc.get("cast", {}).get(who, who)}.wav'), steps=6, extra={'seed': str(100*i+k+int(os.environ.get('SEED', 0))), 'temperature': '0.8'})); sr = a.sample_rate; x = np.array(a.samples, 'f4'); x = lead(x, sr) if pre else x
        if x is None or len(x) < sr*.2 or np.abs(x).max() < .05: continue
        x = tidy(x, sr); y = resample_poly(x, 16000, sr); got = hear(x, sr).text
        cl = difflib.SequenceMatcher(None, norm(got), norm(text)).ratio(); good += cl > .99; pre = pre or norm(got)[:1] != norm(text)[:1]; p = parselmouth.Sound(x.astype('f8'), sr).to_pitch(time_step=.01, pitch_floor=70, pitch_ceiling=450).selected_array['frequency']; p = p[p > 0]; st = 12*np.log2(p/np.median(p)); st = st[abs(st) < 14]; rg = np.percentile(st, 95)-np.percentile(st, 5)
        mos = dnsmos.run((np.pad(y, (0, max(0, 144000-len(y))), mode='wrap')/max(1, abs(y).max())).astype('f4'), 16000)['ovrl_mos']; score = -8*max(0, len(x)/sr-float(os.environ.get('MAXLEN', 99)))+10*cl+mos+.05*min(rg, 15)-.4*abs(np.log2(len(x)/sr/(len(text.split())/3.8+.15)))
        if best is None or score > best[0]: best = (score, x, sr, got, cl, mos, rg)
    _, x, sr, got, cl, mos, rg = best; x = tone.tune(x, sr, sc.get('cast', {}).get(who, who)); sf.write(ep/'voice'/f'{i:02d}.wav', x, sr); tot += len(x)/sr; print(f'{i} {beat:7s} {who} {len(x)/sr:.2f}s clear {cl:.2f} mos {mos:.2f} range {rg:.0f} | {got}', flush=True)
print('total', round(tot, 1))
