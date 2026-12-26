"""Story -> timing.  Usage: python3 layout.py SERIES_DIR PART draft|final
SERIES/story.py holds PARTS = {n: {...}}.  Every line is (beat, who, text, gap after, [(shot, offset s, source offset s), ...], {sound: [offsets]}).
draft writes script.json for the voices; final reads the voice lengths and writes starts, edit.json and score.json."""
import sys, json, runpy, random, subprocess, os, soundfile as sf
from pathlib import Path
S, n, mode = Path(sys.argv[1]), int(sys.argv[2]), sys.argv[3]; m = runpy.run_path(str(S/'story.py')); P = m['PARTS'][n]; ep = Path(f'{S}-part{n}'); ep.mkdir(exist_ok=True); L = P['lines']; sj = ep/'script.json'
sc = dict(title=P['title'], out=P['out'], cast=m['CAST'], low=P.get('low', []), high=P.get('high', []), **({'at': P['at']} if 'at' in P else {}), **({'tag': P['tag']} if 'tag' in P else {}), key=P.get('key', '').split(), say=[(l[5] if len(l) > 5 else {}).get('say', 1) for l in L], lines=[[l[0], l[1], l[2]] for l in L])
if mode == 'draft': sj.write_text(json.dumps(sc, indent=1, ensure_ascii=False)); sys.exit()
dur = [sf.info(ep/'voice'/f'{i:02d}.wav').duration for i in range(len(L))]; t = .05; st = []; shots = []; scare = None; fx = {k: [] for k in ('door', 'crack', 'breath', 'tap', 'riser', 'cry', 'crow', 'beep', 'thud', 'print', 'paper', 'click', 'creak', 'engine', 'bark', 'growl', 'whistle', 'laugh', 'wail', 'clip', 'crackle', 'buzz', 'handle', 'keys', 'lock', 'sigh', 'fall', 'rattle', 'dig', 'knock', 'bell', 'sing', 'salt', 'crickets', 'drip', 'brush', 'roll', 'gulp', 'motor', 'radio', 'grind', 'clink', 'splash', 'beat', 'toll', 'sneeze', 'giant', 'steps', 'shriek', 'stones', 'fire')}; ends = []; CLAPS = []; BELF = []; NOTES = []
for i, l in enumerate(L):
    if l[0] == 'sub': card = t; t += .25
    st.append(round(t, 2)); off = 0 if i else -.05
    for k in (l[4] if len(l) > 4 else []): sh, o, src = (list(k)+[0])[:3]; o = o*dur[i] if isinstance(o, str) is False and 0 < o < 1 else float(o); shots.append([round(max(0, t+o+off), 2), sh*10+src])
    for k, v in (l[5] if len(l) > 5 else {}).items():
        if k == 'say': continue
        if k == 'belfry': BELF.extend([[round(t+x[0], 3), round(x[1] if x[1] else dur[i]+L[i][3]-x[0], 3), *x[2:]] for x in v]); continue
        if k == 'claps': CLAPS.extend([[round(t+x[0], 3), round(x[1] if x[1] else dur[i]+L[i][3]-x[0], 3), *x[2:]] for x in v]); continue
        if k == 'notes': NOTES.extend([[round(t+(x[0] if x[0] >= 0 else dur[i]+x[0]+1), 3), *x[1:]] for x in v]); continue
        if k == 'scare': scare = round(t+v[0], 2); continue
        for o in v: fx[k].append(t+(o if o >= 0 or k == 'beep' else dur[i]+o+1))
    ends.append(t+dur[i]); t += dur[i]+l[3]
    if L[i+1:i+2] and L[i+1][0] == 'sub': scare = round(t, 2); shots.append([scare, P['scare']*10]); t += P.get('scarelen', 1.0)
CARD = 'card' in P
if not CARD: card = scare+1.0      # no end card: the story runs to the last frame
end = round(max(ends[-1]+.45, card+2.7) if CARD else ends[-1]+P.get('tail', .55), 2); sc['starts'] = st
if 'mute' in P:      # the sound is gone for good and the story goes on in captions: [(shot, seconds, words or None), ...]
    t = ends[-1]+P.get('tail', .55); mute0 = round(t, 2); sc['silent'] = []
    for sh, d_, tx in P['mute']:
        if sh is not None: shots.append([round(t, 2), sh*10])
        if tx: sc['silent'].append([tx, round(t+.10, 2), round(t+d_-.10, 2)])
        t += d_
    end = round(t, 2)
if CARD: sc['card'] = dict({'from': round(card, 2), 'press': 1.15}, **P['card'])
sj.write_text(json.dumps(sc, indent=1, ensure_ascii=False)); shots.sort(); shots[0][0] = 0
gaps = [round(b[0]-a[0], 2) for a, b in zip(shots, shots[1:]+[[card if CARD else end, 0]])]; (ep/'edit.json').write_text(json.dumps(dict(end=end, card=round(card, 2), shots=shots, **({'punch': sorted(round(x, 2) for x in [a[0] for a in shots[1:]]+fx['tap']+fx['crack'])} if P.get('punch') else {}))))
r = random.Random(n*7+len(S.name)); hush = P.get('hush', 1.5); stop = round(scare-hush, 2); q = dict(end=end, bpm=P.get('bpm', 112+4*n), stop=stop, scare=scare, dread=P.get('dread', 1.0), bed=P.get('bed', .68), ceil=P.get('ceil', .76)); q['holds'] = [[round(a[0]-.35, 2), round(a[0]+.05, 2)] for a in shots[3:-2:3]]
CH = [(50, 57, 62), (51, 56, 63), (50, 56, 62), (49, 55, 61), (50, 56, 63)]; TR = [(80, 81, 87), (74, 75, 81), (81, 82), (75, 76), (74, 75, 81, 82)]; q['choir'] = []; q['tremolo'] = []; b = [s for s in st if s < stop]+[stop]
for i, (x, y) in enumerate(zip(b, b[1:])): q['choir'].append([x, y, CH[i % 5], 64+3*i]); (i % 3 != 1) and q['tremolo'].append([x+(y-x)*.25, y, TR[i % 5], 58+4*i])
q['piano'] = [[s, r.choice((50, 56, 57, 62, 63)), 86] for s in b[:-1]]; q['heart'] = [[stop*.55, stop, .62, .4], [stop, scare-.15, .55, .55], [card+.3, end-.3, .6, .45]]
q['tap'] = [[round(x+d, 2), .5, p] for x in fx['tap'] for d, p in ((0, .4), (.12, .35), (.24, .3))]+([[card+1.13, .9, 0], [card+1.16, .6, 0]] if CARD else []); q['door'] = [[x, .7, .45] for x in fx['door']]; q['crow'] = fx['crow']; q.update({k: fx[k] for k in ('beep', 'thud', 'print', 'paper', 'click', 'creak', 'engine', 'bark', 'growl', 'whistle', 'laugh', 'wail', 'clip', 'crackle', 'buzz', 'handle', 'keys', 'lock', 'sigh', 'fall', 'rattle', 'dig', 'knock', 'bell', 'sing', 'salt', 'crickets', 'drip', 'brush', 'roll', 'gulp', 'motor', 'radio', 'grind', 'clink', 'splash', 'beat', 'toll', 'sneeze', 'giant', 'steps', 'shriek', 'stones', 'fire') if fx[k]})
if NOTES: q['notes'] = NOTES
if CLAPS: q['claps'] = CLAPS
if BELF: q['belfry'] = BELF
q.update({k: P[k] for k in ('hit', 'rain', 'dry', 'box', 'day', 'sea', 'pulse', 'wind') if k in P}); q.update({'mute': mute0} if 'mute' in P else {}); q['boom'] = [[0, .55]]+[[a[0], .42 if g > 1 else .25] for a, g in zip(shots[1:-1], gaps[1:])]+[[scare, 1.1]]
q['riser'] = [[.05, 1.2, .2]]+[[x, 1.6, .5] for x in fx['riser']]+[[scare-min(hush+.3, 1.85), min(hush+.3, 1.85)-.02, .8]]; q['crack'] = [[x, .5] for x in fx['crack']]; q['breath'] = [[x, 1.2, .45] for x in fx['breath']]+[[stop+.05, max(.8, hush-.2), .4]]; q['cry'] = ([[scare-.02, P.get('scream', .8)]] if P.get('scream', 1) else [])+[[x, .3] for x in fx['cry']]
q['amb'] = [[0, 1], [max(.1, stop-.1), .9], [stop+.1, .3], [scare-.1, .26], [scare+.1, .8], [end, .8]]; q = json.loads(json.dumps(q), parse_float=lambda x: round(float(x), 3)); q['back'] = [] if CARD else [round(scare+1.3, 2), end]; (ep/'score.json').write_text(json.dumps(q)); print(ep, 'end', end, 'scare', scare, 'card', round(card, 2), 'shot lengths', gaps)
