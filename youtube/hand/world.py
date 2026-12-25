"""OUR TOWN IS IN ITS HAND, all four parts.  Usage: python world.py MESHDIR OUTDIR still t1,t2 | edit EPISODE,... [dry | part/of]"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'blender'))
from stage import *
import random as _r
s = start(dict(col=(.150, .062, .036), dens=.014), 1.0); sky((.050, .026, .050), (.300, .110, .045), 1.0, .5); sun((-.55, -.75, -.38), 1.1, (1, .52, .26), 3); h = street.scene(MD); camera()
for k in ('arm', 'body'): S['hide'].append(h[k])
h['ruin']['root'].location = (0, -300, 0); S['hide'] += [h['lantern']]; h['lpt'].data.energy = 0
for l in (h['torch'], h['inmoon']): l.data.energy = 0
for p in h['crowd']+[h['lady'], h['hero']]: cast(p)
h['intro_hero']['root'].location = FAR; CR = h['crowd']+[h['lady']]
H = cast(person(FAR, 0, (.05, .30, .42), (.10, .08, .06), (.36, .20, .07), (.80, .58, .45), kid=True, smile=False)); GP = cast(person(FAR, 0, (.20, .22, .13), (.08, .07, .07), (.62, .62, .64), (.76, .54, .42), smile=False)); wb = mat('beard', (.62, .62, .64), .9, bump=.5); box((.30, .07, .15), (0, -.205, .055), wb, GP['head'], .03); GP['mouth'].parent = GP['head']
grass = [o for o in D.objects if o.name.startswith('box') and o.dimensions.x > 150][0]; bpy.context.view_layer.update()
grass = [o for o in D.objects if o.name.startswith('box') and o.data.materials and o.data.materials[0].name == 'grass'][0]
# ---- the hand: five fingers, three joints each
fs = mat('fskin', (.125, .135, .140), .80, bump=1.5, bscale=9, var=.75, vscale=2.2, col2=(.030, .034, .038), spec=.35); M3 = {n: np.load(f'{MD}/f_{n}.npz') for n in ('base', 'mid', 'tip')}; ME = {}
def part(n, par): 
    if n not in ME: o = raw('fg_'+n, M3[n]['v'], M3[n]['f'][:, ::-1], fs, par); ME[n] = o.data; return o
    return link(D.objects.new('fg_'+n, ME[n]), par)
def mkfinger(): r = empty(FAR); part('base', r); m = empty((0, 0, 1.0), r); part('mid', m); t = empty((0, 0, .78), m); part('tip', t); return dict(root=r, mid=m, tip=t)
CT = V((0, 11, 0)); POS = [(-27, 3, 13.5), (-19, 38, 16), (-4.5, 47, 17.5), (11.5, 45, 16.5), (24.5, 31, 13.5)]; FG = [mkfinger() for _ in POS]; F2 = [mkfinger() for _ in POS]
def pose(f, p, k, c, center=CT, lean=0, roll=0, up=1): d = V(center)-V(p); yaw = math.atan2(d.x, -d.y); f['root'].location = p; f['root'].scale = (k,)*3; f['root'].rotation_euler = Euler((.05+.42*c+lean, roll, yaw)); f['mid'].rotation_euler.x = .03+.88*c; f['tip'].rotation_euler.x = .03+.72*c
def hand(c, t=0, shake=0, skip=()):
    for i, (f, p) in enumerate(zip(FG, POS)): cc = c[i] if hasattr(c, '__len__') else c; (f['root'].__setattr__('location', FAR) if i in skip else pose(f, (p[0], p[1], -1.0), p[2], cc+.004*math.sin(t*1.3+i), roll=shake*math.sin(t*23+i*2)))
def away(): [setattr(f['root'], 'location', FAR) for f in FG+F2]
TH = h['body']; AM = h['arm']; HT_ = 9.0          # the thing outside (you may have met it before)
def thing(x, y, headz, k=9.4, lean=.1, yaw=0, roll=0): TH.scale = (k,)*3; TH.rotation_euler = (lean, roll, yaw); TH.location = V((x, y, headz))-Euler((lean, roll, yaw)).to_matrix() @ V((0, -.12*k, .55*k))
K1, K2, K3, RM = lamp((1, .80, .60)), lamp((.55, .65, 1)), lamp((1, .50, .20)), lamp((1, .55, .28), .8)
def face(x, y, z, e=70): light(K1, (x-1.5, y-2.5, z+1.0), (x, y, z), e, (1, .82, .64), 60); light(K2, (x+1.7, y-1.9, z+.1), (x, y, z), e*.45, (.50, .62, 1), 60)
def big(e=1): light(K3, (-10, -6, 9), (0, 40, 16), 26000*e, (1, .72, .48), 75); light(RM, (30, 80, 40), (0, 40, 18), 160000*e, (1, .48, .20), 70)
def night(k): S['s'].view_settings.exposure = 1.0-.15*k
ROW = [(-1.35, 3.2), (1.35, 2.9), (-2.4, 5.2), (2.5, 5.0), (-.4, 6.4), (1.0, 7.6), (-2.0, 8.6), (2.4, 9.0)]
def crowd(face_, rows=ROW, n=8): [put(p, x, y, face_+.10*math.sin(i*2.1)) for i, (p, (x, y)) in enumerate(zip(CR[:n], rows))]; [smile(p, -1) for p in CR[:n]]
def scared(p, t, i=0): hold(p, 'R', 2.5, -.1, -.5); hold(p, 'L', 2.5, -.1, -.5); look(p, -.25, 0, .02*math.sin(t*23+i))
def cower(p): p['root'].location.z = -.16; p['root'].rotation_euler.x = -.12
# torches
def glow(n, c, e): m = D.materials.new(n); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); a = T.nodes.new('ShaderNodeEmission'); a.inputs[0].default_value = (*c, 1); a.inputs[1].default_value = e; T.links.new(a.outputs[0], T.nodes.new('ShaderNodeOutputMaterial').inputs[0]); return m
fo = glow('flame', (1, .09, .0), .75); fy = glow('flamein', (1, .38, .02), 1.0); wd = mat('stick', (.08, .05, .03), .9); TO = []; FT = []
def flame(par=None):      # a leaning teardrop, orange outside and yellow inside
    g = empty((0, 0, 0), par); N_, Q = 9, 14; vs = []; fs = []
    for i in range(N_+1):
        z = i/N_; r = .30*(.55+1.6*z)*(1-z)**1.25*min(1, z*6+.35); vs += [(r*math.cos(2*PI*j/Q)+.13*math.sin(z*7)*z, r*math.sin(2*PI*j/Q), z) for j in range(Q)]
    fs = [(i*Q+j, i*Q+(j+1) % Q, (i+1)*Q+(j+1) % Q, (i+1)*Q+j) for i in range(N_) for j in range(Q)]
    a = raw('flame', vs, fs, fo, g, True); b = raw('flamein', [(x*.62, y*.62-.16, z*.62+.02) for x, y, z in vs], fs, fy, g, True); return g, [a, b]
for p in CR[:5]: e = empty((0, -.05, -.28), p['eR']); a = tube([(0, 0, 0), (0, -.55, .05)], .022, wd, e); q, obs = flame(e); q.location = (0, -.55, .05); TO += [a]+obs; FT.append(q)
FL = [flame() for _ in range(120)]; _q = _r.Random(5); FP = [(-1.45+2.9*((i*.618) % 1), (i+.5)/120, _q.uniform(.7, 1.3), _q.uniform(0, 6)) for i in range(120)]
def burn(y, t, h, rad=2.0, k=1.0):      # flames up the front of the finger standing at (0, y)
    for (g, _), (a, z, w, f) in zip(FL, FP):
        z = z**1.25*h; w *= k*(1.05-.5*z/h)*(1+.22*math.sin(t*13+f)); g.location = (rad*math.sin(a), y-rad*math.cos(a), z-.1); g.scale = (w*.95, w*.7, w*1.55*(1+.28*math.sin(t*17+f*2.3))); g.rotation_euler = (.10, .22*math.sin(t*9+f)-.18*math.sin(a), .5*math.sin(f))
    e = .8+.2*math.sin(t*19)*math.sin(t*7.3); light(K3, (0, y-rad-2.6, 1.6), (0, y, 2.6), 800*e, (1, .36, .08), 150)
def noburn(): [setattr(g, 'location', FAR) for g, _ in FL]
def flick(t): [(setattr(g, 'scale', (.30, .30, .42*(1+.25*math.sin(t*15+i*2)))), setattr(g, 'rotation_euler', (1.75, .25*math.sin(t*11+i), 0))) for i, g in enumerate(FT)]
def torches(on): [setattr(o, 'hide_render', not on) for o in TO]
red = mat('siren', (1, .04, .03), emit=12, fog=False); SI = ball(.16, FAR, red); S['hide'].append(SI)
# ---- the palm, for the shots from outside; and a plain full of hands
palm = ball(1, FAR, mat('palm', (.125, .135, .140), .80, bump=1.5, bscale=9, var=.75, vscale=2.2, col2=(.030, .034, .038), coord='Normal'), None, (1, 1, 1), 96, 48); disc = raw('disc', [(math.cos(a), math.sin(a), 0) for a in np.linspace(0, 2*PI, 64, endpoint=False)], [tuple(range(64))], D.materials['grass'], None, False); S['hide'] += [palm, disc]; haze = box((900, 900, .1), FAR, mat('mist', (.20, .10, .06), 1, var=.4, vscale=.03)); S['hide'].append(haze)
def outside(): fogk(.16); grass.hide_render = True; palm.location = (0, 13, -21.5); palm.scale = (39, 47, 21.3); disc.location = (0, 13, -.14); disc.scale = (31, 40, 1); haze.location = (0, 100, -24)
col = D.collections.new('minihand'); mini = empty(FAR); lt = mat('minilit', (1, .55, .18), emit=6); hs = mat('minihouse', (.05, .035, .03), .9)
def mk():
    objs = []; q = _r.Random(2)
    a = ball(1, (0, 0, -.52), palm.data.materials[0], None, (1, 1.15, .55), 40, 22); objs.append(a)
    for i, (x, y, k) in enumerate(((-.80, -.25, .40), (-.62, .72, .46), (-.15, 1.02, .50), (.35, .96, .47), (.75, .55, .40))): f = mkfinger(); pose(f, (x, y, -.12), k, .10, (0, .1, 0)); objs += [f['root']]+list(f['root'].children_recursive)
    for i in range(26): x, y = q.uniform(-.5, .5), q.uniform(-.45, .6); w = q.uniform(.05, .09); objs += [box((w, w, w*1.3), (x, y, .04+w*.6), hs), box((w*.45, .01, w*.35), (x, y-w/2-.004, .05+w*.7), lt)]
    for o in objs:
        for c in list(o.users_collection): c.objects.unlink(o)
        col.objects.link(o)
mk(); IN = []; q = _r.Random(8)
for i in range(130):
    y = 60+3.1*i+q.uniform(-8, 8); x = q.uniform(-1, 1)*(20+.62*y)
    if abs(x-14) < 16 and y < 190: continue
    e = empty(FAR); e.instance_type = 'COLLECTION'; e.instance_collection = col; e.scale = (12,)*3; e.rotation_euler.z = q.uniform(-.7, .7); IN.append((e, (x, y, -21+q.uniform(-5, 3)))); S['hide'].append(e)
def field(): [setattr(e, 'location', p) for e, p in IN]
def reset(): away(); torches(0); fogk(1); grass.hide_render = False
# ------------------------------------------------ PART 1
def a0(u, t): reset(); hand(0, t); big(); put(H, -.75, .4, PI); look(H, -.18); light(K1, (-3, -5, 3), (-.5, .5, 1), 260, (1, .75, .5), 60); shot((.5, -6.8, 1.35), (.25, -5.2, 1.5), (-1.5, 40, 14.5), (-1.5, 40, 16.5), E(0, 3.2, u), 21, t, .02)
def a1(u, t): reset(); pose(FG[2], (0, 6.2, -2.0), 13, 0, (0, -50, 0)); put(H, .15, 3.28, PI+.05); hold(H, 'R', 1.35*E(.2, .9, u), .02, -.12); hold(H, 'L', 1.35*E(.2, .9, u), .02, -.12); look(H, -.30*E(1.2, 2.2, u)); light(K1, (-3.2, -.6, 3.2), (0, 4, 1.8), 420, (1, .72, .46), 70); light(K2, (3, .5, 2), (0, 4, 1.5), 90, (.5, .62, 1), 70); shot((1.5, .6, 1.0), (1.2, .5, 1.0), (.1, 4, 1.35), (0, 4, 2.3), E(.3, 3, u), 25, t, .012)
def a2(u, t): reset(); hand(0, t); big(.6); put(GP, .1, 1.7, -.05); look(GP, .06, .03*math.sin(t*2), 0); put(H, -.72, .85, PI*.75); face(.1, 1.6, 1.5, 85); shot((.18, -.35, 1.36), (.14, -.05, 1.42), (0, 1.7, 1.46), (.06, 1.7, 1.52), u/3, 30, t, .01)
def a3(u, t): reset(); night(1); hand(0, t); big(.35); tube_ = None; put(H, .08, 1.6, .1); look(H, -.10, 0, .12*math.sin(u*2.2)); r = .5+.5*math.sin(t*7); SI.location = (-3.1, 6.5, 3.4); light(K3, (-3, 6, 3.3), (0, 1.6, 1.2), 420*r, (1, .06, .04), 80); face(.08, 1.6, 1.2, 60); shot((-.25, -.15, 1.05), (-.12, .15, 1.10), (.05, 1.6, 1.20), (.05, 1.6, 1.22), u/2, 32, t, .012)
def a4(u, t): reset(); night(1); c = E(.35, 2.6, u); hand([c*.62, c*.80, c*.85, c*.8, c*.66], t); big(.8); put(H, -.4, .5, PI); look(H, -.45*c); light(K1, (-3, -5, 3), (-.5, .5, 1), 160, (1, .75, .5), 60); shot((.4, -5.2, .9), (.2, -4.4, .8), (-1, 36, 16.5), (0, 30, 19.5), E(0, 2.6, u), 19, t, .03+.03*c)
def a5(u, t): reset(); night(1); c = .55+.30*E(0, 2.4, u); pose(FG[2], (0, 17, -7.5), 9.5, c, (0, -50, 0), 0); light(K3, (-7, 1, 9), (0, 8, 9), 3000, (1, .72, .48), 70); light(RM, (8, 24, 20), (0, 9, 10), 14000, (1, .46, .2), 70); put(H, -.25, 3.2, PI); look(H, -.5); light(K1, (-2, .5, 2.5), (-.2, 3.2, 1), 80, (1, .8, .6), 60); shot((.4, -1.6, 1.0), (.25, -1.0, .95), (0, 9, 5.8), (0, 9, 5.6), E(0, 2.4, u), 23, t, .015)
def over(c, t, skip=(), sh=0):      # looking straight up while the fingertips meet
    R0 = 15.5
    for i in range(5):
        a = (-2.6, -1.15, -.1, .95, 2.35)[i]; p = (R0*math.sin(a), 11+R0*math.cos(a), -5)
        if i in skip: FG[i]['root'].location = FAR
        else: pose(FG[i], p, (8.6, 10.2, 10.8, 10.2, 8.8)[i], c+.05*(i % 2), (0, 11, 0), roll=sh*math.sin(t*31+i))
def upcam(t, lens=16, dx=0, dy=0, sh=.05): C = S['cam']; shot((dx, 9.4+dy, .5), (dx, 9.4+dy, .5), (dx, 11, 16), (dx, 11, 16), 0, lens, t, sh)
def a6(u, t): reset(); k = min(1, u/.8)**.6; over(.42+.36*k, t, (), .01); light(K3, (0, 10, 1), (0, 11, 14), 5200, (1, .72, .5), 130); light(RM, (0, 12, 34), (0, 11, 8), 30000, (1, .42, .16), 90); upcam(t, 17, 0, 0, .10)
# ------------------------------------------------ PART 2
def wide(c, t, e=1): outside(); hand(c, t); light(K3, (-90, -70, 60), (0, 13, 8), 900000*e, (1, .60, .34), 60); light(RM, (80, 120, 60), (0, 13, 10), 900000*e, (1, .42, .18), 60)
def b0(u, t): reset(); c = E(.3, 3.0, u); wide([c*.75, c*.85, c*.9, c*.85, c*.75], t); shot((38, -92, 52), (30, -86, 46), (0, 14, 6), (0, 14, 8), E(0, 3.2, u), 33, t, .1)
def b1(u, t): reset(); night(1); over(.70+.02*math.sin(t), t); crowd(0, [(-.75, 2.6), (.85, 2.4), (-1.75, 3.9), (1.85, 3.7), (.05, 4.1), (.95, 5.3), (-.85, 5.5), (2.6, 5.6)]); [(scared(p, t, i), cower(p), terror(p, .6+.25*math.sin(t*8+i*2))) for i, p in enumerate(CR[:8])]; light(K1, (-2, -3.5, 3), (0, 3.5, 1.2), 520, (1, .78, .55), 80); light(RM, (0, 18, 12), (0, 5, 1.5), 3800, (1, .42, .18), 60); shot((-.7, -1.6, 1.0), (.4, -1.4, 1.1), (0, 4, 1.7), (0, 4, 1.75), u/2.4, 24, t, .015)
def gap(t, half=1.35, y=7.5, k=9): pose(FG[1], (-half-1.62, y, -3), k, 0, (-half-1.62, -50, 0)); pose(FG[2], (half+1.62, y+.3, -3), k, 0, (half+1.62, -50, 0))
def b2(u, t): reset(); night(.5); gap(t); y = .8+2.2*E(0, 2.2, u); put(H, -.1, y, PI); walk(H, t); H['root'].rotation_euler.z = PI; big(.0); light(RM, (0, 26, 9), (0, 3, 1.2), 9000, (1, .50, .20), 50); light(K1, (-1.5, -3, 2.6), (0, 3, 1.3), 120, (.6, .7, 1), 70); shot((.35, -3.4, 1.15), (.15, -2.3, 1.2), (0, 7, 2.3), (0, 7, 2.5), u/2.2, 24, t, .015)
def b3(u, t): reset(); gap(t, 1.6, 5.2); x = 6.5-4.4*u; thing(x, 25, 10.4+.25*math.sin(u*4), 15, .22, .10, .08*math.sin(u*4)); light(RM, (20, 58, 16), (x, 30, 9), 90000, (1, .50, .22), 60); light(K3, (-8, 12, 4), (x, 30, 10), 7000, (.95, .80, .62), 50); put(H, -.45, 3.0, PI); light(K1, (-2, .4, 2.6), (-.4, 3, 1.1), 50, (.6, .7, 1), 60); shot((.35, -.7, 1.15), (.30, -.3, 1.2), (.3, 20, 5.8), (0, 20, 6.4), u/2.6, 25, t, .012)
def b4(u, t): reset(); pose(FG[2], (-2.4, 8.0, -4.2), 9, 0, (-2.4, -50, 0)); kn = max(0, math.sin(u*9.5))**6 if .25 < u < 1.35 else 0; AM.location = (1.75-.55*kn, 6.0, .9); AM.scale = (7.2,)*3; AM.rotation_euler = (0, -.30-.20*kn, -PI/2+.3); light(K3, (3, 0, 3.6), (0, 6.5, 4.4), 900, (1, .78, .56), 70); light(RM, (6, 14, 8), (0, 7, 5), 6000, (1, .48, .2), 60); shot((.3, -1.0, 3.6), (.2, -.5, 3.7), (.1, 6.5, 4.6), (0, 6.5, 4.7), u/1.6, 27, t, .02+.10*kn)
def b5(u, t): reset(); gap(t, 1.5, 6.5); put(H, 0, 1.6, 0); look(H, .02, 0, .02*math.sin(t*27)); terror(H, .35+.1*math.sin(t*9)); thing(.7, 24, 9.0, 12, .2, .05); light(RM, (4, 40, 14), (0, 20, 7), 50000, (1, .5, .22), 60); face(0, 1.6, 1.2, 75); shot((-.12, -.55, 1.02), (-.02, .10, 1.12), (.02, 1.6, 1.24), (.0, 1.6, 1.22), E(0, 3, u), 31, t, .01)
def b6(u, t): reset(); k = min(1, u/.7)**.6; gap(t, 1.25, 4.6); thing(0, 7.9-2.3*k, 2.6, 10.5, .06, .03*math.sin(t*39), .10*k); light(K1, (-1.2, .4, .8), (0, 5.4, 2.6), 330, (1, .90, .78), 70); light(K2, (1.6, .8, 3.8), (0, 5.4, 2.6), 60, (1, .5, .25), 60); light(RM, (0, 14, 6), (0, 5, 2.6), 2600, (1, .45, .18), 60); shot((0, .0, 2.2), (0, .9, 2.4), (0, 5.4, 2.55), (0, 5.4, 2.58), k, 28, t, .06)
# ------------------------------------------------ PART 3
def mob(t, y=3.6):
    P = [(-1.7, y-.6), (1.7, y-.7), (-.95, y-1.3), (1.0, y-1.4), (.0, y-1.8)]; torches(1); flick(t)
    for i, (p, (x, yy)) in enumerate(zip(CR, P)): put(p, x, yy, PI-.35*x/1.7); hold(p, 'R', 1.75+.30*max(0, math.sin(t*8+i*1.3)), .05, -.35); smile(p, -1)
    f = .85+.15*math.sin(t*19)*math.sin(t*7); light(K3, (0, y-3.4, 3.4), (0, y+2.0, 2.4), 420*f, (1, .42, .12), 130)
def b_(sh, t, y=6.4, tilt=0): pose(FG[2], (0, y, -2.0), 13, 0, (0, -50, 0), tilt, sh*math.sin(t*33))
def c0(u, t): reset(); night(1); b_(0, t, 7.0); mob(t); burn(7.0, t, 2.2+2.6*E(0, 2.6, u), 2.05); light(K1, (-3, -4, 3), (0, 3, 1.3), 120, (.6, .7, 1), 70); light(RM, (12, 20, 14), (0, 8, 5), 9000, (1, .46, .2), 60); shot((1.0, -3.4, 1.4), (.5, -2.6, 1.3), (0, 6, 2.6), (0, 6, 3.2), E(0, 2.8, u), 23, t, .015)
def c1(u, t): reset(); night(1); b_(.004, t, 6.2); mob(t, 4.2); burn(6.2, t, 5.2, 2.05); [setattr(p['root'], 'location', FAR) for p in CR[4:]]; light(K1, (-2.5, .5, 2.8), (0, 4, 2), 120, (1, .62, .34), 70); light(RM, (12, 20, 14), (0, 8, 5), 5000, (1, .46, .2), 60); shot((-.9, -.4, 1.5), (.7, -.2, 1.5), (0, 5, 1.9), (0, 5, 2.0), u/2.4, 24, t, .02+.03*max(0, math.sin(t*8))**4)
def c2(u, t): reset(); night(.6); hand(.05, t, .010); big(.8); put(H, .0, 1.5, PI-.7); look(H, -.38, 0, 0); light(K1, (-2.6, .2, 2.0), (0, 1.5, 1.2), 90, (1, .8, .6), 60); shot((.75, -1.6, .75), (.65, -1.4, .75), (-.7, 20, 8.0), (-.7, 20, 9.0), u/2.6, 21, t, .02)
def c3(u, t): reset(); night(.6); k = E(.25, 1.9, u)**2; hand(.05, t, .003); pose(FG[2], (POS[2][0], POS[2][1], -1), POS[2][2], .12, lean=-1.35*k, roll=.18*k); big(.9); crowd(PI, [(x, y+1) for x, y in ROW]); [look(p, -.25) for p in CR]; put(H, -.5, 1.6, PI); light(K1, (-3, -4, 3), (0, 3, 1), 220, (1, .75, .5), 60); shot((.4, -3.6, 1.2), (.3, -3.0, 1.2), (-2, 40, 15), (-2, 40, 12.5), E(0, 2, u), 21, t, .02+.12*(u > 1.75)*max(0, 1-(u-1.75)*2))
def c4(u, t): reset(); night(1); over(.42+.34*E(0, 1.8, u), t, (2,)); light(K3, (0, 10, 1), (0, 11, 14), 4600, (1, .72, .5), 130); light(RM, (0, 20, 34), (0, 11, 8), 34000, (1, .42, .16), 90); upcam(t, 16, 0, 0, .03)
def c5(u, t): reset(); night(1); over(.76, t, (2,)); k = E(.2, 2.3, u); AM.scale = (27,)*3; AM.location = (.4, 18.0, 31-9*k); AM.rotation_euler = (PI-.42, .10*math.sin(u*2), PI); crowd(PI, [(x, y+1) for x, y in ROW]); [(look(p, -.4), cower(p)) for p in CR]; light(K3, (0, 2, 7.5), (0, 15, 10), 4200, (1, .74, .52), 120); light(RM, (0, 30, 26), (0, 14, 8), 24000, (1, .42, .16), 80); light(K1, (-3, -4, 3), (0, 4, 1), 110, (.8, .8, 1), 60); shot((.4, -2.2, 1.0), (.2, -1.6, .9), (0, 13, 7.2), (0, 13, 6.6), u/2.4, 18, t, .015)
def c6(u, t): reset(); k = min(1, u/.8)**.6; over(.76, t, (2,)); thing(0, 15.5-6.5*k, 6.6-3.0*k, 11, .30-.12*k, .03*math.sin(t*37), PI*.0+.12*k); light(K1, (-2.0, 1.5, 1.0), (0, 9, 3.8), 900, (1, .90, .78), 60); light(RM, (0, 22, 14), (0, 9, 4), 9000, (1, .42, .16), 60); light(K2, (3, 3, 5), (0, 9, 4), 200, (.6, .7, 1), 60); shot((0, 2.6, 2.0), (0, 3.6, 2.5), (0, 9, 4.2), (0, 9, 3.6), k, 25, t, .07)
# ------------------------------------------------ PART 4
def d0(u, t): reset(); night(1); hand([.62, .8, .85, .8, .66], t, 0, (2,)); thing(-2+.6*math.sin(u*2), 33-3*u, 12.5-.8*u, 20, .42, .08*math.sin(u*2), .10*math.sin(u*2.6)); AM.location = (5.5, 24-2*u, 1.0); AM.scale = (10,)*3; AM.rotation_euler = (.5, .1, 0); big(.8); light(K3, (-8, 6, 4), (0, 30, 11), 15000, (1, .82, .62), 60); [(put(p, x, y-3.2*u, 0), run(p, t, i)) for i, (p, (x, y)) in enumerate(zip(CR, [(-1.2, 7), (1.1, 6.4), (-2.2, 9), (2.3, 9.2), (0, 10), (1.2, 12), (-1.5, 12.5), (2.6, 13)]))]; [smile(p, -1) for p in CR]; light(K1, (0, -4, 3), (0, 4, 1), 260, (1, .78, .55), 80); shot((.4, -2.6, .8), (.2, -3.4, .9), (0, 20, 6.4), (0, 20, 6.6), u/2.4, 20, t, .05)
def d1(u, t): reset(); night(.6); pose(FG[2], (0, 6.2, -2.0), 13, 0, (0, -50, 0), 0, .003*math.sin(t*30)); y = 1.2+2.45*E(0, .9, u); put(H, 0, y, PI); (run(H, t) if u < .9 else ([setattr(H[q], 'rotation_euler', (-1.5, (-1 if q == 'R' else 1)*.55, 0)) for q in 'RL'], look(H, .0, 0, .9))); H['root'].rotation_euler.z = PI; light(K1, (-3.0, .2, 2.8), (0, 4, 1.4), 300, (1, .74, .48), 70); light(K2, (3, .5, 2), (0, 4, 1.4), 110, (.5, .62, 1), 70); shot((1.3, .0, 1.2), (.9, .9, 1.15), (0, 4, 1.4), (0, 4, 1.3), E(.4, 2.4, u), 27, t, .012)
def d2(u, t): reset(); night(.6); pose(FG[2], (0, 5.3, -2.0), 13, 0, (0, -50, 0)); put(H, .0, 1.9, .15); look(H, -.12, .10, .05*math.sin(t*3)); eyes(H, 1.05, .85); face(0, 1.8, 1.2, 80); light(RM, (2.5, 3.2, 2.6), (0, 1.9, 1.2), 90, (1, .5, .22), 60); shot((-.1, .05, 1.08), (-.04, .40, 1.14), (.02, 1.9, 1.22), (0, 1.9, 1.24), u/2.2, 32, t, .008)
def d3(u, t):
    reset(); night(.6); hand([.62, .8, .85, .8, .66], t, 0, (2,)); k = E(.1, 2.4, u); z = 78-34*k
    for i, f in enumerate(F2): a = (-1.9, -.75, -.1, .55, 1.25)[i]; r = 13; f['root'].location = (r*math.sin(a)-2, 40+r*math.cos(a)*.7, z); f['root'].scale = ((13, 15, 16, 15, 13)[i],)*3; f['root'].rotation_euler = (PI-.25-.15*k, 0, a*.6); f['mid'].rotation_euler.x = .25+.35*k; f['tip'].rotation_euler.x = .2+.3*k
    big(1.3); put(H, -.5, .8, PI); look(H, -.45); crowd(PI, [(x, y+1) for x, y in ROW]); [look(p, -.45) for p in CR]; light(K1, (-3, -5, 3), (0, 2, 1), 230, (1, .75, .5), 60); shot((.4, -4.4, .9), (.3, -4.0, .85), (-1, 34, 20), (-1, 34, 19), k, 17, t, .03)
def d4(u, t): reset(); night(1.6); over(.80, t); crowd(0); put(H, 0, 1.9, 0); [look(p, -.35+.03*math.sin(t+i)) for i, p in enumerate(CR+[H])]; light(K1, (-1.8, -2.6, 2.6), (0, 3, 1.3), 150, (1, .76, .5), 80); shot((0, -1.9, 1.3), (0, -1.3, 1.35), (0, 3.5, 1.6), (0, 3.5, 1.7), u/2.6, 25, t, .008)
def morn(e=1): S['s'].view_settings.exposure = 1.45; light(K3, (-60, -30, 40), (0, 40, 14), 420000*e, (1, .80, .55), 70); light(RM, (30, 110, 40), (0, 40, 16), 420000*e, (1, .72, .42), 70)
def d5(u, t): reset(); c = 1-E(.3, 2.6, u); hand([c*.62, c*.8, c*.85, c*.8, c*.66], t, 0, (2,)); morn(); crowd(PI, [(x, y+1.5) for x, y in ROW]); put(H, -.55, 1.2, PI); [look(p, -.22) for p in CR+[H]]; light(K1, (-3, -5, 3), (0, 2, 1), 300, (1, .85, .65), 60); shot((.4, -4.4, 1.3), (.3, -3.6, 1.5), (0, 38, 17.5), (0, 38, 14.5), E(0, 3, u), 20, t, .015)
def plain(): outside(); field(); morn(1.4); light(K2, (-160, 40, 130), (20, 190, -10), 5200000, (1, .78, .52), 80)
def d6(u, t): reset(); plain(); [setattr(f['root'], 'location', FAR) for f in FG]; put(H, -.4, 48.2, PI, 0); pose(FG[0], (-10.5, 53, -10), 11, .02, (0, 11, 0)); light(K1, (-3, 43.5, 3), (-.4, 48, 1), 75, (1, .85, .65), 60); fogk(.40); k = E(0, 3.6, u); shot((.5, 45.0, .5), (1.0, 42.0, 2.6), (.4, 80, -2.0), (3, 110, -7), k, 24, t, .02)
FIST = [mkfinger() for _ in range(5)]
def fist(x, y, z, k, t, sh=0, op=0):
    for i, f in enumerate(FIST): a = (-1.9, -.7, -.12, .45, 1.05)[i]; r = .78*k; pose(f, (x+r*math.sin(a), y+r*math.cos(a), z), k*(.50, .56, .60, .56, .50)[i], 1.02-.30*op*(i == 2), (x, y, z), roll=sh*math.sin(t*37+i))
_rs = reset
FK = cast(person(FAR, 0, (.20, .22, .13), (.08, .07, .07), (.62, .62, .64), (.40, .41, .38), smile=False)); NK = tube([(0, 0, -.74), (0, .015, -.35), (0, 0, .05)], .080, D.materials['sk0.40'], FK['head'])
def reset(): _rs(); noburn(); nogape(); noface(); [setattr(f['root'], 'location', FAR) for f in FIST]
def fake(x, y, s, neck, roll, z=0, turn=0): put(FK, x, y, turn, z); FK['root'].scale = (s,)*3; FK['head'].location = (neck*math.sin(roll), 0, 1.27+neck*math.cos(roll)); wrong(FK, 1.05); look(FK, .10, roll, 0); [FK[q].__setattr__('rotation_euler', (0, 0, 0)) for q in 'RL']
def pal2(x, y, z, k): fogk(.45); palm.location = (x, y, z-.24*k); palm.scale = (.92*k, 1.02*k, .27*k)
def d7(u, t): reset(); plain(); [setattr(f['root'], 'location', FAR) for f in FG]; disc.location = FAR; pal2(14, 118, -13, 15); fist(14, 118, -13, 15, t, .012*(1 if (u*1.6) % 1 < .3 else 0)); light(K1, (-20, 60, 25), (14, 118, -8), 90000, (1, .82, .58), 50); k = E(0, 2.8, u); shot((2, 52, 9), (6, 70, 5), (13, 118, -8), (14, 118, -8), k, 32, t, .03)
def d8(u, t): reset(); k = min(1, u/.6)**.6; outside(); disc.location = FAR; morn(.8); pal2(0, 118, -13, 15); fist(0, 118, -13, 15, t, .012, 1); AM.scale = (17,)*3; AM.location = (.6, 113.5, -14.5+6.5*k); AM.rotation_euler = (.42, 0, .1*math.sin(t*9)*k); light(K1, (-14, 88, 6), (0, 114, -4), 24000, (1, .86, .66), 60); shot((0, 88, -1), (0, 92.5, -2), (0, 114, -3.6), (0, 114, -2.6), k, 34, t, .12)
# ------------------------------------------------ the scenes added to parts 1 to 3
def a7(u, t): reset(); hand(0, t); big(.6); put(GP, .05, 1.8, 0); look(GP, .05, 0, .16*math.sin(u*7)*max(0, 1-u/1.6)); hold(GP, 'R', 1.45*E(.1, .5, u), .05, -.1); put(H, -.95, 1.5, -PI/2+.3); look(H, -.12); face(0, 1.7, 1.5, 85); shot((.35, -.9, 1.25), (.25, -.55, 1.30), (-.18, 1.7, 1.35), (-.12, 1.7, 1.40), u/2.4, 27, t, .01)
def a8(u, t): reset(); night(3); hand(0, t); b = max(0, math.sin(u*5.2))**8; pose(FG[2], (.4, 9.5, -3.0), 11*(1+.012*b), 0, (.4, -50, 0)); light(RM, (-7, 3, 7), (.4, 9, 4), 2600, (.45, .58, 1), 70); light(K3, (2.6, 7.2, .8), (.4, 9.5, 2.4), 260+1500*b, (1, .16, .08), 90); put(H, -.55, 3.4+.9*E(0, 3, u), PI); walk(H, t*.6); H['root'].rotation_euler.z = PI; light(K1, (-3, -2, 3), (-.5, 3.4, 1), 420, (.55, .65, 1), 60); shot((.7, -1.6, .75), (.5, -.9, .85), (.1, 8, 2.9), (.1, 8, 3.4), u/3.2, 23, t, .012+.03*b)
def a9(u, t): reset(); k = E(.25, .8, u); pose(FG[2], (0, 6.2, -2.0), 13, .10*k, (0, -50, 0), 0, .10*k+.006*math.sin(t*31)*(u < 1.4)); put(H, .15, 3.28-1.1*E(.35, .75, u), PI+.05); [hold(H, q, 1.35+1.0*k, .05, -.4*k) for q in 'RL']; look(H, -.45*k); light(K1, (-3.2, -.6, 3.2), (0, 4, 1.8), 420, (1, .72, .46), 70); light(K2, (3, .5, 2), (0, 4, 1.5), 90, (.5, .62, 1), 70); shot((1.6, -1.6, .8), (1.5, -1.8, .8), (.1, 4.4, 1.9), (0, 4.6, 2.5), k, 25, t, .015+.07*k*max(0, 1-(u-.5)*1.2))
def b7(u, t): reset(); night(1); over(.72+.015*math.sin(t*1.4), t, (), .022); light(K3, (0, 10, 1), (0, 11, 14), 1300, (1, .72, .5), 130); light(RM, (0, 13, 40), (0, 11, 8), 90000, (1, .50, .20), 60); upcam(t, 17-.7*u, .12*math.sin(u), 0, .02)
def b8(u, t): reset(); gap(t, 1.6, 5.2); x = .5-.5*u; thing(x, 13-.9*u, 5.6+.22*math.sin(u*5), 12, .16, .06, .20*math.sin(u*2.4)); light(RM, (12, 34, 12), (x, 14, 5), 30000, (1, .50, .22), 60); light(K3, (-3.0, 5.5, 3.2), (x, 12.5, 5.4), 1500, (.95, .80, .62), 50); put(H, -.45, 2.6, PI); cower(H); light(K1, (-2, .4, 2.6), (-.4, 2.6, 1.1), 50, (.6, .7, 1), 60); shot((.35, -.9, 1.1), (.25, -.5, 1.2), (.1, 12, 4.6), (0, 12, 4.8), u/3, 25, t, .012)
def b9(u, t): reset(); gap(t, 1.5, 6.5); put(H, -.42, 1.9, .12); put(GP, .48, 2.0, -.12); look(H, .02, 0, .75*E(.8, 1.2, u)-.62*E(1.6, 1.8, u)+.03*math.sin(t*27)); look(GP, .04, 0, -.45*E(1.4, 1.8, u)); (terror(H, .75) if u > 1.7 else eyes(H, 1.08, 1.08)); light(RM, (4, 40, 14), (0, 20, 7), 50000, (1, .5, .22), 60); face(0, 1.9, 1.3, 95); shot((.02, -1.2, 1.20), (.02, -.65, 1.28), (.02, 1.9, 1.22), (.02, 1.9, 1.32), E(0, 2.6, u), 28, t, .01)
def c7(u, t): reset(); night(1); b_(0, t, 7.6); mob(t, 6.6); burn(7.6, t, 5.8, 2.05); [setattr(p['root'], 'location', FAR) for p in CR[4:]]; put(H, 0, 2.7, .0); [hold(H, q, 1.5, (-.9 if q == 'R' else .9), 0) for q in 'RL']; look(H, .0, 0, .30*math.sin(u*6)); face(0, 2.6, 1.1, 85); shot((.18, -.5, .95), (.10, -.1, 1.0), (0, 2.8, 1.30), (0, 2.8, 1.32), u/2.6, 25, t, .015)
def c8(u, t): reset(); night(1.2); over(.76, t, (2,)); put(H, 0, 1.7, 0); look(H, -.10-.22*E(1.0, 2.0, u), 0, .02*math.sin(t*25)); (terror(H, .5) if u > 1.0 else eyes(H, 1.12, 1.12)); face(0, 1.7, 1.2, 62); light(RM, (0, 16, 14), (0, 3, 1.5), 3500, (1, .42, .18), 60); shot((-.1, -.35, .95), (-.03, .28, 1.02), (.02, 1.7, 1.26), (0, 1.7, 1.26), u/3.2, 30, t, .006)
# ------------------------------------------------ the scenes that make parts 2 to 4 move faster
def e41(u, t): c8(u+.6, t); over(.76, t, (), .02)
def peek(x, y, z, k, roll, e=1): thing(x, y, z, k, .06, 0, roll); light(K3, (x-2.2, y-6, z-1.2), (x, y-1.2, z-.2), 620*e, (1, .88, .74), 60); light(RM, (x+5, y+8, z+4), (x, y, z), 9000, (1, .45, .18), 60)
def e42(u, t): reset(); night(3.4); gap(t, 1.15, 6.0); n = .06+.62*E(.7, 2.1, u); fake(.10, 7.2, 1.45, n, .10+.42*E(.9, 2.2, u)); hz = 2.35+1.45*n; light(K3, (-1.2, 3.6, .7), (.1, 7.1, hz), 520, (1, .84, .66), 60); light(K2, (2.2, 5.0, 4.2), (.1, 7.1, hz), 120, (.5, .62, 1), 60); light(RM, (4, 16, 8), (0, 7, 2), 7000, (1, .45, .18), 60); fx = .10+1.45*n*math.sin(.10+.42*E(.9, 2.2, u)); shot((-.1, 2.0, 1.75), (.1, 4.0, 2.4), (.1, 7.1, 2.25), (fx*.8, 7.1, hz-.05), E(0, 2.3, u), 40, t, .012)
def e43(u, t): reset(); night(.5); over(.76, t); put(GP, .12, 1.7, 0); look(GP, .02, 0, .25*math.sin(u*2.2)); hold(GP, 'R', 1.75*E(0, .3, u), -.35, -.95); eyes(GP, 1.1, 1.1); put(H, -.72, 2.2, .25); look(H, -.05, 0, -.5); face(.05, 1.6, 1.5, 85); shot((.25, -.6, 1.36), (.18, -.15, 1.44), (0, 1.7, 1.46), (.04, 1.7, 1.52), u/1.8, 30, t, .012)
def e44(u, t): reset(); night(3.4); gap(t, 1.35, 5.2); peek(0, 7.9, 3.0, 10.5, .30*E(.2, 1.7, u)+.02*math.sin(t*21)*(u > 1)); shot((0, .4, 2.3), (0, 2.3, 2.7), (0, 6.8, 2.95), (0, 6.8, 2.95), u/2, 36, t, .010)
def e45(u, t):
    reset(); night(1); b_(0, t, 7.6); mob(t, 6.4); burn(7.6, t, 6.2, 2.05)
    for i, (p, (x, y)) in enumerate(zip(CR, [(-.55, 2.0), (.62, 2.1), (.0, 3.1), (-1.5, 3.3), (1.6, 3.4)])): put(p, x, y, -.12*x); hold(p, 'R', 2.2+.45*math.sin(t*9+i*1.7), .15, -.4); smile(p, -1); look(p, .03, 0, .12*math.sin(t*6+i))
    f = .85+.15*math.sin(t*19); light(K1, (-1.4, -.6, 2.2), (0, 2.2, 1.4), 150*f, (1, .50, .18), 70); shot((-.15, -1.1, 1.25), (.1, -.7, 1.3), (0, 2.3, 1.45), (0, 2.3, 1.5), u/1.6, 26, t, .03)
def e29(u, t):
    reset(); night(.5); hand(.05, t, 0, (2,)); big(.8); crowd(0, [(-.75, 2.6), (.85, 2.4), (-1.75, 3.9), (1.85, 3.7), (.05, 4.1), (.95, 5.3), (-.85, 5.5), (2.6, 5.6)])
    for i, p in enumerate(CR[:8]): smile(p, 1); [hold(p, q, 2.7+.25*math.sin(t*14+i), .25, -.1) for q in 'RL']; p['root'].location.z = .32*abs(math.sin(t*7.5+i*1.3)); look(p, -.15, .10*math.sin(t*7+i), 0)
    light(K1, (-2, -3.5, 3), (0, 3.5, 1.2), 520, (1, .78, .55), 80); shot((-.5, -2.0, .9), (.4, -1.5, 1.0), (0, 4, 1.6), (0, 4, 1.7), u/1.8, 24, t, .03)
def e46(u, t): reset(); night(3); over(.76, t, (2,)); k = E(0, 1.6, u); put(H, 0, 2.2, 0); look(H, .02, 0, .03*math.sin(t*27)); terror(H, .55+.45*k); AM.scale = (9,)*3; AM.location = (.25, 4.4, 9.4-2.6*k); AM.rotation_euler = (PI-.30, .08*math.sin(u*3), PI); face(0, 2.1, 1.2, 70); light(K3, (-2, .5, 3.4), (0, 4.2, 3.0), 420, (1, .82, .66), 70); light(RM, (0, 16, 14), (0, 4, 3), 4500, (1, .42, .18), 60); shot((.05, -1.3, .75), (.0, -.8, .8), (0, 2.8, 1.75), (0, 2.8, 1.75), u/2, 23, t, .01)
def e39(u, t): reset(); night(3); hand([.62, .8, .85, .8, .66], t, 0, (2,)); x = 2.4-1.5*u; thing(x, 13, 6.2+.25*math.sin(u*4), 13, .34, .10, .16*math.sin(u*2.6)); light(K3, (-4, 4.5, 3), (x, 12, 5.6), 2200, (1, .84, .66), 55); light(RM, (12, 34, 12), (x, 14, 5), 30000, (1, .50, .22), 60); put(H, -.42, 1.75, .25); H['root'].location.z = -.30; look(H, -.02, 0, -.6*E(.5, 1.1, u)+.02*math.sin(t*29)); terror(H, .30); face(-.4, 1.7, .95, 60); shot((.10, -.75, .85), (.05, -.45, .9), (.25, 4, 1.75), (.2, 4, 1.8), u/2, 23, t, .012)
def e47(u, t): reset(); night(3.2); k = E(0, .9, u); pose(FG[2], (-1.9, 5.3, -2.0), 11, 0, (-1.9, -50, 0)); put(H, -.35, 2.1, .1); look(H, -.05-.15*k, 0, .5*E(.3, .7, u)+.03*math.sin(t*29)); terror(H, .3+.7*k); thing(.75, 6.6-1.1*k, 6.2-3.3*k, 9.5, .10+.18*k, .05, -.18*k); light(K3, (2.6, 1.4, 1.6), (.7, 5.2, 2.8), 420, (1, .86, .70), 65); light(RM, (5, 14, 8), (.5, 6, 3), 9000, (1, .45, .18), 60); face(-.3, 2.0, 1.15, 60); shot((.1, -.9, 1.05), (.12, -.55, 1.1), (.15, 3, 1.7), (.18, 3, 1.75), u/1.4, 25, t, .015+.03*k)
def e40(u, t):
    reset(); night(.4); hand([.62, .8, .85, .8, .66], t, 0, (2,)); g = E(.0, .55, u); r = E(.95, 1.9, u)**1.6; up = 46*r; j = .5*math.sin(t*41)*(.4 < u < 1.1); thing(-1+j, 34, 13+up, 20, .1, .1*math.sin(t*17), .22*math.sin(t*13))
    for i, f in enumerate(F2): a = (-2.3, -1.0, -.1, .9, 2.2)[i]; q = 12-6.8*g; f['root'].location = (-1+q*math.sin(a), 35-q*math.cos(a)*.8, 33-4*g+up); f['root'].scale = ((11, 12, 13, 12, 11)[i],)*3; f['root'].rotation_euler = (PI-.10-.30*g, 0, -a); f['mid'].rotation_euler.x = .25+.55*g; f['tip'].rotation_euler.x = .2+.6*g
    big(1.3); light(K1, (-3, -5, 3), (0, 2, 1), 230, (1, .75, .5), 60); put(H, -.5, .8, PI); look(H, -.45); shot((.4, -4.4, .9), (.3, -4.0, .85), (-1, 34, 15), (-1, 34, 15+14*r), 1, 21, t, .04+.16*(.3 < u < 1.3))
def e48(u, t): d6(1.0, t); put(H, 0, 47.4, 0, 0); k = E(.15, .7, u); look(H, .02, 0, .9*(1-k)+.02*math.sin(t*27)); terror(H, .25+.55*k); face(0, 47.3, 1.25, 95); shot((.12, 44.9, 1.35), (.04, 45.6, 1.32), (.05, 47.4, 1.12), (0, 47.4, 1.06), u/1.6, 40, t, .010); S['s'].view_settings.exposure = 1.15
def e49(u, t): d7(2.0, t); fist(14, 118, -13, 15, t, .020, 1); n = .10+.55*E(.1, 1.0, u); fake(13.0, 109.5, 5.2, n, -.30*E(.3, 1.2, u), -13.5); light(K3, (8, 92, -3), (13, 109, -5), 9000, (1, .84, .66), 60); shot((10, 89, -3), (12, 96.5, -4.2), (13.2, 110, -6.6), (12.2, 110, -5.2), E(0, 1.3, u), 32, t, .05); S['s'].view_settings.exposure = 1.0
NEAR = [(4, 100, -15), (-14, 116, -17), (21, 124, -18), (1, 142, -18), (-30, 146, -19), (38, 156, -19), (-10, 172, -19), (17, 176, -19)]
def e50(u, t):
    d7(0, t); [setattr(f['root'], 'location', FAR) for f in FIST]; palm.location = FAR; fogk(.30)
    near = [e for e, q in IN if q[1] < 195]; [setattr(e, 'location', NEAR[i] if i < len(NEAR) else FAR) for i, e in enumerate(near)]
    light(K1, (-40, 60, 30), (4, 115, -14), 160000, (1, .80, .55), 60); shot((-7, 60, 9), (0, 86, 1), (4, 118, -13), (4, 150, -13), u/3.0, 27, t, .05); S['s'].view_settings.exposure = 1.0
SH = {i+k: f for i, LS in ((0, (a0, a1, a2, a3, a4, a5, a6)), (10, (b0, b1, b2, b3, b4, b5, b6)), (20, (c0, c1, c2, c3, c4, c5, c6)), (30, (d0, d1, d2, d3, d4, d5, d6, d7, d8))) for k, f in enumerate(LS)}
SH.update({7: a7, 8: a8, 9: a9, 17: b7, 18: b8, 19: b9, 27: c7, 28: c8, 29: e29, 39: e39, 40: e40, 41: e41, 42: e42, 43: e43, 44: e44, 45: e45, 46: e46, 47: e47, 48: e48, 49: e49, 50: e50})
go(SH)
