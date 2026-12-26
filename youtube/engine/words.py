"""Exact word times for the captions.  Usage: python3 words.py ASR_MODEL_DIR EPISODE  (needs "starts" in script.json)"""
import sys, json, difflib, re, soundfile as sf, sherpa_onnx as s
from pathlib import Path
from scipy.signal import resample_poly
D = sys.argv[1]+'/'; ep = Path(sys.argv[2]); sc = json.loads((ep/'script.json').read_text())
r = s.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', joiner=D+'joiner.int8.onnx', tokens=D+'tokens.txt', model_type='nemo_transducer', num_threads=2)
out = []; n = lambda w: re.sub(r'[^a-z0-9]', '', w.lower()).replace('9', 'nine').replace('12', 'twelve').replace('13', 'thirteen').replace('14', 'fourteen').replace('15', 'fifteen')
for i, (b, who, text) in enumerate(sc['lines']):
    a, sr = sf.read(ep/'voice'/f'{i:02d}.wav', dtype='float32'); z = r.create_stream(); z.accept_waveform(16000, resample_poly(a, 160, sr//100)); r.decode_stream(z); R = z.result; ws = []
    for tk, t in zip(R.tokens, R.timestamps):
        if tk.startswith(' ') or not ws or (tk.strip().isdigit() and ws[-1][0].isdigit() and len(ws[-1][0]) >= 2): ws.append([tk.strip(), t])
        else: ws[-1][0] += tk
    ws = [w for w in ws if n(w[0])]; mine = text.split(); m = difflib.SequenceMatcher(None, [n(w[0]) for w in ws], [n(w) for w in mine]); at = {}
    for x in m.get_matching_blocks():
        for k in range(x.size): at[x.b+k] = ws[x.a+k][1]
    d = len(a)/sr; print(f'{b}: matched {len(at)}/{len(mine)} "{R.text}"'); at.setdefault(0, 0)
    ks = sorted(at); T = [at[j] if j in at else at[max(k for k in ks if k < j)]+.18*(j-max(k for k in ks if k < j)) for j in range(len(mine))]
    for j, w in enumerate(mine): t0 = sc['starts'][i]+T[j]; out.append([re.sub(r'[.,?]', '', w), round(t0, 3), round(min(sc['starts'][i]+(T[j+1] if j+1 < len(T) else d), t0+.9), 3), who])
(ep/'words.json').write_text(json.dumps(out)); print(len(out), 'words')
