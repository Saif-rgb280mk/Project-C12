"""SOMEONE IS USING SELF CHECKOUT.  Usage: python world.py MESHDIR OUTDIR still t1,t2 | edit EPISODE,... [dry | part/of]"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'engine', 'blender'))
from stage import *
import random as _r
s = start(dict(col=(.010, .030, .036), dens=.050), 1.0); sky((.01, .02, .04), (.02, .04, .06), .25, .3); camera(); q = _r.Random(4)
def glow(n, c, e):
    m = D.materials.new(n); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); a = T.nodes.new('ShaderNodeEmission'); a.inputs[0].default_value = (*c, 1); a.inputs[1].default_value = e; T.links.new(a.outputs[0], T.nodes.new('ShaderNodeOutputMaterial').inputs[0]); return m
def level(m, e): next(n for n in m.node_tree.nodes if n.type == 'EMISSION').inputs[1].default_value = e
FN = D.fonts.load('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf')
def text(t, size, loc, m, parent=None, rot=(PI/2, 0, 0), al='CENTER'):
    c = D.curves.new('tx', 'FONT'); c.body = t; c.font = FN; c.size = size; c.align_x = al; c.align_y = 'CENTER'; c.extrude = .002; c.materials.append(m); o = link(D.objects.new('tx', c), parent); o.location = loc; o.rotation_euler = rot; return o
def crates(L_, m):      # many plain boxes as one object
    v, f = [], []
    for (x, y, z), (a, b, c) in L_: i = len(v); v += [(x+sx*a/2, y+sy*b/2, z+sz*c/2) for sz in (-1, 1) for sx, sy in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; f += [tuple(i+k for k in t) for t in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7))]
    me = D.meshes.new('crates'); me.from_pydata(v, [], f); me.materials.append(m); return link(D.objects.new('crates', me))
# ---- the shop: a long dark hall, checkouts at y = 0, aisles behind them, glass doors at y = -8
W, Y0, Y1, HT = 17, -8, 24, 4.3
flo = mat('sfloor', (.20, .23, .23), .22, var=.25, vscale=1.2, spec=.6); wal = mat('swall', (.20, .24, .23), .9, var=.3, vscale=1); cei = mat('sceil', (.13, .15, .15), .95)
box((W, Y1-Y0, .1), (0, (Y0+Y1)/2, -.05), flo); box((W, Y1-Y0, .1), (0, (Y0+Y1)/2, HT+.05), cei); [box((.1, Y1-Y0, HT), (a*W/2, (Y0+Y1)/2, HT/2), wal) for a in (-1, 1)]; box((W, .1, HT), (0, Y1, HT/2), wal)
ln = mat('seam', (.10, .12, .12), .5); crates([((x, 8, .001), (.02, 32, .002)) for x in np.arange(-8, 8.1, 1.0)]+[((0, y, .001), (17, .02, .002)) for y in np.arange(-8, 24, 1.0)], ln)
ROW = [glow('row%d' % i, (.72, 1, .92), 1.2) for i in range(4)]; [box((1.3, .5, .05), (x, (1.2, 6.5, 12, 18)[i], HT-.02), ROW[i]) for i in range(4) for x in (-3.4, 0, 3.4)]
COL = [mat('pk%d' % i, c, .5, var=.12, vscale=6) for i, c in enumerate(((.50, .05, .04), (.58, .36, .04), (.05, .20, .42), (.08, .32, .12), (.55, .52, .46), (.42, .12, .30), (.62, .20, .04), (.08, .34, .36)))]; B = [[] for _ in COL]; SH = []; met = mat('smetal', (.30, .32, .32), .45, metal=.5)
for sx in (-5.1, -1.75, 1.75, 5.1):
    SH.append(((sx, 13, 1.05), (.06, 16, 2.1)))
    for lv in range(5): SH.append(((sx, 13, .10+.45*lv), (.95, 16, .04)))
    for lv in range(4):
        for side in (-1, 1):
            y = 5.1
            while y < 20.8:
                w = q.uniform(.12, .26); h = q.uniform(.18, .36); n = q.randint(2, 5); c = q.randrange(8)
                for k in range(n):
                    if y > 20.8: break
                    if q.random() > .10: B[c].append(((sx+side*(.30+.03*q.random()), y+w/2, .125+.45*lv+h/2), (.26, w*.92, h)))
                    y += w
crates(SH, met); [crates(b, m) for b, m in zip(B, COL)]
[(box((1.0, .05, .32), (x, 5.0, 3.0), mat('sgn', (.05, .22, .16), .6)), text('AISLE %d' % (i+1), .20, (x, 4.96, 3.0), mat('sgt', (.8, .85, .8), .6, emit=.25))) for i, x in enumerate((-3.4, 0, 3.4))]
# doors
gls = glow('night', (.030, .065, .13), .42); fr_ = mat('dframe', (.10, .11, .12), .4, metal=.5); box((W, .1, 1.3), (0, Y0, HT-.65), wal); [box((5.5, .1, 3.0), (a*5.75, Y0, 1.5), wal) for a in (-1, 1)]; box((6, .04, 3.0), (0, Y0-.2, 1.5), gls); [box((.10, .16, 3.0), (x, Y0+.02, 1.5), fr_) for x in (-3, -1.5, 0, 1.5, 3)]; [box((6, .16, .10), (0, Y0+.02, z), fr_) for z in (.05, 2.95)]
lot = mat('lot', (.004, .006, .010), 1, fog=False); [box((w_, .02, h_), (x, Y0-.16, h_/2+.05), lot) for x, w_, h_ in ((-2.1, 1.3, .55), (-2.0, .8, .85), (2.2, 1.4, .60), (2.1, .8, .92), (.85, .05, 2.5), (.72, .30, .07))]; box((6, .02, .35), (0, Y0-.17, .2), lot); ball(.055, (.60, Y0-.15, 2.5), glow('lampo', (1, .72, .35), 3), None, (1.6, .3, .6))
NEON = glow('neon', (1, .05, .03), 3.0); box((1.75, .05, .62), (0, Y0+.16, 1.85), mat('signbk', (.015, .015, .018), .6)); text('CLOSED', .40, (0, Y0+.20, 1.85), NEON, None, (PI/2, 0, PI)); lamp_moon = lamp((.35, .55, 1), 1.0)
wh = mat('clockw', (.80, .82, .78), .6, emit=.25); bk = mat('ink', (.01, .01, .012), .5); box((.06, .06, .9), (0, 0, -50), bk)
c_ = empty((0, Y0+.10, 3.45)); ball(.36, (0, 0, 0), wh, c_, (1, .10, 1), 32, 16); [box((.02, .02, .06), (.30*math.sin(a), .045, .30*math.cos(a)), bk, c_, rot=(0, a, 0)) for a in np.arange(12)*PI/6]; box((.028, .02, .26), (0, .055, .12), bk, c_); box((.034, .02, .17), (-.085, .055, 0), bk, c_, rot=(0, PI/2, 0))      # three o'clock, seen from inside
# checkouts
wht = mat('kbody', (.42, .45, .45), .35, spec=.5); drk = mat('kdark', (.03, .035, .04), .25, spec=.6); SCR = glow('screen', (.60, .95, .90), 1.6); OFF = mat('scroff', (.01, .014, .016), .12, spec=.8); RED = glow('laser', (1, .02, .01), 5); GLASS = glow('sglass', (.35, .01, .005), .6); NUM = glow('num', (.55, 1, .45), 2.4); numoff = mat('numoff', (.06, .08, .07), .5); kraft = mat('kraft', (.44, .27, .13), .85, bump=.6, bscale=35, var=.35, vscale=5)
def kiosk(x, n, on):
    g = empty((x, 0, 0)); box((1.02, .66, .84), (0, 0, .42), wht, g, .03); box((1.06, .70, .05), (0, 0, .865), drk, g, .01); box((.40, .30, .012), (0, -.10, .893), GLASS if on else OFF, g); box((.52, .14, .46), (0, .26, 1.11), wht, g, .02); box((.36, .012, .30), (0, .185, 1.11), GLASS if on else OFF, g)
    box((.06, .06, .5), (-.40, .26, 1.1), drk, g); a = empty((-.36, .16, 1.52), g); a.rotation_euler = (-.22, 0, .12); box((.56, .06, .42), (0, 0, 0), drk, a, .02); box((.48, .012, .34), (0, -.034, 0), SCR if on else OFF, a)
    if on: ik = mat('scrink', (.01, .10, .10), .6); text('WELCOME', .075, (0, -.044, .10), ik, a); text('Scan your', .055, (0, -.044, .0), ik, a); text('next item', .055, (0, -.044, -.07), ik, a)
    box((.05, .05, 1.5), (.42, .26, 1.65), drk, g); box((.30, .16, .34), (.42, .26, 2.48), NUM if on else numoff, g, .02); text(str(n), .30, (.42, .17, 2.48), bk if on else drk, g); box((.90, .62, .42), (1.0, 0, .21), wht, g, .02); box((.92, .64, .04), (1.0, 0, .44), drk, g, .01); box((.90, .04, .55), (1.0, .28, .72), wht, g, .01)
    box((.13, .05, .05), (-.30, -.345, .74), drk, g); return g
for x, n in ((-6.0, 2), (-3.0, 3), (0, 4), (3.0, 5), (6.0, 6)): kiosk(x, n, n == 4)
# paper bags whose sides can be pushed about
def bagmesh(w, d, h, n=9, close=False):
    P, F, ix = [], [], {}
    def g(i, j, k):
        c = (i, j, k)
        if c not in ix: ix[c] = len(P); P.append(((i/n-.5)*w, (j/n-.5)*d, k/n*h))
        return ix[c]
    for a in range(n):
        for b in range(n): F += [(g(a, 0, b), g(a+1, 0, b), g(a+1, 0, b+1), g(a, 0, b+1)), (g(a+1, n, b), g(a, n, b), g(a, n, b+1), g(a+1, n, b+1)), (g(0, a+1, b), g(0, a, b), g(0, a, b+1), g(0, a+1, b+1)), (g(n, a, b), g(n, a+1, b), g(n, a+1, b+1), g(n, a, b+1))]+([(g(a, b, n), g(a+1, b, n), g(a+1, b+1, n), g(a, b+1, n))] if close else [])
    return np.array(P, 'f4'), F
_no = np.random.default_rng(3)
class Bag:
    def __init__(B_, w, d, h, parent=None, close=False, cr=.014): B_.p, f = bagmesh(w, d, h, 9, close); B_.p = B_.p+_no.normal(size=B_.p.shape)*cr; B_.w, B_.d, B_.h = w, d, h; B_.o = raw('bag', B_.p, f, kraft, parent, False); B_.r = _no.normal(size=len(B_.p))
    def swell(B_, k, u=0):
        p = B_.p.copy(); z = p[:, 2]/B_.h; b = np.sin(np.pi*np.clip(z, 0, 1))**.8; ex = 1+k*.34*b; p[:, 0] *= ex; p[:, 1] *= ex
        for a, zz, ph in ((2.4, .45, 0), (4.1, .65, 2.1), (3.3, .30, 4.0)):      # something inside is feeling its way round
            c = np.array([math.sin(u*a+ph)*B_.w*.35, -B_.d*.55, zz*B_.h]); d2 = ((B_.p-c)**2).sum(1); p[:, 1] -= k*.11*np.exp(-d2/.010)*(p[:, 1] < 0)
        B_.o.data.vertices.foreach_set('co', p.astype('f4').ravel()); B_.o.data.update()
BG = [Bag(.32, .24, .52), Bag(.30, .24, .44)]; [b.o.data.materials.append(kraft) for b in BG]
def bags(k, u=0, k2=None): BG[0].o.location = (.79, -.04, .46); BG[0].o.rotation_euler = (0, 0, .10); BG[1].o.location = (1.23, .02, .46); BG[1].o.rotation_euler = (0, 0, -.16); BG[0].swell(k, u); BG[1].swell(k*.6 if k2 is None else k2, u+3)
# what gets scanned
SV = empty(FAR); st = mat('steel', (.42, .44, .46), .28, metal=.9); wood = mat('handle', (.40, .22, .09), .6, var=.3, vscale=6, stretch=(1, 8, 1)); tube([(-.95, 0, 0), (.12, 0, 0)], .022, wood, SV); box((.40, .27, .02), (.32, 0, .0), st, SV, .008, taper=.9); ball(.135, (.51, 0, 0), st, SV, (1, 1, .08)); tube([(-.95, -.08, 0), (-.95, .08, 0)], .022, wood, SV); dirt = mat('dirt', (.07, .035, .015), .95, bump=1, bscale=60); [ball(q.uniform(.02, .05), (q.uniform(.2, .55), q.uniform(-.10, .10), .02), dirt, SV, (1, 1, .5)) for _ in range(12)]
TP = empty(FAR); tg = mat('tape', (.36, .38, .40), .30, metal=.6)
def ring(r0, r1, h, m, par): n = 40; v = [(r*math.cos(2*PI*i/n), r*math.sin(2*PI*i/n), z) for r, z in ((r0, 0), (r1, 0), (r1, h), (r0, h)) for i in range(n)]; return raw('ring', v, [(a*n+i, a*n+(i+1) % n, ((a+1) % 4)*n+(i+1) % n, ((a+1) % 4)*n+i) for a in range(4) for i in range(n)], m, par, False)
ring(.075, .125, .10, tg, TP); ring(.066, .076, .10, kraft, TP); box((.12, .003, .09), (.18, -.118, .05), tg, TP, rot=(0, 0, -.25))
tagw, tagr = mat('tagw', (.85, .85, .80), .4, emit=.10, fog=False), mat('tagr', (.55, .03, .02), .4, fog=False)
def tag(par=None, k=1): g = empty(FAR, par); g.scale = (k,)*3; box((.17, .014, .09), (0, 0, 0), tagw, g, .008); box((.17, .016, .028), (0, 0, .031), tagr, g, .004); text('HELLO', .020, (0, -.010, .031), tagw, g); text('SAM', .046, (0, -.010, -.014), bk, g); return g
TG = tag(None, 1.9); S['hide'] += [SV, TP, TG]+[b.o for b in BG]
# the night worker
H = cast(person(FAR, 0, (.03, .20, .10), (.05, .05, .07), (.10, .05, .025), (.72, .50, .38), smile=False)); wsh = mat('wshirt', (.50, .52, .50), .9); [box((.03, .30, .60), (a*.10, 0, .955), mat('strap', (.02, .13, .065), .9), H['root'], .004) for a in ()]; box((.16, .015, .16), (0, -.146, 1.19), wsh, H['root'], .01); MY = tag(H['root'], .92); torn = box((.13, .008, .075), FAR, mat('torn', (.008, .02, .012), 1), H['root'])
def badge(on): MY.location = (.115, -.158, 1.06) if on else (0, -500, 0); torn.location = (0, -500, 0) if on else (.115, -.146, 1.06)
# ---- the Customer: very tall, very thin, a paper bag for a head
coat = mat('coat', (.018, .016, .018), .85, bump=.6, bscale=20, var=.3, vscale=3); pal = mat('cpale', (.46, .40, .34), .45, bump=.6, bscale=40, var=.6, vscale=7, col2=(.16, .11, .09), sss=.1); hol = mat('chole', (.004, .002, .002), 1, fog=False); pin = glow('cpin', (1, .93, .82), 7); tth = mat('ctooth', (.66, .60, .42), .35, fog=False)
CU = empty(FAR); S['hide'].append(CU); CH_ = empty((0, 0, 2.62), CU); HB = Bag(.46, .38, .60, CH_, True, .011); HB.o.location = (0, 0, -.12)
tube([(0, .10, 0), (0, .10, 1.2), (0, .06, 2.1), (0, .02, 2.42)], .26, coat, CU, .13, 16); ball(.26, (0, .05, 2.28), coat, CU, (1.35, .75, .55)); tube([(0, .03, 2.3), (0, 0, 2.62)], .07, pal, CU)
def rag(cx, cz, rx, rz, n, y, m, par, sd, j=.22): r = _r.Random(sd); v = [(cx, y, cz)]+[(cx+rx*(1+r.uniform(-j, j))*math.cos(2*PI*i/n), y, cz+rz*(1+r.uniform(-j, j))*math.sin(2*PI*i/n)) for i in range(n)]; return raw('rag', v, [(0, i+1, (i+1) % n+1) for i in range(n)], m, par, False)
FC = empty((0, -.238, .20), CH_); [rag(.105*a, .10, .052, .062, 13, 0, hol, FC, 5+a) for a in (-1, 1)]; PN = [ball(.011, (.105*a, -.008, .10), pin, FC) for a in (-1, 1)]
MO = empty((0, 0, -.095), FC); rag(0, 0, .155, .055, 22, 0, hol, MO, 9, .16); TE_ = [box((.018, .012, .050), (x, -.006, z*(.050*(1-(x/.17)**2)**.5-.012)), tth, MO, .002, rot=(0, q.uniform(-.12, .12)+(PI if z > 0 else 0), 0), taper=.38) for x in np.linspace(-.125, .125, 11) for z in (-1, 1)]
def armc(sd):
    a = empty((.30*sd, .05, 2.30), CU); tube([(0, 0, 0), (0, 0, -.95)], .062, coat, a, .050); e = empty((0, 0, -.95), a); tube([(0, 0, 0), (0, 0, -.90)], .050, coat, e, .040); h_ = empty((0, 0, -.92), e); ball(.066, (0, 0, -.05), pal, h_, (1, .42, 1.35)); fs = []
    for i, x in enumerate((-.055, -.018, .018, .055)): f1 = empty((x, 0, -.11), h_); tube([(0, 0, 0), (0, 0, -.17)], .013, pal, f1, .010); ball(.014, (0, 0, -.17), pal, f1); f2 = empty((0, 0, -.17), f1); tube([(0, 0, 0), (0, 0, -.17)], .010, pal, f2, .004); fs.append((f1, f2, x))
    return a, e, h_, fs
AR = {1: armc(1), -1: armc(-1)}
def arm(sd, up=0, out=.08, bend=0, spread=.1, curl=.1, wr=0):
    a, e, h_, fs = AR[sd]; a.rotation_euler = (-up, -sd*out, 0); e.rotation_euler = (-bend, 0, 0); h_.rotation_euler = (wr, 0, 0)
    for f1, f2, x in fs: f1.rotation_euler = (-curl, -x*spread*40, 0); f2.rotation_euler = (-curl*1.6, 0, 0)
def cust(x, y, z=0, face=0, k=1, lean=0, tilt=0, nod=0, mouth=.35, t=0): CU.location = (x, y, z); CU.rotation_euler = (lean, 0, face); CU.scale = (k,)*3; CH_.rotation_euler = (nod, tilt, .03*math.sin(t*23)); MO.scale = (1+.12*mouth, 1, .15+mouth*2.1); [setattr(o, 'scale', (1, 1, min(1.3, 1.15/(.15+mouth*2.1)))) for o in TE_]; HB.swell(.10+.06*math.sin(t*4), t); [arm(a) for a in (-1, 1)]
# receipt
RC = empty(FAR); S['hide'].append(RC); pw = mat('paperw', (.80, .80, .76), .8, fog=False); LT = [('NIGHT MART', .070), ('REGISTER 4   3:00 AM', .036), ('- - - - - - - - - -', .040), ('1  SHOVEL', .056), ('1  ROLL OF TAPE', .056), ('1  NAME TAG', .056), ('- - - - - - - - - -', .040)]; box((.62, .004, 1.10), (0, 0, -.55), pw, RC); z = -.10; rd = mat('inkr', (.60, .01, .01), .5, fog=False)
RT = []
for tx, sz in LT: RT.append(text(tx, sz, (0, -.006, z), bk, RC)); z -= sz*1.2+.035
RT.append(text('1 ITEM LEFT', .088, (0, -.006, z-.03), rd, RC)); box((.80, .30, .30), (0, .10, .0), drk, None).parent = (PR := empty(FAR)); box((.70, .06, .05), (0, -.06, .0), mat('slot', (.20, .22, .22), .4), PR, .01); S['hide'].append(PR)
# security camera caption
hud = glow('hud', (.75, 1, .85), 1.1); HU = empty(FAR, S['cam']); text('CAM 04', .034, (-.245, .47, -1), hud, HU, (0, 0, 0), 'LEFT'); text('3:00 AM', .034, (.245, .47, -1), hud, HU, (0, 0, 0), 'RIGHT'); hr = glow('rec', (1, .03, .02), 2); ball(.010, (-.268, .47, -1), hr, HU); S['hide'].append(HU)
def cctv(lens): k = 32/lens; HU.location = (0, 0, 0); HU.scale = (k, k, 1)
# the laser
def lz(n): m = D.materials.new(n); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); e = T.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value = (1, .015, .01, 1); e.inputs[1].default_value = 1.4; tr = T.nodes.new('ShaderNodeBsdfTransparent'); mx = T.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .16; T.links.new(tr.outputs[0], mx.inputs[1]); T.links.new(e.outputs[0], mx.inputs[2]); T.links.new(mx.outputs[0], T.nodes.new('ShaderNodeOutputMaterial').inputs[0]); return m
BM = raw('beam', [(0, 0, 0), (-1, -1, 0), (1, -1, 0)], [(0, 1, 2)], lz('beam'), None, False); LN = box((1, .004, .012), FAR, RED); S['hide'] += [BM, LN]
def beam(p, q_, w): d = V(q_)-V(p); BM.location = p; BM.scale = (w, d.length, 1); BM.rotation_euler = (-V((0, -1, 0)).angle(d) if d.z > 0 else V((0, -1, 0)).angle(d), 0, 0) if abs(d.x) < .01 else d.to_track_quat('-Y', 'Z').to_euler()
# ---- light
K1, K2, K3, RM, RD = lamp(), lamp(), lamp((.70, 1, .95), .4), lamp((.45, .75, 1), .8), lamp((1, .03, .02), .1); UP = [lamp((.75, 1, .92), 1.0) for _ in range(4)]
def shop(e=1, rows=(1, 1, 1, 1), scr=1):
    for i, (l, m, k) in enumerate(zip(UP, ROW, rows)): y = (1.2, 6.5, 12, 18)[i]; light(l, (0, y, HT-.15), (0, y, 0), 330*e*k, None, 150); level(m, .02+1.0*e*k)
    level(SCR, .03+1.6*scr); level(NUM, .05+2.4*scr); level(GLASS, .6); light(K3, (0, -.75, 2.1), (0, .1, .9), 60*scr, (.70, 1, .95), 100); light(lamp_moon, (0, -7.4, 2.7), (0, 0, .5), 160, (.40, .62, 1), 100); badge(True); level(NEON, 3); S['s'].view_settings.exposure = 1.35 if sum(rows) else 1.1
def face(x, y, z, e=60, side=-1): light(K1, (x+1.3*side, y-1.9, z+.8), (x, y, z), e, (1, .90, .74), 55); light(K2, (x-1.5*side, y-1.2, z+.1), (x, y, z), e*.40, (.40, .80, 1), 60); light(RM, (x-.9*side, y+1.6, z+1.3), (x, y, z), e*.9, (.55, .95, 1), 55)
# ------------------------------------------------ PART 1
def a0(u, t): shop(.55); bags(.25); k = E(0, 2.2, u); a = u*2.1; SV.location = (.05, -.12, 1.42+.05*math.sin(a*2)-.42*E(.1, .5, u)+.35*E(.75, 1.05, u)-.35*E(1.2, 1.55, u)); SV.rotation_euler = (.10*math.sin(a), .35*math.sin(a*1.3), .5+.25*math.sin(a)); level(GLASS, 2.5 if abs(u-.17) < .09 or abs(u-1.10) < .09 else .5); light(RD, (0, -.1, .9), (0, -.1, 3), 90*(abs(u-.17) < .10 or abs(u-1.10) < .10), None, 100); shot((-1.55, -3.5, 2.75), (-.70, -2.25, 2.05), (.18, .3, 1.12), (.12, .1, 1.18), k, 28, t, .004); cctv(28)
def a1(u, t): shop(.5); light(K1, (0, -5, 3.2), (0, -8, 2.4), 60, (.7, .9, 1), 80); level(NEON, 3 if (u*7) % 5 > .35 else .6); light(RD, (0, -6.6, 1.9), (0, -5.0, .2), 40, None, 100); shot((.5, -2.4, 1.5), (.2, -3.6, 1.7), (0, -8, 2.35), (0, -8, 2.45), E(0, 2.0, u), 27, t, .012)
def a2(u, t): shop(.45); put(H, -3.35, 8.2, 0); look(H, .02, 0, .35*math.sin(u*2.3)); eyes(H, 1.08, 1.08); face(-3.35, 8.2, 1.45, 62); light(K3, (-3.35, 6.2, 3.4), (-3.35, 10.5, .8), 420, (.70, 1, .92), 100); shot((-3.25, 5.75, 1.30), (-3.33, 6.35, 1.36), (-3.35, 8.2, 1.36), (-3.35, 8.2, 1.40), E(0, 2.2, u), 31, t, .012)
def a3(u, t): on = 0 if u < .75 else (1 if u > 1.05 or (u*22) % 2 > .9 else .2); shop(.22, scr=on); bags(0); light(K1, (-2.5, -3, 3), (0, 0, 1.2), 60, (.5, .75, 1), 60); shot((.55, -2.9, 1.15), (.35, -2.1, 1.35), (.12, .1, 1.55), (.14, .1, 1.72), E(.2, 1.9, u), 29, t, .012+.03*(.75 < u < 1.0))
def scan(u, u0=.28): f = max(0, 1-abs(u-u0)/.13); level(GLASS, .8+5*f); light(RD, (0, -.12, .90), (0, -.12, 3), 70*f+6, None, 130); light(K1, (-1.3, -1.8, 2.3), (0, -.1, .95), 46, (.80, 1, .95), 50); light(RM, (1.6, 1.2, 2.2), (0, -.1, .95), 60, (.45, .75, 1), 60)
def a4(u, t): shop(.30); bags(.2); scan(u); d = E(.0, .24, u)**2; SV.location = (-.02, -.14, 1.75-.80*d+.03*max(0, math.sin((u-.24)*30))*math.exp(-(u-.24)*9)*(u > .24)); SV.rotation_euler = (0, .10*(1-d), .42); shot((-.75, -1.65, 1.55), (-.45, -1.35, 1.48), (.08, .05, 1.02), (.10, .02, .98), E(0, 1.5, u), 27, t, .010+.05*max(0, 1-abs(u-.28)/.2))
def a5(u, t): shop(.30); bags(.3); scan(u); d = E(.0, .24, u)**2; SV.location = (.35, .30, .93); SV.rotation_euler = (.0, 0, 2.9); TP.location = (-.05+.10*E(.24, 1.0, u), -.18, 1.55-.655*d); TP.rotation_euler = (0, .02*math.sin(u*30)*math.exp(-u*3), 1.6*E(.24, 1.3, u)); shot((.55, -1.25, 1.42), (.32, -1.0, 1.32), (.0, .0, .98), (.02, -.08, .96), E(0, 1.6, u), 30, t, .010+.05*max(0, 1-abs(u-.28)/.2))
def a6(u, t): shop(.40); bags(.35, u); put(H, -1.30, -2.6, PI-.45); look(H, .05, 0, .02*math.sin(t*22)); light(K1, (-3, -4.8, 2.6), (-1, -3, 1.2), 90, (.60, .85, 1), 60); shot((-1.15, -5.9, 1.75), (-.85, -5.2, 1.72), (-.18, .2, 1.22), (-.10, .2, 1.20), E(0, 1.8, u), 28, t, .012)
def a7(u, t): shop(.34); bags(.05+.62*E(.1, 1.7, u), u*1.8, .05+.70*E(.4, 1.8, u)); j = .012*math.sin(t*37)*E(.2, .8, u); BG[0].o.rotation_euler = (j*2, j*3, .10+j); BG[1].o.rotation_euler = (-j*2, -j*3, -.16+j); light(K1, (.0, -1.9, 1.9), (1.0, 0, .75), 55, (1, .90, .72), 45); light(RM, (2.6, 1.0, 1.9), (1.0, 0, .8), 90, (.45, .80, 1), 50); shot((.55, -2.05, 1.40), (.88, -1.50, 1.25), (.98, 0, .74), (1.02, 0, .76), E(0, 1.9, u), 29, t, .010+.012*E(.5, 1.6, u))
def a8(u, t): shop(.30); bags(.9, u); scan(u); d = E(.0, .24, u)**2; TG.location = (0, -.19, 1.55-.575*d); TG.rotation_euler = (-.55, .05*math.sin(u*28)*math.exp(-u*3), .10); light(K1, (-.5, -1.5, 1.75), (0, -.2, .97), 26, (.95, 1, .95), 40); shot((-.18, -1.20, 1.36), (-.05, -.86, 1.24), (0, -.10, .99), (0, -.17, .98), E(0, 1.5, u), 32, t, .008+.05*max(0, 1-abs(u-.28)/.2))
def a9(u, t): shop(.40); badge(False); put(H, -1.0, -3.0, 0); k = E(.12, .45, u)*(1-E(1.0, 1.3, u)); H['L'].rotation_euler = (-.55*k, .10+.12*k, 0); H['eL'].rotation_euler = (-.55*k, 1.75*k, 0); look(H, .42*E(.1, .45, u)*(1-E(1.05, 1.30, u)), 0, .02*math.sin(t*27)); (terror(H, .5+.4*E(1.1, 1.5, u)) if u > 1.15 else eyes(H, 1.05, 1.05)); face(-1.0, -3.0, 1.35, 62, 1); shot((-1.05, -5.15, 1.28), (-1.0, -4.60, 1.36), (-1.0, -3, 1.24), (-1.0, -3, 1.36), E(.1, 1.7, u), 31, t, .010)
def a10(u, t): shop(.25); PR.location = (0, -1.0, 1.92); k = E(.05, .85, u); RC.location = (0, -1.10, 1.90+1.02*(1-k)); RC.rotation_euler = (.04*math.sin(u*2.6), 0, .05*math.sin(u*1.9)); [setattr(o, 'hide_render', RC.location.z+o.location.z > 1.93) for o in RT]; light(K1, (-1.2, -3.0, 2.3), (0, -1.1, 1.4), 50, (.95, 1, .96), 50); light(RD, (.9, -2.0, .7), (0, -1.1, 1.0), 26*E(.9, 1.5, u), None, 60); m = E(1.2, 2.3, u); shot((.10, -2.75, 1.55), (.03, -2.05, 1.30), (0, -1.1, 1.52), (0, -1.1, 1.24), m, 31, t, .012)
def a11(u, t):
    r = [1-E(a, a+.05, u) for a in (1.50, 1.15, .80, .45)]; e = 1-E(1.50, 1.55, u); shop(.55, r, max(.0, e)); bags(.9, u); put(H, -.62, -2.9, PI-.2); look(H, .0, 0, .03*math.sin(t*25)); light(lamp_moon, (0, -7.4, 2.7), (0, 0, .5), 150*(.35+.65*e), (.40, .62, 1), 100); level(GLASS, .6+4*(1-e)); light(RD, (0, -.12, .95), (.0, 1.6, 1.9), 420*(1-e), None, 130)
    if u > 1.95: light(K1, (-1.4, .6, 1.6), (-.30, 2.4, 2.75), 90, (1, .25, .15), 40); cust(-.30, 2.6, 0, 0, 1.05, .05, .14*E(2.1, 2.7, u), .05, .30, t)
    shot((.55, -6.2, 1.55), (.30, -5.0, 1.55), (.0, 1.0, 1.55), (.05, 1.0, 1.62), E(0, 2.8, u), 28, t, .012+.04*any(abs(u-a) < .08 for a in (.45, .8, 1.15, 1.5)))
def redlight(): shop(.0, (0, 0, 0, 0), 0); level(GLASS, 5); level(NEON, .5)
def a12(u, t): redlight(); badge(False); put(H, 0, -3.0, 0); terror(H, .55+.35*E(.2, 1.2, u)); look(H, .10*(1-E(.5, .8, u)), 0, .03*math.sin(t*27)); y = 1.02+.07*E(.0, .7, u); LN.location = (0, -3.172, y); LN.scale = (.62, 1, 1.2+.5*math.sin(t*40)); light(RD, (.25, -4.9, .75), (0, -3, 1.30), 95, None, 45); light(K1, (-1.5, -4.7, 2.2), (0, -3, 1.4), 26, (.45, .70, 1), 50); light(RM, (1.2, -.6, 2.8), (0, -2.6, 1.9), 70, (.40, .75, 1), 60); g = E(.55, 1.5, u); cust(.52, -1.75+.0*g, -.45*(1-g)-.10, 0, .96, .10, .22*g, .16, .30, t); shot((-.10, -5.30, 1.30), (-.02, -4.70, 1.42), (.08, -3, 1.36), (.14, -3, 1.56), E(0, 1.7, u), 29, t, .012)
def a13(u, t): redlight(); k = E(0, 1.5, u); bags(.3, u); cust(.05, .95, 0, 0, 1.0, .16+.12*k, .16*math.sin(u*1.7), .22, .30+.35*k, t); arm(1, 1.0+.35*k, .10, .35, .25, .35, -.4); arm(-1, .95+.45*k, .12, .30, .25, .35, -.4); light(RD, (0, -.35, 1.0), (.0, .6, 2.3), 150, None, 80); light(K1, (-1.7, -2.4, 2.4), (0, .7, 2.2), 60, (.50, .78, 1), 50); light(RM, (1.4, 3.0, 3.4), (0, .9, 2.3), 130, (.40, .75, 1), 60); shot((.25, -3.4, 1.35), (.12, -2.5, 1.55), (.04, .5, 1.95), (.03, .3, 2.10), k, 28, t, .014)
def a14(u, t): redlight(); k = min(1, u/.55)**.6; bags(.3, u); cust(0, 1.0-2.15*k, -.35*k, 0, 1.10, .42, .10*math.sin(t*31), -.18, .5+1.1*k, t); [arm(a, 2.7-.75*k, -.75-.25*k, .30, .30, .45, -.5) for a in (-1, 1)]; light(RD, (.0, -2.6, 1.2), (0, -1.3, 2.4), 130, None, 70); light(K1, (-1.2, -3.2, 3.0), (0, -1.4, 2.4), 60, (.75, .90, 1), 60); light(RM, (1.4, 1.6, 3.6), (0, -.9, 2.5), 160, (.40, .75, 1), 60); shot((0, -3.6, 2.05), (0, -3.35, 2.10), (0, -.8, 2.2), (0, -1.6, 2.32), k, 27, t, .06)
SH = dict(enumerate((a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14)))
go(SH)
