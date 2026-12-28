"""Turns every story file in this folder into production files, one folder per series.  python3 build.py
A scene is (extra seconds, place, who, lines, picture, camera, sound, cut[, text added in the edit]).  Lines are "X: words", X is a key of cast, N the narrator, *words* are highlighted."""
import re, importlib, json, sys
from pathlib import Path
H = Path(__file__).parent; OUT = H.parent; sys.path.insert(0, str(H))
ORDER = ['redlight', 'goodboy', 'locks', 'yardsale', 'stairs', 'lamp', 'clapping', 'echo']
SC = ['Originality', 'Opening hook', 'Story clarity', 'Suspense', 'Visual potential', 'Continuity', 'Ending payoff', 'Rewatch potential']
NEG = 'No written words, letters, logos or watermarks anywhere in the picture. Correct hands and faces, same clothes and hair as described, natural weight and speed of movement, no morphing, no extra people.'
RATE = 2.75
ts = lambda s: f'{int(s//60)}:{s%60:04.1f}'
def phrases(text):
    """cut a line into caption phrases: 2 to 5 words, never one word left alone in a sentence"""
    out = []
    for sen in re.findall(r'[^.?!]+[.?!]+["\']?|[^.?!]+$', text):
        w = sen.split()
        if not w: continue
        cur = []
        for i, x in enumerate(w):
            cur.append(x); left = len(w)-i-1; n = len(' '.join(cur).replace('*', ''))
            if left == 0 or ((n >= 17 or len(cur) >= 5 or (x[-1] == ',' and len(cur) > 1)) and left > 1): out.append(' '.join(cur)); cur = []
    return out
def time_scene(t, sc):
    caps = []; a = t+.10
    for ln in sc[3]:
        who, tx = ln.split(': ', 1)
        for p in phrases(tx):
            d = max(.45, len(p.split())/RATE); caps.append((a, a+d, who, p)); a += d+(.28 if p[-1] in '.?!' else .08 if p[-1] == ',' else 0)
    return caps, round(a+sc[0], 1)
def bold(p): return re.sub(r'\*(.+?)\*', r'**\1**', p)
def tag(h): return ' '.join('#'+x for x in h)
def prompt(S, a, b, sc):
    pl = S['places'][sc[1]]; ppl = [S['cast'][k] for k in sc[2]]
    return f"{S['style']} {sc[4]} "+(' '.join(f'{c[0]}: {c[1]}' for c in ppl)+' ' if ppl else '')+f"Setting: {pl} Camera: {sc[5]} Vertical 9:16, {max(2, round(b-a+.5))} seconds, 24 fps, leave the lower middle of the frame calm for captions. {NEG}"
def desc(S, e, n, tot): return e['d']+'\n\n'+S['name'].upper()+', '+(f'Part {n} of {tot}.' if n < tot else 'the final part.')+'\n\n'+tag(S['tags'])
def episode(S, e, n, tot):
    t = 0; rows = []; cap = []
    for sc in e['scenes']: c, t2 = time_scene(t, sc); rows.append((t, t2, sc)); cap += c; cap += [(t+.2, t2-.1, 'SCREEN', sc[8])] if len(sc) > 8 else []; t = t2
    name = lambda w: 'Narrator' if w == 'N' else 'On screen' if w == 'SCREEN' else S['cast'][w][0]
    o = [f"# {S['name']}, Part {n} of {tot}: {e['t']}", '', f"Planned length: {t:.0f} seconds. Vertical 1080 x 1920.", '', '## Post', '', '**Title**', '```', e['t'], '```', '**Description**', '```', e['d'], '', f"{S['name'].upper()}, "+(f'Part {n} of {tot}.' if n < tot else 'the final part.'), '', tag(S['tags']), '```', '**Pinned comment**', '```', e['p'], '```', '', '## Opening hook (first 1 to 2 seconds)', '', e['hook'], '', '## Full narration', '']
    for a, b, sc in rows:
        for ln in sc[3]: w, tx = ln.split(': ', 1); o.append(f"**{name(w)}:** {tx.replace('*', '')}  ")
    wc = sum(len(x.split(': ', 1)[1].split()) for _, _, sc in rows for x in sc[3]); o += ['', f'{wc} words.', '', '## Voice', '', S['voice'], '', e['voice'], '']
    for k in sorted({ln[0] for _, _, sc in rows for ln in sc[3]}-{'N'}): o.append(f"- **{S['cast'][k][0]}:** {S['cast'][k][2]}")
    o += ['', '## Music and silence', '', S['music'], '', e['music'], '', f"**Silence:** {e['hush']}", '', 'Music stays at least 12 dB under the voice and dips again under every spoken line. One loud moment at most in this part.', '', '## Scenes', '']
    for i, (a, b, sc) in enumerate(rows, 1):
        pl = S['places'][sc[1]]; ppl = [S['cast'][k] for k in sc[2]]
        o += [f"### Scene {i}: {ts(a)} to {ts(b)} ({b-a:.1f} s)", '', f"**What we see:** {sc[4]}", '', f"**Place and light:** {pl}", '', f"**Camera:** {sc[5]}", '', f"**Sound:** {sc[6]}", '', f"**Cut into this scene:** {sc[7]}", '']
        if len(sc) > 8: o += [f"**Text added in the edit, never by the image tool:** {sc[8]}", '']
        o += ['**Generation prompt**', '```', prompt(S, a, b, sc), '```', '']
    o += ['## Captions', '', 'Times are planned at the channel\'s normal speaking speed. Line them up with the recorded voice before export. Words in bold are the highlighted ones.', '', '| From | To | Speaker | Caption |', '|---|---|---|---|']+[f'| {ts(a)} | {ts(b)} | {name(w)} | {bold(p)} |' for a, b, w, p in cap]
    ends = e['scenes'][-1]
    o += ['', '## Editing', '', S['edit'], '', e['edit'], '', '## Ending', '', e['cliff'], '', '## How it connects', '', e['link'], '', '## Clues planted here', '']+[f'- {c}' for c in e['clues']]+['', '## Honest check', '', f"**Weakest point:** {e['weak']}", '']
    return '\n'.join(o), t, wc, cap, rows
def series(S, i):
    tot = len(S['eps']); avg = sum(S['scores'])/8
    d = OUT/f"{i:02d}-{S['slug']}"; d.mkdir(exist_ok=True); info = []
    for n, e in enumerate(S['eps'], 1):
        tx, t, wc, cap, rows = episode(S, e, n, tot); (d/f'part-{n}.md').write_text(tx); info.append((e['t'], t, wc, cap, rows))
        nm = lambda w: 'NARRATOR' if w == 'N' else S['cast'][w][0].upper()
        (d/f'part-{n}-narration.txt').write_text('\n'.join(f"{nm(l[0])}: {l[3:].replace('*', '')}" for _, _, sc in rows for l in sc[3])+'\n')
        (d/f'part-{n}-prompts.txt').write_text('\n\n'.join(f'SCENE {i} ({b-a:.1f} s)\n{prompt(S, a, b, sc)}' for i, (a, b, sc) in enumerate(rows, 1))+'\n')
    o = [f"# Series {i}: {S['name']}", '', f"**{S['premise']}**", '', f"**Genre and atmosphere:** {S['genre']}", '', '**Main characters**', '']+[f'- **{c[0]}:** {c[1]}' for c in S['cast'].values()]+['', '**Setting**', '']+[f'- {p}' for p in S['places'].values()]+['', f"**Central mystery:** {S['mystery']}", '', f"**Why it is not like the other seven:** {S['diff']}", '', f"**Visual style:** {S['style']}", '', '## The whole truth (spoilers)', '', S['truth'], '', f"**What the characters know:** {S['know']}", '', f"**What the audience knows:** {S['aud']}", '', f"**Left open on purpose:** {S['open']}", '', '## Continuity guide', '']+[f'- {c}' for c in S['cont']]+['', '## Parts', '', '| Part | Title | Length | Words |', '|---|---|---|---|']+[f'| {n} | [{a}](part-{n}.md) | {t:.0f} s | {w} |' for n, (a, t, w, *_) in enumerate(info, 1)]+['', '## Score', '', '| '+' | '.join(SC)+' | Average |', '|'+'---|'*9, '| '+' | '.join(map(str, S['scores']))+f' | {avg:.1f} |', '', f"**What I changed after criticising it:** {S['fixed']}", '']
    (d/'SERIES.md').write_text('\n'.join(o)); return avg, info
if __name__ == '__main__':
    al = []
    for i, m in enumerate(ORDER, 1):
        if not (H/f'{m}.py').exists(): continue
        S = importlib.import_module(m).S; avg, info = series(S, i); al.append((i, S, avg, info)); print(f"{i} {S['name']:24} {avg:.1f}", ' '.join(f'{t:.0f}s/{w}w/{len(e["scenes"])}sc' for (_, t, w, *_), e in zip(info, S['eps'])))
        for n, (tt, t, w, cap, _) in enumerate(info, 1):
            if not 24 <= t <= 41: print('   LENGTH', n, t)
            for a, b, ww, p in cap:
                if len(p.replace('*', '')) > 34 and ww != 'SCREEN': print('   long caption', n, p)
    js = [dict(n=S['name'], slug=S['slug'], pre=S['premise'], genre=S['genre'], truth=S['truth'], open=S['open'], style=S['style'], voice=S['voice'], music=S['music'], cast=[(c[0], c[1], c[2]) for c in S['cast'].values()], cont=S['cont'], fixed=S['fixed'], scores=S['scores'], avg=round(avg, 1), eps=[dict(t=e['t'], d=desc(S, e, n, len(S['eps'])), p=e['p'], hook=e['hook'], v=e['voice'], m=e['music'], hush=e['hush'], cliff=e['cliff'], weak=e['weak'], edit=e['edit'], len=round(t), nar=(H.parent/f"{i:02d}-{S['slug']}"/f'part-{n}-narration.txt').read_text().strip(), caps=[(ts(a), ts(b), 'Narrator' if w == 'N' else 'On screen' if w == 'SCREEN' else S['cast'][w][0], p) for a, b, w, p in cap], sc=[(round(b-a, 1), sc[4], sc[5], sc[6], sc[7], prompt(S, a, b, sc)) for a, b, sc in rows]) for n, (e, (_, t, _, cap, rows)) in enumerate(zip(S['eps'], info), 1)]) for i, S, avg, info in al]
    (H/'data.json').write_text(json.dumps(js, ensure_ascii=False))
    print(sum(len(S['eps']) for _, S, _, _ in al), 'parts', sum(len(e['scenes']) for _, S, _, _ in al for e in S['eps']), 'scenes')
