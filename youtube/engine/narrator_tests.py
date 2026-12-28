import sys,re,difflib,subprocess,numpy as np,soundfile as sf,parselmouth; from gen import *; from scipy.signal import resample_poly; from parselmouth.praat import call
sys.path[:0]=['../vm']; import meas
from speechmos import dnsmos; from kokoro_onnx import Kokoro; k=Kokoro('../tts/k.onnx','../tts/v.bin'); P='sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
r_=s.OfflineRecognizer.from_transducer(encoder=P+'encoder.int8.onnx',decoder=P+'decoder.int8.onnx',joiner=P+'joiner.int8.onnx',tokens=P+'tokens.txt',model_type='nemo_transducer',num_threads=3); N=lambda x: re.sub('[^a-z ]','',x.lower().replace('-',' ')).split()
L=["The old lady was in my room... and she was waving at it!","And it waved back, like it knew her!","Then she smiled at me, and said: that's my son."]
# voice, sped up by, extra melody, extra lift of the pitch
C=[('am_puck',1.28,1.25,1.10),('am_liam',1.28,1.35,1.18),('am_fenrir',1.22,1.2,1.12),('am_michael',1.30,1.45,1.06),('am_puck',1.36,1.35,1.22),('am_echo',1.32,1.4,1.20)]
for i,(v,r,rg,up) in enumerate(C,1):
    A=[]
    for t in L: a,sr=k.create(t,voice=v,speed=1.02/r,lang='en-us'); A+=[a,np.zeros(int(.14*sr),'f4')]
    a=np.concatenate(A).astype('f8'); m=meas.m(a,sr)[0]; b=call(parselmouth.Sound(a,sr),'Change gender',65,400,1.0,float(m)*up,rg,1.0).values[0]; b=resample_poly(b,100,int(round(100*r))); b=b/abs(b).max()*.85; sf.write(f'cand/n{i}.wav',b,sr); q=meas.m(b,sr); y=resample_poly(b,2,3).astype('f4'); z=r_.create_stream(); z.accept_waveform(16000,np.pad(y,4000)); r_.decode_stream(z)
    print(i,v,q[:4],'len %.1f wpm %d clear %.2f mos %.2f'%(len(b)/sr,sum(len(t.split()) for t in L)/(len(b)/sr)*60,difflib.SequenceMatcher(None,N(z.result.text),N(' '.join(L))).ratio(),dnsmos.run((np.pad(y,(0,max(0,144000-len(y))),mode='wrap')/abs(y).max()).astype('f4'),16000)['ovrl_mos']),flush=True)
