"""The night street: people, houses, the burnt house, the hollow inside.  scene(meshdir) builds it and returns handles."""
from lib import *
import lib
R = random.Random(3)
def person(loc, rotz, shirt, pants, hair, skinc=(.72, .47, .33), kid=False, bun=False, smile=True, cap=False, name=''):
    k = .80 if kid else 1; root = empty(loc); root.rotation_euler.z = rotz; root.scale = (k,)*3; p = {}; sm = mat('sk%.2f' % skinc[0], skinc, .55, sss=.05); sh = mat('sh%.2f%.2f%.2f' % shirt, shirt, .9, bump=.5, bscale=90, var=.25, vscale=20); pm = mat('pt%.2f%.2f' % pants[:2], pants, .9, var=.3, vscale=15); hm = mat('hr%.2f' % hair[0], hair, .6, bump=.6, bscale=25, stretch=(1, 1, .15)); blk = mat('blk', (.008, .007, .007), .3); sho = mat('shoe', (.05, .035, .03), .5)
    for s in (-1, 1): box((.215, .24, .60), (.115*s, 0, .36), pm, root, .035); box((.23, .33, .13), (.115*s, -.04, .065), sho, root, .04)
    box((.50, .29, .62), (0, 0, .95), sh, root, .055, taper=.94); box((.52, .31, .06), (0, 0, .67), mat('belt', (.04, .025, .015), .5), root, .02)
    hd = empty((0, 0, 1.27), root); p['head'] = hd; box((.46, .42, .45), (0, 0, .25), sm, hd, .10, 5)
    p['eyes'] = [ball(.034, (.095*s, -.212, .285), blk, hd, (1, .35, 1.55)) for s in (-1, 1)]; gl = mat('glint', (1, .95, .85), emit=3, fog=False); [ball(.008, (.095*s+.012, -.225, .31), gl, hd) for s in (-1, 1)]
    p['brows'] = [box((.10, .02, .022), (.10*s, -.213, .385), hm, hd, .006, rot=(0, (-.0 if smile else .30)*s, 0)) for s in (-1, 1)]
    w = .10 if smile else .055; c = .05 if smile else -.022; pts = [(x*w, -.214+.012*x*x, .135+c*(x*x-.5)) for x in np.linspace(-1, 1, 11)]; p['mouth'] = tube(pts, .010, blk, hd)
    if cap: box((.49, .46, .13), (0, .0, .47), hm, hd, .05); box((.46, .24, .03), (0, -.28, .42), hm, hd, .012)
    else:
        box((.50, .46, .16), (0, .015, .46), hm, hd, .07); box((.49, .20, .34), (0, .15, .30), hm, hd, .06)
        for i in range(9): box((.10, .17, .11), (-.2+.05*i, -.17+.03*R.random(), .47+.04*R.random()), hm, hd, .03, rot=(R.uniform(-.5, .2), R.uniform(-.4, .4), R.uniform(-.4, .4)), taper=.5)
        if bun: ball(.13, (0, .08, .60), hm, hd)
    for s, n in ((-1, 'R'), (1, 'L')):
        a = empty((.315*s, 0, 1.19), root); p[n] = a; box((.165, .19, .36), (0, 0, -.15), sh, a, .04); e = empty((0, 0, -.32), a); p['e'+n] = e; box((.155, .18, .24), (0, 0, -.10), sh, e, .035); box((.13, .14, .13), (0, 0, -.27), sm, e, .045)
    p['root'] = root; return p
def wave(p, t, ph=0, amp=1, side='R'):
    s = -1 if side == 'R' else 1; p[side].rotation_euler = (0, -s*2.45*amp if amp > .01 else 0, 0); p['e'+side].rotation_euler = (0, -s*(.28+.42*math.sin(t*5.2+ph))*amp, 0)
def window(w, h, loc, parent, lit, m_fr):
    if lit: box((w, .04, h), loc, mat('lit%d' % (R.random()*3), (1, .50+.12*R.random(), .16), emit=2.2+R.random()), parent)
    else: box((w, .04, h), loc, mat('gls', (.01, .015, .025), .12, spec=.8), parent)
    x, y, z = loc
    for a in (-1, 0, 1): box((.07, .10, h+.1), (x+a*w/2, y-.03, z), m_fr, parent)
    for a in (-1, 0, 1): box((w+.12, .124, .076), (x, y-.03, z+a*h/2), m_fr, parent)
def house(loc, rotz, col, W=6, L=6, H=4.8, lit=(1, 0, 1, 1)):
    r = empty(loc); r.rotation_euler.z = rotz; wall = mat('w%.2f%.2f' % col[:2], col, .85, var=.45, vscale=2.2, coord='Object', stretch=(1, 1, 1)); fr = mat('frm', (.55, .53, .48), .7); rf = mat('roof', (.035, .032, .04), .8, bump=1, bscale=20)
    box((W, L, H), (0, 0, H/2), wall, r)
    for i in range(int(H/.26)): box((W+.05, .06, .025), (0, -L/2-.02, .26*i+.2), wall, r, rot=(.3, 0, 0))
    raw('gable', [(-W/2, -L/2, H), (W/2, -L/2, H), (0, -L/2, H+2.4), (-W/2, L/2, H), (W/2, L/2, H), (0, L/2, H+2.4)], [(0, 1, 2), (4, 3, 5)], wall, r, False)
    for s in (-1, 1): box((math.hypot(W/2, 2.4)+.55, L+.9, .16), (s*(W/4+.12), 0, H+1.2-.02), rf, r, rot=(0, s*math.atan2(2.4, W/2), 0))
    for (x, z), l in zip(((-1.6, 3.5), (1.6, 3.5), (-1.7, 1.45), (1.7, 1.45)), lit): window(1.1, 1.35, (x, -L/2-.03, z), r, l, fr)
    box((1.05, .1, 2.1), (0, -L/2-.04, 1.05), mat('door', (.10, .03, .02), .5), r); box((2, 1.2, .2), (0, -L/2-.6, .1), mat('stone', (.2, .2, .19), .9), r); return r
def tree(loc, h, seed):
    r = random.Random(seed); m = mat('bark', (.018, .014, .012), .95, bump=1, bscale=12); o = empty(loc)
    def grow(p, d, ln, rad, n):
        pts = [p]
        for _ in range(4): d = (d+V((r.uniform(-.28, .28), r.uniform(-.28, .28), r.uniform(-.1, .16)))).normalized(); pts.append(pts[-1]+d*ln/4)
        tube(pts, rad, m, o, rad*.6, 6)
        if n:
            for _ in range(3): grow(pts[r.choice((2, 3, 4))], (d+V((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-.1, .5)))*.95).normalized(), ln*.66, rad*.55, n-1)
    grow(V((0, 0, 0)), V((0, 0, 1)), h*.5, h*.028, 3)
def ruin(loc, sk, meshdir):
    """The burnt house. Front faces -Y. One tall window on the top floor; the back half of the roof is gone."""
    W, L, H = 7, 7, 6.4; r = empty(loc); wall = mat('burnt', (.12, .115, .115), .9, var=.85, vscale=.8, col2=(.012, .011, .012), bump=.8, bscale=8); blk = mat('void', (.0012, .0012, .0016), 1, fog=False); fr = mat('frb', (.16, .15, .14), .9, var=.6); rf = mat('roofb', (.018, .017, .020), .85, bump=1, bscale=18)
    wx, wz, ww, wh = 0, 4.95, 2.1, 2.3
    for sz, lc in (((W/2-ww/2, .2, H), (-(W/4+ww/4), -L/2, H/2)), ((W/2-ww/2, .2, H), (W/4+ww/4, -L/2, H/2)), ((ww, .2, wz-wh/2), (0, -L/2, (wz-wh/2)/2)), ((ww, .2, H-wz-wh/2), (0, -L/2, (H+wz+wh/2)/2)), ((.2, L, H), (-W/2, 0, H/2)), ((.2, L, H), (W/2, 0, H/2))): box(sz, lc, wall, r)
    for i in range(24):
        z = .27*i+.15
        for s in (-1, 1):
            if wz-wh/2-.1 < z < wz+wh/2+.1: box((W/2-ww/2, .05, .025), (s*(W/4+ww/4), -L/2-.11, z), wall, r, rot=(.3, 0, 0))
            else: box((W/2, .05, .025), (s*W/4, -L/2-.11, z), wall, r, rot=(.3, 0, 0))
    raw('gb', [(-W/2, -L/2, H), (W/2, -L/2, H), (0, -L/2, H+2.9)], [(0, 1, 2)], wall, r, False)
    for s in (-1, 1):
        a = s*math.atan2(2.9, W/2); box((math.hypot(W/2, 2.9)+.5, 2.0, .18), (s*(W/4+.1), -L/2+.55, H+1.45), rf, r, rot=(0, a, 0))
        for i in range(6): box((math.hypot(W/2, 2.9)*R.uniform(.35, .95), .14, .16), (s*(W/4+R.uniform(.1, .7)), -L/2+1.9+.75*i, H+1.35-R.uniform(0, .5)), blk if i % 2 else rf, r, rot=(0, a+R.uniform(-.08, .08), 0))
    box((ww+.3, 3.8, .05), (0, -L/2+2.2, wz-wh/2-.6), blk, r); box((ww+1.8, .05, wh+2.6), (0, -L/2+3.9, wz), blk, r); [box((.05, 3.8, wh+2.4), (s*(ww/2+.75), -L/2+2.1, wz), blk, r) for s in (-1, 1)]; box((ww+1.8, 3.8, .05), (0, -L/2+2.2, wz+wh/2+.5), blk, r)
    for a in (-1, 1): box((.14, .3, wh+.3), (a*ww/2, -L/2-.06, wz), fr, r)
    for a in (-1, 1): box((ww+.4, .34, .15), (0, -L/2-.06, wz+a*wh/2), fr, r)
    for s in (-1, 1):
        box((1.2, .05, 1.6), (s*2.2, -L/2-.12, 1.7), blk, r)
        for i in range(3): box((1.6, .05, .22), (s*2.2, -L/2-.17, 1.2+.5*i), fr, r, rot=(0, R.uniform(-.2, .2), 0))
    box((1.2, .05, 2.3), (0, -L/2-.12, 1.15), blk, r); box((2.4, 1.6, .2), (0, -L/2-.8, .1), mat('stone', (.2, .2, .19), .9), r)
    return dict(root=r, win=V(loc)+V((wx, -L/2, wz)))
def scene(meshdir):
    s = bpy.context.scene; h = {}; asp = mat('asph', (.030, .032, .038), .38, var=.5, vscale=1.1, bump=.5, bscale=60, coord='Object'); gr = mat('grass', (.016, .028, .014), .95, var=.6, vscale=1.5, bump=1, bscale=25); cb = mat('curb', (.13, .13, .13), .85, var=.4)
    box((160, 160, .1), (0, 30, -.11), gr); box((7.4, 120, .1), (0, 0, -.05), asp); [box((.3, 120, .2), (3.8*x, 0, .04), cb) for x in (-1, 1)]; [box((1.7, 120, .12), (4.8*x, 0, .02), cb) for x in (-1, 1)]
    for i in range(14): box((.14, 1.5, .012), (0, -20+3*i, .005), mat('line', (.42, .40, .33), .7, var=.7, vscale=8))
    cols = [(.24, .15, .13), (.13, .19, .22), (.26, .23, .15), (.15, .20, .15), (.21, .15, .20), (.23, .21, .19)]
    for i in range(6):
        house((-10.4, -12+8.3*i, 0), math.pi/2, cols[i], lit=[(1, 0, 1, 1), (0, 1, 1, 0), (1, 1, 0, 1), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 0)][i]); house((10.4, -12+8.3*i, 0), -math.pi/2, cols[(i+3) % 6], lit=[(0, 1, 1, 0), (1, 0, 1, 1), (1, 0, 0, 1), (0, 1, 0, 0), (0, 0, 1, 0), (0, 0, 0, 0)][i])
    for i, (x, y) in enumerate([(-5.9, 2), (6.2, 9), (-6, 17), (6.2, 20.5), (-7.5, 27), (7.5, 28), (0.5, 41), (-13, 38), (13, 39)]): tree((x, y, 0), 7+(i*3) % 5, i)
    pl = mat('pole', (.03, .024, .02), .9)
    for y in (-6, 10, 26):
        tube([(-4.9, y, 0), (-4.9, y, 8.2)], .10, pl); box((1.9, .1, .12), (-4.9, y, 7.6), pl)
    for x in (-5.7, -4.9, -4.1): tube([(x, -6+32*k/24, 7.7-.55*(1-((k % 12)/6-1)**2)) for k in range(25)], .014, pl)
    for x, y in ((4.5, -3), (4.5, 12)):   # street lamps: warm pools of light in the blue
        tube([(x, y, 0), (x, y, 4.3), (x-.3, y, 4.75), (x-1.1, y, 4.8)], .055, pl); ball(.12, (x-1.1, y, 4.72), mat('bulb', (1, .62, .25), emit=14)); spot((x-1.1, y, 4.65), (x-1.3, y, 0), 380, (1, .58, .24), 115, .9, .12)
    sk = skin(); h['ruin'] = ruin((0, 30, 0), sk, meshdir); M = monster(meshdir, sk); K = 4.6; w = h['ruin']['win']
    a = M['arm'](); a.scale = (K*1.3,)*3; a.location = (w.x+.1, w.y+.85, w.z-1.15-2.75); h['arm'] = a; h['armz'] = a.location.z
    b = M['body'](); b.scale = (K*1.12,)*3; b.location = (0, 32.2, 0); h['body'] = b; ey = mat('eyeb', (.012, .012, .012), .05, fog=False, spec=1); gl = mat('eglow', (1, .93, .78), emit=9, fog=False)
    h['pup'] = []
    for x in (-.036, .036): ball(.0165, (x, -.156, .552), ey, b); h['pup'].append(ball(.0042, (x, -.1715, .552), gl, b))
    hr = mat('mhair', (.012, .012, .014), .35, spec=.8)
    for i in range(170):   # wet hair hanging from the scalp
        an = R.uniform(-.2, math.pi+.2) if i % 5 else R.choice((-.55, math.pi+.55)); an2 = R.uniform(.15, .75); x0, y0, z0 = .088*math.cos(an)*math.sin(an2*2), -.05+.112*math.sin(an)*math.sin(an2*2), .62+.112*math.cos(an2*2)*.95
        ln = R.uniform(.18, .55); tube([(x0*(1.02+.10*min(1, k/3)), y0*1.02+(.02 if y0 > 0 else -.004)*min(1, k/3)+R.uniform(-.004, .004), z0-ln*(k/7)**1.2) for k in range(8)], .0021, hr, b, .0008, 4)
    # people, facing the burnt house (+Y)
    P = []; F = math.pi; gray = (.42, .42, .44)
    P.append(person((-1.55, 1.4, 0), F+.05, (.34, .05, .05), (.05, .06, .10), (.03, .02, .015)))
    P.append(person((1.75, 1.9, 0), F-.08, (.10, .22, .13), (.10, .07, .05), (.32, .11, .03), (.80, .60, .48)))
    P.append(person((-2.7, 4.0, 0), F, (.50, .32, .06), (.05, .07, .12), (.40, .26, .08), (.80, .60, .48), kid=True)); P.append(person((-1.95, 4.3, 0), F, (.50, .32, .06), (.05, .07, .12), (.40, .26, .08), (.80, .60, .48), kid=True))
    P.append(person((2.8, 4.8, 0), F, (.07, .13, .30), (.03, .04, .08), (.05, .09, .22), (.30, .17, .11), cap=True)); P.append(person((-.5, 6.6, 0), F, (.26, .12, .30), (.06, .05, .05), (.02, .015, .012), (.38, .22, .14)))
    P.append(person((1.2, 8.4, 0), F, (.25, .20, .16), (.07, .06, .05), gray, (.72, .50, .38)))
    h['lady'] = person((1.05, -.55, 0), F-.1, (.10, .27, .20), (.12, .08, .14), (.55, .55, .58), (.78, .60, .50), bun=True); h['crowd'] = P
    h['hero'] = person((-.25, .1, 0), F, (.62, .27, .02), (.05, .08, .16), (.018, .013, .010), (.60, .36, .23), kid=True, smile=False)
    ln = empty((0, 0, 0)); h['lantern'] = ln; box((.13, .13, .19), (0, 0, 0), mat('lamp', (1, .55, .18), emit=8), ln, .02); [box((.17, .17, .03), (0, 0, z), pl, ln, .01) for z in (-.11, .11)]; h['lpt'] = point((0, 0, 0), 26, (1, .52, .20), .10, ln)
    # inside the burnt house: a hollow shell with something standing in it
    I = empty((100, 0, 0)); h['in'] = I; ch = mat('char', (.15, .13, .115), .8, var=.9, vscale=1.4, col2=(.008, .008, .009), bump=1.5, bscale=9, fog=False); fl = mat('ash', (.075, .07, .066), .9, var=.7, vscale=3, bump=1.5, bscale=14, fog=False)
    box((8, 8, .1), (0, 0, -.05), fl, I); box((.2, 8, 12), (-4, 0, 6), ch, I); box((.2, 8, 12), (4, 0, 6), ch, I); box((8, .2, 12), (0, 4, 6), ch, I); box((3.3, .2, 12), (-2.35, -4, 6), ch, I); box((3.3, .2, 12), (2.35, -4, 6), ch, I); box((1.4, .2, 9.6), (0, -4, 7.2), ch, I)
    for i in range(12):
        for s in (-1, 1): box((.16, .16, 9), (s*3.85, -3.7+.68*i, 4.5), ch, I); box((R.uniform(.5, 1.7), .15, .2), (s*(3.9-.5), -3.7+.68*i, 3.3+R.uniform(-.06, .06)), ch, I, rot=(R.uniform(-.1, .1), R.uniform(-.25, .25), 0), taper=.5)
    for i in range(9): box((R.uniform(.25, .9), .30, .10), (-3.5, 1.9-.28*i, 2.9-.0*i-.02*(i % 3)) if i < 4 else (3.4, 3.2-.3*i, .3*i-.9), ch, I, rot=(0, R.uniform(-.2, .2), 0))
    for z in (3.3, 6.4, 9.2):
        for x in (-2.6, -1.3, 0, 1.3, 2.6): box((.18, R.uniform(.5, 2.2), .22), (x+R.uniform(-.2, .2), 3.4, z), ch, I, rot=(R.uniform(-.25, .1), 0, 0), taper=.6)
    for i in range(12): box((.10, .10, 9.5), (-3.6+.65*i, 3.86, 4.75), ch, I)
    for i in range(60): box((R.uniform(.1, 1.3), R.uniform(.06, .16), R.uniform(.04, .12)), (R.uniform(-3.6, 3.6), R.uniform(-3.4, 3.6), R.uniform(.02, .14)), ch, I, rot=(R.uniform(-.2, .2), R.uniform(-.3, .3), R.uniform(0, 3)))
    for s in (-1, 1): l = M['leg'](I); l.scale = (K*.95*s, K*.95, K*.95); l.location = (.62*s, 1.7+.25*s, 0)
    h['lid'] = box((8, 8, .1), (0, 0, 4.75), mat('void', (.0012,)*3, 1, fog=False), I); h['thing'] = [o for o in I.children if o.name.startswith('leg')]
    dk = sk.copy(); [setattr(n.inputs[0], 'default_value', 0) for n in dk.node_tree.nodes if n.type == 'MIX_SHADER' for l in list(n.inputs[0].links) if not dk.node_tree.links.remove(l)]
    for l in h['thing']: l.data.materials.clear(); l.data.materials.append(dk)
    h['torch'] = spot((100, -3.2, 1.3), (100, 1.7, .2), 900, (1, .86, .62), 30, .5, .03); h['inmoon'] = spot((102.5, 2.5, 11.5), (99.5, 0, 0), 900, (.30, .48, 1), 50, .8, .3)
    h['intro_hero'] = person((100.0, -3.6, 0), F, (.62, .27, .02), (.05, .08, .16), (.018, .013, .010), (.60, .36, .23), kid=True, smile=False)
    return h
