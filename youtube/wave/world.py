"""WAVE BACK, parts 3 and 4.  Usage: python world.py MESHDIR OUTDIR still t1,t2 | edit EPISODE,... [dry | part/of]"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'blender'))
from stage import *
s = start(None, 1.0); sky((.006, .020, .060), (.020, .050, .095), 1.0); sun((-.35, -.75, -.62), .95, (.42, .60, 1), 3); h = street.scene(MD); camera()
HOME = [tuple(p['root'].location) for p in h['crowd']]; CR = h['crowd']; H, L = h['hero'], h['lady']; [cast(p) for p in CR+[H, L]]; h['in'].location = (0, -900, 0); h['intro_hero']['root'].location = FAR; h['lpt'].data.energy = 0; S['hide'].append(h['lantern'])
for l in (h['torch'], h['inmoon']): l.data.energy = 0
NEW = cast(person(FAR, 0, (.50, .06, .05), (.07, .08, .12), (.20, .10, .04), (.78, .56, .43), kid=True, smile=False)); box((.34, .16, .42), (0, .20, .86), mat('pack', (.05, .16, .34), .8, bump=.5), NEW['root'], .05)
sk = D.materials['skin']; G = h['body']; hand = h['arm']; armr = tuple(hand.location); armk = tuple(hand.scale); M = street.monster(MD, sk, ('arm', 'leg')); legs = []; W0 = h['ruin']['win']
for q in (-1, 1): l = M['leg'](); legs.append(l)
S['hide'] += [G, hand]+legs
def giant(x, y, headz, lean=0, yaw=0, step=None, roll=0, k=9.4):
    G.scale = (k,)*3; G.rotation_euler = (lean, roll, yaw); G.location = V((x, y, headz))-Euler((lean, roll, yaw)).to_matrix() @ V((0, -.12*k, .55*k))
    if step is not None:
        for q, l in zip((-1, 1), legs): ph = step+(0 if q < 0 else PI); l.scale = (k*q, k, k*.64); l.location = (x+.08*k*q, y+.8-1.6*math.sin(ph), max(0, .9*math.cos(ph)))
def arm(x, y, z, k, rx=0, ry=0, rz=0): hand.scale = (k,)*3; hand.location = (x, y, z); hand.rotation_euler = (rx, ry, rz)
K1, K2, K3, K4 = lamp((.92, .90, .74), .3, 1, 60), lamp((.42, .62, 1), .9, 1, 60), lamp((1, .50, .18), .5), lamp((.80, .88, 1), .15)
# ---- his bedroom at x=200, with a window that opens
X = 200; F = PI; wl = mat('rwall', (.10, .13, .20), .9, var=.35, vscale=3, fog=False); wd = mat('rwood', (.16, .09, .05), .7, var=.5, vscale=3, stretch=(1, 8, 1), fog=False); fr = mat('rframe', (.40, .38, .34), .7, fog=False)
R1, _ = room(X, 5, 6, 3, wl, wd, [(0, 1.62, 2.1, 1.7)], False); sash = empty((0, 0, 0), R1); box((.05, .10, 1.7), (0, 3, 1.62), fr, sash); box((2.1, .10, .05), (0, 3, 1.74), fr, sash); box((2.1, .10, .08), (0, 3, .80), fr, sash)
cu = mat('curtain', (.22, .05, .06), .95, var=.4, vscale=4, fog=False)
for a in (-1, 1): [box((.13, .10, 2.3), (a*(1.15+.12*i), 2.82+.03*(i % 2), 1.55), cu, R1, .04) for i in range(4)]
box((1.3, 2.2, .35), (-1.75, .6, .25), wd, R1, .03); box((1.25, 2.1, .22), (-1.75, .6, .52), mat('sheet', (.35, .40, .50), .95, var=.2, fog=False), R1, .08); box((.9, .4, .16), (-1.75, 1.45, .70), mat('pillow', (.6, .6, .62), .95, fog=False), R1, .07); box((1.3, .7, 2.5), (1.75, -2.6, 1.25), wd, R1, .02); box((1.0, .5, .75), (2.0, 1.2, .38), wd, R1, .02)
# ---- the burned bedroom at x=300: two beds, two names
BX = 300; bw = mat('char2', (.16, .135, .115), .85, var=.9, vscale=1.2, col2=(.022, .020, .020), bump=1.5, bscale=9, fog=False); ash = mat('ash2', (.10, .092, .085), .9, var=.7, vscale=3, bump=1.5, bscale=14, fog=False); R2, _ = room(BX, 9, 9, 5.5, bw, ash); fnt = D.fonts.load(next(p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(p)))
def text(body, size, loc, m, par): c = D.curves.new('tx', 'FONT'); c.body = body; c.font = fnt; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.extrude = .012; c.materials.append(m); o = link(D.objects.new('tx', c), par); o.location = loc; o.rotation_euler = (PI/2, 0, 0); return o
bwood = mat('bwood', (.085, .05, .032), .75, var=.6, vscale=3, bump=1, fog=False); plank = mat('plank', (.26, .17, .10), .8, var=.5, vscale=4, stretch=(1, 7, 1), fog=False); paint = mat('paint', (.80, .74, .60), .8, fog=False); shb = mat('shb', (.36, .34, .33), .95, var=.5, fog=False); BL = []
for x, w, nm in ((-2.0, 1.9, 'SON'), (1.55, 1.25, 'BROTHER')):
    box((w+.14, 2.7, .36), (x, 2.7, .26), bwood, R2, .03); box((w, 2.55, .24), (x, 2.7, .54), shb, R2, .08); box((w+.2, .12, 1.45), (x, 4.10, .72), bwood, R2, .04); box((w*.75, .45, .18), (x, 3.65, .74), mat('pil2', (.55, .53, .50), .95, fog=False), R2, .08); box((1.65, .07, .48), (x, 4.42, 2.02), plank, R2, .02, rot=(0, .04 if x < 0 else -.03, 0)); text(nm, .33 if nm != 'SON' else .40, (x, 4.37, 2.02), paint, R2)
blan = box((1.32, 1.75, .30), (1.55, 2.35, .74), mat('blan', (.34, .08, .07), .95, var=.4, vscale=3, bump=.6, fog=False), R2, .10); BLH = tuple(blan.location)
# ---- the fire, years ago
fm = mat('flame', (1, .20, .0), emit=.42, fog=False); fy = mat('flamey', (1, .42, .0), emit=.75, fog=False); rr = __import__('random').Random(4); FL = []
for i in range(46):
    x = rr.uniform(-3.1, 3.1); wn = i < 12; p = (rr.uniform(-.95, .95), 26.5, W0.z-1.1) if wn else (x, 27.0+rr.uniform(0, 1.6), 6.9+max(0, 2.7*(1-abs(x)/3.4))) ; o = ball(.5, FAR, fy if i % 3 == 0 else fm, None, (.5, .4, 1.4), 14, 12); [setattr(v, 'co', (v.co.x*(1-min(.5, max(0, v.co.z))/.5)**.9, v.co.y*(1-min(.5, max(0, v.co.z))/.5)**.9, v.co.z*(1.7 if v.co.z > 0 else 1))) for v in o.data.vertices]; FL.append((o, p, rr.uniform(.45, 1.05)*(.60 if wn else 1.9), rr.uniform(0, 6))); S['hide'].append(o)
def fire(t):
    for o, p, k, ph in FL: q = .75+.35*math.sin(t*11+ph)+.2*math.sin(t*23+ph*2); o.location = (p[0]+.08*math.sin(t*7+ph), p[1], p[2]+.45*k*q); o.scale = (.42*k, .30*k, 1.25*k*q)
def crowd(t, smiley=1, amp=1, pos=HOME, skip=()):
    for n, (p, q) in enumerate(zip(CR, pos)):
        if n not in skip: put(p, q[0], q[1], F); wave(p, t, n*.12, amp); smile(p, smiley)
def bed(p=None, k=1): blan.location = BLH
def inroom(e=1): s.view_settings.exposure = 1.5; light(K2, (X-1.2, 7.5, 4.2), (X+.1, 0, .9), 1500*e, None, 50)
FZ = 1.74
# ------------------------------------------------ PART 3
def a0(u, t):
    inroom(.25); sash.location.z = 9; put(H, X-.16, .72, F); put(L, X+.56, -.50, F); wave(L, t*.8, .4, 1); L['L'].rotation_euler = (0, .1, 0); look(L, 0, .06*math.sin(t), 0); look(H, .02*math.sin(t*25), 0, -.55*E(.6, 1.1, u)); eyes(H, 1.1, 1.1)
    light(K4, (X-.9, 3.0, 2.0), (X-.2, .8, 1.1), 55, None, 45); light(K1, (X+.95, 2.7, 2.2), (X+.52, -.5, 1.45), 85, (.60, .74, 1), 26); shot((X+.0, 3.2, 1.15), (X+.08, 2.45, 1.24), (X+.12, .4, 1.20), (X+.18, .2, 1.28), E(0, 2.6, u), 28, t, .008)
def a1(u, t):
    inroom(.6); a = E(.25, .9, u); light(K1, (X+1.3, 3.2, .8), (X, 5, 1.8), 210, None, 95); giant(X-.42, 4.9, FZ, .12, .06, None, .10); arm(X+.55, 4.05, -.72-1.9*(1-a), 3.45, -.05, .16*math.sin(u*6.5)*a, .05*math.sin(u*5)); put(L, X+.42, .70, F+.12); wave(L, t*.8, .4, 1); light(K4, (X+1.2, -1.6, 2.5), (X+.4, .6, 1.3), 42, (.7, .8, 1), 50); shot((X-.42, -1.7, 1.50), (X-.36, -1.2, 1.52), (X+.08, 3, 1.62), (X+.08, 3, 1.66), u/2.2, 30, t, .008)
def a2(u, t):
    inroom(.35); put(L, X+.05, .70, F-.06); look(L, .10-.08*E(.2, 1, u), .05*math.sin(t*1.2), 0); g = 1+.22*E(.3, 1.4, u); eyes(L, g, g); light(K4, (X-.75, 2.9, 1.9), (X, .7, 1.45), 60, (.80, .88, 1), 45); light(K3, (X+1.5, 1.7, .9), (X, .7, 1.4), 26, (1, .60, .34), 50); shot((X-.10, 2.5, 1.38), (X-.04, 1.95, 1.46), (X+.03, .7, 1.46), (X+.04, .7, 1.50), E(0, 1.6, u), 40, t, .006)
def a3(u, t):
    fire(t); q = .85+.12*math.sin(t*17)+.10*math.sin(t*9.3); light(K3, (0, 22.5, 9), (0, 28, 5), 9000*q, (1, .40, .10), 120); light(K1, (0, 25.0, 5.5), (0, 12, 0), 5200*q, (1, .42, .12), 110); light(K2, (0, 27.8, 4.4), (0, 26, 5), 260*q, (1, .5, .15), 150)
    k = CR[2]; k['root'].scale = (1.25,)*3; put(k, 0, 27.4, 0, 3.6); wave(k, t*1.2, 0, 1); smile(k, -1); [put(p, x, y, F) for p, (x, y) in zip([CR[0], CR[1], CR[5]], [(-1.7, 14.5), (1.75, 15.0), (2.6, 13.2)])]; put(L, .35, 15.6, F); hold(L, 'R', 1.75+.12*math.sin(t*9), .15, -.15); hold(L, 'L', 1.75+.12*math.sin(t*8), .15, -.15)
    shot((-.9, 9.5, 1.0), (-.35, 12.6, 1.5), (0, 24, 4.2), (0, 26.4, 5.0), E(0, 3.6, u), 30, t, .02)
def a4(u, t):
    crowd(t); put(L, 1.05, -.2, F); wave(L, t, .4); light(K1, (-.7, 19, 3.4), W0+V((0, .6, -.1)), 1900, (.80, .88, 1), 19); light(K2, (4, 44, 13), (0, 30, 9), 9000); light(K4, (-3, -5, 3.4), (0, 3, 1), 160, (.6, .74, 1), 60); arm(armr[0], armr[1], armr[2], armk[0], -.05, .13*math.sin(t*2.3)+.04*math.sin(t*4.6), .15*math.sin(t*.9)); shot((.15, -3.8, 1.1), (.05, -1.6, 1.9), (0, 13, 3.0), (0, 20, 4.1), E(0, 3.6, u), 33, t, .012)
def a5(u, t):
    inroom(.35); light(K1, (X+1.3, 3.2, .8), (X, 5, 1.8), 170, None, 95); giant(X-.10, 4.75, FZ-.02, .16, .04, None, .16+.03*math.sin(t*1.1)); put(L, X+.55, 1.25, -.15); look(L, .05, .10*math.sin(t*1.1), .12); light(K4, (X-.7, -.6, 2.0), (X+.5, 1.2, 1.45), 34, (.85, .90, 1), 45); light(K3, (X+2, .2, 1), (X+.5, 1.2, 1.3), 14, (1, .6, .34), 50); shot((X-.10, -1.05, 1.36), (X+.06, -.62, 1.44), (X+.28, 1.6, 1.50), (X+.26, 1.6, 1.56), E(0, 3, u), 32, t, .006)
def a6(u, t):
    inroom(.7); k = E(.25, 1.2, u); sash.location.z = 1.42*k; light(K1, (X+1.3, 3.2, .8), (X, 5, 1.8), 210, None, 95); giant(X-.15, 5.1, FZ+.05, .12, .05, None, .10); put(L, X+1.18, 2.35, F+.75); hold(L, 'R', 1.5+1.1*k, .1, -.2); hold(L, 'L', 1.4+1.1*k, .1, -.2); look(L, 0, 0, .35)
    c = E(1.1, 2.4, u); arm(X-.35, 4.55-.75*c, .15, 3.2, .72*c, .06*math.sin(u*7), .06*math.sin(u*5)) if c > 0 else None; light(K4, (X+1.4, -.4, 2.5), (X+.9, 2.4, 1.3), 30, (.7, .8, 1), 50); shot((X-.55, -1.9, 1.25), (X-.40, -1.2, 1.25), (X+.12, 3, 1.55), (X+.08, 3, 1.55), u/2.6, 27, t, .01)
def a7(u, t):
    inroom(.6); sash.location.z = 9; k = min(1, u/.55)**.55; giant(X-.06, 4.7-2.35*k, FZ-.06*k, .16, 0, None, .05*math.sin(t*41), 6.6); light(K1, (X+.9, .2, .6), (X, 2.6, 1.7), 170, (.95, .94, .84), 80); light(K4, (X-.8, -.6, 2.6), (X, 1.0, 1.2), 60, (.7, .82, 1), 60); shot((X, -1.4, 1.40), (X, -.35, 1.46), (X+.05, 3, 1.66), (X+.05, 3, 1.66), k, 27, t, .06)
# ------------------------------------------------ PART 4
def b0(u, t):
    y = 17-2.2*u; giant(.6, y, 12.0+.2*math.sin(u*4.6), .28, 0, 2.3*u+.5, .05*math.sin(u*2.3)); q = .16*math.sin(u*2.3); arm(-1.5, y-2.6, 8.4, 8.2, PI-.14, .10+q, .2); hx = -1.5+6.0*math.sin(-.10-q); put(H, -1.42-5.6*math.sin(.10+q)*1.0, y-3.5, 0, 1.55); [setattr(H[z], 'rotation_euler', (0, (-1 if z == 'R' else 1)*2.3, 0)) for z in 'RL']; gape(H, .8); look(H, 0, .10*math.sin(t*9), 0)
    P = [(-2.9, 5.6), (2.7, 6.2), (-3.2, 8.4), (-2.3, 3.4), (3.1, 9.0), (2.2, 3.7), (3.3, 11.5)]; [(put(p, a, b, -.35*(1 if a > 0 else -1)), wave(p, t, n*.2)) for n, (p, (a, b)) in enumerate(zip(CR, P))]
    light(K1, (-4, 3, 4), (0, y, 8), 7000); light(K2, (5, 36, 15), (0, y, 8), 20000); light(K4, (-.5, -3.5, 3.0), (0, 6, 1.2), 420, (.75, .84, 1), 75); light(K3, (-3.0, 6.0, 1.2), (-1.5, y-3.5, 2.6), 170, (1, .82, .62), 40); shot((.5, -2.8, 1.0), (.35, -3.6, 1.05), (-.5, 12, 4.7), (-.5, 12, 4.9), u/2.4, 28, t, .03)
def liein(p, k=1, z=.72, y=2.35): p['root'].location = (BX+1.55, y, z); p['root'].rotation_euler = (-PI/2, 0, 0); p['root'].scale = (.8*k,)*3
def moonroom(e=1): s.view_settings.exposure = 1.6; light(K2, (BX+3.2, -2.5, 5.0), (BX+.4, 3, .6), 700*e, (.42, .60, 1), 60)
def b1(u, t):
    moonroom(); c = E(.3, 2.0, u); liein(H); look(H, .22, 0, .10*math.sin(t*2)); eyes(H, 1.1, 1.1); blan.location = (BLH[0], BLH[1]-.75*(1-c), BLH[2]); arm(BX+.62, 3.05-.75*(1-c), 4.25, 4.3, PI+.06, -.22, 0); giant(BX-.55, 3.3, 3.0+.05*math.sin(t), .30, .30, None, .06*math.sin(t*1.1), 6.5); light(K1, (BX-2.2, .6, 1.4), (BX-.7, 4.0, 2.9), 170, None, 60); light(K4, (BX+2.2, .2, 2.4), (BX+1.5, 3.4, .8), 80, (.8, .88, 1), 45); shot((BX+2.5, -1.3, 1.9), (BX+2.2, -.7, 1.8), (BX+.75, 3.4, 1.55), (BX+.65, 3.4, 1.6), E(0, 3, u), 25, t, .01)
def b2(u, t):
    moonroom(.8); liein(H); look(H, .35, 0, 0); k = E(1.3, 2.5, u); light(K4, (BX-2.0+3.5*k, -.4, 1.6), mix((BX-2.0, 4.4, 1.7), (BX+1.55, 4.4, 1.7), k), 260, (1, .86, .62), 34); shot((BX-1.5, -.9, 1.45), (BX+1.15, -.9, 1.45), (BX-2.0, 4.3, 1.45), (BX+1.55, 4.3, 1.40), k, 27, t, .015)
def b3(u, t):
    moonroom(.5); put(L, BX+.45, 1.7, -.08); look(L, .10, .08*math.sin(t*1.3), 0); g = 1+.25*E(.4, 1.6, u); eyes(L, g, g); giant(BX-.70, 3.6, 2.55+.04*math.sin(t*1.4), .22, .18, None, .12, 6.5); light(K1, (BX-2.4, .8, 1.0), (BX-.7, 3.6, 2.4), 150, None, 60); light(K3, (BX+.1, -.2, .8), (BX+.45, 1.7, 1.45), 15, (1, .62, .34), 60); shot((BX+.10, -.55, 1.45), (BX+.16, -.15, 1.50), (BX+.24, 1.9, 1.62), (BX+.24, 1.9, 1.66), E(0, 1.8, u), 31, t, .006)
def b4(u, t):
    s.view_settings.exposure = 1.6; g = 1+1.05*E(1.1, 3.0, u); liein(H, g, .72, 3.51-1.16*g); blan.scale = (1, 1, 1+3.2*(g-1)); v = max(.06, 1-E(.2, .8, u)); eyes(H, 1, v); look(H, .05); day = u > 1.0; ph = (u-1.0)*9 if day else 0; an = (ph % PI); e = math.sin(an) if day else 0; warm = int(ph//PI) % 2 == 0
    light(K2, (BX+1.5-4.2*math.cos(an), .5, 1.2+3.6*math.sin(an)) if day else (BX+3.2, -2.5, 5), (BX+1.5, 3.2, .7), 900*e+(0 if day else 450), ((1, .74, .44) if warm else (.40, .58, 1)) if day else (.42, .60, 1), 70); light(K4, (BX+2.4, .4, 2.8), (BX+1.5, 3.4, .8), 28, (.8, .88, 1), 50); shot((BX+2.3, .2, 2.6), (BX+2.5, -.5, 3.0), (BX+1.5, 3.2, .75), (BX+1.5, 2.7, .75), E(.6, 3, u), 27, t, .006)
def b5(u, t):
    P = [(-1.9, 19.2), (1.95, 19.0), (-3.0, 17.6), (-.65, 18.6), (3.0, 17.0), (.75, 18.0), (.1, 16.2)]; crowd(t, 1, 1, P); put(L, .1, 20.4, F); wave(L, t, .4); [look(p, -.42) for p in CR+[L]]; light(K4, (-1.6, 25.6, 6.5), (0, 18.5, .8), 1500, (.80, .88, 1), 60); light(K2, (0, 8, 9), (0, 18, 1), 2600, (.42, .62, 1), 60); shot((.12, 28.2, 5.35), (.05, 27.0, 5.25), (.05, 20, 1.9), (.05, 19.5, 1.3), E(0, 3, u), 25, t, .012)
def b6(u, t):
    H['root'].scale = (2.35,)*3; put(H, -.12, 28.2, 0, 1.85); wave(H, t*.9, 0, E(.2, .8, u)); look(H, .22); light(K1, (-.7, 19, 3.4), W0+V((0, .6, 0)), 2300, (.86, .90, 1), 21); light(K2, (4, 44, 13), (0, 30, 9), 9000); crowd(t, 1, 1, [(-1.9, 18.2), (2.0, 18.0), (-3.0, 17.0), (-1.5, 16.2), (3.1, 16.6), (1.7, 15.8), (-2.4, 14.6)]); light(K4, (-2, 9, 3.4), (0, 16, 1), 200, (.6, .74, 1), 60); shot((.3, 11.0, 1.2), (.15, 15.8, 2.6), (0, 26.5, 4.0), (0, 26.5, 5.0), E(0, 3.4, u), 31, t, .012)
def boygiant(z, k=8.6, y=30.2): H['root'].scale = (k,)*3; put(H, 0, y, 0, z)
def b7(u, t):
    r = E(.15, 1.7, u); boygiant(-7.5*(1-r)); look(H, .30); eyes(H, 1.05, 1.05); smile(H, -1); wave(H, t*.6, 0, E(1.2, 2.0, u)); crowd(t, 1, 1, [(-2.4, 15.2), (2.5, 15.0), (-3.3, 13.6), (-1.5, 13.4), (3.3, 13.0), (1.6, 13.2), (-2.6, 11.2)]); light(K1, (-6, 17, 7), (0, 29, 11), 12000, (.92, .92, .84), 60); light(K2, (6, 46, 15), (0, 30, 9), 30000); light(K4, (-2, 6, 3.4), (0, 14, 1), 260, (.6, .74, 1), 60); shot((.5, 8.2, 1.0), (.3, 6.6, 1.0), (0, 27, 5.0), (0, 27, 8.0), E(0, 1.8, u), 24, t, .03+.05*(r > .02)*(r < .98))
def b8(u, t):
    P = [(-1.25, 2.6), (1.35, 2.9), (-2.1, 4.4), (-.55, 4.6), (2.2, 4.9), (.65, 4.4), (1.3, 6.2)]; [(put(p, a, b, 0), wave(p, t, n*.13)) for n, (p, (a, b)) in enumerate(zip(CR, P))]; put(NEW, .05, 1.55, 0); look(NEW, -.22*E(.5, 1.2, u), 0, .05*math.sin(t*3)); eyes(NEW, 1+.15*E(.6, 1.2, u), 1+.15*E(.6, 1.2, u)); light(K4, (-1.2, -1.6, 2.6), (0, 1.6, 1.0), 95, (.85, .90, 1), 50); light(K2, (2, 12, 6), (0, 3, 1), 1200); light(K1, (0, -3, 3), (0, 4, 1.2), 160, (.6, .74, 1), 60); shot((.12, -1.0, 1.0), (.08, -.5, 1.06), (.04, 1.6, 1.14), (.05, 1.6, 1.16), E(0, 2, u), 31, t, .008)
def b9(u, t):
    k = min(1, u/.6)**.6; boygiant(-5.0-1.3*k, 6.6, 9.5-2.0*k); H['root'].rotation_euler.x = .30*k; g = 1.45+.2*k; eyes(H, g, g*1.05); grin(H, 1+.10*k); look(H, .16, .10+.03*math.sin(t*41), .03*math.sin(t*53)); light(K4, (-1.6, .6, .6), (0, 6.5, 3.6), 1500, (.86, .92, 1), 60); light(K1, (4, 3, 8), (0, 7, 4), 700, (.5, .66, 1), 60); light(K2, (0, 26, 12), (0, 9, 4), 9000); shot((0, -1.8, 1.6), (0, -.6, 1.9), (0, 7, 3.7), (0, 7, 3.5), k, 28, t, .07)
_r = reset_pose
def fix(f):
    def g(u, t): sash.location.z = 0; blan.location = BLH; blan.scale = (1, 1, 1); h['lpt'].data.energy = 0; h['lantern'].location = FAR; f(u, t)
    return g
SH = {i+k: fix(f) for i, LS in ((0, (a0, a1, a2, a3, a4, a5, a6, a7)), (10, (b0, b1, b2, b3, b4, b5, b6, b7, b8, b9))) for k, f in enumerate(LS)}
go(SH)
