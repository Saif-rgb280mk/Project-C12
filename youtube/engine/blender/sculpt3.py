"""A finger in three pieces, so it can bend.  Usage: python3 sculpt3.py OUTDIR name...   Each piece stands on its joint at the origin and points up +Z; the pad of the finger faces -Y."""
import sys, numpy as np
from sculpt import *
def skin_(P, d, s): return d+.010*noise(P, 6, s)+.0045*noise(P, 17, s+1)+.0022*np.sin(P[..., 2]*95+3*np.sin(P[..., 0]*9))*np.clip(1-abs(P[..., 2])/.13, 0, 1)+.0016*noise(P, 60, s+2)
def folds(P, d, z0, n=4, w=.028):      # deep wrinkles across the knuckle, on the back
    for i in range(n): d = smax(d, -ell(P, (0, .175, z0+(i-(n-1)/2)*w*1.7), (.13, .035, w*.33)), .012)
    return d
def base(P): d = cap(P, (0, 0, -.35), (0, 0, 1.0), .195, .165); d = smin(d, ell(P, (0, .012, 1.0), (.178, .175, .13)), .05); d = smin(d, ell(P, (0, -.07, .5), (.13, .13, .30)), .06); return skin_(P, folds(P, d, 1.0), 3)
def mid(P): d = cap(P, (0, 0, 0), (0, 0, .78), .163, .142); d = smin(d, ell(P, (0, .010, 0), (.176, .172, .13)), .05); d = smin(d, ell(P, (0, .008, .78), (.153, .150, .11)), .05); d = smin(d, ell(P, (0, -.06, .4), (.11, .11, .24)), .06); return skin_(P, folds(P, folds(P, d, 0), .78, 3, .024), 13)
def tip(P):
    d = cap(P, (0, 0, 0), (0, -.012, .46), .140, .118); d = smin(d, ell(P, (0, -.05, .36), (.112, .10, .20)), .06); d = smin(d, ell(P, (0, .008, 0), (.150, .148, .10)), .05)
    nb = ell(P, (0, .085, .47), (.088, .040, .185)); d = smax(d, -(nb-.010), .008); nail = smax(ell(P, (0, .070, .50), (.084, .040, .215)), -P[..., 1]+.050, .008); return smin(skin_(P, d, 23), nail, .003)
if __name__ == '__main__':
    o = sys.argv[1]; Z = {'base': (base, 1.18), 'mid': (mid, .95), 'tip': (tip, .78)}
    for n in sys.argv[2:]: f, hi = Z[n]; mesh(f, (-.27, -.29, -.40 if n == 'base' else -.17), (.27, .27, hi), .0052, 'f_'+n, o)
