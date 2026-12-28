"""Does the voice stay understandable over the music?  Transcribes the final mix.  Usage: python3 hear.py ASR_DIR EPISODE"""
import sys, json, re, difflib, soundfile as sf, sherpa_onnx as s
from scipy.signal import resample_poly
D = sys.argv[1]+'/'; sc = json.load(open(sys.argv[2]+'/script.json')); r = s.OfflineRecognizer.from_transducer(encoder=D+'encoder.int8.onnx', decoder=D+'decoder.int8.onnx', joiner=D+'joiner.int8.onnx', tokens=D+'tokens.txt', model_type='nemo_transducer', num_threads=2)
a, sr = sf.read(sys.argv[2]+'/mix.wav', dtype='float32'); z = r.create_stream(); z.accept_waveform(16000, resample_poly(a.mean(1), 1, 3)); r.decode_stream(z); n = lambda x: re.sub('[^a-z0-9 ]', '', x.lower().replace('nine', '9')).split(); w = n(' '.join(l[2] for l in sc['lines'])); m = difflib.SequenceMatcher(None, n(z.result.text), w); print(z.result.text, '\nwords understood', sum(b.size for b in m.get_matching_blocks()), 'of', len(w))
