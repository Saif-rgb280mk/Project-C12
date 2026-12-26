import json
from pathlib import Path
H = Path(__file__).parent; O = H.parent/'text'; O.mkdir(exist_ok=True); D = json.loads((H/'data.json').read_text())
K = ['Originality', 'Opening hook', 'Story clarity', 'Suspense', 'Visual potential', 'Continuity', 'Ending payoff', 'Rewatch potential']
def post(e, n, N): return f"PART {n} OF {N}\n\nTITLE\n{e['t']}\n\nDESCRIPTION\n{e['d']}\n\nPINNED COMMENT\n{e['p']}\n\nSCRIPT (about {e['len']} seconds)\n{e['nar']}\n"
L = '\n'+'='*40+'\n\n'; al = []; quick = []
for i, s in enumerate(D, 1):
    N = len(s['eps']); t = f"SERIES {i}: {s['n'].upper()}\n\n{s['pre']}\n\nMOOD\n{s['genre']}\n\nLOOK\n{s['style']}\n\nNARRATOR\n{s['voice']}\n\nMUSIC\n{s['music']}\n\nTHE WHOLE STORY (spoilers)\n{s['truth']}\n\nLEFT OPEN ON PURPOSE\n{s['open']}\n\nCHARACTERS\n"+'\n'.join(f'- {a}: {b} Voice: {c}' for a, b, c in s['cast'])+'\n\nKEEP THE SAME IN EVERY PART\n'+'\n'.join('- '+c for c in s['cont'])+'\n\nSCORES\n'+'\n'.join(f'{k}: {v}/10' for k, v in zip(K, s['scores']))+'\n'
    for n, e in enumerate(s['eps'], 1):
        t += L+post(e, n, N)+f"\nFIRST SECOND\n{e['hook']}\n\nHOW TO READ IT\n{e['v']}\n\nMUSIC\n{e['m']}\n\nSILENCE\n{e['hush']}\n\nEDITING\n{e['edit']}\n\nHOW IT ENDS\n{e['cliff']}\n\nWEAKEST POINT\n{e['weak']}\n\n"
        for j, x in enumerate(e['sc'], 1): t += f"SCENE {j} ({x[0]} seconds)\nWhat we see: {x[1]}\nCamera: {x[2]}\nSound: {x[3]}\nCut: {x[4]}\nPrompt to paste:\n{x[5]}\n\n"
        t += 'CAPTIONS\n'+'\n'.join(f"{a} to {b}  {w}: {p.replace('*', '')}" for a, b, w, p in e['caps'])+'\n'
    (O/f"{i}-{s['slug']}.txt").write_text(t); al.append(t); quick.append(f"SERIES {i}: {s['n'].upper()}\n{s['pre']}\n\n"+'\n----------\n\n'.join(post(e, n, N) for n, e in enumerate(s['eps'], 1)))
(O/'ALL-8-SERIES-full.txt').write_text(L.join(al)); (O/'TITLES-AND-SCRIPTS.txt').write_text(L.join(quick))
