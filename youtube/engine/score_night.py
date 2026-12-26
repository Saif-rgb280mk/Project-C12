"""Night-horror soundtrack: sampled orchestra (FluidR3 GM soundfont, MIT) + CC0 recordings (Sonic Pi set) + designed wind, breath and bones.
Usage: python3 score_night.py EPISODE   (reads script.json "starts" and score.json; writes mix.wav)"""
import sys, json, subprocess, tempfile, numpy as np, soundfile as sf, mido
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly, resample
ep = Path(sys.argv[1]); sc = json.loads((ep/'script.json').read_text()); q = json.loads((ep/'score.json').read_text()); SR = 48000; T = q['end']; N = int(T*SR); rng = np.random.default_rng(7); SP = '/usr/share/sonic-pi/samples/'
def filt(x, f, kind, o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x, axis=0)
def bus(): return np.zeros((N+SR*6, 2), 'f4')
def put(b, x, t, g=1, pan=0):
    x = np.asarray(x, 'f4'); x = np.stack([x, x], 1) if x.ndim == 1 else x; i = int(t*SR); 
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(b)-i); b[i:i+n] += x[:n]*g*np.array([min(1, 1-pan), min(1, 1+pan)], 'f4')
def smp(name, rate=1, rev=False, dur=None):
    x, sr = sf.read(SP+name+'.flac', dtype='float32'); x = x if x.ndim > 1 else np.stack([x, x], 1); x = resample(x, int(len(x)*SR/sr/rate)); x = x[::-1] if rev else x; x = x[:int(dur*SR)] if dur else x; k = min(len(x)//4, 2400); x = x.copy(); x[-k:] *= np.linspace(1, 0, k)[:, None]; return x/np.abs(x).max()
def env(n, pts): t, v = zip(*pts); return np.interp(np.arange(n)/SR, t, v)[:, None]
def hall(sec, lp, seed): n = int(sec*SR); r = np.random.default_rng(seed).normal(size=(n, 2))*np.exp(-6.9*np.arange(n)/n)[:, None]; r = filt(filt(r, lp, 'low', 1), 140, 'high', 1); return r/np.sqrt((r**2).sum(0))
def wet(x, sec, lp, seed=1): h = hall(sec, lp, seed); return np.stack([fftconvolve(x[:, c], h[:, c])[:len(x)] for c in (0, 1)], 1)
# ---------- orchestra: notes are [program, start, length, midi note, velocity, pan 0-127]
def orch(notes, gain=.5):
    m = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); m.tracks.append(tr); ev = []; ch = {}
    for p, t, d, n, v, pan in notes:
        k = (p, pan)
        if k not in ch: c = len(ch); c += c >= 9; ch[k] = c; ev += [(0, mido.Message('program_change', channel=c, program=p)), (0, mido.Message('control_change', channel=c, control=10, value=pan))]
        ev += [(t+.01, mido.Message('note_on', channel=ch[k], note=n, velocity=v)), (t+d, mido.Message('note_off', channel=ch[k], note=n, velocity=0))]
    ev.sort(key=lambda e: e[0]); last = 0
    for t, msg in ev: k = int(round(t*960)); tr.append(msg.copy(time=k-last)); last = k
    d = tempfile.mkdtemp(); m.save(d+'/a.mid'); subprocess.run(['fluidsynth', '-ni', '-R', '0', '-C', '0', '-g', str(gain), '-r', str(SR), '-F', d+'/a.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', d+'/a.mid'], check=True, capture_output=True)
    x, _ = sf.read(d+'/a.wav', dtype='float32'); o = bus(); n = min(len(o), len(x)); o[:n] = x[:n]; return o
TREM, PIZZ, BASS, STR, CHOIR, PIANO, TIMP, HORN, TBN, VLN, CEL = 44, 45, 43, 48, 52, 0, 47, 60, 57, 40, 42
bt = 60/q['bpm']; notes = []; stop = q['stop']
prog = [38, 38, 39, 38, 36, 37, 38, 39]       # D D Eb D C C# D Eb: a creeping half-step bass
def bar_root(t): return prog[int(t/(bt*4)) % len(prog)]
BOX = [(0, 74), (1, 78), (1.5, 81), (3, 79), (4, 78), (4.5, 76), (6, 74), (7, 73), (8, 71), (9, 74), (9.5, 78), (11, 76), (12, 74), (13, 73), (14, 76)]      # an own lullaby in D; its last note (74) only ever comes in Part 4
def boxtune(a, b, step, v=92, notes_=None, slow=.0, full=False):
    t_ = a; out = []; tn = q['box'].get('tune'); ml = q['box'].get('mel')
    if ml:      # a melody of its own on one instrument: [beat, note, length]
        L_ = q['box'].get('len', 24); pg = q['box'].get('prog', 23)
        while t_ < b-.1:
            for k, nt, ln in ml:
                x = t_+k*step*(1+slow*(t_+k*step-a)/max(1, b-a))
                if x < b-.12: out += [(pg, x, min(ln*step*1.02, b-x), nt, v, 60)]+([(BASS, x, min(ln*step*2, b-x), 38 if int(k) % 12 else 33, int(v*.7), 64)] if int(k) % 6 == 0 else [])
            t_ += L_*step*(1+slow)
        return out
    if tn:      # a tune of its own: one piano note per step of the stairs, with a soft low fifth under every fourth one
        while t_ < b-.1:
            for k, nt in enumerate(tn):
                x = t_+k*step*(1+slow*(t_+k*step-a)/max(1, b-a))
                if x < b-.12: out += [(0, x, 1.8, nt, int(v*(.92 if k % 4 else 1)), 58)]+([(0, x, 2.6, 38 if k % 8 else 31+7*(k//8 % 2), int(v*.62), 44), (0, x+.01, 2.6, 45, int(v*.42), 50)] if k % 4 == 0 else [])
            t_ += (len(tn)+3)*step*(1+slow)
        return out
    T_ = BOX[:notes_]+([(16, 74)] if full else [])
    while t_ < b-.1:
        for k, nt in T_:
            x = t_+k*step*(1+slow*(t_+k*step-a)/max(1, b-a))
            if x < b-.12: out += [(10, x, 1.6, nt, v, 60), (10, x+.004, 1.6, nt+12, int(v*.35), 74)]+([(10, x, 2, {0: 50, 4: 50, 8: 47, 12: 45}[k], int(v*.6), 50)] if k in (0, 4, 8, 12) else [])
        t_ += 18*step*(1+slow)
    return out
t = 0; i = 0
if 'box' in q:
    bx = q['box']; notes += boxtune(.1, stop-.2, bx.get('step', .30), bx.get('v', 92), bx.get('n'), bx.get('slow', .15)); q['piano'] = []; q['tremolo'] = [x for x in q['tremolo'][1::2]]
    for x in q['choir']: x[3] = int(x[3]*.72)
    if q.get('back') and bx.get('after', 1): notes += boxtune(q['back'][0]+.3, min(q['back'][1]-.2, q.get('mute', 1e9)-.4), bx.get('step', .30)*1.25, int(bx.get('v', 92)*.8), None, .2, bx.get('full'))
while t < stop-.05 and 'box' not in q:      # the engine: a low spiccato pulse that never settles, thicker as it goes
    r = bar_root(t); quiet = any(a <= t < b for a, b in q['holds']); lvl = np.interp(t, [0, 8, 16, 28], [70, 78, 86, 104]); pat = [0, 0, 12, 0, 1, 0, 12, 6]; n = r+12+pat[i % 8]
    if not quiet:
        notes += [(CEL, t, bt*.30, n, int(lvl*(1 if i % 4 == 0 else .72)), 45), (PIZZ, t, bt*.4, n+12, int(lvl*.62*(1 if i % 2 == 0 else .6)), 82)]
        if i % 8 == 0: notes += [(BASS, t, bt*3.6, r, 100, 64), (TIMP, t, 1.5, r, int(lvl*.85), 64)]
        if t > 16 and i % 2: notes += [(CEL, t+bt/4, bt*.2, n, int(lvl*.55), 50)]
    t += bt/2; i += 1
for a, b, ns, v in q['choir']: notes += [(CHOIR, a, b-a, n, v, 40+20*k) for k, n in enumerate(ns)]
for a, b, ns, v in q['tremolo']: notes += [(TREM, a, b-a, n, v, 30+16*k) for k, n in enumerate(ns)]
for a, n, v in q['piano']: notes += [(PIANO, a, 3.2, n, v, 72), (PIANO, a+.02, 3.2, n+13, int(v*.55), 50)]     # a clashing note a hair late
music = orch(notes)
hit = orch([(p, q['scare'], 1.6, n, 127, pan) for p, ns, pan in ((STR, (50, 51, 56, 57, 62, 63, 68), 40), (TREM, (74, 75, 80, 81, 86, 87), 88), (TBN, (38, 39, 44, 45), 60), (HORN, (50, 51, 57), 76), (TIMP, (38, 39), 64)) for n in ns], .9)
# ---------- place and body sounds
fx = bus(); amb = bus(); n = N+SR*6
w = rng.normal(size=(n, 2)); tt = np.arange(n)/SR; sw = (.55+.3*np.sin(tt*.55)+.15*np.sin(tt*1.7+1))[:, None]
amb += (filt(w, [160, 620], 'band')*1.7*sw+filt(w, [900, 1500], 'band', 3)*.30*sw**3+filt(w, 90, 'low')*2.2).astype('f4')*.10
dr = smp('ambi_haunted_hum', .5); [put(amb, dr*env(len(dr), [(0, 0), (1.5, 1), (len(dr)/SR-1.5, 1), (len(dr)/SR, 0)]), k*(len(dr)/SR-1.5), .30) for k in range(5) if k*(len(dr)/SR-1.5) < T]
if q.get('back') and 'box' not in q:      # the shop itself: freezer hum, a buzzing tube, something settling far off
    hz = sum(np.sin(2*np.pi*60*h*tt+h)*a for h, a in ((1, .5), (2, 1), (3, .25), (4, .45), (6, .2))); bz = filt(np.sign(np.sin(2*np.pi*120*tt))*(.5+.5*(np.sin(2*np.pi*.37*tt)*np.sin(2*np.pi*7.3*tt) > .55)), [1800, 5200], 'band'); amb += np.stack([hz*.012+bz*.010, hz*.012+bz*.006], 1).astype('f4')
    [put(fx, smp('perc_impact1', .40, dur=1.6), t, .16, p) for t, p in ((4.3, -.6), (11.7, .7), (19.1, -.4)) if t < q['stop']]
for t in q['crow']: put(fx, smp('misc_crow', .82), t, .20, -.6)
def heart(t, g):
    for d, a in ((0, 1), (.21, .7)): m = int(.22*SR); x = np.arange(m)/SR; put(fx, np.sin(2*np.pi*(46*x+1.6*(1-np.exp(-x*32))))*np.exp(-x*17), t+d, g*a)
for a, b, per, g in q['heart']:
    t = a
    while t < b: heart(t, g); t += per
for t, g, p in q['tap']: put(fx, filt(smp('perc_snap2', 1.5+.3*rng.random()), 1200, 'high'), t, g, p); put(fx, smp('elec_wood', 1.8), t, g*.35, p)                # long nails on wood
for t, r, g in q['door']: put(fx, smp('perc_door', r), t, g)
for t, g in q['boom']:
    g = g*(.30 if 'box' in q else 1); bm = smp('misc_cineboom', .8, dur=3.2); put(fx, filt(bm, 1800, 'low')*np.exp(-np.arange(len(bm))/SR*1.1)[:, None], t, g); put(fx, smp('bd_boom', .55), t, g*.8)
for t, d, g in q['riser']: x = smp('ambi_dark_woosh', 1, True); x = resample(x, int(d*SR)); put(fx, x*np.linspace(0, 1, len(x))[:, None]**2, t, g); s = rng.normal(size=(len(x), 2)); put(fx, filt(s, [500, 3800], 'band')*np.linspace(0, 1, len(x))[:, None]**3*.22, t, g)
for t, g in q['crack']:
    for k in range(7): put(fx, filt(smp(['perc_snap', 'elec_wood', 'perc_impact2'][k % 3], .55+.7*rng.random(), dur=.25), 180, 'high'), t+k*.05*rng.uniform(.4, 2.6), g*rng.uniform(.4, 1), rng.uniform(-.5, .5))
def breath(t, d, g):
    m = int(d*SR); x = rng.normal(size=m); e = np.sin(np.linspace(0, np.pi, m))**1.4; y = sum(filt(x, [f*.82, f*1.2], 'band')*a for f, a in ((420, 1), (950, .6), (2300, .30))); rat = .65+.35*np.sign(np.sin(2*np.pi*np.cumsum(27+9*np.sin(np.arange(m)/SR*3))/SR)); put(fx, y*e*rat*1.6, t, g)
for t, d, g in q['breath']: breath(t, d, g)
for t, g in q['cry']:      # the thing's voice: a crow slowed until it sounds like a throat, plus a low growl
    for r, a in ((.24, 1), (.31, .7), (.155, .9)): x = smp('misc_crow', r); put(fx, np.tanh(x*3)*.6, t, g*a)
    put(fx, np.tanh(filt(smp('misc_crow', .5), 400, 'high')*4)*.4, t+.03, g*.6)
for t in q.get('beep', []):      # a shop scanner
    m = int(.13*SR); x = np.arange(m)/SR; y = np.tanh(2.2*np.sin(2*np.pi*2093*x))*.75+.25*np.sin(2*np.pi*4186*x); put(fx, y*np.minimum(1, np.minimum(x/.003, (.13-x)/.006)), t, .42)
for t in q.get('thud', []): put(fx, smp('perc_impact1', .55, dur=.9), t, .9); put(fx, smp('bd_boom', .8), t, .8); put(fx, filt(smp('elec_tick', .6), 900, 'high'), t, .5)      # a breaker going over
for t in q.get('print', []):
    for k in range(26): m = int(.028*SR); put(fx, filt(rng.normal(size=m), [1400, 5200], 'band')*np.hanning(m), t+k*.036, .20+.08*(k % 3 == 0), .15)
for t in q.get('paper', []):
    for k in range(16): m = int(rng.uniform(.006, .03)*SR); put(fx, filt(rng.normal(size=m+200), [900, 7000], 'band')[:m]*np.hanning(m), t+rng.uniform(0, .5), rng.uniform(.15, .55), rng.uniform(-.3, .3))
for t in q.get('click', []): put(fx, filt(smp('elec_tick', .8), 500, 'high'), t, .55); put(fx, smp('perc_snap2', .7, dur=.12), t+.012, .30)      # a relay, or the button
for t in q.get('engine', []):      # an old pickup pulling away
    m = int(2.6*SR); x = np.arange(m)/SR; f = 34+30*np.minimum(1, x/1.8)+3*np.sin(2*np.pi*.9*x); ph = 2*np.pi*np.cumsum(f)/SR; y = np.tanh(2.2*sum(np.sin(h*ph+h)/h**.8 for h in range(1, 9)))*np.sin(np.pi*np.clip(x/2.6, 0, 1)**.7)**.8; put(fx, filt(y, [60, 1600], 'band'), t, .30, -.2)
for t in q.get('creak', []):       # a ship leaning: stick and slip, very low
    m = int(1.9*SR); x = np.arange(m)/SR; k_ = np.cumsum(9+16*np.sin(np.pi*x/1.9)**2+5*np.sin(x*7))/SR; y = np.exp(-((k_ % 1)*9)); y = sum(filt(y-y.mean(), [f*.9, f*1.1], 'band')*a for f, a in ((95, 1.6), (210, 1), (430, .7), (880, .35)))*np.sin(np.pi*x/1.9); put(fx, y/np.abs(y).max(), t, .55, .3)
def own(name, rate=1, dur=None):      # CC0 recordings kept in engine/sfx
    x, sr = sf.read(Path(__file__).parent/'sfx'/name, dtype='float32'); x = x if x.ndim > 1 else np.stack([x, x], 1); x = resample(x, int(len(x)*SR/sr/rate)); x = x[:int(dur*SR)] if dur else x; k = min(len(x)//4, 2400); x = x.copy(); x[-k:] *= np.linspace(1, 0, k)[:, None]; return x/np.abs(x).max()
for i, t in enumerate(q.get('bark', [])): put(fx, own('bark.ogg', (1.12, 1.05, 1.18, 1.08)[i % 4]), t, .95)
for t in q.get('growl', []): put(fx, filt(own('growl.wav', .92), 70, 'high'), t, .75); put(fx, own('growl.wav', .70), t+.25, .45, .2)
for t in q.get('laugh', []): put(fx, own('laugh.wav', 2.45, .95), t, .34, .25)
for t in q.get('wail', []):      # a baby crying: a bright buzzing throat, two breaths
    for d0, dd, g0 in ((0, .85, 1), (1.0, .7, .8)):
        m = int(dd*SR); x = np.arange(m)/SR; f = 430+130*np.sin(np.pi*np.minimum(1, x/dd*1.15))**.7+9*np.sin(2*np.pi*7*x); ph = np.cumsum(f)/SR; y = 2*(ph % 1)-1; y = sum(filt(y, [c*.86, c*1.16], 'band')*a for c, a in ((1050, 1), (1700, .6), (3300, .5), (520, .5))); put(fx, y/np.abs(y).max()*np.sin(np.pi*np.minimum(1, x/dd))**.4, t+d0, .42*g0, .2)
for t in q.get('whistle', []):      # two short, one long
    for d0, dd, a, b in ((0, .16, 1750, 1900), (.26, .16, 1750, 1900), (.52, .55, 1600, 2250)):
        m = int(dd*SR); x = np.arange(m)/SR; f = a+(b-a)*(x/dd)**.8+12*np.sin(2*np.pi*6*x); y = np.sin(2*np.pi*np.cumsum(f)/SR)+.05*filt(rng.normal(size=m), [1500, 5000], 'band'); put(fx, y*np.sin(np.pi*x/dd)**.35, t+d0, .24, -.35)
for t in q.get('clip', []): put(fx, filt(smp('elec_ping', 1.5, dur=.35), 1500, 'high'), t, .28, .2); put(fx, smp('elec_tick', 1.6), t, .22, .2)      # the brass clip
for t in q.get('crackle', []):
    for _k in range(70): m = int(rng.uniform(.002, .009)*SR); put(fx, filt(rng.normal(size=m+200), [900, 7000], 'band')[:m]*np.hanning(m), t+rng.uniform(0, 2.6), rng.uniform(.1, .5), rng.uniform(-.5, .5))
for t in q.get('buzz', []): m = int(.8*SR); x = np.arange(m)/SR; y = filt(np.sign(np.sin(2*np.pi*120*x))*(.6+.4*(np.sin(2*np.pi*17*x) > -.2)), [300, 5200], 'band'); put(fx, y*np.interp(x, [0, .02, .5, .8], [0, 1, .5, 0]), t, .10, -.4)      # the streetlight at one
for t in q.get('handle', []): put(fx, own('lock.ogg', .72), t, .62); put(fx, smp('perc_door', 1.5, dur=.5), t+.05, .20)
for t in q.get('lock', []): put(fx, own('lock.ogg', 1.0), t, .75)
for t in q.get('keys', []): put(fx, own('keys.ogg', 1.0, 1.4), t, .22, .3)
for t in q.get('fall', []): put(fx, own('fall.ogg', 1.0, 1.3), t, .60)
for t in q.get('sigh', []):      # the breath of relief: the same recording recipe in Part 1 and in Part 4
    m = int(1.7*SR); x = np.arange(m)/SR; w_ = np.random.default_rng(11).normal(size=m); e = np.interp(x, [0, .18, .5, 1.7], [0, 1, .7, 0])**1.3; y = sum(filt(w_, [f*.80, f*1.22], 'band')*a for f, a in ((330, 1.3), (640, 1), (1500, .45), (2700, .20))); put(fx, y/np.abs(y).max()*e, t, .80); put(fx, filt(w_, [70, 160], 'band')*e*.8, t, .5)
for t in q.get('rattle', []):
    for k_ in range(13): put(fx, own('wood.ogg', .85+.3*rng.random(), .16), t+k_*.095+rng.uniform(0, .02), rng.uniform(.18, .42), rng.uniform(-.8, .8)); put(fx, filt(smp('elec_tick', .7), 500, 'high'), t+k_*.095+.03, .22, rng.uniform(-.8, .8))
for t in q.get('dig', []): m = int(.30*SR); put(fx, filt(rng.normal(size=m), [250, 2600], 'band')*np.exp(-np.arange(m)/SR*13)*np.minimum(1, np.arange(m)/SR/.02), t, .34, rng.uniform(-.3, .3)); put(fx, smp('bd_soft' if False else 'perc_impact1', .8, dur=.2), t, .12)
for t in q.get('knock', []): put(fx, own('wood.ogg', .55), t, .8); put(fx, smp('bd_boom', .62), t, .8)
def orch1(m_, pg=0, sec=2.6):      # one single piano note on its own
    d = tempfile.mkdtemp(); mf = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mf.tracks.append(tr); tr += [mido.Message('program_change', program=int(pg)), mido.Message('note_on', note=int(m_), velocity=112), mido.Message('note_off', note=int(m_), velocity=0, time=int(max(1.5, sec)*1000))]; mf.save(d+'/a.mid'); subprocess.run(['fluidsynth', '-ni', '-R', '0', '-C', '0', '-g', '.9', '-r', str(SR), '-F', d+'/a.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', d+'/a.mid'], check=True, capture_output=True); x, _ = sf.read(d+'/a.wav', dtype='float32'); return x[:int((sec if pg == 0 else sec+.8)*SR)]/np.abs(x).max()
for t in q.get('bell', []): put(fx, smp('perc_bell2' if False else 'perc_bell', 2.1, dur=3), t, .42, .15); put(fx, smp('elec_bell', 1.0, dur=2.5), t, .10)      # the seller's little brass bell: one ring for one sale
for t, m_, *o_ in q.get('notes', []): put(fx, orch1(m_, *o_), t, .50)
for t in q.get('drip', []): m = int(.16*SR); x = np.arange(m)/SR; put(fx, np.sin(2*np.pi*np.cumsum(620+1500*np.exp(-x*38)*(x > .012)+900*np.minimum(1, x/.10))/SR)*np.exp(-x*32)*np.minimum(1, x/.002), t, .55, .1)
for t in q.get('brush', []):
    for _k in range(5): m = int(.11*SR); put(fx, filt(rng.normal(size=m), [2200, 8000], 'band')*np.hanning(m), t+_k*.17, .11+.04*(_k % 2))
for t in q.get('roll', []):
    for _k in range(9): put(fx, own('wood.ogg', 1.25+.05*_k, .10), t+.17*_k*(1+.05*_k), .42*(.82**_k), -.2+.06*_k)
for t in q.get('salt', []):
    for _k in range(3): m = int(.13*SR); put(fx, filt(rng.normal(size=m), [2500, 9000], 'band')*np.hanning(m), t+_k*.19, .20)
for t in q.get('crickets', []):
    for _k in range(9): m = int(.24*SR); x = np.arange(m)/SR; put(fx, np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*31*x) > 0)*np.hanning(m), t+_k*.42, .035, (-.6, .5)[_k % 2])
if 'sing' in q:      # Mom sings the tune of the music box: a warm open vowel with breath and vibrato
    t = q['sing'][0]; seq = [(0, .55, 62), (.55, .30, 66), (.85, .75, 69), (1.60, .50, 67), (2.10, .9, 66)]; m = int(3.1*SR); x = np.arange(m)/SR; f = np.zeros(m); g = np.zeros(m)
    for a_, d_, n_ in seq: f[int(a_*SR):] = 440*2**((n_-69)/12); g[int(a_*SR):int((a_+d_)*SR)] = np.interp(np.arange(int((a_+d_)*SR)-int(a_*SR))/SR, [0, .07, d_-.05, d_], [.35, 1, .85, .45])
    ks = int(.05*SR); f = np.convolve(np.pad(f, (ks, ks), 'edge'), np.ones(ks)/ks, 'same')[ks:-ks]; f *= 1+.010*np.sin(2*np.pi*5.3*x)*np.clip(x*2, 0, 1); ph = np.cumsum(f)/SR; y = 2*(ph % 1)-1; y = sum(filt(filt(y, [c-w_, c+w_], 'band'), [c-w_, c+w_], 'band')*a_ for c, w_, a_ in ((620, 160, 1), (1080, 180, .55), (2700, 300, .16), (330, 120, .8)))+.02*filt(rng.normal(size=m), [1500, 6000], 'band'); y = y*np.convolve(g, np.ones(2000)/2000, 'same'); y = np.stack([y, y], 1)/np.abs(y).max(); sing_ = bus(); put(sing_, y, t, .25); sing_ = sing_+wet(sing_, 1.6, 5200, 9)*.45
else: sing_ = 0
for t in q.get('gulp', []):      # something as big as an island swallows
    m = int(2.2*SR); x = np.arange(m)/SR; f = 95*np.exp(-x*1.1)+26; y = np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.interp(x, [0, .12, .5, 2.2], [0, 1, .7, 0]); put(fx, filt(y, 900, 'low'), t, .42); w_ = rng.normal(size=m); g_ = np.interp(x, [0, .25, .45, .62, .9, 2.0, 2.2], [0, .5, 1, .1, .7, .1, 0]); put(fx, filt(w_, [180, 950], 'band')*g_*(1+.7*np.sin(2*np.pi*9*x)), t, .36)
for t in q.get('motor', []):      # a small boat engine that stops in the middle of a sound
    m = int(q.get('_mlen', 3.2)*SR); x = np.arange(m)/SR; y = np.exp(-((x*8.5) % 1)*7)*np.sin(2*np.pi*88*x)+.4*filt(rng.normal(size=m), [200, 900], 'band')*np.exp(-((x*8.5) % 1)*9); put(fx, y*np.interp(x, [0, 1.0, m/SR-.01, m/SR], [.2, 1, 1, 0]), t, .30, -.2)
for t in q.get('radio', []): m = int(5.6*SR); x = np.arange(m)/SR; y = filt(rng.normal(size=m), [900, 4200], 'band')*(.35+.65*(rng.random(m//600+1).repeat(600)[:m] > .82))+.25*np.sin(2*np.pi*(1500+260*np.sin(x*1.7))*x)*(rng.random(m//9000+1).repeat(9000)[:m] > .7); put(fx, y*np.interp(x, [0, .05, .5, 5.2, 5.6], [0, 1, .30, .28, 0]), t, .13)
for t in q.get('grind', []):      # iron that has not moved for two hundred years
    m = int(1.9*SR); x = np.arange(m)/SR; j_ = np.cumsum(rng.normal(size=m))/900; y = sum(np.sin(2*np.pi*f_*x*(1+.02*np.sin(5*x))+j_*(.5+k_*.3))/(1+k_*.5) for k_, f_ in enumerate((233, 377, 612, 921, 1480))); y = y*(.55+.45*np.sign(np.sin(2*np.pi*(17+9*x)*x)))*np.sin(np.pi*x/1.9)**.5; put(fx, filt(y, [180, 4200], 'band'), t, .20); put(fx, own('fall.ogg', .55), t+1.55, .6)
for t in q.get('clink', []):
    for _k in range(11): put(fx, filt(smp('elec_ping', rng.uniform(1.6, 2.6), dur=.12), 1800, 'high'), t+_k*.12+rng.uniform(0, .06), rng.uniform(.05, .16), rng.uniform(-.7, .7))
for t in q.get('splash', []): m = int(.9*SR); x = np.arange(m)/SR; put(fx, filt(rng.normal(size=m), [350, 3800], 'band')*np.interp(x, [0, .05, .25, .9], [0, 1, .35, 0]), t, .30, rng.uniform(-.3, .3))
for t in q.get('beat', []): m = int(1.1*SR); x = np.arange(m)/SR; y = np.tanh(2.2*np.sin(2*np.pi*np.cumsum(44+30*np.exp(-x*14))/SR))*np.exp(-x*3.4)*np.minimum(1, x/.01); put(fx, y, t, .8); put(fx, filt(y*np.sin(2*np.pi*150*x), 700, 'low'), t, .35)
if q.get('claps'):      # many pairs of hands: [start, seconds, claps a second, people, loudness, how much out of time, how dull]
    KN = []
    for k_ in range(14):
        m = int(.075*SR); x = np.arange(m)/SR; f_ = rng.uniform(950, 2100); e_ = np.exp(-x*rng.uniform(75, 130))+.7*np.exp(-np.maximum(0, x-.009)*110)*(x > .009)*.6; y = filt(rng.normal(size=m), [f_*.55, f_*1.9], 'band')*e_; KN.append(y/np.abs(y).max())
    cl = bus()
    for t0, d, rate, np_, g, loose, dull in q['claps']:
        tr = np.zeros((14, len(cl), 2), 'f4')
        for p_ in range(int(np_)):
            r_ = rate*rng.uniform(1-.16*loose, 1+.16*loose); tt_ = t0+rng.uniform(0, loose)/rate; pan_ = rng.uniform(-.85, .85) if np_ > 2 else 0; vol = rng.uniform(.25, 1) if np_ > 2 else 1; kk = rng.integers(14)
            while tt_ < t0+d: i_ = int(tt_*SR); a_ = vol*rng.uniform(.7, 1); tr[kk, i_, 0] += a_*(1-pan_)**.5; tr[kk, i_, 1] += a_*(1+pan_)**.5; tt_ += 1/r_*rng.uniform(1-.07*loose, 1+.07*loose)
        y = sum(np.stack([fftconvolve(tr[k_][:, c], KN[k_])[:len(cl)] for c in (0, 1)], 1) for k_ in range(14)); y = filt(y, 5200/(1+3*dull), 'low'); cl += (y/(np.sqrt((y**2).mean()*len(y)/(d*SR))+1e-9)*.10*g).astype('f4')
    amb[:len(cl)] += (cl+.35*wet(cl, .7, 3800, 4)).astype('f4')[:len(amb)]
for t0, d, rate, g, far in q.get('belfry', []):      # small bells, one or hundreds, near or under the ground
    b_ = bus(); tt_ = t0
    while tt_ < t0+d: put(b_, smp('perc_bell', rng.choice([1.5, 1.7, 1.9, 2.1, 2.4]), dur=1.6), tt_, rng.uniform(.3, 1), rng.uniform(-.8, .8)); tt_ += rng.exponential(1/rate) if rate > 1.5 else 1/rate
    b_ = filt(b_, 6500/(1+3*far), 'low'); n_ = min(len(b_), len(fx)); fx[:n_] += ((1-.5*min(1, far))*b_+.9*far*wet(b_, 2.2, 2600, 6))[:n_].astype('f4')*g
for t in q.get('shriek', []):      # an old woman screams with her whole body, a long way down
    m = int(1.5*SR); x = np.arange(m)/SR; f = np.interp(x, [0, .12, .55, 1.1, 1.5], [420, 760, 820, 690, 480])*(1+.022*np.sin(2*np.pi*6.5*x)); ph = 2*np.pi*np.cumsum(f)/SR; y = sum(np.sin(k_*ph+.3*k_)*a_ for k_, a_ in ((1, 1), (2, .8), (3, .75), (4, .5), (5, .32), (6, .2))); y = np.tanh(1.8*y*(1+.35*filt(rng.normal(size=m), 90, 'low')*6)); y = filt(y, [420, 4300], 'band')+.25*filt(rng.normal(size=m), [1500, 5000], 'band'); y *= np.interp(x, [0, .06, .9, 1.5], [0, 1, .75, 0]); z_ = bus(); put(z_, y/np.abs(y).max(), t, .55); n_ = min(len(z_), len(fx)); fx[:n_] += (z_+.9*wet(z_, 2.4, 3000, 9))[:n_].astype('f4')
for t in q.get('stones', []): [put(fx, own('wood.ogg', rng.uniform(1.0, 1.9), .12), t+_k*.11*rng.uniform(.6, 1.4), .34*.86**_k, rng.uniform(-.4, .4)) for _k in range(12)]
for t in q.get('fire', []):
    m = int(3.6*SR); x = np.arange(m)/SR; put(amb, filt(rng.normal(size=m), [90, 700], 'band')*np.interp(x, [0, .3, 3.2, 3.6], [0, 1, 1, 0])*(.6+.4*np.sin(x*7.3)*np.sin(x*3.1)), t, .035); [put(fx, filt(smp('elec_tick', rng.uniform(.7, 1.6)), 700, 'high'), t+rng.uniform(0, 3.4), rng.uniform(.05, .22), rng.uniform(-.4, .4)) for _ in range(16)]
for t in q.get('toll', []): put(fx, smp('perc_bell', .82, dur=4), t, .55); put(fx, smp('elec_bell', .5, dur=3.5), t, .20)
for t in q.get('sneeze', []):
    m = int(.42*SR); x = np.arange(m)/SR; y = filt(rng.normal(size=m), [1500, 6500], 'band')*np.interp(x, [0, .02, .10, .42], [0, 1, .55, 0]); v_ = np.sin(2*np.pi*np.cumsum(np.interp(x, [0, .42], [330, 150]))/SR); v_ = np.tanh(v_*3)*np.interp(x, [0, .03, .09, .30, .42], [0, 1, .7, .2, 0]); put(fx, y+.8*filt(v_, 1600, 'low'), t, .85); w_ = filt(rng.normal(size=int(.5*SR)), [700, 2600], 'band')*np.linspace(0, 1, int(.5*SR))**2; put(fx, w_, t-.52, .22)
for t in q.get('giant', []):      # two hands as large as the hill
    m = int(3.5*SR); x = np.arange(m)/SR; y = filt(rng.normal(size=m), 260, 'low')*np.exp(-x*2.2)*4+np.sin(2*np.pi*np.cumsum(62*np.exp(-x*2)+24)/SR)*np.exp(-x*1.5); put(fx, np.tanh(1.6*y)*np.minimum(1, x/.004), t, .9); put(fx, filt(rng.normal(size=int(.2*SR)), [300, 1500], 'band')*np.exp(-np.arange(int(.2*SR))/SR*28), t, .8)
for t in q.get('steps', []): [put(fx, filt(smp('perc_impact1', rng.uniform(.9, 1.5), dur=.18), 900, 'low'), t+rng.uniform(0, .45), rng.uniform(.06, .16), rng.uniform(-.8, .8)) for _ in range(26)]
if q.get('pulse'):      # the island asleep: one long low note, eleven times a minute; [seconds between, from, to, loudness, second value for a faster end]
    per, a_, b_, g_, *fast = q['pulse']; t = a_
    while t < min(b_, T):
        m = int(3.0*SR); x = np.arange(m)/SR; f = 73.4*(1-.05*x/3); ph = 2*np.pi*np.cumsum(f*np.ones(m))/SR; y = np.tanh(1.7*(np.sin(ph)+.55*np.sin(2*ph+.4)+.35*np.sin(3*ph)+.18*np.sin(5*ph))); y = y*np.interp(x, [0, .55, 1.5, 3.0], [0, 1, .75, 0]); put(fx, filt(y, 780, 'low'), t, g_); t += per+((fast[0]-per)*(t-a_)/max(1, b_-a_) if fast else 0)
if q.get('sea') or q.get('wind'):
    w3 = rng.normal(size=(n, 2)); sw_ = (.55+.45*np.sin(2*np.pi*tt/6.3+.6)**2)[:, None]; amb += (filt(w3, [140, 900], 'band')*sw_*.10+filt(w3, [1200, 5200], 'band')*sw_**3*.030).astype('f4')*q.get('sea', 0); amb += (filt(w3, [280, 1100], 'band')*(.5+.5*np.sin(tt*1.9))[:, None]*.12).astype('f4')*q.get('wind', 0)
if q.get('day'):      # a warm afternoon: a few birds
    for _k in range(int(T*.8)):
        t0_ = rng.uniform(0, T); f0_ = rng.uniform(2600, 4200)
        for j in range(rng.integers(2, 6)): m = int(rng.uniform(.05, .11)*SR); x = np.arange(m)/m; put(fx, np.sin(2*np.pi*np.cumsum(f0_*(1+.18*np.sin(np.pi*x*(1+j % 2))))/SR)*np.hanning(m), t0_+j*.13, .030, rng.uniform(-.9, .9))
if 'rain' in q:
    w2 = rng.normal(size=(n, 2)); w2 = (filt(w2, [900, 7500], 'band')*.050+filt(w2, [180, 700], 'band')*.055)*np.interp(tt, [q['rain'], q['rain']+1.0], [0, 1])[:, None]
    for _k in range(int((T-q['rain'])*26)): m = int(rng.uniform(.004, .012)*SR); put(w2, filt(rng.normal(size=m+200), [1500, 6000], 'band')[:m]*np.hanning(m), rng.uniform(q['rain'], T), rng.uniform(.04, .16), rng.uniform(-.8, .8))
    if q.get('dry'): cut_ = [t for (b, _w, _x), t in zip(sc['lines'], sc['starts']) if b == 'year'][0]; w2 *= np.interp(tt, [cut_-.5, cut_], [1, 0])[:, None]
    rain_ = w2.astype('f4')
else: rain_ = None
rms = lambda x, a, b: np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())
# ---------- voices: dry and close, tiny room, a cold tail behind the lady
vo = bus(); vr = bus()
for i, (b, who, _) in enumerate(sc['lines']):
    x, sr = sf.read(ep/'voice'/f'{i:02d}.wav', dtype='float32'); x = resample_poly(x, SR, sr); x = filt(x, 75, 'high'); x = x+.35*filt(x, 160, 'low')+.30*filt(x, 3500, 'high'); a = np.abs(x); k = int(.012*SR); lv = np.sqrt(fftconvolve(x*x, np.ones(k)/k, 'same').clip(1e-9)); x = x*np.minimum(1, (lv/.09)**-.55*1.0); x = x/np.sqrt((x[a > .02]**2).mean())*.13
    if who in 'mo': x = x+.6*filt(x, 1300, 'high'); x = x/np.sqrt((x[np.abs(x) > .02]**2).mean())*.215      # a monster has to be understood over everything
    if b == 'sub': k = int(.35*SR); lv = np.sqrt(fftconvolve(x*x, np.ones(k)/k, 'same').clip(1e-9)); x = x*np.clip(.15/lv, .5, 5)*np.clip(lv/.012, 0, 1)      # even level for the closing line
    put(vo, x, sc['starts'][i]); put(vr, x, sc['starts'][i], .45 if who == 'h' else .28)
    if who == 'h': y = x[::-1]; r = wet(np.stack([y, y], 1), 1.4, 3000)[::-1]; put(vr, r, sc['starts'][i], .16)       # reversed whisper swelling into her words
sp = np.sqrt(fftconvolve(vo[:, 0]**2, np.ones(9600)/9600, 'same').clip(0)); duck = 1-.60*np.clip(sp/.07, 0, 1)
dread = q.get('dread', 1.0); dr_ = bus()
def slide(a, b, f0, f1, g, pan, k=5, to=None):      # a cluster of strings sliding slowly out of tune
    m = int((b-a)*SR); tq = np.linspace(0, 1, m); y = np.zeros(m)
    for j in range(k): f = f0*2**(.055*j)*(f1/f0)**(tq**1.5)*(1+.004*np.sin(2*np.pi*(4.6+.5*j)*tq*(b-a)+j)); ph = 2*np.pi*np.cumsum(f)/SR; y += sum(np.sin(h*ph+j*h)/h**1.25 for h in range(1, 9))
    e_ = np.sin(np.pi*tq**1.3)**.8*(.75+.25*np.sign(np.sin(2*np.pi*11*tq*(b-a)))); put(dr_ if to is None else to, filt(y*e_, [180, 5200], 'band')/k, a, g, pan)
def metal(t0, d, g, f=170, pan=0):         # a bowed sheet of metal: partials that do not belong together
    m = int(d*SR); tq = np.arange(m)/SR; y = sum(np.sin(2*np.pi*f*r_*tq*(1+.003*np.sin(2*np.pi*.7*tq*(1+.2*k)))+k)*np.sin(np.pi*np.clip(tq/d, 0, 1)**(.6+.12*k))**2/(1+.35*k) for k, r_ in enumerate((1, 1.483, 2.137, 2.91, 4.07, 5.43, 7.19))); put(dr_, y/3, t0, g, pan)
def groan(t0, d, g, f=48):                  # something huge, far below
    m = int(d*SR); tq = np.arange(m)/SR; ph = 2*np.pi*np.cumsum(f*(1-.14*tq/d+.02*np.sin(2*np.pi*3.1*tq)))/SR; y = np.tanh(2.6*(np.sin(ph)+.6*np.sin(2.01*ph)+.35*np.sin(3.02*ph)))*np.sin(np.pi*tq/d)**1.2; put(dr_, filt(y, 420, 'low'), t0, g)
if q.get('back') and 'box' not in q:
    a_, b_ = q['back']; groan(a_, b_-a_, .34, 44); metal(a_+.6, max(.8, b_-a_-.8), .20, 157, .3); slide(a_+.3, b_-.05, 480, 900, .14, -.2)
k_ = 0; t_ = 0.0
while t_ < stop-1.2 and 'box' not in q:
    d_ = min(4.2, stop-t_); groan(t_, d_, .30, (49, 46, 52, 44)[k_ % 4]); metal(t_+.8, min(3.4, stop-t_-.8), .16, (170, 151, 190, 143)[k_ % 4], (-.4, .4)[k_ % 2])
    if k_ % 2: slide(t_+.4, t_+d_, 520+60*k_, 760+70*k_, .15, (.5, -.5)[k_//2 % 2])
    t_ += d_-.25; k_ += 1
if q['scare']-stop > .8: slide(stop, q['scare']-.12, 900, 2100, .06, 0, to=fx)       # one thin thread of sound in the silence before the scare
music = music+(dr_+wet(dr_, 3.0, 3400, 8)*.6)*dread*rms(music, 1, stop)/max(1e-6, rms(dr_, 1, stop))*.75*(0 if 'box' in q else 1)
cutm = np.ones(n); cutm[int(stop*SR):] = 0; cutm = np.convolve(cutm, np.ones(1200)/1200, 'same')
if q.get('back'): bk_ = np.interp(tt, [q['back'][0], q['back'][0]+1.2, q['back'][1]-.12, q['back'][1]-.05], [0, .85, 1, 0]); cutm = np.maximum(cutm, bk_)      # the story goes on after the scare, so the dread comes back under it
am = np.interp(tt, [p[0] for p in q['amb']], [p[1] for p in q['amb']])
music *= .138/rms(music, 1, stop); hit *= .42*q.get('hit', 1)/rms(hit, q['scare'], q['scare']+.6)
mu = (music+wet(music, 2.6, 3800, 2)*.55)*(duck*cutm)[:, None]; e = np.sqrt(fftconvolve((mu**2).mean(1), np.ones(24000)/24000, 'same').clip(1e-9)); mu *= np.minimum(1, (e/.115)**-.7)[:, None]; mu *= q.get('bed', 1.0); F = fx+wet(fx, 2.2, 4200, 3)*.45; F *= np.interp(tt, [q['scare']-.4, q['scare']-.1, q['scare']+1.2, q['scare']+1.6], [q.get('bed', 1.0)**.8, 1, 1, q.get('bed', 1.0)**.8])[:, None]; A = amb*(am*(.6+.4*duck))[:, None]
# roughness: screams and alarms flutter 30-150 times a second, which the brain's fear centre picks up (Arnal et al. 2015), so the scare does too
r0 = int((q['scare']-.03)*SR); r1 = min(n, r0+int(1.3*SR)); am_ = (1+.85*np.sign(np.sin(2*np.pi*np.cumsum(62+14*np.sin(np.arange(r1-r0)/SR*9))/SR)))[:, None]/1.4; am_ = filt(am_, 900, 'low', 1); F[r0:r1] *= am_; hit[r0:r1] *= (.45+.55*am_)
tail = np.ones(n)[:, None]
if 'card' in sc: tail = np.interp(tt, [sc['card']['from']+.05, sc['card']['from']+.40], [1, .16])[:, None]      # the scream gets out of the way of the closing line
if q.get('back'):      # the scream steps aside for the first line after it, which is always the one that matters
    nx = [t for t in sc['starts'] if t > q['scare']]
    if nx: tail = tail*np.interp(tt, [nx[0]-.45, nx[0]-.08, nx[0]+2.2, nx[0]+3.0], [1, .16, .16, 1])[:, None]
mix = vo+wet(vr, .9, 5200, 4)*.42+mu+F*tail*(.35+.65*duck)[:, None]*.62+A*.5+(0 if rain_ is None else rain_*(.45+.55*duck)[:, None])+(hit+wet(hit, 2.4, 5200, 5)*.35)*tail+sing_; mix = mix[:N]
if 'mute' in q:      # she has sold her hearing: everything sinks, then there is nothing at all
    m0 = q['mute']; w0 = m0-1.0; lo = filt(mix, 700, 'low'); k_m = np.interp(np.arange(N)/SR, [q.get('sing', [w0])[0]-2.6, q.get('sing', [w0])[0]-.3], [0, .55])[:, None]; song = sing_[:N] if not np.isscalar(sing_) else 0; mix = (mix-song)*(1-k_m)+filt(mix-song, 700, 'low')*k_m+song; mix *= np.interp(np.arange(N)/SR, [m0-.012, m0], [1, 0])[:, None]
mix[-int(.12*SR):] *= np.linspace(1, 0, int(.12*SR))[:, None]
def lufs(f): return float([l for l in subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr.splitlines() if l.strip().startswith('I:')][-1].split()[1])
G = 1.0        # plain volume + soft limiter only, so the silences stay silent
for _ in range(5):
    y = mix*G; k = .62; a = np.abs(y); C_ = q.get('ceil', .86); y = np.where(a > k, np.sign(y)*(k+(C_-k)*np.tanh((a-k)/(C_-k))), y); sf.write(ep/'mix.wav', y, SR); L = lufs(str(ep/'mix.wav')); G *= 10**((-14.2-L)/20)
print('loudness', L)
m, _ = sf.read(ep/'mix.wav'); g = lambda x: [round(20*np.log10(rms(x, a, a+1)+1e-6)) for a in range(int(T))]
print('mix  ', *g(m)); print('music', *g(mu)); print('fx   ', *g(F*.62)); print('voice', *g(vo))
