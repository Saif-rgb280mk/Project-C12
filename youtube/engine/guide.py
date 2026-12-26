"""Builds the production guide page from the real edit.  python3 guide.py SERIES OUTDIR THUMBDIR"""
import sys, json, re, html, base64, shutil; from pathlib import Path; H = Path(__file__).resolve().parent.parent/sys.argv[1]; sys.path[:0] = [str(H)]; import guide_data as g
out, th = Path(sys.argv[2]), Path(sys.argv[3]); out.mkdir(parents=True, exist_ok=True); E = lambda s: html.escape(s); ts = lambda t: f'{int(t//60)}:{t%60:04.1f}'
def phrases(sc, W):
    P = []; i = 0
    for (b, who, text), t0 in zip(sc['lines'], sc['starts']):
        ws = text.split(); tm = W[i:i+len(ws)]; i += len(ws); cur = []
        for j, w in enumerate(ws):
            cur.append((w, tm[j])); left = next((k for k, x in enumerate(ws[j+1:], 1) if x[-1] in '.,?!'), len(ws)-j-1); n = sum(len(x[0])+1 for x in cur)
            if w[-1] in '.,?!' or j == len(ws)-1 or (n >= 19 and left > 1) or (len(cur) >= 4 and left > 1): P.append(([x[0] for x in cur], cur[0][1][1], who)); cur = []
    return P
def sfx(q, a, b, first):
    r = []; hit = lambda k: [x for x in q.get(k, []) if a-.02 <= (x[0] if isinstance(x, list) else x) < b-.02]
    for k, w in g.FX:
        if hit(k): r.append(w)
    if a-.05 <= q['scare'] < b: r.append('loud hit, the only one')
    elif a <= q['stop'] < b: r.append('music cuts to silence')
    if hit('boom') and not (a-.05 <= q['scare'] < b): r.append('low boom on the cut')
    return ', '.join(r) or g.AMB
def cap(p, key): return ' '.join(f'<b>{E(w)}</b>' if p[2] == 'n' and re.sub('[^a-z0-9]', '', w.lower()) in key else E(w) for w in p[0])
cp = lambda label, i, txt: f'<div class="cp"><h4>{label}</h4><button type="button" data-c="{i}">Copy</button><p id="{i}">{E(txt)}</p></div>'
prompts = lambda n, L: '' if not L else f'<h3>AI video prompts, one for every shot</h3><p>Each prompt works on its own, so the people look the same every time.</p>'+''.join(cp(f"Shot {i+1}, {a} to {b}", f"v{n}-{i}", x).replace('<p id', '<p class="sm" id') for i, (a, b, x) in enumerate(L))
S = []
for n in range(1, 5):
    ep = H.parent/f'{g.PRE}-part{n}'; sc, ed, q, W = (json.loads((ep/f).read_text()) for f in ('script.json', 'edit.json', 'score.json', 'words.json')); key = set(sc['key']); P = phrases(sc, W); sh = ed['shots']+[[ed['end'], 0]]; rows = ''; pr = []
    for (a, s), (b, _) in zip(sh, sh[1:]):
        v = g.SHOTS[s//10]; who, v = (v[0], v[1:]) if len(v) == 4 else ('', v); pr.append((ts(a), ts(b), ' '.join([v[0]]+[g.WHOIS[c] for c in who]+['Camera: '+v[1]+'.', f'Length: {b-a:.1f} seconds.', g.STYLE]))) if hasattr(g, 'STYLE') else None; c = '<br>'.join(cap(p, key) for p in P if a-.04 <= p[1] < b-.04) or '<i>none, picture only</i>'; rows += f'<tr><td class="t">{ts(a)} to {ts(b)}</td><td>{E(v[0])}</td><td>{E(v[1])}</td><td class="c">{c}</td><td>{sfx(q, a, b, a == 0)}</td><td>{E(v[2])}</td></tr>'
    scr = ''.join(f'<p class="{w}"><span>{ts(t)}</span><em>{g.WHO[w]}</em>{E(x)}</p>' for (b, w, x), t in zip(sc['lines'], sc['starts'])); full = '\n'.join(x for _, w, x in sc['lines'] if w == 'n'); hook = sc['lines'][0][2]; cl = g.CLIFF[n]
    S.append(f'''<section class="band" id="part-{n}"><div class="w"><header class="top"><img src="thumb{n}.jpg" alt="Thumbnail for part {n}: {E(g.THUMB[n][0])}" width="720" height="1280"><div><p class="k">Part {n} of 4, {ed["end"]:.0f} seconds</p><h2>{E(sc["title"])}</h2>
{cp("Title", f"t{n}", sc["title"])}{cp("Description", f"d{n}", g.DESC[n])}{cp("Pinned comment", f"p{n}", g.PIN[n])}</div></header>
<div class="two"><div><h3>Hook, 0:00 to {ts(sc["starts"][1])}</h3><p class="big">"{E(hook)}"</p></div><div><h3>Last line, {ts(sc["starts"][-1])}</h3><p class="big">{E(cl[0])}</p><p>{E(cl[1])}</p></div></div>
<h3>Narration script</h3><div class="scr">{scr}</div><div class="cp"><h4>Narrator lines only</h4><button type="button" data-c="n{n}">Copy</button><p id="n{n}" class="sm">{E(full)}</p></div>
<div class="two"><div><h3>Voice delivery</h3><p>{E(g.VOICE[n])}</p></div><div><h3>Music</h3><p>{E(g.MUSIC[n])}</p></div></div>
<h3>Shot by shot</h3><p>Highlighted caption words are in yellow. Captions change exactly with the voice.</p><div class="scroll"><table class="stack"><thead><tr><th>Time</th><th>Picture</th><th>Camera</th><th>Captions</th><th>Sound</th><th>Cut in</th></tr></thead><tbody>{rows}</tbody></table></div>{prompts(n, pr)}
<h3>Thumbnail</h3><p>{E(g.THUMB[n][0])} Words on it: "{E(g.THUMB[n][1])}".</p></div></section>'''); shutil.copy(th/f'thumb{n}.jpg', out/f'thumb{n}.jpg')
(out/'index.html').write_text((H/'guide.html').read_text().replace('<!--PARTS-->', '\n'.join(S)))
