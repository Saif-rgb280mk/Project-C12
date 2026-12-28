"""Two more monsters as signed-distance shapes.  Usage: python3 sculpt2.py OUTDIR name...
counter: smooth pale head with a wide, neat, far too friendly smile.  finger: a hand that points.  moon: owl-faced thing made of night, whose eyes are the two moons."""
import sys, numpy as np
from sculpt import *
def mir(P): ax = P.copy(); ax[..., 0] = np.abs(ax[..., 0]); return ax
def counter(P):      # face along -Y, about 1 unit tall
    H = mir(P); d = ell(H, (0, .04, .10), (.30, .34, .40)); d = smin(d, ell(H, (0, -.05, -.18), (.235, .24, .24)), .14)      # egg skull, narrow jaw
    d = smin(d, ell(H, (.155, -.17, -.10), (.075, .07, .065)), .07); d = smin(d, cap(H, (.04, -.275, .165), (.17, -.225, .185), .022, .016), .06)     # cheeks pushed up by the smile, brow
    d = smax(d, -ell(H, (.115, -.315, .075), (.052, .075, .040)), .025); d = smin(d, cap(H, (0, -.285, .08), (0, -.315, -.03), .016, .024), .035)          # small deep eyes, nose
    for s in (0,): d = smax(d, -ell(H, (.013, -.345, -.045), (.007, .018, .006)), .006)
    c = np.stack([H[..., 0], H[..., 1], H[..., 2]+.185-1.55*H[..., 0]**2], -1)                                                        # the mouth curves up at the ends
    d = smax(d, -ell(c, (0, -.27, 0), (.205, .10, .042)), .012)
    for i in range(9):
        x = .0118+.0212*i; y = -.262+1.9*x*x; h = .017-.0006*i; zz = c.copy(); d = smin(d, smax(ell(zz, (x, y, .019), (.0112, .016, h*1.25)), zz[..., 2]*-1+.0012, .002), .001); d = smin(d, smax(ell(zz, (x, y+.004, -.019), (.0112, .016, h*1.25)), zz[..., 2]+.0012, .002), .001)
    d = smin(d, ell(H, (.305, .05, .02), (.025, .05, .075)), .03)
    n = cap(H, (0, .08, -.25), (0, .16, -1.25), .085, .10); n = smin(n, cap(H, (.05, .0, -.30), (.10, .09, -1.2), .018, .022), .04)
    for i in range(9): n = smin(n, ell(H, (0, .015+.011*i, -.42-.09*i), (.055, .03, .013)), .03)
    d = smin(d, n, .08); d = smin(d, cap(H, (0, .17, -1.22), (.62, .20, -1.42), .13, .12), .16)
    return d+.004*noise(P, 14, 3)+.0016*noise(P, 60, 1)
def finger(P):       # pointing down -Z: the long finger's tip is at the origin, wrist up at z = 1
    d = cap(P, (0, 0, .012), (0, .006, .16), .0125, .0175); d = smin(d, cap(P, (0, .006, .16), (.004, .022, .33), .017, .020), .006); d = smin(d, cap(P, (.004, .022, .33), (.010, .02, .53), .020, .025), .008)
    for z, y, r in ((.16, .006, .0235), (.33, .022, .027), (.53, .02, .034)): d = smin(d, ell(P, (.003, y, z), (r, r, r*.9)), .010)
    d = smin(d, cap(P, (0, -.007, .035), (0, -.012, -.020), .0095, .0025), .004)         # nail
    pm = ell(P, (.055, .02, .62), (.085, .036, .115)); d = smin(d, pm, .03)
    for i, (x, l) in enumerate(((.055, .105), (.095, .09), (.128, .07))):                      # curled fingers
        a = (x, .02, .54); b = (x+.004, -.055, .50-l*.15); c = (x+.004, -.062, .50+l*.45); d = smin(d, cap(P, a, b, .023, .020), .012); d = smin(d, cap(P, b, c, .020, .016), .010); d = smin(d, ell(P, b, (.0245,)*3), .010)
    d = smin(d, cap(P, (-.02, .0, .66), (-.050, -.045, .56), .022, .018), .02); d = smin(d, cap(P, (-.050, -.045, .56), (.010, -.072, .50), .017, .012), .010)
    d = smin(d, cap(P, (.05, .02, .70), (.045, .03, 1.0), .044, .036), .04); d = smin(d, cap(P, (.045, .03, 1.0), (.03, .06, 2.3), .036, .06), .02)
    for x in (.005, .05, .09): d = smin(d, cap(P, (x, -.012, .56), (.045+.2*(x-.045), -.006, .95), .006, .006), .010)
    return d+.0016*noise(P, 40, 5)+.0008*noise(P, 130, 6)
def moon(P):         # owl face: two huge round sockets, a ridge between, no mouth
    H = mir(P); d = ell(H, (0, .10, .08), (.50, .38, .43)); d = smin(d, ell(H, (0, .02, -.24), (.23, .25, .30)), .16)
    d = smin(d, ell(H, (.20, -.13, .05), (.215, .14, .215)), .06); d = smax(d, -ell(H, (.20, -.27, .05), (.165, .17, .165)), .03)       # socket rims
    d = smin(d, cap(H, (0, -.22, .22), (0, -.245, -.24), .020, .030), .05); d = smin(d, cap(H, (.02, -.235, .20), (.36, -.12, .36), .045, .03), .07)      # beak ridge, heavy brows
    n = cap(H, (0, .12, -.30), (0, .26, -1.4), .15, .20); d = smin(d, n, .12); d = smin(d, cap(H, (0, .28, -1.35), (.95, .34, -1.95), .30, .16), .30)
    return d+.010*noise(P, 9, 3)+.005*noise(P, 28, 4)+.002*noise(P, 80, 1)
if __name__ == '__main__':
    o = sys.argv[1]; S = {'counter': (counter, (-.78, -.42, -1.6), (.78, .42, .55), .0062), 'finger': (finger, (-.10, -.12, -.03), (.17, .13, 2.3), .0036), 'moon': (moon, (-1.2, -.46, -2.0), (1.2, .60, .62), .0085)}
    for n in sys.argv[2:]: f, lo, hi, h = S[n]; mesh(f, lo, hi, h, n, o)
