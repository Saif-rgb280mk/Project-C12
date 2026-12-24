"""A finger in three pieces, so it can bend.  Usage: python3 sculpt3.py OUTDIR name...   Each piece stands on its joint at the origin and points up +Z; the pad of the finger faces -Y."""
import sys, numpy as np
from sculpt import *
def skin_(P, d, s): return d+.010*noise(P, 6, s)+.0045*noise(P, 17, s+1)+.0022*np.sin(P[..., 2]*95+3*np.sin(P[..., 0]*9))*np.clip(1-abs(P[..., 2])/.13, 0, 1)+.0016*noise(P, 60, s+2)
def folds(P, d, z0, n=4, w=.028):      # deep wrinkles across the knuckle, on the back
    for i in range(n): d = smax(d, -ell(P, (0, .175, z0+(i-(n-1)/2)*w*1.7), (.13, .035, w*.33)), .012)
    return d
def bone(P, L, r0, r1, k1, s):      # thin shaft, swollen knuckle on top, tendons and splits: old, dry, stone-like
    d = cap(P, (0, 0, 0), (0, .012, L), r0, r1); d = smin(d, cap(P, (0, -.02, L*.18), (0, -.012, L*.82), r1*.62, r1*.52), .05)
    d = smin(d, ell(P, (0, .012, L), (k1*1.10, k1*1.02, k1*.86)), .045); d = smin(d, ell(P, (0, .055, L), (k1*.55, k1*.75, k1*.60)), .03)
    for q in (-1, 0, 1): d = smin(d, cap(P, (q*r0*.55, r0*.72, L*.04), (q*r1*.50, r1*.78, L*.96), .013, .011), .022)
    for i in range(5): z = L*(.16+.17*i); d = smax(d, -ell(P, (.05*np.sin(i*2.4+s), -r0*.95, z), (.075, .030, .0085)), .012)
    d = d+.012*noise(P, 9, s)+.006*noise(P, 26, s+1)+.0028*noise(P, 75, s+2); cr = np.abs(noise(P, 13, s+5)); return d+.010*np.clip(1-cr/.045, 0, 1)
def base(P): d = bone(P, 1.0, .135, .092, .128, 3); return smin(d, cap(P, (0, .03, -.40), (0, 0, .12), .175, .125), .08)
def mid(P): return bone(P, .78, .100, .074, .104, 13)
def tip(P):
    d = cap(P, (0, 0, 0), (0, -.004, .36), .078, .058); d = smin(d, ell(P, (0, -.022, .33), (.062, .058, .085)), .03); d = d+.007*noise(P, 20, 23)+.003*noise(P, 70, 25)
    c = cap(P, (0, .022, .33), (0, .002, .58), .050, .024); c = smin(c, cap(P, (0, .002, .58), (0, -.075, .76), .024, .003), .02); return smin(d, c+.0015*noise(P, 90, 27), .006)
if __name__ == '__main__':
    o = sys.argv[1]; Z = {'base': (base, 1.18), 'mid': (mid, .95), 'tip': (tip, .78)}
    for n in sys.argv[2:]: f, hi = Z[n]; mesh(f, (-.24, -.24, -.40 if n == 'base' else -.17), (.24, .24, hi), 0.0046, 'f_'+n, o)
