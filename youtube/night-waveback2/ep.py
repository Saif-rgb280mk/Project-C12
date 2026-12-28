"""Wave Back, night version, Part 2: it looks in the windows.  Usage: python ep.py MESHDIR OUTDIR still t1,t2 | edit [dry | part/of]  (Blender's own python)
Shot k lives at source time 10*k .. 10*k+9.9; edit.json lays the shots out."""
import sys, os, time, json; HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', 'engine', 'blender'))
from lib import *; import lib, street
from street import wave, person
MD, OUT, MODE = sys.argv[1:4]; FPS = 24; W_, H_ = map(int, os.environ.get('SIZE', '576x1024').split('x')); s = reset(W_, H_, int(os.environ.get('SPP', 8)))
sky((.006, .020, .060), (.020, .050, .095), 1.0); sun((-.35, -.75, -.62), .95, (.42, .60, 1), 3); h = street.scene(MD)
E = lambda a, b, t: (lambda x: x*x*(3-2*x))(min(1, max(0, (t-a)/(b-a)))); mix = lambda a, b, k: tuple(x+(y-x)*k for x, y in zip(a, b)); sk = D.materials['skin']
# ---- giant: head/torso/arms from the sculpt, plus its two long legs
G = h['body']; G.scale = (9.4,)*3; M = monster(MD, sk, ('arm', 'leg')); legs = []
for q in (-1, 1): l = M['leg'](); l.scale = (9.4*q, 9.4, 6.0); legs.append(l)
hand = h['arm']
key = spot((0, 0, 0), (0, 1, 0), 0, (.92, .90, .74), 58, 1, .3); rim = spot((0, 0, 0), (0, 1, 0), 0, (.42, .62, 1), 60, .9, 1); fa = spot((0, 0, 0), (0, 1, 0), 0, (.55, .72, 1), 50, .8, .4); fb = spot((0, 0, 0), (0, 1, 0), 0, (1, .60, .28), 50, .8, .3)
def light(l, p, q, e, col=None, ang=None):
    l.location = p; aim(l, q); l.data.energy = e
    if col: l.data.color = col
    if ang: l.data.spot_size = math.radians(ang)
# ---- the boy's bedroom, 200 m away: window in the +Y wall
RX = 200; I = empty((RX, 0, 0)); wl = mat('rwall', (.10, .13, .20), .9, var=.35, vscale=3, fog=False); wd = mat('rwood', (.16, .09, .05), .7, var=.5, vscale=3, stretch=(1, 8, 1), fog=False); fr = mat('rframe', (.40, .38, .34), .7, fog=False); blk = mat('void', (.0012, .0012, .0016), 1, fog=False)
WX, WZ, WW, WH = 0, 1.62, 2.1, 1.7
box((5, 6, .1), (0, 0, -.05), wd, I); box((5, 6, .1), (0, 0, 3.05), wl, I); box((.1, 6, 3), (-2.5, 0, 1.5), wl, I); box((.1, 6, 3), (2.5, 0, 1.5), wl, I); box((5, .1, 3), (0, -3, 1.5), wl, I)
for sz, lc in (((2.5-WW/2, .15, 3), (-(2.5+WW/2)/2, 3, 1.5)), ((2.5-WW/2, .15, 3), ((2.5+WW/2)/2, 3, 1.5)), ((WW, .15, WZ-WH/2), (0, 3, (WZ-WH/2)/2)), ((WW, .15, 3-WZ-WH/2), (0, 3, (3+WZ+WH/2)/2))): box(sz, lc, wl, I)
for a in (-1, 1): box((.10, .24, WH+.2), (a*WW/2, 2.96, WZ), fr, I); box((WW+.25, .28, .10), (0, 2.96, WZ+a*WH/2), fr, I)
box((.05, .10, WH), (0, 3, WZ), fr, I); box((WW, .10, .05), (0, 3, WZ+.12), fr, I)
cu = mat('curtain', (.22, .05, .06), .95, var=.4, vscale=4, fog=False)
for a in (-1, 1): [box((.13, .10, 2.3), (a*(WW/2+.10+.12*i), 2.82+.03*(i % 2), 1.55), cu, I, .04) for i in range(4)]
box((1.3, 2.2, .35), (-1.75, .6, .25), wd, I, .03); box((1.25, 2.1, .22), (-1.75, .6, .52), mat('sheet', (.35, .40, .50), .95, var=.2, fog=False), I, .08); box((.9, .4, .16), (-1.75, 1.45, .70), mat('pillow', (.6, .6, .62), .95, fog=False), I, .07)
box((1.3, .7, 2.5), (1.75, -2.6, 1.25), wd, I, .02); box((.60, .02, 2.25), (1.44, -2.24, 1.25), mat('door2', (.12, .065, .035), .6, fog=False), I, .01); box((1.0, .5, .75), (2.0, 1.2, .38), wd, I, .02); [box((.16, .16, .16), (1.8+.17*i, 1.1, .84), mat('toy%d' % i, c, .6, fog=False), I, .02) for i, c in enumerate(((.5, .08, .05), (.55, .40, .05), (.05, .25, .45)))]
rl = spot((RX, 6, 3.4), (RX, -1, .8), 0, (.42, .62, 1), 60, .6, .25); rf = spot((RX+1.6, .8, 2.4), (RX, 0, 1), 0, (.45, .60, 1), 70, 1, .6); rk = spot((RX, 0, 1), (RX, -2, 1), 0, (.80, .88, 1), 40, .9, .15)
C = cam((0, -5, 1), (0, 10, 2), 32); c = C.data; HOME = [tuple(p['root'].location) for p in h['crowd']]; Hh, L = h['hero'], h['lady']; lits = [m for m in D.materials if m.name.startswith('lit')]; hk = [o for o in D.objects if o.name.startswith('box') and any(m and (m.name.startswith('lit') or m.name == 'gls') for m in o.data.materials)]
hk.sort(key=lambda o: -o.matrix_world.translation.y); bpy.context.view_layer.update(); hk.sort(key=lambda o: -o.matrix_world.translation.y); dark = D.materials['gls']; litm = [o.data.materials[0] for o in hk]
def shot(p0, p1, q0, q1, k, lens, t, shake=.012, f=None, foc=None):
    n = lambda s: math.sin(t*1.7+s)*.6+math.sin(t*3.1+s*2.3)*.4
    C.location = mix(p0, p1, k); C.location += V((n(1)*shake, 0, n(4)*shake)); aim(C, mix(q0, q1, k)); c.lens = lens; c.dof.use_dof = f is not None
    if f: c.dof.aperture_fstop = f; c.dof.focus_distance = (V(foc)-C.location).length
def giant(x, y, headz, lean=0, yaw=0, step=None, roll=0):
    """Put the face at headz.  The face looks along -Y when yaw is 0."""
    G.rotation_euler = (lean, roll, yaw); R_ = Euler((lean, roll, yaw)).to_matrix(); G.location = V((x, y, headz))-R_ @ V((0, -.12*9.4, .55*9.4))
    for q, l in zip((-1, 1), legs):
        l.location = (0, 0, -90)
        if step is not None: z = 9.4*.5; ph = step+(0 if q < 0 else math.pi); l.location = (x+.75*q, y+.8-1.6*math.sin(ph), max(0, .9*math.cos(ph)))
def reset_pose(t):
    for l in (key, rim, fa, fb, rl, rf, rk, h['torch'], h['inmoon']): l.data.energy = 0
    hand.location = (0, 0, -60); G.location = (0, 0, -90); s.view_settings.exposure = 1.0
    for l in legs: l.location = (0, 0, -90)
    for n, p in enumerate(h['crowd']): p['root'].location = (0, -60, 0)
    for o, m in zip(hk, litm): o.data.materials[0] = m
    for p in [Hh, L]+h['crowd']:
        p['root'].location = (0, -60, 0); p['root'].rotation_euler = (0, 0, math.pi); p['head'].rotation_euler = (0, 0, 0)
        for q in 'RL': p[q].rotation_euler = (0, .10 if q == 'L' else -.10, 0); p['e'+q].rotation_euler = (0, 0, 0)
    for e in L['eyes']: e.scale = (1, .35, 1.55)
    L['mouth'].scale = (1, 1, 1); L['mouth'].location = (0, 0, 0)
def run(p, t, ph): a = math.sin(t*13+ph); p['R'].rotation_euler = (1.1*a, -.1, 0); p['L'].rotation_euler = (-1.1*a, .1, 0); p['eR'].rotation_euler = p['eL'].rotation_euler = (-.9, 0, 0); p['root'].location.z = .10*abs(a); p['root'].rotation_euler.x = -.14
def update(t):
    j = int(t//10); u = t-10*j; reset_pose(t); h['lpt'].data.energy = 26*(1+.10*math.sin(t*11)+.07*math.sin(t*17.3))
    if j == 0:      # it steps over its own house, face first
        giant(.4, 21-1.6*u, 9.6-.5*u, .30, .05*math.sin(t*2), None, .05*math.sin(t*1.7)); light(key, (-4, 10, 5), (.4, 20, 9.4), 2600); light(rim, (5, 36, 16), (0, 20, 9), 20000); shot((-1.0, 9.6, 3.2), (-.6, 10.4, 3.6), (.4, 20.5, 8.9), (.35, 19, 8.6), E(0, 1.8, u), 34, t, .05)
    elif j == 1:    # everyone runs at the camera, the giant's legs walking behind
        for n, p in enumerate(h['crowd'][:6]): p['root'].location = ((-1.5, .95, -.5, 2.0, -2.4, .3)[n], (7.0, 6.2, 8.6, 9.0, 9.4, 11)[n]-3.6*u, 0); p['root'].rotation_euler.z = 0; run(p, t, n*1.1); p['mouth'].scale = (.7, 1, -1); p['mouth'].location = (0, 0, .27)
        Hh['root'].location = (.10, 4.6-2.6*u, 0); Hh['root'].rotation_euler.z = 0; run(Hh, t, .4); giant(0, 22-1.8*u, 13.5, .25, 0, 2.3*u+.6); light(fa, (-1.6, -2.0, 2.4), (0, 4, 1), 260); light(fb, (2.4, -1, .6), (0, 4, 1), 120); light(key, (-5, 11, 5), (0, 22, 10), 3400); light(rim, (4, 40, 13), (0, 22, 8), 20000); shot((.25, -1.4, .75), (.2, -2.2, .8), (0, 6, 2.3), (0, 6, 2.6), u/1.4, 26, t, .05)
    elif j == 2:    # the lights go out, house by house, coming toward us
        for o, m in zip(hk, litm):
            y = o.matrix_world.translation.y; o.data.materials[0] = dark if y > 33-16*u else (m if m != dark else lits[int(y*7) % len(lits)])
        giant(-.6, 24-1.5*u, 12.5, .25, .10*math.sin(t*1.2), 1.4*u); light(rim, (6, 42, 15), (0, 24, 9), 26000); light(key, (-7, 12, 6), (-.6, 23, 12), 3600); shot((-3.3, -8.5, 2.2), (-3.1, -7.2, 2.0), (2.6, 14, 5.2), (2.2, 14, 5.6), u/2.7, 25, t, .015)
    elif j == 3:    # the old lady is the only one who stays: smiling, lantern up, it stands behind her
        L['root'].location = (.05, 0, 0); L['root'].rotation_euler.z = .06; L['L'].rotation_euler = (-1.15, -.2, 0); L['head'].rotation_euler = (.04, .06*math.sin(t*1.4), .05*math.sin(t*2)); g = 1+.40*E(1.3, 2.4, u)
        for e in L['eyes']: e.scale = (g, .35, 1.55*g)
        giant(-2.7, 12.5-.9*u, 8.8-1.0*u, .50, .25, None, .16); light(key, (-6, 3, 3), (-2.7, 11, 8), 2400); light(rim, (5, 28, 13), (0, 12, 8), 16000); light(fa, (-1.2, -2.6, 2.4), (0, 0, 1.4), 60); h['lpt'].data.energy *= .8
        shot((.55, -2.9, .95), (.42, -2.2, 1.05), (-.32, 0, 1.95), (-.30, 0, 1.92), E(0, 2.9, u), 27, t, .008)
    elif j == 4:    # bent double, its face at a house window
        giant(-6.0+.25*u, 7.6-1.0*u, 3.6+.12*math.sin(t), .35, 1.15, None, .15); light(key, (-1.0, 1.5, 1.4), (-6, 7, 3.6), 900); light(rim, (-1, 17, 8), (-6, 7, 4), 7000); shot((-1.2, .2, 1.2), (-1.8, 1.0, 1.5), (-6.2, 7.0, 3.3), (-6.4, 6.4, 3.2), u/1.8, 30, t, .03)
    elif j in (5, 7, 8, 9, 10): room(j, u, t)
    elif j == 6: room(j, u, t)
def put(p, x, y, face): p['root'].location = (RX+x, y, 0); p['root'].rotation_euler = (0, 0, face)
def room(j, u, t):
    s.view_settings.exposure = 1.5; F = math.pi; light(rl, (RX-1.2, 7.5, 4.2), (RX+.1, 0, .9), 1500, None, 50); put(Hh, .0, .9, F)
    fz = WZ+.12
    if j == 5:      # from inside: a face slides past the window
        light(rl, (RX-2.5, 9, 6), (RX, 0, .9), 1200); light(key, (RX+1.4, 3.3, .8), (RX, 5.2, 1.8), 210, None, 90); giant(RX+2.6-1.9*E(0, 1.6, u), 5.0, fz+.05, .10, -.15, None, .10*math.sin(t*1.1)); Hh['head'].rotation_euler = (0, 0, 0); shot((RX+.15, -1.5, 1.25), (RX+.10, -.9, 1.30), (RX+.05, 3, 1.5), (RX+.05, 3, 1.55), u/1.9, 28, t, .008)
    elif j == 6:    # the boy, terrified, lit by the window
        put(Hh, 0, .9, F); light(rf, (RX-.8, 3.0, 2.0), (RX, .9, 1.1), 60); light(rk, (RX+1.2, 2.4, .7), (RX, .9, 1), 22); Hh['head'].rotation_euler = (.03*math.sin(t*23), 0, .012*math.sin(t*31)); shot((RX-.10, 2.75, 1.05), (RX-.06, 2.25, 1.10), (RX, .9, 1.14), (RX, .9, 1.16), u/1.5, 40, t, .012, 2.0, (RX, .75, 1.15))
    elif j == 7:    # over his shoulder: he waves at the face in the window
        a = E(.35, .9, u); wave(Hh, t*1.1, 0, a) if a > .01 else None; light(key, (RX+1.3, 3.25, .8), (RX, 5.0, 1.8), 200, None, 90); light(rf, (RX+1.8, -1, 2.4), (RX, .9, 1), 30); giant(RX+.05, 4.75-.25*E(0, 2, u), fz-.05, .12, 0, None, .06*math.sin(t*1.3)); shot((RX+.62, -1.35, 1.35), (RX+.50, -1.0, 1.38), (RX+.02, 3, 1.45), (RX+.02, 3, 1.5), u/2, 32, t, .008)
    elif j == 8:    # its hand comes up beside the face and waves back
        put(Hh, 9, 0, F); a = E(.05, .7, u); light(key, (RX+1.3, 3.2, .8), (RX, 5.0, 1.8), 200, None, 95); giant(RX-.42, 4.9, fz, .12, .06, None, .10); hand.scale = (4.6*.74,)*3; hand.location = (RX+.52, 4.05, -.72-1.9*(1-a)); hand.rotation_euler = (-.05, .16*math.sin(u*6.5)*a, .05*math.sin(u*5)); shot((RX+.1, 1.0, 1.35), (RX+.08, 1.5, 1.45), (RX+.05, 3, 1.62), (RX+.05, 3, 1.65), u/1.9, 28, t, .01)
    elif j == 9:    # he realises. Out of the dark behind him, something lifts a hand
        a = E(2.1, 2.7, u); put(L, 2.1-1.36*E(1.0, 2.0, u), -.75, F); wave(L, t*.8, .4, a); L['L'].rotation_euler = (0, .1, 0); L['head'].rotation_euler = (0, .16*E(1.2, 2.6, u), 0); Hh['head'].rotation_euler = (.02*math.sin(t*25), 0, .012*math.sin(t*31)-.35*E(2.5, 3.0, u))
        light(rf, (RX-.9, 3.0, 2.0), (RX, .9, 1.1), 52); light(rk, (RX+.9, 2.6, 2.2), (RX+.62, -.75, 1.45), 42*E(1.0, 2.2, u), (.55, .72, 1), 22); rl.data.energy = 260; h['lpt'].data.energy = 0; shot((RX-.05, 3.0, 1.12), (RX+.06, 2.35, 1.20), (RX+.16, .9, 1.16), (RX+.42, .6, 1.27), u/3.2, 32, t, .008)
    elif j == 10:   # scare: her face, far too close, far too wide
        g = 1.55+.25*E(0, .5, u); put(L, 0, .2, F); L['head'].rotation_euler = (.05, .12+.04*math.sin(t*41), .04*math.sin(t*53)); L['mouth'].scale = (1.9+.3*E(0, .4, u), 1, 1.9); L['mouth'].location = (0, .005, -.115); put(Hh, 9, 0, F); wave(L, t*2.2, 0); h['lpt'].data.energy = 0
        for e in L['eyes']: e.scale = (g, .35, 1.75*g)
        light(rf, (RX-.35, 1.5, .55), (RX, 0, 1.5), 60, (.80, .88, 1)); light(rk, (RX+.8, 1.6, 2.0), (RX, .2, 1.5), 8); rl.data.energy = 60; shot((RX-.02, 2.1, 1.40), (RX-.05, 1.26, 1.50), (RX-.03, .2, 1.50), (RX-.05, .2, 1.52), min(1, u/.8)**.6, 34, t, .05)
def go(t, path):
    update(t); bpy.context.view_layer.update(); lad = L['eL'].matrix_world @ V((0, -.02, -.44)); h['lantern'].location = lad if t < 40 else V((0, -80, 0)); s.render.filepath = path; t0 = time.time(); bpy.ops.render.render(write_still=True); return time.time()-t0
if MODE == 'edit':
    e = json.load(open(os.path.join(HERE, 'edit.json'))); need = []; card = e.get('card', e['end'])
    for k, (o, src) in enumerate(e['shots']): need += range(round(src*FPS), round(src*FPS)+round((e['shots']+[[card, 0]])[k+1][0]*FPS)-round(o*FPS))
    need = [f for f in sorted(set(need)) if not os.path.exists(f'{OUT}/{f:05d}.jpg')]; print('to render', len(need), flush=True)
    if sys.argv[4:] != ['dry']:
        if len(sys.argv) > 4: a, b = map(int, sys.argv[4].split('/')); need = need[len(need)*a//b:len(need)*(a+1)//b]
        for f in need: s.cycles.seed = f; print(f, round(go(f/FPS, f'{OUT}/{f:05d}.jpg'), 1), flush=True)
else:
    for x in sys.argv[4].split(','): print('S', x, round(go(float(x), f'{OUT}/s_{x}.jpg'), 1), flush=True)
