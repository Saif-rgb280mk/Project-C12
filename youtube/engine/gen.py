import sherpa_onnx as s, soundfile as sf, numpy as np, sys, time
P='sherpa-onnx-pocket-tts-2026-01-26/'; Q='sherpa-onnx-supertonic-tts-int8-2026-03-06/'
def pocket(): return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(pocket=s.OfflineTtsPocketModelConfig(lm_flow=P+'lm_flow.onnx',lm_main=P+'lm_main.onnx',encoder=P+'encoder.onnx',decoder=P+'decoder.onnx',text_conditioner=P+'text_conditioner.onnx',vocab_json=P+'vocab.json',token_scores_json=P+'token_scores.json'),num_threads=3)))
def sup(): return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(duration_predictor=Q+'duration_predictor.int8.onnx',text_encoder=Q+'text_encoder.int8.onnx',vector_estimator=Q+'vector_estimator.int8.onnx',vocoder=Q+'vocoder.int8.onnx',tts_json=Q+'tts.json',unicode_indexer=Q+'unicode_indexer.bin',voice_style=Q+'voice.bin'),num_threads=3)))
def cfg(ref=None,sid=0,speed=1.0,steps=8,extra=None):
    g=s.GenerationConfig(); g.sid=sid; g.speed=speed; g.num_steps=steps
    if ref:
        a,sr=sf.read(ref,dtype='float32'); a=a.mean(1) if a.ndim>1 else a; g.reference_audio=a; g.reference_sample_rate=sr
    if extra: g.extra=extra
    return g
if __name__=='__main__':
    T="Every night at nine, my whole street goes outside, and waves at an empty house. If the hand in that window waves at you... you have to wave back."
    t=pocket()
    refs={'channel':'/home/user/project-c12/youtube/engine/ref_voice.wav'}
    from kokoro_onnx import Kokoro
    k=Kokoro('../tts/k.onnx','../tts/v.bin')
    for v in ('am_michael','am_fenrir','am_onyx','am_eric'):
        a,sr=k.create("I have lived here my whole life, and nobody ever told me about it. I was just walking home when I heard the sound behind me. It was quiet at first.",voice=v,speed=.95,lang='en-us'); sf.write(f'out/kok_{v}.wav',a,sr); refs[v]=f'out/kok_{v}.wav'
    for n,r in refs.items():
        t0=time.time(); a=t.generate(T,cfg(r,steps=6)); sf.write(f'out/pocket_{n}.wav',a.samples,a.sample_rate); print(n,len(a.samples)/a.sample_rate,round(time.time()-t0,1),flush=True)
    t=sup()
    for i in range(10):
        a=t.generate(T,cfg(sid=i,speed=1.0,steps=10,extra={'lang':'en'})); sf.write(f'out/sup_{i}.wav',a.samples,a.sample_rate)
