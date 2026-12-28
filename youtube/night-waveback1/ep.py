"""Wave Back, night version, Part 1.  Usage: python ep.py MESHDIR OUTDIR frames|still t1,t2,...  (Blender's own python)"""
import sys, os, time; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'blender'))
from lib import *; import lib, street
MD, OUT, MODE = sys.argv[1:4]; FPS = 24; END = 33.0
CUT = [0, 2.5, 4.55, 8.6, 12.5, 16.5, 21.2, 25.1, 28.5, 30.0, 32.1, END]
W_, H_ = map(int, os.environ.get('SIZE', '720x1280').split('x')); s = reset(W_, H_, int(os.environ.get('SPP', 16)))
sky((.006, .020, .060), (.020, .050, .095), 1.0); sun((-.35, -.75, -.62), .95, (.42, .60, 1), 3); h = street.scene(MD)
back = spot((4, 44, 13), (0, 30, 9), 9000, (.42, .62, 1), 60, .9, 1.0); front = spot((-2.5, 21, 1.0), (0, 32, 10.5), 0, (1, .74, .48), 42, .8, .3); winl = spot((-.7, 19.0, 3.4), h['ruin']['win']+V((0, .6, -.1)), 1900, (.80, .88, 1), 19, .9, .12)
facel = spot((-1.4, 4.0, 2.6), (0, 0, 1.2), 0, (.55, .72, 1), 50, .8, .4); face2 = spot((1.8, 3.6, .5), (0, 0, 1.1), 0, (1, .60, .28), 50, .8, .3)
HOME = [tuple(p['root'].location) for p in h['crowd']]; ROW = [(-1.15, -1.5, 0), (.62, -2.6, 0), (-1.75, -3.0, 0), (-.95, -3.3, 0), (1.9, -3.6, 0), (-.30, -4.8, 0), (1.25, -5.6, 0)]
C = cam((0, -5, 1), (0, 10, 2), 32); c = C.data
E = lambda a, b, t: (lambda x: x*x*(3-2*x))(min(1, max(0, (t-a)/(b-a)))); mix = lambda a, b, k: tuple(x+(y-x)*k for x, y in zip(a, b))
def shot(p0, p1, q0, q1, k, lens, t, shake=.012, f=None, foc=None):
    n = lambda s: math.sin(t*1.7+s)*.6+math.sin(t*3.1+s*2.3)*.4
    C.location = mix(p0, p1, k); C.location += V((n(1)*shake, 0, n(4)*shake)); aim(C, mix(q0, q1, k)); c.lens = lens; c.dof.use_dof = f is not None
    if f: c.dof.aperture_fstop = f; c.dof.focus_distance = (V(foc)-C.location).length
def update(t):
    return extra(t) if t >= 40 else base(t)
def extra(t):
    '''Close-ups for the faster edit, at source times 40+: hand / hand reaches out / smiling row / lady's eyes / hero's eyes'''
    j = int((t-40)//3); u = (t-40) % 3; k = E(0, 1, u/2.2)
    if j < 2:
        base(3.0+u); L_ = h['arm']; s.view_settings.exposure = 1.15; w = h['ruin']['win']
        if j == 0: L_.rotation_euler = (-.05, .16*math.sin(u*7.5)*(1 if u < 1.5 else 0), .06*math.sin(u*5)); L_.location.z = h['armz']+.35; shot((.55, 22.9, 4.2), (.30, 24.3, 4.75), (.12, 27, 5.15), (.12, 27, 5.25), u/2.2, 46, t, .03)
        else:
            g = E(0, .55, u)*.62+E(.75, 1.15, u)*.38; L_.location = (w.x+.05, w.y+4.7-3.9*g, w.z-1.22+.25*g); L_.rotation_euler = (1.30, .10*math.sin(u*8)*g, .07*math.sin(u*10)*g); winl.location = (-1.6, 19.5, 3.0); aim(winl, (0, 24.5, 4.7)); winl.data.spot_size = math.radians(50); winl.data.energy = 1500
            shot((.75, 19.3, 3.3), (.55, 20.7, 3.5), (.05, 26.5, 4.85), (-.05, 24.5, 4.75), k, 36, t, .03+.05*g)
    elif j == 2:
        base(9.0+u); h['lady']['root'].location = (-.42, -1.2, 0); h['lady']['root'].rotation_euler.z = math.pi; h['hero']['root'].location = (9, -9, 0); facel.data.energy = 130; face2.data.energy = 70
        for n, x in enumerate((.72, .15, 1.3, -1.0, 1.9, -1.6, 2.5)): h['crowd'][n]['root'].location = (x, -1.2-.5*(n % 3), 0)
        shot((-.75, .75, 1.35), (.95, .75, 1.35), (-.35, -1.2, 1.42), (1.25, -1.2, 1.42), u/2.0, 36, t, .008)
    elif j == 3: base(11.1+u*.5); shot((.86, .52, 1.42), (.93, .30, 1.47), (1.05, -.5, 1.52), (1.06, -.5, 1.53), u/1.5, 44, t, .006)
    else: base(26.9+u*.4); shot((-.27, .95, 1.10), (-.26, .72, 1.12), (-.25, 0, 1.17), (-.25, 0, 1.19), u/1.5, 44, t, .012)
def base(t):
    winl.location = (-.7, 19.0, 3.4); aim(winl, h['ruin']['win']+V((0, .6, -.1))); winl.data.spot_size = math.radians(19); h['arm'].location = (h['ruin']['win'].x+.1, h['ruin']['win'].y+.85, h['armz'])
    i = max(j for j in range(len(CUT)-1) if t >= CUT[j]); a, b = CUT[i], CUT[i+1]; k = E(a, b, t); lin = (t-a)/(b-a); st = t < 28.35
    for n, p in enumerate(h['crowd']):
        wave(p, t, n*.12); p['root'].location = ROW[n] if i in (2, 3, 7) else HOME[n]; 
        if not st: p['eR'].rotation_euler = (0, .28, 0)
        p['head'].rotation_euler = (0, 0, 0) if t < 29.0 else (0, 0, (math.pi*.93 if p['root'].location.x < -.2 else -math.pi*.93)*E(29.0+.05*n, 29.35+.05*n, t))
    L = h['lady']; H = h['hero']; [setattr(e, 'scale', (1, .35, 1.55)) for e in L['eyes']]; L['root'].location = (1.05, -.55, 0); L['root'].rotation_euler.z = math.pi-.1; wave(L, t, .4); L['head'].rotation_euler = (0, 0, 0); L['L'].rotation_euler = (-1.0, 0, 0); H['root'].location = (-.25, .1, 0); H['root'].rotation_euler.z = math.pi
    for q in 'RL': H[q].rotation_euler = (.0, (.10 if q == 'L' else -.10), 0); H['e'+q].rotation_euler = (0, 0, 0)
    H['head'].rotation_euler = (0, 0, 0); h['lpt'].data.energy = 26*(1+.10*math.sin(t*11)+.07*math.sin(t*17.3))
    # the hand in the window: slow, slightly wrong rhythm
    up = 1 if i in (0, 1) else E(12.75, 14.3, t) if i == 4 else 1; h['arm'].location.z = h['armz']-2.9*(1-up); sw = .13*math.sin(t*2.3)+.04*math.sin(t*4.6); h['arm'].rotation_euler = (-.05, sw if t < 28.35 else .0, .15*math.sin(t*.9))
    h['body'].location = (0, 32.2, -14); h['body'].rotation_euler = (0, 0, 0); front.data.energy = 0; winl.data.energy = 1900; facel.data.energy = face2.data.energy = 0; back.data.energy = 9000; s.view_settings.exposure = 1.0
    if i == 0: shot((.1, -4.6, .95), (.05, -3.5, 1.05), (.05, 12, 2.9), (0, 14, 3.5), lin, 40, t)
    elif i == 1: shot((-1.2, 15.0, .9), (-.5, 18.2, 1.3), (0, 26.5, 4.3), (0, 26.5, 4.8), lin, 34, t)
    elif i == 2:
        facel.data.energy = 90; face2.data.energy = 45; H['head'].rotation_euler = (0, 0, -.55*E(6.1, 6.6, t)); H['head'].rotation_euler.x = .08
        shot((-.55, 3.6, 1.05), (-.42, 2.9, 1.08), (.10, 0, 1.12), (.12, 0, 1.12), lin, 34, t, .01, 2.0, (-.25, -.1, 1.1))
    elif i == 3:
        L['root'].rotation_euler.z = math.pi+.12; L['L'].rotation_euler = (-.75, -.35, 0); L['eL'].rotation_euler = (-.9, 0, 0); L['head'].rotation_euler = (.06+.03*math.sin(t*9), 0, .10+.03*math.sin(t*2)-.25*E(11.2, 11.5, t)); facel.data.energy = 25; h['lpt'].data.energy *= .75
        shot((.62, 1.75, 1.22), (.78, 1.10, 1.34), (1.05, -.5, 1.36), (1.05, -.5, 1.48), lin, 38, t, .008, 2.2, (1.0, -.7, 1.5))
        for e in L['eyes']: g = 1+.45*E(10.9, 11.6, t); e.scale = (g, .35, 1.55*g)
    elif i == 4: shot((-.8, 19.5, 2.6), (-.3, 21.8, 3.9), (0, 26.6, 4.7), (0.05, 26.6, 4.95), k, 42, t, .02)
    elif i == 5:
        h['torch'].location = (99.95, -3.1, 1.0); tx = mix((97.2, 3.6, 2.6), (102.6, 3.9, 6.4), E(17.1, 20.8, t)); aim(h['torch'], tx); s.view_settings.exposure = 2.1
        for q in 'R': h['intro_hero'][q].rotation_euler = (1.35, 0, 0)
        shot((100.5, -3.0, 1.0), (100.35, -2.2, .7), (98.6, 1.5, 1.9), (100.6, 1.8, 7.2), E(16.7, 21, t), 22, t, .02)
    elif i == 6:
        s.view_settings.exposure = 1.7; h['torch'].location = (99.6, -3.0, 1.2); tx = mix(mix((101.9, 1.0, .1), (100.9, 1.1, .15), E(21.4, 22.6, t)), (100.35, 1.7, 2.35), E(23.0, 24.8, t)); aim(h['torch'], tx)
        shot((99.9, -2.7, .55), (99.95, -2.2, .5), (100.7, 1.2, .45), (100.2, 1.7, 2.1), E(22.9, 24.9, t), 27, t, .02)
    elif i == 7:
        facel.data.energy = 70; face2.data.energy = 30; H['head'].rotation_euler = (.03*math.sin(t*23), 0, .012*math.sin(t*31))
        shot((-.32, 2.6, 1.10), (-.28, 1.75, 1.16), (-.22, 0, 1.12), (-.25, 0, 1.17), lin, 38, t, .012, 2.0, (-.25, -.1, 1.15))
    elif i == 8:
        facel.data.energy = 0; H['root'].location = (-.42, -1.1, 0); L['root'].location = (1.3, 2.6, 0); L['head'].rotation_euler = (0, 0, -math.pi*.93*E(28.95, 29.3, t)); L['eR'].rotation_euler = (0, .28, 0)
        shot((-.10, -3.0, 1.25), (-.10, -2.6, 1.25), (0, 6, 1.75), (0, 6, 1.75), lin, 30, t, .006)
    elif i == 9:
        up = E(30.1, 32.0, t); lean = E(31.6, 32.7, t); h['arm'].location.z = h['armz']-4*E(30.0, 30.5, t); giant(t); shot((-.4, 13.0, 1.0), (-.25, 14.2, 1.1), (0, 28, 7.0), (0, 28, 11.2), E(30, 31.9, t), 26, t, .03)
    elif i == 10:
        giant(t); hd = h['body'].matrix_basis @ V((0, -.05, .50)); j = .10*math.sin(t*47)*E(32.1, 32.3, t)
        shot((-1.0, 21.5, 8.6), (-.35, 25.6, 13.0), hd+V((j, 0, -.2)), hd+V((-j, 0, .0)), lin**1.3, 34, t, .05)
from street import wave
def giant(t):
    up = E(30.0, 31.9, t); lean = E(31.4, 32.8, t); b = h['body']; b.scale = (9.4,)*3; h['arm'].location.z = h['armz']-4*E(30.0, 30.4, t); b.location = (0, 32.4-2.4*lean, 4.6+8.2*up-.6*lean); b.rotation_euler = (.42*lean, .05*math.sin(t*1.3), .10*math.sin(t*.9)); bpy.context.view_layer.update()
    hd = b.matrix_basis @ V((0, -.1, .42)); front.location = (-5.0, 22.0, 10.2); aim(front, hd); front.data.spot_size = math.radians(58); front.data.spot_blend = 1; front.data.color = (.92, .90, .74); front.data.energy = 3600*E(30.5, 31.7, t); back.data.energy = 26000; winl.data.energy = 200
def go(t, path):
    update(t); bpy.context.view_layer.update(); h['lantern'].location = h['lady']['eL'].matrix_world @ V((0, -.02, -.44)); i = max(j for j in range(len(CUT)-1) if t >= CUT[j]) if t < 40 else -1
    for o in h['thing']: o.hide_render = i == 5
    h['lid'].hide_render = i != 6
    s.render.filepath = path; t0 = time.time(); bpy.ops.render.render(write_still=True); return time.time()-t0
if MODE == 'edit':     # render only the frames that the edit list in edit.json uses
    import json; e = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'edit.json'))); need = []
    for k, (o, src) in enumerate(e['shots']): need += [round(src*FPS)+q for q in range(round(o*FPS), 0)] or list(range(round(src*FPS), round(src*FPS)+round((e['shots']+[[e['end'], 0]])[k+1][0]*FPS)-round(o*FPS)))
    need = sorted(set(f for f in need if not os.path.exists(f'{OUT}/{f:05d}.jpg'))); print('to render', len(need), flush=True)
    if len(sys.argv) < 5:
        for f in need: s.cycles.seed = f; print(f, round(go(f/FPS, f'{OUT}/{f:05d}.jpg'), 1), flush=True)
elif MODE == 'still':
    for x in sys.argv[4].split(','): print('S', x, round(go(float(x), f'{OUT}/s_{x}.jpg'), 1), flush=True)
else:
    a, b, step = map(int, sys.argv[4].split(','))
    for f in range(a, b, step):
        p = f'{OUT}/{f:05d}.jpg'
        if not os.path.exists(p): s.cycles.seed = f; d = go(f/FPS, p); print(f, round(d, 1), flush=True)
