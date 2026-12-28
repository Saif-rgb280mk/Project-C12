"""SELF CHECKOUT, the mystery.  The supermarket, Sam and the Customer come from ../shop/world.py; this adds Aisle 4 and all the shots.
Usage: python world.py MESHDIR OUTDIR still t1,t2 | edit EPISODE,... [dry | part/of]      (screen pictures: python screens.py)"""
import os, re; HERE = os.path.dirname(os.path.abspath(__file__)); exec(open(os.path.join(HERE, '..', 'shop', 'world.py')).read().split("SH = dict(enumerate(")[0])
[D.objects.remove(o) for o in list(SV.children) if o.data and o.data.materials and o.data.materials[0].name.startswith('dirt')]      # a clean, new shovel
# ---- in the shop: the wall where Aisle 4 should not be, and what is there when it opens
WALL4 = box((2.95, .12, HT), (7.05, 5.02, HT/2), wal); W4 = tuple(WALL4.location); G4 = glow('sign4', (.45, 1, .60), 2.2); SB = mat('sgn4', (.03, .16, .11), .6)
def sign4(par, loc): g = empty(loc, par); box((1.15, .06, .38), (0, 0, 0), SB, g); text('AISLE 4', .235, (0, -.045, 0), G4, g); return g
S4 = sign4(None, FAR)
def aisle4(on, lit=1): WALL4.location = FAR if on else W4; S4.location = (6.85, 4.93, 3.0) if on else FAR; level(G4, 2.4*lit+.01)
aged = [mat('tagw%d' % i, c, .5, fog=False, var=.35, vscale=9) for i, c in enumerate(((.80, .80, .74), (.66, .58, .40), (.46, .36, .20), (.27, .19, .10)))]; agr = [tagr, mat('tagr1', (.40, .05, .03), .5, fog=False), mat('tagr2', (.25, .05, .03), .6, fog=False), mat('tagr3', (.13, .04, .03), .7, fog=False)]
def tag2(par, k, i=0, name='SAM'): g = empty(FAR, par); g.scale = (k,)*3; box((.17, .014, .09), (0, 0, 0), aged[i], g, .008); box((.17, .016, .028), (0, 0, .031), agr[i], g, .004); text('HELLO', .020, (0, -.010, .031), aged[0], g); text(name, .046, (0, -.010, -.014), bk, g); return g
def rack(cx, y0, y1, side):      # shelves that hold nothing but name tags, facing `side` along x
    sh = [((cx, (y0+y1)/2, .10+.45*lv), (.60, y1-y0, .04)) for lv in range(6)]+[((cx-side*.28, (y0+y1)/2, 1.25), (.05, y1-y0, 2.5))]+[((cx+side*.28, y, 1.25), (.04, .05, 2.5)) for y in np.arange(y0, y1, 2.4)]; crates(sh, met); A, R_ = [[] for _ in aged], [[] for _ in aged]
    for lv in range(5):
        for dx, off in ((.24, 0), (.10, .13), (-.04, .05)):
            y = y0+.15+off
            while y < y1-.1:
                i = min(3, int(q.random()*1.7+max(0, y-y0)/16)); z = .12+.45*lv+.075+q.uniform(0, .02); A[i].append(((cx+side*dx, y, z), (.014, .24, .13))); R_[i].append(((cx+side*(dx+.002), y, z+.045), (.016, .24, .040))); y += q.uniform(.27, .36) if y < y0+30 else .5
    [crates(a, m) for a, m in zip(A, aged) if a]; [crates(a, m) for a, m in zip(R_, agr) if a]
rack(8.15, 5.2, 15, -1)
# ---- inside Aisle 4: it does not end
IN_SHOP = [o for o in D.objects if o.type == 'MESH' and not o.parent and o not in S['hide'] and o not in (WALL4,)]; _b4 = set(D.objects)
XC = 100.0; CEN = 95; box((4.4, CEN+8, .1), (XC, CEN/2-4, -.05), flo); box((4.4, CEN+8, .1), (XC, CEN/2-4, 3.75), cei); [box((.1, CEN+8, 3.7), (XC+a*2.2, CEN/2-4, 1.85), wal) for a in (-1, 1)]; crates([((XC+x, CEN/2-4, .001), (.02, CEN+8, .002)) for x in (-1.5, -.5, .5, 1.5)]+[((XC, y, .001), (4.4, .02, .002)) for y in np.arange(-7, CEN, 1.0)], ln)
rack(XC-1.72, .6, CEN, 1); rack(XC+1.72, .6, CEN, -1); LP4 = glow('lp4', (.72, 1, .90), 1.6); [box((.9, .34, .05), (XC, y, 3.69), LP4) for y in np.arange(1.5, CEN, 4.0)]; S5 = sign4(None, (XC, .35, 3.05)); box((4.4, .1, .75), (XC, .5, 3.40), wal)
IN_COR = [o for o in D.objects if o not in _b4 and o.type == 'MESH' and not o.parent]
TX = [tag2(None, 1.42, min(3, i//4)) for i in range(15)]
TX2 = [tag2(None, 1.42, (0, 0, 1, 0, 2)[i % 5]) for i in range(45)]
def tags2(y0):      # a whole wall of real ones, for a camera that moves along the shelf
    for i, g in enumerate(TX2): g.location = (XC-1.40, y0+.29*(i % 15)+.06*(i//15), .65+.45*(i//15)); g.rotation_euler = (0, 0, PI/2+.10*math.sin(i*2.3))
def tags(y0=6.0):      # real, readable ones in front of the camera, on the left shelf
    for i, g in enumerate(TX): g.location = (XC-1.40, y0+.30*(i % 5)+.07*(i//5), 1.10+.45*(i//5)); g.rotation_euler = (0, 0, PI/2+.10*math.sin(i*2.3))
def cor(y, e=1, ex=1.35):      # light the endless aisle around y
    shop(0, (0, 0, 0, 0), 0); badge(True); level(NEON, 0); level(LP4, 1.5*e); level(G4, 2.4); light(K3, FAR, (0, 0, 0), 0); light(lamp_moon, FAR, (0, 0, 0), 0); S['s'].view_settings.exposure = ex
    for l, dy in zip(UP, (-1.5, 2.5, 6.5, 14.5)): light(l, (XC, y+dy, 3.62), (XC, y+dy, 0), 190*e, (.72, 1, .90), 150)
# ---- the last Sam, under the bag
OS_ = cast(person(FAR, 0, (.03, .20, .10), (.05, .05, .07), (.17, .15, .13), (.50, .40, .33), smile=False)); OH = OS_['head']; OH.parent = CH_; OH.scale = (.92,)*3; ring_ = mat('tired', (.10, .035, .045), .9, fog=False); [ball(.075, (.098*a, -.196, .235), ring_, OH, (1, .22, .72)) for a in (-1, 1)]; [box((.10, .012, .010), (.098*a, -.222, .178), ring_, OH, .003, rot=(0, .25*a, 0)) for a in (-1, 1)]; box((.012, .010, .13), (-.15, -.222, .10), mat('scar', (.20, .05, .05), .7, fog=False), OH, .003, rot=(0, .35, 0))
def under(on, lift=0, tip=0):      # lift: how far the bag has come off (m)
    OH.scale = (.74, .70, .74); OH.location = (0, .03, -.06) if on else (0, -500, 0); HB.o.location = (0, 0, -.12+lift); HB.o.rotation_euler = (tip, 0, 0); FC.location = (0, -.238*math.cos(tip), .20+lift); FC.rotation_euler = (tip, 0, 0)
def bagoff(): OH.scale = (.92,)*3; OH.location = (0, .02, -.10); HB.o.location = (0, -500, 0); FC.location = (0, -500, 0)
# ---- pictures on the checkout screen
def pic(name):
    m = D.materials.new('pic_'+name); m.use_nodes = True; T = m.node_tree; T.nodes.clear(); e = T.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value = 1.25; f = os.path.join(HERE, 'screens', name+'.jpg')
    if os.path.exists(f): i = T.nodes.new('ShaderNodeTexImage'); i.image = D.images.load(f); T.links.new(i.outputs[0], e.inputs[0])
    else: e.inputs[0].default_value = (.1, .5, .45, 1)
    T.links.new(e.outputs[0], T.nodes.new('ShaderNodeOutputMaterial').inputs[0]); o = raw('pic', [(-.24, 0, -.17), (.24, 0, -.17), (.24, 0, .17), (-.24, 0, .17)], [(0, 1, 2, 3)], m, SCA, False); u = o.data.uv_layers.new()
    for l, c in zip(u.data, ((0, 0), (1, 0), (1, 1), (0, 1))): l.uv = c
    return o
SCA = empty((-.36, .16, 1.52)); SCA.rotation_euler = (-.22, 0, .12); PIC = {n: pic(n) for n in ('v307', 'v308', 'yest', 'grid', 'wel', 'own', 'take')}
def screen(n=None): [setattr(o, 'location', (0, -.056, 0) if k == n else (0, -500, 0)) for k, o in PIC.items()]
SN = V((-.36, .16, 1.52)); SD = V((math.sin(.12)*math.cos(.22), -math.cos(.12)*math.cos(.22), math.sin(.22)))      # middle of the screen, and the way it faces
def onscreen(d0, d1, k, lens, t, dx=0, sh=.004): a, b = SN+SD*d0+V((dx, 0, 0)), SN+SD*d1; shot(tuple(a), tuple(b), tuple(SN), tuple(SN), k, lens, t, sh)
# ---- camera captions, one for each night
HL = {}
for n_ in ('YESTERDAY', 'NIGHT 1', 'NIGHT 212', 'NIGHT 399', 'NIGHT 400', 'NIGHT 401'): HL[n_] = text(n_, .034, (-.245, .47, -1), hud, S['cam'], (0, 0, 0), 'LEFT')
for n_ in ('3:00 AM', '3:07 AM', '3:08 AM'): HL[n_] = text(n_, .034, (.245, .47, -1), hud, S['cam'], (0, 0, 0), 'RIGHT')
HD = ball(.010, (-.268, .47, -1), hr, S['cam']); HLP = {k: tuple(o.location) for k, o in HL.items()}
def cam4(night=None, tm=None, lens=26):
    k = 32/lens; HU.location = (0, -500, 0); HD.location = (-.268*k, .47*k, -1) if night else (0, -500, 0); HD.scale = (k,)*3
    for n_, o in HL.items(): x, y, z = HLP[n_]; o.location = (x*k, y*k, z) if n_ in (night, tm) else (0, -500, 0); o.scale = (k,)*3
# ---- the inside of the bag: two torn holes to look through
def holes():
    n, m = 250, 440; X, Y = np.linspace(-.42, .42, n+1), np.linspace(-.74, .74, m+1); r = np.random.default_rng(6); w = r.normal(size=24); v = [(x, y, 0) for y in Y for x in X]; f = []
    for j in range(m):
        for i in range(n):
            x, y = (X[i]+X[i+1])/2, (Y[j]+Y[j+1])/2; ok = True
            for a in (-1, 1): th = math.atan2(y-.05, x-a*.152); rad = 1+.10*math.sin(3*th+a)+.07*math.sin(7*th+a*2)+.04*math.sin(13*th); ok &= ((x-a*.152)/.136)**2+((y-.05)/.205)**2 > rad*rad
            if ok: f.append((j*(n+1)+i, j*(n+1)+i+1, (j+1)*(n+1)+i+1, (j+1)*(n+1)+i))
    me = D.meshes.new('holes'); me.from_pydata(v, [], f); me.materials.append(mat('inbag', (.030, .017, .008), .95, bump=1, bscale=30, fog=False)); return link(D.objects.new('holes', me), S['cam'])
HO = holes()
def inbag(on, k=1, dy=0): HO.location = (0, dy, -.9) if on else (0, -500, 0); HO.scale = (k, k, 1)
# ---- a bag of his own, the second clock, the tape across the aisle, the back of the name tag
EB = Bag(.46, .36, .58, None, False, .012); EF = empty(FAR, EB.o); [rag(.105*a, .10, .052, .062, 13, 0, hol, EF, 15+a) for a in (-1, 1)]; EF.location = (0, -.215, .26)
CK = empty(FAR); ball(.36, (0, 0, 0), wh, CK, (1, .10, 1), 32, 16); [box((.02, .02, .06), (.30*math.sin(a), .045, .30*math.cos(a)), bk, CK, rot=(0, a, 0)) for a in np.arange(12)*PI/6]; HM, HH = empty((0, .055, 0), CK), empty((0, .058, 0), CK); box((.028, .02, .27), (0, 0, .125), bk, HM); box((.036, .02, .18), (0, 0, .08), bk, HH); HS = empty((0, .062, 0), CK); box((.010, .015, .29), (0, 0, .11), rd, HS)
def clock(h, m, s_=0): CK.location = (0, Y0+.13, 3.45); CK.scale = (1.06,)*3; HM.rotation_euler = (0, -m*PI/30, 0); HH.rotation_euler = (0, -(h+m/60)*PI/6, 0); HS.rotation_euler = (0, -s_*PI/30, 0)
XT = [box((3.0, .012, .11), FAR, tg) for _ in range(5)]
def taped(k):
    for i, (o, (z, a)) in enumerate(zip(XT, ((1.5, .55), (1.5, -.55), (.75, .06), (2.15, -.05), (1.45, .02)))): o.location = (6.85, 4.70-.02*i, z) if k > i else FAR; o.rotation_euler = (0, a, 0)
TB = tag2(None, 1.9); bkm = box((.17, .004, .09), (0, .009, 0), aged[0], TB); text("DON'T", .036, (0, .012, .018), rd, TB, (PI/2, 0, PI)); text('GO IN', .036, (0, .012, -.020), rd, TB, (PI/2, 0, PI))
R2 = empty(FAR); box((.62, .004, 1.02), (0, 0, -.51), pw, R2); z = -.10; RT2 = []
for tx, sz, m_ in (('NIGHT MART', .070, bk), ('3:00 AM', .040, bk), ('- - - - - - - - - -', .040, bk), ('1  SHOVEL', .056, bk), ('1  ROLL OF TAPE', .056, bk), ('1  NAME TAG', .056, bk), ('- - - - - - - - - -', .040, bk), ('PICKUP:', .060, bk), ('AISLE 4', .118, rd)): RT2.append(text(tx, sz, (0, -.006, z), m_, R2)); z -= sz*1.15+.034
PH_ = [box((.10, .10, .34), FAR, mat('skhand', (.72, .50, .38), .55, fog=False), None, .03) for _ in (0, 1)]      # his own two hands
S['hide'] += [WALL4, S4, EB.o, CK, TB, R2, HO]+XT+TX+PH_+list(PIC.values())+list(HL.values())+[HD]
GLN = [o for o in H['head'].children if o.type == 'MESH' and o.data.materials and o.data.materials[0].name.startswith('glint')]
def lids(shut): [setattr(o, 'scale', (.001,)*3 if shut else (1,)*3) for o in GLN]
_s3 = shop
def shop(*a, **k):
    _s3(*a, **k); lids(False); aisle4(False); cam4(); screen(); inbag(False); under(False); EB.o.location = FAR; CK.location = FAR; taped(0); TB.location = FAR; R2.location = FAR; [setattr(g, 'location', FAR) for g in TX+TX2]; [setattr(o, 'location', FAR) for o in PH_]; [setattr(o, 'hide_render', False) for o in RT2]
RED4 = (1, .12, .06)
def monster(y, x=XC, **k): cust(x, y, k.get('z', 0), k.get('face', 0), k.get('s', 1.10), k.get('lean', .05), k.get('tilt', 0), k.get('nod', .06), k.get('mouth', .12), k.get('t', 0))
# ================================================ PART 1
def p60(u, t): shop(.42); bags(.25, u); a = u*2.1; SV.location = (.02, -.12, 1.38+.04*math.sin(a*2)-.36*E(1.02, 1.30, u)); SV.rotation_euler = (1.05-.95*E(1.02, 1.30, u)+.10*math.sin(a), -.18+.10*math.sin(a*1.3), .25+.12*math.sin(a)); SV.scale = (1.15,)*3; light(K2, (.6, -1.8, 1.9), (.4, -.1, 1.35), 60, (1, .95, .88), 40); f = abs(u-1.32) < .10; level(GLASS, 6 if f else .8); light(RD, (0, -.1, .9), (0, -.1, 3), 160*f, None, 100); light(K1, (-1.7, -2.4, 2.2), (0, 0, 1.2), 70, (.80, 1, .95), 50); light(RM, (1.8, 1.6, 2.6), (0, 0, 1.2), 110, (.45, .75, 1), 60); shot((-1.35, -2.9, 1.05), (-.55, -1.95, 1.30), (.12, .1, 1.22), (.08, 0, 1.18), E(0, 1.7, u), 27, t, .010)
def p61(u, t): shop(.30); SV.scale = (1.15,)*3; bags(.2); scan(u, 0); SV.location = (-.02, -.14, .95); SV.rotation_euler = (0, 0, .42); shot((.50, -1.15, 1.30), (.30, -1.35, 1.45), (.10, -.10, .95), (.05, .05, 1.05), E(0, 1.6, u), 29, t, .010)
def p63(u, t): shop(.62); put(H, .25, 3.1, 0); look(H, 0, 0, .3*math.sin(u*2)); light(K1, (.2, 1.0, 3.9), (.25, 3.2, .8), 420, (.85, 1, .94), 80); light(RM, (.3, 6.5, 4.0), (.25, 3.2, 1), 260, (.5, .9, 1), 60); shot((2.5, -4.6, 3.55), (2.0, -3.7, 3.25), (.3, 3.0, .9), (.25, 3.1, 1.0), E(0, 2.2, u), 25, t, .006)
def p65(u, t): a5(u, t); cam4()
def p66(u, t): a6(u, t); badge(True); cam4()
def p67(u, t): a8(u, t); badge(True)
def p68(u, t): shop(.28); bags(.6, u); TG.location = (0, -.19, .985); TG.rotation_euler = (-.55, 0, .06); light(K1, (-.5, -1.5, 1.75), (0, -.2, .97), 26, (.95, 1, .95), 40); light(RD, (.3, -.5, .92), (0, -.2, .97), 5+3*math.sin(t*19), None, 90); shot((.10, -.92, 1.28), (.02, -.56, 1.16), (0, -.17, .995), (0, -.18, .985), E(0, 2.6, u), 34, t, .005)
def p69(u, t): shop(.38); put(H, -1.0, -3.0, 0); d = E(.15, .7, u); r = E(1.35, 1.7, u); look(H, .40*d*(1-r), 0, .02*math.sin(t*21)); hold(H, 'L', .55*d*(1-.4*r), .10, -1.3*d); (terror(H, .22+.2*r) if u > 1.45 else eyes(H, 1.08, 1.08)); face(-1.0, -3.0, 1.30, 66, 1); shot((-.92, -4.15, 1.14), (-.98, -4.65, 1.32), (-.90, -3, 1.08), (-1.0, -3, 1.32), E(.9, 1.7, u), 33, t, .008)
def p100(u, t): shop(.25); PR.location = (0, -1.0, 1.92); k = E(.05, 1.0, u); R2.location = (0, -1.10, 1.90+.96*(1-k)); R2.rotation_euler = (.04*math.sin(u*2.6), 0, .05*math.sin(u*1.9)); [setattr(o, 'hide_render', R2.location.z+o.location.z > 1.93) for o in RT2]; light(K1, (-1.2, -3.0, 2.3), (0, -1.1, 1.4), 50, (.95, 1, .96), 50); light(RD, (.9, -2.0, .7), (0, -1.1, 1.0), 22*E(1.6, 2.2, u), None, 60); shot((.10, -2.75, 1.55), (.02, -1.95, 1.22), (0, -1.1, 1.52), (0, -1.1, 1.10), E(1.5, 2.4, u), 31, t, .010)
def p101(u, t): shop(.62); k = E(.1, 1.9, u); [light(l, (x, 3.6, 3.3), (x, 5, 2.95), 45, (.85, 1, .92), 60) for l, x in ((K1, 0), (K2, 3.4))]; light(RM, (5.6, 2.2, 2.6), (7.0, 5, 2.0), 170, (.7, .9, 1), 60); shot((.6, .9, 1.65), (4.9, .9, 1.65), (.2, 5, 2.55), (6.6, 5, 2.35), k, 27, t, .008)
def dark4(u, sg=1): shop(.0, (0, 0, 0, 0), 0); level(NEON, .3); level(GLASS, .3); aisle4(True, sg); light(lamp_moon, (0, -7.4, 2.7), (3, 2, .5), 70, (.40, .62, 1), 100); light(K1, (6.85, 4.3, 2.9), (6.85, 3.2, 0), 60*sg, (.45, 1, .60), 120); light(K2, (6.85, 5.4, 2.8), (6.85, 9, .6), 170*sg, (.55, 1, .72), 110)
def p102(u, t): r = [1-E(a, a+.05, u) for a in (.85, .60, .35, .10)]; e = 1-E(.85, .90, u); shop(.60, r, e); put(H, 3.2, -1.2, PI-.45); light(lamp_moon, (0, -7.4, 2.7), (3, 1, .5), 130*(.35+.65*e), (.40, .62, 1), 100); shot((2.0, -5.6, 1.6), (2.2, -5.0, 1.6), (5.0, 3.0, 1.75), (5.1, 3.0, 1.75), E(0, 2.4, u), 27, t, .008+.03*any(abs(u-a) < .08 for a in (.1, .35, .6, .85)))
def p103(u, t): f = 1 if u > .62 else ((u*19) % 2 > .8)*1.0; dark4(u, f); shot((6.2, -1.0, 1.95), (6.55, .8, 1.90), (6.8, 5, 2.50), (6.82, 5, 2.62), E(0, 1.6, u), 28, t, .010)
def p104(u, t): dark4(u, .9+.1*math.sin(t*31)); k = E(.3, 1.6, u); monster(10.2-.5*k, 6.85, tilt=.24*E(.5, 1.3, u), mouth=.06, t=t); arm(1, .5+.55*E(.7, 1.5, u), .10, .55*E(.7, 1.5, u), .2, .3+.5*math.sin(u*5)*(u > 1.1)); light(RM, (6.85, 13.5, 3.2), (6.85, 10, 1.8), 520, (.45, 1, .65), 70); shot((6.55, 1.0, 1.55), (6.70, 2.2, 1.60), (6.85, 9, 1.85), (6.85, 9, 2.10), E(0, 2.2, u), 30, t, .010)
def p105(u, t): dark4(u); put(H, 6.6, 2.9, 0); terror(H, .24); look(H, .0, .02*math.sin(t*23), -.10); look(H, 0, .02*math.sin(t*23), .02*math.sin(t*17)); light(K2, (6.9, 4.6, 2.7), (6.6, 3.1, 1.6), 170, (.45, 1, .60), 60); light(K1, (5.5, 1.0, 2.1), (6.6, 2.9, 1.45), 46, (.72, .88, 1), 50); monster(7.4, 7.42, mouth=.05, tilt=.2, nod=.12, t=t); arm(1, .2, .02, .2); light(RM, (7.3, 10.0, 3.3), (7.4, 7.4, 2.5), 380, (.45, 1, .65), 70); shot((6.45, .95, 1.45), (6.50, 1.15, 1.50), (6.80, 2.9, 1.55), (6.84, 2.9, 1.62), E(0, 1.4, u), 29, t, .010)
def p106(u, t): dark4(u, .5+.5*((u*15) % 2 > .5)); k = E(0, 1.3, u); monster(8.0-.6*k, 6.85, tilt=.30, nod=.16, mouth=.20+.5*k, t=t); light(RM, (6.85, 11, 3.2), (6.85, 8, 2.4), 420, (.45, 1, .65), 70); light(K1, (6.2, 5.4, 1.7), (6.85, 7.8, 2.9), 55, (.60, 1, .72), 50); shot((6.75, 4.4, 2.2), (6.80, 5.3, 2.55), (6.85, 7.8, 2.80), (6.85, 7.6, 2.98), k, 33, t, .012)
# ================================================ PART 2
def p70(u, t): cor(2, .85); w = .5+.5*math.sin(u*4.2); monster(6.6, tilt=.20*math.sin(u*1.1), mouth=.06, t=t); arm(1, 1.25+.15*w, .06, .55+.35*w, .2, .2+.8*w, -.3); light(K1, (XC-.9, 3.4, 1.6), (XC, 6.6, 2.3), 150, (.85, 1, .92), 50); light(RM, (XC+.6, 9, 3.4), (XC, 6.6, 2.4), 200, (.5, 1, .75), 60); shot((XC-.25, -3.2, 1.55), (XC-.05, -.6, 1.70), (XC, 6, 2.25), (XC, 8, 2.25), E(0, 2.8, u), 29, t, .010)
def p71(u, t): cor(2, .8); y = -1.0+1.1*u; put(H, XC, y, PI); walk(H, t); look(H, 0, 0, .25*math.sin(u*2)); light(K1, (XC+.8, y-2.8, 2.6), (XC, y, 1.2), 90, (.75, .95, 1), 50); shot((XC+.35, y-3.1, 1.10), (XC+.20, y-2.8, 1.20), (XC, 4, 2.0), (XC, 5, 2.05), E(0, 1.5, u), 26, t, .020)
def p72(u, t): cor(9, 1.0); y = 9+1.0*u; put(H, XC, y, PI); walk(H, t); k = E(0, 2.8, u); [light(l, (XC, yy, 3.62), (XC, yy, 0), 330, (.72, 1, .90), 150) for l, yy in ((K1, 28), (K2, 40), (RM, 56))]; shot((XC, 6.6, 1.5), (XC, 2.6, 3.0), (XC, 20, 1.35), (XC, 24, 1.10), k, 22, t, .006)
def p73(u, t): cor(6+.9*u, .95); y = 5.2+1.3*u; put(H, XC+.35, y+.6, PI/2+.35); look(H, 0, 0, .15*math.sin(u*3)); light(K1, (XC-.2, y-1.2, 2.5), (XC-1.4, y+.9, 1.2), 70, (1, .95, .85), 60); shot((XC+1.15, y-1.5, 1.50), (XC+1.15, y-1.4, 1.52), (XC-1.6, y+1.7, 1.18), (XC-1.6, y+1.8, 1.15), 0, 25, t, .010)
def p74(u, t): cor(8, .85); tags2(6.6); y = 7.0+1.1*u; light(K1, (XC-.1, y, 2.2), (XC-1.45, y+.7, 1.0), 40, (1, .95, .86), 70); shot((XC-.72, y-.75, 1.12), (XC-.72, y-.75, 1.30), (XC-1.50, y+.55, 1.02), (XC-1.50, y+.55, 1.12), E(0, 2.2, u), 27, t, .008)
def p75(u, t): cor(7, .75); tags(6.0); k = E(0, 2.5, u); light(K1, (XC-.2, 6.2, 1.9), (XC-1.4, 6.6, 1.5), 34, (1, .95, .86), 60); light(RD, (XC-.2, 7.6, 1.2), (XC-1.4, 6.8, 1.5), 10*k, None, 60); shot((XC+.05, 6.35, 1.42), (XC-.42, 6.72, 1.60), (XC-1.40, 6.55, 1.45), (XC-1.40, 6.70, 1.58), k, 33, t, .006)
def p76(u, t): cor(6, .55+.35*((u*11) % 2 > .5)); put(H, XC-.15, 5.0, 0); eyes(H, 1.12, 1.12); look(H, 0, 0, .02*math.sin(t*27)); k = E(.7, 2.0, u); monster(8.8-1.6*k, XC+.42, mouth=.06, tilt=.10, nod=.14, t=t); light(K1, (XC-1.0, 2.9, 2.1), (XC-.15, 5, 1.5), 58, (1, .92, .80), 50); light(RD, (XC+.9, 3.0, 1.0), (XC-.1, 5, 1.4), 26, None, 60); light(RM, (XC+.3, 10, 3.3), (XC+.4, 7.4, 2.4), 210, (.55, 1, .8), 60); shot((XC-.05, 2.75, 1.50), (XC-.08, 3.05, 1.52), (XC-.10, 5, 1.50), (XC-.02, 5, 1.62), E(0, 2.0, u), 30, t, .010)
def p77(u, t): cor(5, .55); r = E(.20, .85, u); put(H, XC-.10, 4.9, PI*r); (terror(H, max(.12, .34*E(.95, 1.35, u))) if u > .95 else eyes(H, 1+.12*r, 1+.12*r)); look(H, -.34*E(.85, 1.25, u), 0, 0); monster(8.3, mouth=.1, nod=.25, t=t); light(K1, (XC-.9, 6.7, 1.9), (XC-.1, 4.9, 1.45), 46, (1, .92, .80), 60); light(RM, (XC+.4, 9.6, 3.3), (XC-.1, 4.9, 1.2), 300, (.55, 1, .8), 50); light(RD, (XC+1.2, 6.4, .7), (XC-.1, 4.9, 1.3), 18, None, 60); shot((XC+.10, 7.25, 1.95), (XC+.02, 6.75, 1.95), (XC-.10, 4.9, 1.30), (XC-.10, 4.9, 1.42), E(0, 1.7, u), 28, t, .008)
def p78(u, t): cor(5, .5, 1.25); k = min(1, u/.5)**.6; monster(7.2-1.6*k, lean=.40, tilt=.12*math.sin(t*29), nod=-.12, mouth=.3+1.0*k, z=-.32*k, t=t); arm(1, 1.2, .35, .5, .3, .3); arm(-1, 1.2, .35, .5, .3, .3); light(K1, (XC-1.0, 3.9, 3.0), (XC, 5.2, 2.6), 70, (.9, 1, .95), 60); light(RD, (XC+.6, 3.6, 1.0), (XC, 5.2, 2.6), 42, None, 60); shot((XC, 3.4, 1.85), (XC, 3.6, 1.95), (XC, 6, 2.6), (XC, 5.1, 2.62), k, 28, t, .05*(1-.6*k))
def p79(u, t): cor(5, .7); a = .50*math.sin(u*3.4)*E(.9, 1.4, u)*(1-.35*E(3.2, 4.2, u)); monster(6.2, tilt=.05, nod=.20+.10*E(2.4, 3.4, u), mouth=.02, t=t, lean=.10+.08*E(2.4, 3.4, u)); CH_.rotation_euler.z = a; p = E(2.2, 3.1, u); [arm(s_, .25+.95*p, .06-.20*p, .3+1.0*p, .12, .3) for s_ in (-1, 1)]; light(K1, (XC-1.1, 3.9, 2.8), (XC, 6, 2.6), 62, (1, .95, .85), 55); light(RM, (XC+.8, 8.4, 3.4), (XC, 6.2, 2.6), 170, (.5, 1, .75), 60); shot((XC+.25, 3.6, 2.05), (XC+.05, 4.05, 2.25), (XC, 6.1, 2.55), (XC, 6.1, 2.62), E(0, 4.4, u), 30, t, .008)
def p110(u, t): shop(.42); aisle4(True); y = 7.0-2.0*u; put(H, 6.8, y, 0); run(H, t); terror(H, .35); light(K1, (6.0, y-2.8, 2.4), (6.8, y, 1.3), 110, (1, .92, .8), 60); light(K2, (6.85, 6, 3.2), (6.6, 3, 1.0), 260, (.45, 1, .62), 90); monster(9.6, 6.9, mouth=.05, t=t); shot((6.6, y-2.6, 1.0), (6.7, y-2.3, 1.1), (6.8, y+.6, 1.50), (6.85, y+.6, 1.62), E(0, 1.4, u), 25, t, .040)
def p111(u, t): shop(.30); screen('v307'); bags(.2, u); put(H, -.62, -1.35, PI-.10); look(H, .02, 0, .02*math.sin(t*25)); light(K1, (-.36, -.2, 1.75), (-.6, -1.4, 1.5), 16, (.6, 1, .9), 90); light(RM, (-2.4, -2.6, 2.4), (-.6, -1.3, 1.3), 42, (.45, .75, 1), 60); shot((.28, -2.75, 1.85), (.10, -2.35, 1.82), (-.40, .1, 1.50), (-.38, .1, 1.52), E(0, 1.8, u), 29, t, .010)
def p112(u, t): shop(.16); screen('v307' if u < 1.75 else 'yest'); onscreen(.98, .72, E(0, 2.8, u), 31, t, .06)
def p113(u, t):      # the footage itself: he walks in, stops, and looks back at the camera
    k = E(1.15, 1.6, u); y = 2.5+1.15*min(u, 1.2); cctv4(u, t, 'YESTERDAY', '3:07 AM'); put(H, 6.55, y, PI+k*2.60); walk(H, t if u < 1.2 else 0) if u < 1.2 else None; look(H, -.42*k, 0, .10*k); light(RM, (5.2, 1.0, 3.0), (6.5, 3.9, 1.3), 120, (.85, 1, .95), 50)
def p115(u, t):      # from behind him: it bends down and holds both hands out
    cor(5, .7); p = E(.1, .9, u); put(H, XC-.52, 4.35, PI); look(H, -.30, 0, 0); monster(6.6, x=XC+.10, lean=.10+.30*p, nod=.12+.10*p, tilt=.10*math.sin(u*2.0), mouth=.02, t=t); CH_.rotation_euler.z = .22*math.sin(u*4.2); [arm(s_, .30+.42*p, .02-.12*p, .3+.55*p, .10, .3) for s_ in (-1, 1)]; light(K1, (XC-1.1, 4.4, 2.9), (XC+.1, 6.4, 2.2), 70, (1, .95, .85), 60); light(RM, (XC+.8, 9.0, 3.4), (XC, 6.2, 2.4), 200, (.5, 1, .75), 60); shot((XC+.55, 2.35, 1.35), (XC+.42, 2.75, 1.45), (XC+.02, 6.2, 1.95), (XC+.02, 6.0, 1.95), E(0, 2.2, u), 27, t, .008)
def p114(u, t): shop(.12, ex_()); put(H, -.42, -1.5, 0); k = E(0, 2.4, u); (terror(H, .20) if u > 1.15 else eyes(H, 1.12, 1.12)); look(H, .04, 0, .015*math.sin(t*29)); light(K1, (-.36, -2.7, 1.45), (-.42, -1.5, 1.45), 30, (.55, 1, .88), 60); light(RM, (.9, -.2, 2.3), (-.4, -1.4, 1.5), 46, (.45, .75, 1), 60); light(K2, (-2.0, -2.2, 1.2), (-.4, -1.5, 1.4), 8, (1, .3, .2), 60); shot((-.30, -3.55, 1.48), (-.40, -2.72, 1.50), (-.42, -1.5, 1.40), (-.42, -1.5, 1.50), k, 34, t, .006)
def ex_(): return (1, 1, 1, 1)
# ================================================ PART 3
def p80(u, t): shop(.14); screen('grid'); onscreen(.42, .98, E(0, 2.4, u), 30, t, 0)
def p81(u, t): shop(.14); put(H, -.42, -1.5, 0); eyes(H, 1.1, 1.1); look(H, .06, 0, .18*math.sin(u*3.2)); f = .8+.2*math.sin(t*17); light(K1, (-.36, -2.6, 1.35), (-.42, -1.5, 1.45), 32*f, (.55, 1, .88), 60); light(RM, (.9, -.2, 2.3), (-.4, -1.4, 1.5), 50, (.45, .75, 1), 60); shot((-.75, -3.35, 1.40), (-.62, -3.05, 1.45), (-.42, -1.5, 1.38), (-.42, -1.5, 1.44), E(0, 2, u), 33, t, .008)
def p82(u, t): shop(.14); screen('v307'); onscreen(.90, .60, E(0, 1.5, u), 31, t, -.05)
def cctv4(u, t, night, tm): shop(.50); aisle4(True); light(K2, (6.85, 5.6, 3.0), (6.85, 8, .5), 190, (.5, 1, .7), 110); light(K1, (4.4, 1.2, 3.6), (6.6, 4, 1), 190, (.8, 1, .95), 70); shot((3.75, -.35, 3.35), (3.75, -.35, 3.35), (6.62, 5.0, 1.62), (6.62, 5.0, 1.62), 0, 36, 0, 0); cam4(night, tm, 36)
def p83(u, t): cctv4(u, t, 'NIGHT 1', '3:07 AM'); y = 2.2+1.05*u; put(H, 6.80, y, PI); walk(H, t)
def p84(u, t): f = (u*13) % 7 < .5; cctv4(u, t, 'NIGHT 1', '3:08 AM'); y = 7.2-3.1*E(.1, 2.4, u); monster(y, 6.85, mouth=.08, tilt=.10*math.sin(u*2.4), nod=.10, t=t); [arm(s_, .28*math.sin(u*4)*s_, .10, .25, .2, .2) for s_ in (-1, 1)]; light(RM, (6.0, 2.4, 3.2), (6.85, y, 2.0), 110, (.8, 1, .95), 60)
def p85(u, t): n = 'NIGHT 212' if u < .85 else 'NIGHT 399'; cctv4(u, t, n, '3:07 AM'); v = u if u < .85 else u-.85; put(H, 6.80, 2.9+1.1*v, PI); walk(H, t)
def p86(u, t): cctv4(u, t, 'NIGHT 212' if u < .85 else 'NIGHT 399', '3:08 AM'); v = u if u < .85 else u-.85; monster(4.5-1.2*v, 6.75, mouth=.08, tilt=.14 if u < .85 else -.16, nod=.12, t=t); light(RM, (6.0, 2.2, 3.2), (6.85, 5, 2.2), 130, (.8, 1, .95), 60)
def p88(u, t): f = 1 if u > .4 else ((u*21) % 2 > .8); shop(.05, (1, .3, 0, 0)); screen('wel' if f else None); level(GLASS, 5*f); light(RD, (0, -.15, .95), (0, -1.0, 2.6), 60*f, None, 130); light(K1, (-1.4, -1.9, 2.3), (-.1, 0, 1.3), 24, (1, .30, .22), 60); shot((.55, -2.3, 1.45), (.05, -1.45, 1.55), (-.10, .1, 1.35), (-.30, .1, 1.48), E(0, 1.6, u), 28, t, .010)
def p89(u, t): shop(.06, (1, .3, 0, 0)); screen('own'); level(GLASS, 4); k = E(.3, 2.0, u); EB.o.location = (.80, -.03, .46); EB.o.rotation_euler = (0, 0, -.18*k); EB.swell(-.55*(1-k)+.12*math.sin(u*3)*k, u); EB.o.scale = (1, 1, .35+.65*k); light(K1, (.0, -1.9, 1.7), (.8, 0, .8), 44, (1, .88, .70), 45); light(RD, (0, -.2, 1.0), (.8, 0, .8), 26, None, 90); light(RM, (2.2, .9, 1.9), (.8, 0, .9), 70, (.45, .75, 1), 50); shot((.30, -1.95, 1.35), (.62, -1.25, 1.02), (.62, 0, .90), (.80, 0, .74), E(.2, 2.4, u), 30, t, .008)
def p120(u, t): shop(.35); clock(3, 6, u+6); light(K1, (.5, -6.1, 3.9), (0, -8, 3.45), 40, (.85, 1, .95), 50); level(NEON, 1); shot((.25, -5.6, 2.9), (.06, -6.5, 3.30), (0, -8, 3.40), (0, -8, 3.45), E(0, 1.7, u), 32, t, .008)
def p121(u, t): shop(.22); put(H, -.9, -2.6, 0); k = E(.15, .4, u); lids(k > .6); look(H, .10*k, .02*math.sin(t*21), 0); [setattr(e_, 'scale', (1.15, .35, 1.55*(1-.93*k))) for e_ in H['eyes']]; [hold(H, s_, .9, -.18, -1.5) for s_ in 'LR']; face(-.9, -2.6, 1.45, 46); light(RD, (.2, -1.2, 1.2), (-.9, -2.6, 1.5), 34, None, 60); shot((-.75, -4.9, 1.42), (-.86, -4.15, 1.50), (-.9, -2.6, 1.36), (-.9, -2.6, 1.46), E(0, 3.2, u), 32, t, .010)
def p122(u, t): shop(.0, (0, 0, 0, 0), 0) if False else cor(20, .22); put(H, XC, 20, 0); k = E(1.05, 1.18, u); lids(k < .5); [setattr(e_, 'scale', (1.15, .35, 1.55*(.07+1.0*k))) for e_ in H['eyes']]; look(H, .10*(1-k), 0, 0); light(K1, (XC-.9, 18.2, 2.0), (XC, 20, 1.5), 30, (.60, 1, .78), 55); shot((XC-.04, 18.30, 1.52), (XC-.02, 18.50, 1.53), (XC, 20, 1.50), (XC, 20, 1.52), E(0, 2.2, u), 52, t, .006)
def p123(u, t): k = E(.0, 1.4, u); cor(20, .95); put(H, XC, 20, 0); terror(H, .45); [light(l, (XC, yy, 3.62), (XC, yy, 0), 300, (.72, 1, .90), 150) for l, yy in ((K2, 31), (RM, 42))]; monster(27.5, mouth=.08, tilt=.15, t=t); light(K1, (XC-.9, 17.4, 2.2), (XC, 20, 1.4), 70, (1, .95, .85), 60); shot((XC, 18.3, 1.52), (XC, 14.6, 2.10), (XC, 20, 1.5), (XC, 22, 1.55), k, 26, t, .012)
def p124(u, t): cor(20, .8*((u*17) % 9 > .8)+.1); put(H, XC-.12, 20, 0); terror(H, .22); look(H, 0, 0, .55*E(.7, 1.3, u)); k = E(0, 2.0, u); monster(25.0-2.6*k, XC+.34, mouth=.10, tilt=.18, nod=.14, t=t); light(K1, (XC-1.0, 18.0, 2.0), (XC, 20, 1.5), 46, (.85, 1, .9), 55); light(RM, (XC+.4, 26.5, 3.3), (XC+.3, 23, 2.4), 240, (.5, 1, .75), 60); shot((XC+.02, 17.7, 1.55), (XC, 18.05, 1.58), (XC, 20, 1.55), (XC+.06, 20, 1.66), k, 31, t, .008)
# ================================================ PART 4
def p90(u, t): cor(5, .7); k = E(.2, 1.3, u); g = E(1.4, 2.8, u); monster(6.0, nod=.10, mouth=.06, tilt=.05*math.sin(u*2), t=t); under(True, .10*g+.012*math.sin(t*19)*g, -.05*g); [arm(s_, 1.12*k+.10*g, .02*k, 2.22*k, .12, .45) for s_ in (-1, 1)]; light(K1, (XC-1.1, 3.7, 2.7), (XC, 6, 2.8), 62, (1, .95, .85), 55); light(RM, (XC+.8, 8.2, 3.4), (XC, 6.0, 2.8), 180, (.5, 1, .75), 60); shot((XC+.30, 2.9, 1.90), (XC+.08, 3.9, 2.35), (XC, 6.0, 2.35), (XC, 6.0, 2.80), E(0, 2.8, u), 29, t, .008)
def p91(u, t): cor(5, .6); g = .10+.16*E(.2, 2.0, u)+.32*E(2.6, 3.5, u); monster(6.0, nod=.02, mouth=.06, t=t); under(True, g, -.10*E(.2, 3, u)); [arm(s_, 1.20+.65*g, .02, 2.22-.35*g, .12, .45) for s_ in (-1, 1)]; light(K1, (XC-.9, 4.2, 2.4), (XC, 6, 2.85), 46, (1, .93, .82), 50); light(RM, (XC+.8, 8.0, 3.4), (XC, 6.0, 2.9), 150, (.5, 1, .75), 60); shot((XC+.10, 4.45, 2.72), (XC+.04, 4.75, 2.82), (XC, 6, 2.80), (XC, 6, 2.88), E(0, 3.4, u), 33, t, .006)
def p92(u, t): cor(5, .7); monster(6.0, nod=.05, mouth=.06, t=t); under(True); bagoff(); look(OS_, .06, .04*E(.4, 1.6, u), .02*math.sin(t*9)); eyes(OS_, .95, .72); [arm(s_, .25, .10, .3, .12, .25) for s_ in (-1, 1)]; light(K1, (XC-1.0, 4.0, 2.7), (XC, 6, 2.9), 66, (1, .94, .84), 50); light(RD, (XC+1.0, 4.4, 2.3), (XC, 6, 2.9), 9, None, 60); light(RM, (XC+.8, 8.0, 3.4), (XC, 6.0, 2.9), 170, (.5, 1, .75), 60); shot((XC, 4.15, 2.88), (XC, 4.45, 2.92), (XC, 6, 2.92), (XC, 6, 2.96), E(0, .3, u)*.5+.5*E(.3, 1.6, u), 33, t, .02*(u < .3)+.006)
def p93(u, t): p92(u+1.6, t); look(OS_, .16*E(.2, 1.2, u), .10, .03*math.sin(t*5)); gape(OS_, .12+.10*abs(math.sin(u*8))*(u < 1.7), .5); put(H, XC-.55, 4.35, PI+.15); look(H, -.38, 0, 0); shot((XC-.95, 2.9, 1.95), (XC-.80, 3.15, 2.00), (XC-.05, 6, 2.55), (XC-.02, 6, 2.62), E(0, 2.0, u), 30, t, .006)
def p94(u, t): shop(.22); h = E(.55, .98, u)**2; bags(.2); SV.location = (-.10+.0*h, -.95+.55*h, 2.15-.55*h); SV.rotation_euler = (0, -.9+1.25*h, 1.25); f = max(0, 1-abs(u-1.02)/.14); screen('v307' if u < 1.0 else None); level(SCR, 0 if u > 1.0 else 1); light(K1, (-.6, -.6, 1.8), (-.2, .1, 1.4), 25+700*f, (1, .85, .6), 80); light(RM, (1.5, 1.4, 2.6), (-.1, -.3, 1.6), 100, (.45, .75, 1), 60); light(RD, (.5, -1.8, .8), (-.2, -.4, 1.6), 30, None, 60); shot((.75, -3.0, 1.35), (.60, -2.75, 1.40), (-.45, -.3, 1.62), (-.42, -.2, 1.52), E(0, 1.6, u), 28, t, .010+.09*f)
def p95(u, t): shop(.24); aisle4(True); taped(int(1+u*3.6)); light(K1, (5.6, 1.9, 2.4), (6.85, 4.7, 1.5), 90, (.85, 1, .92), 60); light(K2, (6.85, 6.2, 3.0), (6.85, 5, .8), 260, (.45, 1, .62), 100); shot((6.1, .6, 1.45), (6.5, 1.35, 1.55), (6.85, 5, 1.62), (6.85, 5, 1.75), E(0, 1.7, u), 27, t, .012)
def p96(u, t): shop(.26); r = E(1.55, 2.25, u); TB.location = (0, -.62, 1.22+.05*math.sin(r*PI)); TB.rotation_euler = (0, 0, PI*r+.05*math.sin(u*2)); level(GLASS, 2); light(K1, (-.6, -2.0, 1.7), (0, -.6, 1.2), 26, (.95, 1, .95), 40); light(RD, (.2, -1.3, .92), (0, -.6, 1.2), 3+4*r, None, 80); light(RM, (.9, .4, 1.8), (0, -.6, 1.2), 40, (.45, .75, 1), 50); shot((.12, -1.55, 1.30), (.0, -1.15, 1.23), (0, -.6, 1.21), (0, -.6, 1.215), E(0, 3.0, u), 33, t, .005)
def p97(u, t): shop(.07, (1, .4, 0, 0)); screen('take'); level(GLASS, 4); EB.o.location = (.80, -.03, .46); EB.o.rotation_euler = (0, 0, -.25); EB.swell(.06*math.sin(u*3), u); EB.o.scale = (1, 1, 1); light(K1, (.0, -1.9, 1.9), (.5, 0, 1.0), 40, (1, .88, .70), 55); light(RD, (0, -.2, 1.0), (.8, 0, .8), 26, None, 90); shot((.60, -2.75, 1.50), (.42, -2.05, 1.42), (.16, 0, 1.18), (.20, 0, 1.14), E(0, 2.4, u), 28, t, .008)
def p98(u, t):      # his own hands lift it over the camera
    shop(.10, (1, .5, 0, 0)); level(GLASS, 3); k = E(1.15, 2.3, u); shot((0, -3.2, 1.62), (0, -3.2, 1.62), (0, -1.0, 1.12+.0*k), (0, -1.0, 1.42), k, 27, t, .010); y, zz = -2.32-.62*k, 1.02+.62*k; EB.o.location = (0, y, zz); EB.o.rotation_euler = (-.25-1.15*k, 0, .03*math.sin(t*5)); EB.o.scale = (1, 1, 1); EB.swell(.05*math.sin(u*4), u)
    for a, o in zip((-1, 1), PH_): o.location = (.27*a, y-.06-.05*k, zz+.10+.05*k); o.rotation_euler = (-.9-.6*k, .22*a, 0)
    light(K1, (-.5, -3.5, 2.6), (0, -2.4, 1.2), 34*(1-.7*k), (1, .90, .76), 60); light(RD, (.3, -.6, 1.0), (0, -2.4, 1.2), 40, None, 70); S['s'].view_settings.exposure = 1.35-5.5*E(1.95, 2.45, u)
def p99(u, t): shop(.60); inbag(True, 1, .02*math.sin(t*1.6)); clock(3, 0, u); light(K1, (.5, -6.1, 3.9), (0, -8, 3.45), 40, (.85, 1, .95), 50); S['s'].view_settings.exposure = 1.55*E(0, .5, u)-1.2*(1-E(0, .5, u)); shot((.20, -4.4, 2.5), (.05, -5.0, 2.6), (-.60, -8, 3.10), (-.50, -8, 3.22), E(0, 1.6, u), 26, t, .020)
def p130(u, t): shop(.62); inbag(True, 1.02, .02*math.sin(t*1.6)); put(H, .05, 6.2, 0); look(H, 0, 0, .3*math.sin(u*2)); light(K1, (0, 4.0, 3.6), (0, 6.2, .9), 420, (.8, 1, .92), 70); shot((.30, .95, 2.35), (.20, 1.75, 2.35), (-1.05, 7.0, 1.10), (-.92, 7.0, 1.15), E(0, 2.2, u), 28, t, .022)
def p131(u, t):      # his own long hand, closing on the shovel
    shop(.34); bags(.15); k = E(.2, 1.9, u); c_ = E(2.0, 2.5, u); SV.location = (.02, -.35, .94+.05*c_); SV.rotation_euler = (0, 0, .15); cust(-.62, -2.12+.35*k, 0, PI, 1.0, .20, 0, .1, .06, t); arm(1, .0, .1, .1); arm(-1, .86+.07*k, -.08, .33-.18*k, .35-.25*c_, .1+.75*c_, .2); light(K1, (-1.5, -1.8, 2.0), (-.3, -.4, .95), 46, (.85, 1, .95), 50); light(RD, (.1, .1, .95), (-.3, -.5, 1.0), 16, None, 90); light(RM, (1.4, 1.0, 1.9), (-.2, -.4, 1.0), 70, (.45, .75, 1), 50); shot((.95, -1.75, 1.55), (.70, -1.45, 1.38), (-.25, -.45, 1.00), (-.22, -.40, .98), E(0, 2.6, u), 29, t, .008)
def p132(u, t):      # the first second of Part 1 again, as the camera sees it
    p60(1.32+(u-.35), t); cust(-.05, .95, 0, 0, 1.06, .16, .10*math.sin(u*2), .22, .05, t); [arm(s_, .95, .02+.14*(s_ > 0), .55, .1, .8, -.2) for s_ in (-1, 1)]; SV.location = (.02, -.12, 1.14); light(RM, (1.2, 2.8, 3.4), (0, .9, 2.4), 150, (.45, .75, 1), 60); light(K1, (-1.7, -2.2, 2.6), (0, .6, 2.0), 80, (.80, 1, .95), 60); shot((-1.25, -3.6, 1.55), (-1.05, -3.3, 1.60), (.06, .4, 1.86), (.05, .4, 1.92), E(0, 1.6, u), 26, t, .006); cam4('NIGHT 401', '3:00 AM', 26)
SIDE = [None]
def cam0(f):
    def g(u, t):
        f(u, t); HU.location = (0, -500, 0); c = S['cam'].location.x > 50      # only the place we are in gets loaded
        if SIDE[0] != c: SIDE[0] = c; [setattr(o, 'hide_render', c) for o in IN_SHOP]; [setattr(o, 'hide_render', not c) for o in IN_COR]
    return g
SH = {int(k[1:]): cam0(v) for k, v in list(globals().items()) if re.fullmatch(r'p\d+', k)}; SH[62] = cam0(a1); SH[64] = cam0(a2)
if __name__ == '__main__': go(SH)
