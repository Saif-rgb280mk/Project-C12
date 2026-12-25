"""TWO MOONS, all four parts.  Usage: python world.py MESHDIR OUTDIR still t1,t2 | edit EPISODE,... [dry | part/of]"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'blender'))
from stage import *
s = start(dict(col=(.030, .040, .085), dens=.016), 1.0); sky((.010, .012, .050), (.045, .050, .110), 1.0, .45); sun((-.25, -.8, -.6), .75, (.62, .66, 1), 3); h = street.scene(MD); camera()
for k in ('arm', 'body'): S['hide'].append(h[k])
h['ruin']['root'].location = (0, -300, 0); S['hide'] += [h['lantern']]; h['lpt'].data.energy = 0
for l in (h['torch'], h['inmoon']): l.data.energy = 0
for p in h['crowd']+[h['lady'], h['hero'], h['intro_hero']]: cast(p)
S['people'].remove(h['intro_hero']); h['intro_hero']['root'].location = FAR
SK1, SK2 = (.80, .58, .45), (.74, .50, .38); H = cast(person(FAR, 0, (.55, .03, .04), (.06, .08, .15), (.10, .05, .025), SK1, kid=True, smile=False)); SIS = cast(person(FAR, 0, (.55, .42, .06), (.20, .07, .22), (.10, .05, .025), SK1, kid=True, smile=False, bun=True)); SIS['sc'] = (.68,)*3
DAD = cast(person(FAR, 0, (.06, .16, .38), (.09, .07, .05), (.09, .045, .022), SK2)); mu = mat('must', (.09, .045, .022), .7); [box((.10, .03, .035), (.045*q, -.215, .185), mu, DAD['head'], .012, rot=(0, .25*q, 0)) for q in (-1, 1)]; DAD['mouth'].parent = DAD['head']
CR = [p for p in h['crowd']]+[h['lady']]; ALL = CR+[DAD]; em = moon_mat('peye', 2.6, (1, .95, .80))
for p in ALL: disc_eyes(p, em)
for p in CR: disc_eyes
# glasses: dark, with a painted moon that can be shown on each lens
gb = mat('lens', (.006, .006, .008), .08, spec=1); pw = mat('paint', (.80, .76, .62), .6, var=.5, vscale=14, col2=(.42, .40, .34)); GL = {}
for n, p in (('H', H), ('S', SIS)):
    g = empty((0, 0, 0), p['head']); a = [box((.155, .03, .13), (.098*q, -.232, .29), gb, g, .02) for q in (-1, 1)]+[box((.06, .02, .02), (0, -.232, .31), gb, g)]+[box((.015, .22, .02), (.236*q, -.12, .31), gb, g) for q in (-1, 1)]; b = [ball(.053, (.098*q, -.246, .29), pw, g, (1, .12, 1)) for q in (-1, 1)]; GL[n] = (a, b)
def glasses(n, on, paint=False): [setattr(o, 'hide_render', not on) for o in GL[n][0]]; [setattr(o, 'hide_render', not (on and paint)) for o in GL[n][1]]
# the thing: a body made of night, two moons for eyes
nt = mat('nightskin', (.010, .014, .032), .42, bump=.8, bscale=14, fog=False); T = load('moon', nt); mo = moon_mat('moons', 1.7); mem = [n for n in mo.node_tree.nodes if n.type == 'EMISSION'][0].inputs[1]; pk = mat('pupil', (.002, .002, .003), .2, fog=False)
EY = [ball(.152, (.2*q, -.13, .05), mo, T, n=64, k=36) for q in (-1, 1)]; PU = [ball(.05, (.2*q, -.262, .05), pk, T, (1, .5, 1), 48, 28) for q in (-1, 1)]
AM = load('arm', nt); AM['x'] = 1; S['hide'] += [T, AM]
def thing(x, y, z, K, blink=1, pupil=0, body=True, tilt=0, yaw=0, glow=1.7, one=False):
    T.location = (x, y, z); T.scale = (K,)*3; T.rotation_euler = (tilt, 0, yaw); T.hide_render = not body; mem.default_value = glow
    for i in (0, 1): EY[i].scale = (1, 1, max(.012, blink)); EY[i].hide_render = one and i == 1; PU[i].scale = (pupil, .5, pupil*max(.02, blink)); PU[i].hide_render = pupil < .02 or (one and i == 1)
def blinkat(u, t0, d=.34): return 1-max(0, 1-abs(u-t0)/(d/2))**.7
# lights
K1, K2, K3, RM = lamp(), lamp((1, .86, .60)), lamp((1, .60, .28)), lamp((.45, .55, 1), .8)
def moonlight(e=1): light(RM, (3, 34, 22), (0, 2, 0), 26000*e, (1, .90, .66), 60)
def front(x, y, z, e=60, col=(.72, .80, 1)): light(K1, (x-1.6, y-2.6, z+1.3), (x, y, z), e, col, 60); light(K2, (x+1.7, y-1.8, z-.2), (x, y, z), e*.35, (1, .86, .60), 60)
lits = [m for m in D.materials if m.name.startswith('lit')]; hk = [o for o in D.objects if o.name.startswith('box') and any(m and (m.name.startswith('lit') or m.name == 'gls') for m in o.data.materials)]; litm = [o.data.materials[0] for o in hk]; dark = D.materials['gls']; bulb = D.materials['bulb']; lampsp = [o for o in D.objects if o.type == 'LIGHT' and abs(o.data.energy-380) < 1]
def town(y=None):      # None: as usual.  A number: everything further than y is dark
    for o, m in zip(hk, litm): o.data.materials[0] = m if y is None else (dark if o.matrix_world.translation.y > y else (m if m != dark else lits[int(abs(o.matrix_world.translation.y)*7) % len(lits)]))
    for l in lampsp: l.data.energy = 380 if y is None or l.location.y < y else 0
    for n in bulb.node_tree.nodes:
        if n.type == 'BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value = 14 if y is None or y > 12 else .1
# phone with a message
ph = empty(FAR); S['hide'].append(ph); box((.50, .05, 1.0), (0, .03, 0), mat('phone', (.01, .01, .012), .3, fog=False), ph, .05); box((.45, .01, .92), (0, 0, 0), mat('screen', (.012, .016, .030), .5, emit=1.0, fog=False), ph); PT = []
fnt = D.fonts.load('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf')
def text(body, size, loc, m, par): c = D.curves.new('tx', 'FONT'); c.body = body; c.font = fnt; c.size = size; c.align_x = 'CENTER'; c.align_y = 'CENTER'; c.materials.append(m); o = link(D.objects.new('tx', c), par); o.location = loc; o.rotation_euler = (PI/2, 0, 0); return o
wh, rd, yl = mat('twh', (1, 1, 1), emit=2.2, fog=False), mat('trd', (1, .07, .05), emit=2.6, fog=False), mat('tyl', (1, .80, .30), emit=2.2, fog=False)
MSG = [text('WARNING', .088, (0, -.012, .30), rd, ph), text('DO NOT LET\nIT SEE\nYOUR EYES', .080, (0, -.012, -.02), wh, ph)]; CAL = [text('TONIGHT', .062, (0, -.012, .33), wh, ph), text('NEW\nMOON', .105, (0, -.012, .12), yl, ph), text('no moon in\nthe sky', .058, (0, -.012, -.17), wh, ph)]
def phone(x, y, z, cal=False, tilt=0): ph.location = (x, y, z); ph.rotation_euler = (tilt, 0, 0); [setattr(o, 'hide_render', cal) for o in MSG]; [setattr(o, 'hide_render', not cal) for o in CAL]
sc_ = mat('mini', (.55, .70, 1), emit=3.5, fog=False); MP = []
for p in CR[:7]+[DAD]: b = empty((0, -.03, -.30), p['eR']); o = box((.13, .02, .24), (0, -.08, -.06), mat('phone', (.01, .01, .012), .3), b, .01); q = box((.115, .012, .21), (0, -.066, -.06), sc_, b); MP += [o, q]
def phones(on): [setattr(o, 'hide_render', not on) for o in MP]
# the kitchen, 200 m away
KX = 200; kw = mat('kwall', (.42, .36, .24), .9, var=.25, vscale=3, fog=False); kf = mat('kfloor', (.30, .20, .12), .5, var=.4, vscale=3, stretch=(1, 7, 1), fog=False); G, _ = room(KX, 5, 5.4, 2.9, kw, kf, [(-.75, 1.75, 1.5, 1.2)]); cab = mat('cab', (.14, .26, .27), .6, var=.2, fog=False); wtp = mat('wtop', (.50, .47, .42), .35, fog=False); stv = mat('stove', (.05, .05, .055), .25, spec=.8, fog=False)
box((5, .75, .95), (0, 2.25, .475), cab, G, .01); box((5, .80, .06), (0, 2.23, .98), wtp, G, .01); box((.95, .74, .08), (.75, 2.22, 1.0), stv, G, .01); [box((.95, .42, .75), (x, 2.45, 2.25), cab, G, .015) for x in (.75, 1.75)]; [box((.03, .03, .2), (x, 2.22, 2.05), wtp, G) for x in (.5, 1.5)]
pan = empty((.75, 1.98, 1.09), G); tube([(.17*math.cos(a), .17*math.sin(a), 0) for a in np.linspace(0, 2*PI, 22)], .022, stv, pan); ball(.165, (0, 0, -.01), stv, pan, (1, 1, .1)); ball(.13, (0, 0, .02), mat('cake', (.75, .45, .15), .8, var=.4, fog=False), pan, (1, 1, .16)); tube([(0, -.17, 0), (0, -.5, .02)], .018, stv, pan)
box((1.7, .95, .07), (-.3, -.6, .80), kf, G, .02); [box((.08, .08, .78), (-.3+.72*a, -.6+.38*b, .39), kf, G) for a in (-1, 1) for b in (-1, 1)]; ball(.19, (-.3, -.55, .85), wtp, G, (1, 1, .10)); [ball(.14, (-.3, -.55, .875+.035*i), D.materials['cake'], G, (1, 1, .14)) for i in range(4)]; box((.05, .05, .03), (-.3, -.55, 1.02), mat('butter', (.95, .80, .25), .4, fog=False), G, .01)
box((7, .1, 6), (-.5, 5.2, 2), mat('dawn', (.95, .62, .42), emit=1.3, fog=False), G)
def crowd(n, face, rows, moon=False, t=0):
    for i, p in enumerate(CR[:n]): x, y = rows[i]; put(p, x, y, face+(.10*math.sin(i*2.1))); moon_on(p, 1 if moon else 0)
ROW = [(-1.35, 3.2), (1.25, 2.9), (-2.4, 5.2), (2.5, 5.0), (-.4, 6.4), (1.0, 7.6), (-2.0, 8.6), (2.4, 9.0)]
def reset(): drips(0); glasses('H', 0); glasses('S', 0); phones(0); town(); thing(*FAR, 1); T.location = FAR
def far(z=30, **k): thing(0, 82, z, 32, **k)
# ------------------------------------------------ PART 1
def a0(u, t): reset(); far(31, body=False); moonlight(); shot((-.6, -9, 1.3), (-.3, -7.0, 1.5), (0, 40, 15.5), (0, 40, 17.5), E(0, 2.4, u), 27, t, .02)
def a1(u, t):
    reset(); far(30, body=False); moonlight(.7); phones(1); crowd(8, PI, ROW); put(DAD, .15, 2.0, PI); put(H, -.75, 1.35, PI); look(H, -.2)
    for i, p in enumerate(CR[:7]+[DAD]): hold(p, 'R', 1.9+.1*math.sin(i), .05, -.4+.04*math.sin(t*2+i)); look(p, -.2)
    light(K1, (-2, -4, 3), (0, 3, 1.4), 260); shot((.5, -2.2, 1.35), (.3, -1.4, 1.5), (0, 30, 9.0), (0, 30, 10.0), u/2.2, 25, t, .03)
def a2(u, t): reset(); b = blinkat(u, 1.05, .5); far(30, blink=b, pupil=E(1.05, 1.15, u)*(1.0-.25*E(1.3, 1.9, u)), body=u > 1.05); light(RM, (30, 130, 60), (0, 82, 28), 900000*E(1.0, 1.4, u), (.45, .55, 1), 60); shot((0, -8, 1.5), (0, -4, 1.5), (0, 82, 30.5), (0, 82, 30.0), u/2, 60, t, .15)
def a3(u, t): reset(); far(30, body=False); crowd(8, 0, ROW); phones(1); [hold(p, 'R', 1.2, .05, -.7) for p in CR[:7]]; phone(0, -.9, 1.32, tilt=-.05+.02*math.sin(t*9)); light(K1, (-2, -3, 3), (0, 3, 1.4), 200); shot((.02, -2.55, 1.34), (.0, -2.25, 1.33), (0, 0, 1.32), (0, 0, 1.31), u/2.4, 34, t, .012, 2.8, (0, -.9, 1.3))
def a4(u, t):
    reset(); crowd(8, 0, ROW); d = E(.1, .6, u); put(DAD, .05, 2.2, 0); put(H, -.85, 1.7, 0)
    for i, p in enumerate(CR+[H]): look(p, .55*E(.05+.05*i, .5+.05*i, u)); smile(p, -1)
    look(H, .5*d, 0, 0); look(DAD, -.40-.05*u); smile(DAD, .4); front(0, 2.2, 1.5, 130); light(RM, (0, -14, 14), (0, 3, 1), 7000, (1, .90, .66), 40); shot((.3, -1.5, 1.05), (.12, -.7, 1.15), (0, 2.5, 1.45), (.04, 2.4, 1.60), u/2.2, 28, t, .015)
def a5(u, t):
    reset(); crowd(8, PI, [(-2.6, 6.0), (2.4, 5.6), (-3.0, 8), (3.0, 8), (-1.6, 9.8), (1.8, 10), (-3, 11), (3.1, 12)]); [look(p, .5) for p in CR]; up = 5.2*E(1.7, 3.6, u)**1.5; put(DAD, 0, 4.6, 0, up); look(DAD, -.45); put(H, -.95, 2.2, PI-.4); look(H, -.25*E(1.4, 2, u))
    if up > .02: [setattr(DAD[q], 'rotation_euler', (0, (-1 if q == 'R' else 1)*.35, 0)) for q in 'RL']
    AM.location = (.12, 4.95, 12.5-4.0*E(0, 1.6, u)+up); AM.scale = (9.5,)*3; AM.rotation_euler = (PI, 0, .0); light(K1, (-4, -1, 3), (0, 4.6, 4), 900); light(RM, (4, 15, 13), (0, 4.6, 4), 9000, (.80, .86, 1), 60); light(K2, (1.5, 1, .6), (0, 4.6, 2.6), 260); shot((.9, -3.0, .8), (.7, -2.2, .7), (0, 4.6, 3.0), (0, 4.6, 4.6), E(0, 3.4, u), 25, t, .02)
def kitchen(e=1): S['s'].view_settings.exposure = 1.5; light(RM, (KX-2.4, 4.8, 3.4), (KX+.3, .2, .7), 900*e, (1, .80, .56), 60); light(K1, (KX+1.8, -1.8, 2.6), (KX, 1, 1), 150*e, (.72, .82, 1), 90); light(K2, (KX-1.8, -1.5, 2.6), (KX+.7, 1.6, 1.2), 110*e, (1, .84, .62), 80)
def a6(u, t): reset(); kitchen(); put(DAD, KX+.75, 1.45, PI); hold(DAD, 'R', .95+.05*math.sin(t*5), .0, -.55); put(H, KX-.35, -1.25, PI); H['root'].location.z = .10; shot((KX-.05, -2.62, 1.75), (KX+.05, -2.45, 1.70), (KX+.18, 1.2, 1.10), (KX+.30, 1.2, 1.18), u/2.4, 25, t, .01)
def a7(u, t): reset(); kitchen(.75); r = E(.7, 1.9, u); put(DAD, KX+.75, 1.35, PI*(1-r)); moon_on(DAD, 1); look(DAD, .04, .10*r); smile(DAD, 1.25); shot((KX+.50, -1.0, 1.55), (KX+.62, -.35, 1.58), (KX+.72, 1.3, 1.45), (KX+.74, 1.3, 1.52), E(0, 2, u), 38, t, .01)
def a8(u, t): reset(); S['s'].view_settings.exposure = 1.1; k = min(1, u/.7)**.6; put(DAD, KX+.75, .9, 0); moon_on(DAD, 1.25+.2*k); look(DAD, .05, .16+.04*math.sin(t*41), .04*math.sin(t*53)); grin(DAD, 1+.10*k); light(K1, (KX+.4, -.8, .7), (KX+.75, .9, 1.5), 34, (.80, .88, 1), 60); light(K2, (KX+2, 0, 2.5), (KX+.75, .9, 1.5), 12, (1, .7, .4), 60); shot((KX+.70, -1.1, 1.46), (KX+.73, -.30, 1.52), (KX+.75, .9, 1.50), (KX+.75, .9, 1.51), k, 36, t, .04)
def a9(u, t):      # everybody looking up, two moons in every eye
    reset(); crowd(8, 0, ROW); put(DAD, .15, 2.0, 0); put(H, -.75, 1.35, 0); k = E(.1, .9, u)
    for i, p in enumerate(CR+[DAD, H]): look(p, -.50*E(.03*i, .5+.03*i, u), .02*math.sin(t*2+i))
    for p in CR+[DAD]: moon_on(p, .8*k)
    eyes(H, 1.1, 1.1); front(0, 2.2, 1.5, 150); light(RM, (0, -14, 16), (0, 3, 1), 9000, (1, .90, .66), 40); shot((.35, -1.9, 2.5), (.15, -1.1, 2.7), (0, 3.0, 1.45), (0, 3.0, 1.5), E(0, 2, u), 27, t, .014)
# ------------------------------------------------ PART 2
YARD = (0, 3.0)
def b0(u, t): reset(); far(29, pupil=.8, tilt=.05); put(DAD, 0, 2.6, 0); moon_on(DAD, 1); look(DAD, -.16+.02*math.sin(t*1.3), .03*math.sin(t)); smile(DAD, 1.2); front(0, 2.6, 1.5, 120); light(RM, (2, 9, 5), (0, 2.6, 1.5), 900, (1, .9, .66), 40); shot((-.25, .35, 1.15), (-.10, .95, 1.30), (0, 2.6, 1.42), (0, 2.6, 1.52), E(0, 2.3, u), 32, t, .01)
def b1(u, t): reset(); far(30, pupil=.8); moonlight(.8); put(DAD, 0, 5.5, PI); look(DAD, -.4); put(H, -1.0, -.6, PI); look(H, 0, 0, -.15); light(K1, (-3, -5, 3), (-.5, 1, 1), 260); shot((-1.5, -3.4, 1.35), (-1.3, -2.8, 1.40), (.2, 30, 9), (.2, 30, 9.6), u/2.4, 26, t, .015)
def rowd(n, face, moon=True): crowd(n, face, [(-1.0, 4.4), (1.15, 4.1), (-2.1, 5.6), (2.3, 5.7), (-.1, 7.0), (1.3, 8.3), (-1.7, 8.8), (2.9, 9.0)], moon)
def b2(u, t): reset(); rowd(8, 0); put(DAD, .1, 3.0, 0); moon_on(DAD, 1); [look(p, -.42, .02*math.sin(t+i)) for i, p in enumerate(ALL)]; front(0, 3.6, 1.6, 240); light(RM, (0, -14, 14), (0, 4, 1), 5200, (1, .90, .66), 40); shot((-1.9, -1.5, 1.2), (-.9, -1.5, 1.35), (0, 4, 1.7), (0, 4, 1.75), u/2.2, 25, t, .012)
def b3(u, t):
    reset(); far(30, pupil=.8); moonlight(.7); rowd(8, PI); put(DAD, .1, 3.0, PI); r = E(.75, .95, u)
    for i, p in enumerate(ALL): p['root'].rotation_euler.z = PI*(1-r)+.05*math.sin(i*2); look(p, -.30*(1-r)); moon_on(p, 1)
    light(K1, (-2, -4, 3), (0, 4, 1.4), 420); shot((0, -2.3, 1.5), (0, -1.5, 1.5), (0, 20, 4.6), (0, 20, 3.8), u/2.2, 27, t, .012)
def b4(u, t): reset(); put(SIS, .30, 1.3, .30); put(H, -.42, 1.5, -.25); look(H, 0, 0, .35); look(SIS, -.12, .03*math.sin(t*3), -.35); light(K1, (-1.2, -1.6, 1.6), (0, 1.4, .95), 75); light(K2, (2.2, .5, 1.8), (0, 1.4, 1), 45, (1, .7, .4)); light(RM, (0, 7, 5), (0, 1.4, 1), 700, (1, .9, .66), 40); shot((.05, -.95, .85), (.08, -.65, .90), (0, 1.4, 1.02), (.02, 1.4, 1.02), u/2.6, 30, t, .01, 2.8, (0, 1.2, 1))
def b5(u, t):
    reset(); put(H, 0, 1.6, 0); glasses('H', 1); g = E(.05, .5, u); GL['H'][0][0].parent.location = (0, -.05*(1-g), .30*(1-g)); hold(H, 'R', 2.0*g*(1-E(.8, 1.2, u)), -.12, -.7); light(K1, (-1.4, -1.0, 1.7), (0, 1.6, 1.2), 80); light(K2, (1.6, .2, .9), (0, 1.6, 1.2), 30, (1, .86, .6)); light(RM, (1, 7, 5), (0, 1.6, 1), 900, (1, .9, .66), 40); shot((0, -.05, 1.02), (0, .25, 1.10), (0, 1.6, 1.18), (0, 1.6, 1.20), u/1.3, 34, t, .01)
def lanes(t, moon=True):
    for i, p in enumerate(CR): q = -1 if i % 2 else 1; put(p, 1.15*q, 1.2+1.35*i, -q*PI/2*.9); moon_on(p, 1); look(p, -.05, 0, 0)
def b6(u, t):
    reset(); lanes(t); y = 5.2-.95*u; put(H, 0, y, 0); walk(H, t); H['root'].rotation_euler.z = 0; glasses('H', 1); GL['H'][0][0].parent.location = (0, 0, 0); light(K1, (-.6, y-4, 2.6), (0, y, 1), 170); light(RM, (0, y+8, 6), (0, y, 1), 2000, (1, .9, .66), 50); shot((.05, y-2.3, 1.02), (.05, y-2.2, 1.05), (0, y, 1.10), (0, y, 1.12), 0, 26, t, .02)
def b7(u, t):
    reset(); put(H, -.55, 1.5, 0); glasses('H', 1); GL['H'][0][0].parent.location = (0, 0, 0); r = E(.75, 1.7, u); put(DAD, .42, 2.7, PI*.55*(1-r)); moon_on(DAD, 1); DAD['head'].rotation_euler = (0, 0, 0); look(H, 0, 0, .30*E(1.4, 1.9, u)); rowd(8, .2); light(K1, (-1.4, -1.4, 2), (0, 2, 1.2), 110); light(RM, (0, 9, 6), (0, 2, 1), 1500, (1, .9, .66), 50); shot((-.10, -.95, 1.20), (-.02, -.55, 1.28), (-.05, 2.2, 1.28), (.08, 2.4, 1.40), E(0, 2, u), 30, t, .01)
def b8(u, t): reset(); put(DAD, 0, 2.0, 0); DAD['root'].rotation_euler.x = .20; moon_on(DAD, 1); look(DAD, .12, .18*math.sin(u*1.1)); smile(DAD, 1.3); hold(DAD, 'R', 1.35*E(1.0, 1.9, u), .05, -.15); far(29, pupil=.8, tilt=.05); front(0, 1.7, 1.5, 90); light(RM, (0, 9, 6), (0, 2, 1.4), 1100, (1, .9, .66), 50); shot((.05, -.10, 1.05), (.03, .12, 1.12), (0, 1.8, 1.50), (0, 1.8, 1.50), u/3, 27, t, .01)
def b9(u, t): reset(); k = min(1, u/.8)**.6; thing(0, 26-6*k, 7.6, 10.5, pupil=1.0+.35*k, tilt=.22, yaw=.03*math.sin(t*37), glow=1.9); put(DAD, 0, 5, 0); moon_on(DAD, 1.1); smile(DAD, 1.5); light(RM, (14, 34, 18), (0, 22, 7), 60000, (.5, .6, 1), 60); light(K1, (-5, 6, 1.5), (0, 20, 7), 3200, (.8, .86, 1), 50); shot((0, -.5, 1.2), (0, 1.0, 1.3), (0, 20, 6.2), (0, 20, 6.9), k, 29, t, .06)
# ------------------------------------------------ PART 3
def pair(y, t, wk=0):
    put(H, -.36, y, 0); put(SIS, .42, y+.12, 0)
    if wk: walk(H, t); walk(SIS, t, 1.4); H['root'].rotation_euler.z = SIS['root'].rotation_euler.z = 0
    for n in 'HS': glasses(n, 1, True); GL[n][0][0].parent.location = (0, 0, 0)
def c0(u, t):
    reset(); pair(1.5, t)
    for n, a in (('H', .3), ('S', .55)): GL[n][0][0].parent.location = (0, -.04*(1-E(a, a+.5, u)), .34*(1-E(a, a+.5, u)))
    light(K1, (-1.2, -1.4, 1.7), (0, 1.5, 1), 90); light(K2, (1.8, .2, .9), (0, 1.5, 1), 40); light(RM, (0, 8, 6), (0, 1.5, 1), 1200, (1, .9, .66), 50); shot((0, -.75, .92), (0, -.35, 1.0), (.02, 1.5, .98), (.02, 1.5, 1.02), E(0, 2.6, u), 28, t, .01)
def c1(u, t): reset(); lanes(t); y = 6.2-.95*u; pair(y, t, 1); light(K1, (-.6, y-4, 2.6), (0, y, 1), 180); light(RM, (0, y+8, 6), (0, y, 1), 2200, (1, .9, .66), 50); shot((.5, y-2.6, .75), (-.3, y-2.5, .9), (0, y, 1.05), (0, y, 1.10), u/2.4, 25, t, .02)
def c2(u, t): reset(); pair(1.5, t); put(DAD, .05, 2.75-.35*u, 0); moon_on(DAD, 1); DAD['root'].rotation_euler.x = .12+.05*u; look(DAD, .10, .22*math.sin(u*1.6)); smile(DAD, 1.2); light(K1, (-1.2, -1.2, 2), (0, 2, 1.2), 100); light(RM, (0, 9, 6), (0, 2, 1), 1500, (1, .9, .66), 50); shot((.02, -.75, 1.12), (.02, -.55, 1.18), (.02, 2, 1.26), (.02, 2, 1.30), u/2, 28, t, .01)
def c3(u, t):
    reset(); k = E(.2, 2.8, u); thing(0, 46-12*k, 33-15*k, 17, pupil=.9, tilt=.05+.42*k, glow=1.7); rowd(8, PI); [look(p, -.4) for p in CR]; put(H, -.4, 1.4, PI); put(SIS, .42, 1.5, PI); look(H, -.3*k); look(SIS, -.3*k); moonlight(.5*(1-k)); light(K1, (12, 60, 34), (0, 36, 18), 160000, (.5, .6, 1), 60); light(K2, (-3, -6, 3), (0, 3, 1), 300, (.72, .8, 1), 60); shot((.2, -3.2, 1.1), (.1, -2.6, .95), (0, 30, 12.5), (0, 30, 12.0), k, 22, t, .02+.03*k)
def c4(u, t): reset(); thing(1.0*math.sin(u*1.2)-.4, 12.5, 4.6-.35*E(0, 2, u), 5.4, pupil=.75, tilt=.30, yaw=.16*math.sin(u*1.2+.4), glow=1.3); put(H, -.42, 1.2, PI); put(SIS, .42, 1.3, PI); light(K1, (6, 17, 9), (0, 12, 4.5), 9000, (.5, .6, 1), 60); light(K2, (-2.6, 5, .6), (0, 12, 4.4), 700, (.8, .86, 1), 60); light(K3, (2, -1, 2.5), (0, 1.2, 1), 40, (.6, .7, 1), 60); shot((.05, -1.9, 1.0), (.03, -1.5, 1.02), (0, 8, 2.7), (0, 8, 2.8), u/2.6, 25, t, .012)
def c5(u, t): reset(); pair(1.5, t); [setattr(p['head'], 'rotation_euler', (.02*math.sin(t*27+i), 0, .018*math.sin(t*33+i))) for i, p in enumerate((H, SIS))]; light(K1, (.9*math.sin(u*1.5), -3.2, 3.2), (0, 1.5, 1), 230, (1, .93, .74), 32); light(RM, (0, 8, 6), (0, 1.5, 1), 700, (.5, .6, 1), 50); shot((0, -.6, .98), (0, -.2, 1.02), (.02, 1.5, 1.02), (.02, 1.5, 1.05), u/1.8, 32, t, .01)
def c6(u, t): reset(); thing(0, 12, 5.2, 5.4, blink=blinkat(u, .55, .5), pupil=.75, tilt=.30, glow=1.5); light(K1, (6, 17, 9), (0, 12, 4.5), 9000, (.5, .6, 1), 60); light(K2, (-2.6, 5, .6), (0, 12, 4.4), 900, (.8, .86, 1), 60); shot((0, -.4, 2.4), (0, .2, 2.5), (0, 12, 5.3), (0, 12, 5.3), u/1.2, 54, t, .02)
def c7(u, t): reset(); rowd(8, 0); put(DAD, .1, 3.0, 0); b = blinkat(u, .45, .42); [(moon_on(p, max(.06, b)), look(p, -.05)) for p in ALL]; [setattr(e, 'scale', (1, .3, max(.06, b))) for p in ALL for e in p['moon']]; front(0, 3.4, 1.6, 240); light(RM, (0, 12, 8), (0, 4, 1), 2400, (1, .9, .66), 50); shot((0, -1.2, 1.4), (0, -.8, 1.45), (0, 4, 1.6), (0, 4, 1.62), u/1.2, 27, t, .01)
def c8(u, t):
    reset(); pair(1.5, t); look(H, 0, 0, .5*E(.7, 1.1, u)); look(SIS, 0, 0, -.5*E(.7, 1.1, u)); AM.location = (-.1, 2.5, 5.9-2.6*E(.9, 2.3, u)); AM.scale = (5.2,)*3; AM.rotation_euler = (PI+.12, 0, 0); light(K1, (0, -2.8, 2.6), (0, 1.5, 1.1), 170, (1, .93, .74), 50); light(RM, (2.5, 7, 6), (0, 2.2, 2), 2600, (.6, .7, 1), 50); shot((0, -1.0, .9), (0, -1.3, .95), (.02, 1.5, 1.05), (.02, 1.7, 1.45), E(.6, 2.3, u), 28, t, .01)
def c9(u, t): reset(); k = min(1, u/.7)**.6; thing(-.2*3.2, 7.2-3.0*k, 2.6, 3.2, pupil=1.5-1.0*k, tilt=.05, yaw=.03*math.sin(t*39), glow=1.7); light(K1, (3, 3, 4), (0, 5, 2.6), 500, (.6, .7, 1), 60); shot((0, -.6, 2.6), (0, .1, 2.65), (-.05, 6, 2.72), (-.02, 6, 2.72), k, 30, t, .05)
DR = []; dp = mat('drip', (.80, .76, .62), .35)
for q in (-1, 1):
    for j, x in enumerate((-.028, .004, .030)): o = box((.013, .010, 1), (0, 0, 0), dp, SIS['head'], .004); o['h'] = (.098*q+x, .24-.02*(j == 1), (.10, .19, .13)[j]*(1.15 if q > 0 else .8)); DR.append(o); S['hide'].append(o)
def drips(k):
    for o in DR: x, z, L = o['h']; L = max(.004, L*k); o.scale = (1, 1, L); o.location = (x, -.246, z-L/2); o.hide_render = k <= .01
def c10(u, t): reset(); pair(1.5, t); drips(E(.9, 3.0, u)); H['root'].location.x = -.62; look(H, 0, 0, .55*E(1.5, 1.9, u)); look(SIS, .02*math.sin(t*31), .02*math.sin(t*27), 0); light(K1, (-.9, -1.0, 1.7), (.42, 1.6, 1), 70, (1, .93, .78), 50); light(K2, (2.0, .4, .9), (.42, 1.6, 1), 40, (.6, .7, 1)); light(RM, (0, 8, 6), (0, 1.5, 1), 1000, (.5, .6, 1), 50); shot((.30, -.35, .98), (.38, .25, 1.02), (.30, 1.6, 1.0), (.41, 1.6, 1.00), E(0, 2.6, u), 31, t, .012)
def b10(u, t): reset(); kitchen(.42); put(DAD, KX-.3, .28, 0); moon_on(DAD, 1.05); look(DAD, .06, .22*E(1.2, 2.8, u), 0); smile(DAD, 1.2); put(H, KX-.82, -1.75, PI-.25); H['root'].location.z = -.05; light(K3, (KX-.3, -.5, 2.6), (KX-.3, 0, .9), 60*(1-.6*(math.sin(t*23) > .8)), (1, .70, .38), 60); shot((KX-.12, -2.55, 1.42), (KX-.28, -1.75, 1.42), (KX-.3, .3, 1.25), (KX-.3, .3, 1.42), E(0, 3.0, u), 30, t, .010)
# ------------------------------------------------ PART 4
def d0(u, t): reset(); S['s'].view_settings.exposure = .9; thing(-.2*9, 9.6, 10-.05*9, 9, pupil=.55, glow=1.25); put(H, 0, 5.6, 0, 9.05+.05*math.sin(t*2)); [setattr(H[q], 'rotation_euler', (0, (-1 if q == 'R' else 1)*(.6+.2*math.sin(t*9)), 0)) for q in 'RL']; look(H, 0, .06*math.sin(t*6), .1); AM.location = (.25, 6.3, 5.0); AM.scale = (7,)*3; AM.rotation_euler = (.05, 0, PI); light(K1, (-1.5, 2.4, 10.6), (0, 5.6, 10), 70, (.75, .83, 1), 60); light(RM, (5, 9, 12), (0, 5.8, 9), 900, (1, .9, .66), 60); shot((.1, 1.7, 9.9), (.05, 2.5, 10.05), (0, 6, 10.0), (0, 6, 10.1), E(0, 2.6, u), 26, t, .02)
BL = []; wq = mat('refl', (1, .36, .04), emit=1.5, fog=False)
import random as _r; _q = _r.Random(5)
for i in range(46): a = -1.0+2.0*(i % 23)/22+_q.uniform(-.02, .02); z = -.42+.13*(i//23)+_q.uniform(-.03, .05); BL.append(box((.045, .012, .06), (.98*math.sin(a)*math.cos(z)*1.02, -.98*math.cos(a)*math.cos(z)*1.03, 1.02*math.sin(z)), wq, None, rot=(z*.9, 0, a)))
RE = empty(FAR); S['hide'].append(RE); [setattr(o, 'parent', RE) for o in BL]
def d1(u, t): reset(); K = 5; thing(-.2*K, 6, 3, K, pupil=.8-.2*E(0, 2, u), glow=.75); RE.location = (0, 6-.13*K, 3+.05*K); RE.scale = (.152*K,)*3; light(K1, (-2, 1, 4), (0, 5, 3.2), 90, (.7, .8, 1), 60); shot((.25, 2.9, 3.2), (.12, 3.4, 3.2), (.02, 6, 3.2), (0, 6, 3.18), E(0, 2.6, u), 34, t, .01)
def d2(u, t): reset(); put(H, 0, 5.6, 0, 9.0); [setattr(H[q], 'rotation_euler', (-2.3, (-1 if q == 'R' else 1)*-.35+.05*math.sin(t*17), 0)) for q in 'RL']; gape(H, .95+.05*math.sin(t*30), 1.1); look(H, .22, .03*math.sin(t*19)); AM.location = (.25, 6.3, 4.95); AM.scale = (7,)*3; AM.rotation_euler = (.05, 0, PI); light(K1, (-1.2, 2.6, 8.8), (0, 5.6, 10), 75, (.8, .86, 1), 60); light(RM, (3, 9, 12), (0, 5.6, 10), 1300, (1, .9, .66), 60); shot((.15, 3.2, 9.5), (.08, 3.7, 9.7), (0, 5.6, 10.1), (0, 5.6, 10.15), u/1.4, 28, t, .03)
def d3(u, t): reset(); y = 34-21*u; town(y); far(30, pupil=.7, glow=1.7*(1-E(1.2, 2.3, u))+.05); light(K1, (0, -12, 6), (0, 6, 0), 700, (.5, .6, 1), 60); shot((-1.8, -9, 3.0), (-1.6, -8, 2.8), (1.6, 40, 9.5), (1.2, 40, 10), u/2.4, 25, t, .015)
def d4(u, t): reset(); town(-99); far(29, pupil=.7, glow=1.5*(1-E(.1, 1.2, u))**2+.012, yaw=.35*math.sin(u*2)); light(RM, (40, 130, 60), (0, 82, 26), 700000, (.40, .5, 1), 60); shot((0, -8, 1.5), (0, -6, 1.5), (0, 82, 28.5), (0, 82, 28), u/2, 48, t, .05)
def d5(u, t):
    reset(); town(-99); d = E(0, 1.4, u); put(H, 0, 4, 0, 3.4*(1-d)); AM.location = (.12, 4.3, 7.75+3.4*(1-d)+9*E(1.7, 3.0, u)); AM.scale = (7,)*3; AM.rotation_euler = (PI, 0, 0); far(30-.0*u, body=True, glow=.012); T.location.y = 60+16*u; T.rotation_euler.z = PI*E(1.4, 2.2, u); look(H, -.25, 0, 0); light(K1, (-3, -1, 3), (0, 4, 1.4), 330, (.6, .7, 1), 60); light(RM, (30, 110, 60), (0, 70, 22), 700000, (.40, .5, 1), 60); light(K2, (2, 8, 5), (0, 4, 1.5), 500, (.6, .7, 1), 60); shot((.4, -1.6, .9), (.3, -1.2, .9), (0, 6, 2.6), (0, 6, 2.6), u/3, 25, t, .012)
def d6(u, t):
    reset(); k = 1-E(.75, 1.2, u); put(DAD, .28, 2.0, -.15); moon_on(DAD, 1 if k > .55 else 0)
    if .75 < u < 1.35: hold(DAD, 'R', 1.35, .42, -1.75); hold(DAD, 'L', 1.35, .42, -1.75)
    b = blinkat(u, 1.9, .26); [setattr(e, 'scale', (1, .35, 1.55*max(.08, b))) for e in DAD['eyes']]; smile(DAD, .8 if u > 1.4 else .2); look(DAD, .12, 0, .1); put(H, -.55, 1.7, 1.9); look(H, -.2); light(K1, (-1.4, -.8, 2.0), (.1, 2, 1.4), 95, (.8, .86, 1), 60); light(K2, (1.8, .4, 1.4), (.2, 2, 1.4), 60, (1, .75, .42), 60); light(RM, (0, 8, 5), (0, 2, 1.4), 500, (.5, .6, 1), 50); shot((.05, -.35, 1.30), (.12, -.05, 1.36), (.10, 2, 1.40), (.16, 2, 1.46), u/2.4, 29, t, .01)
def d7(u, t): reset(); thing(-.2*32, 82, 26, 32, body=False, one=True, glow=1.5); T.location.x = .2*32; moonlight(.8); put(DAD, .05, 2.2, PI); put(H, -.68, 2.0, PI); put(SIS, .72, 2.0, PI); [look(p, -.22) for p in (DAD, H, SIS)]; hold(DAD, 'R', .1, .55, 0); light(K1, (-3, -4, 3), (0, 2, 1), 260); shot((.35, -3.2, 1.15), (.25, -2.6, 1.2), (0, 40, 11.5), (0, 40, 12.0), u/2.4, 27, t, .012)
def d8(u, t): reset(); town(); phone(0, -.9, 1.32, True, -.05+.015*math.sin(t*3)); light(K1, (-2, -3, 3), (0, 3, 1.4), 200); shot((.02, -2.75, 1.34), (.0, -2.30, 1.35), (0, 0, 1.32), (0, 0, 1.33), u/2.4, 34, t, .012, 2.8, (0, -.9, 1.3))
def d9(u, t): reset(); thing(.2*32, 82, 26, 32, body=False, one=True, pupil=E(.95, 1.1, u)*(1.3-.5*E(1.2, 1.7, u)), blink=blinkat(u, .8, .5), glow=1.6); moonlight(.8); k = E(.8, 1.5, u); shot((0, -6, 1.4), (0, -6, 1.4), (0, 82, 24), (0, 82, 27.3), E(0, .6, u), 40+60*k, t, .02)
SH = {40: c10, 41: b10}; SH.update({i+k: f for i, L in ((0, (a0, a1, a2, a3, a4, a5, a6, a7, a8, a9)), (10, (b0, b1, b2, b3, b4, b5, b6, b7, b8, b9)), (20, (c0, c1, c2, c3, c4, c5, c6, c7, c8, c9)), (30, (d0, d1, d2, d3, d4, d5, d6, d7, d8, d9))) for k, f in enumerate(L)})
bake(hk+BL+MP+MSG+CAL+EY+PU, (h['in'], h['ruin']['root']))
go(SH)
