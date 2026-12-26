"""Sculpt the monster as signed-distance shapes and save meshes (head+torso, arm with hand, leg).  Usage: python3 sculpt.py OUTDIR
Units: metres at human scale; the scene scales it up."""
import numpy as np, sys
from skimage.measure import marching_cubes
rng = np.random.default_rng(4)
def smin(a, b, k): h = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-h)+a*h-k*h*(1-h)
def smax(a, b, k): return -smin(-a, -b, k)
def cap(P, a, b, ra, rb):
    a, b = np.array(a, 'f4'), np.array(b, 'f4'); d = b-a; h = np.clip(((P-a)@d)/(d@d), 0, 1)
    return np.linalg.norm(P-a-h[..., None]*d, axis=-1)-(ra+(rb-ra)*h)
def ell(P, c, r):
    r = np.array(r, 'f4'); q = (P-np.array(c, 'f4')); k0 = np.linalg.norm(q/r, axis=-1); k1 = np.linalg.norm(q/(r*r), axis=-1); return k0*(k0-1)/np.maximum(k1, 1e-6)
def noise(P, f, seed):
    r = np.random.default_rng(seed); v = 0
    for _ in range(7): d = r.normal(size=3); d /= np.linalg.norm(d); v = v+np.sin((P@d.astype('f4'))*f*r.uniform(.6, 1.6)+r.uniform(0, 7))
    return v/7
def mesh(fn, lo, hi, h, name, out):
    lo, hi = np.array(lo), np.array(hi); n = np.ceil((hi-lo)/h).astype(int); vol = np.empty(n, 'f4')
    y = np.arange(n[1])*h+lo[1]; z = np.arange(n[2])*h+lo[2]
    for i in range(0, n[0], 24):
        x = np.arange(i, min(i+24, n[0]))*h+lo[0]; vol[i:i+24] = fn(np.stack(np.meshgrid(x, y, z, indexing='ij'), -1).astype('f4'))
    v, f, _, _ = marching_cubes(vol, 0, spacing=(h, h, h)); np.savez(f'{out}/{name}.npz', v=(v+lo).astype('f4'), f=f.astype('i4')); print(name, len(v), len(f))
# --- head, neck, chest.  Face looks along -Y, Z is up, origin at the base of the neck
def body(P):
    ax = P.copy(); ax[..., 0] = np.abs(ax[..., 0]); H = ax-np.array([0, -.06, .52], 'f4')      # H: head space, mirrored
    d = ell(H, (0, .01, .10), (.088, .112, .115))                                  # skull
    d = smin(d, ell(H, (0, -.045, -.03), (.062, .066, .115)), .035)                 # long face
    d = smin(d, cap(H, (.062, -.045, .015), (.052, .02, .0), .017, .012), .018)      # cheekbone
    d = smin(d, cap(H, (.012, -.107, .068), (.062, -.075, .064), .0125, .012), .016)    # brow
    d = smin(d, cap(H, (.050, -.01, -.075), (.012, -.088, -.165), .015, .017), .022)       # jaw, hanging open
    d = smin(d, cap(H, (0, -.09, -.168), (0, -.075, -.165), .018, .016), .02)
    d = smax(d, -ell(H, (.036, -.112, .032), (.026, .036, .023)), .014)              # eye sockets
    d = smin(d, cap(H, (0, -.112, .045), (0, -.137, -.018), .007, .010), .010)       # nose
    d = smax(d, -ell(H, (.0065, -.140, -.031), (.0045, .012, .007)), .004)
    d = smax(d, -ell(H, (.064, -.055, -.045), (.020, .05, .040)), .028)               # hollow cheeks
    d = smax(d, -ell(H, (0, -.112, -.098), (.026, .055, .047)), .010)                 # the open mouth
    d = smin(d, ell(H, (.081, .02, .010), (.010, .020, .034)), .014)                      # ears
    for i in range(4):                                                               # teeth, uneven
        x = .0045+.0068*i; d = smin(d, cap(H, (x, -.116+.02*(i/4)**2, -.056), (x, -.117+.02*(i/4)**2, -.070-.004*((i*7) % 3)), .0032, .0026), .0015)
        d = smin(d, cap(H, (x, -.098+.02*(i/4)**2, -.140), (x, -.10+.02*(i/4)**2, -.128+.003*((i*5) % 3)), .0032, .0024), .0015)
    N = ax
    n = cap(N, (0, .02, -.02), (0, -.025, .47), .058, .044)                           # long neck
    n = smin(n, cap(N, (.040, -.015, .40), (.018, -.052, -.005), .012, .010), .014)      # tendons
    n = smin(n, ell(N, (0, -.050, .27), (.013, .016, .026)), .022)
    for i in range(9): n = smin(n, ell(N, (0, -.040+.045*(i/9), .40-.045*i), (.030, .014, .006)), .010)   # windpipe rings
    d = smin(d, n, .035)
    t = ell(N, (0, .03, -.27), (.165, .098, .27))                                      # chest
    t = smin(t, cap(N, (.02, -.03, -.005), (.225, .005, -.012), .014, .017), .025)       # collarbones
    t = smin(t, ell(N, (.225, .02, -.045), (.046, .046, .062)), .05); t = smin(t, cap(N, (.03, .045, .10), (.215, .035, -.02), .040, .030), .06)   # trapezius
    t = smin(t, cap(N, (.12, .075, -.06), (.10, .085, -.26), .035, .02), .05); t = smin(t, cap(N, (.05, -.03, -.10), (.20, .0, -.04), .035, .028), .05)
    t = smin(t, cap(N, (.235, .02, -.05), (.262, .03, -.50), .034, .027), .03); t = smin(t, ell(N, (.262, .03, -.50), (.032, .034, .036)), .02)      # upper arm
    t = smin(t, cap(N, (.262, .03, -.50), (.250, -.035, -1.02), .026, .017), .02)
    t = smin(t, cap(N, (0, .03, -.45), (0, .05, -.95), .075, .062), .06)                  # wasted belly
    t = smin(t, ell(N, (.085, .05, -.98), (.055, .050, .085)), .09)                       # hip bones
    t = smax(t, -ell(N, (0, -.075, -.60), (.10, .07, .13)), .05)
    t = smax(t, -ell(N, (.10, -.062, .030), (.055, .026, .022)), .02)
    ang = np.arctan2(N[..., 0], -(N[..., 1]-.03))                                       # ribs, sloping down round the sides
    rib = np.cos((N[..., 2]+.055*ang)*2*np.pi/.052); mask = np.clip((N[..., 2]+.52)/.08, 0, 1)*np.clip((-.05-N[..., 2])/.05, 0, 1)*np.clip((ang-.12)/.2, 0, 1)*np.clip((.200-N[..., 0])/.02, 0, 1)
    t = t-.0085*rib*mask+.006*mask
    d = smin(d, t, .03)
    return d+.0022*noise(P, 55, 1)+.0011*noise(P, 170, 2)+.0035*noise(P, 18, 3)
# --- forearm and hand reaching up along +Z, palm faces -Y, origin at the elbow
J = {}
def arm(P):
    d = cap(P, (0, 0, 0), (.004, 0, .20), .030, .028); d = smin(d, cap(P, (.004, 0, .15), (0, 0, .46), .027, .0165), .03)
    d = smin(d, cap(P, (.014, .006, .10), (.010, .004, .47), .009, .0075), .012); d = smin(d, cap(P, (-.010, -.014, .2), (-.004, -.014, .47), .005, .004), .008)
    d = smin(d, ell(P, (.014, .008, .465), (.010, .011, .012)), .012)
    pm = ell(P, (0, 0, .535), (.040, .0155, .055)); pm = smax(pm, -ell(P, (0, -.030, .54), (.024, .021, .034)), .012); d = smin(d, pm, .02)
    F = [(-.031, .575, -.20, .115), (-.011, .588, -.05, .150), (.010, .586, .07, .142), (.030, .572, .21, .108)]
    for i, (x, z, a, L) in enumerate(F):
        p = np.array([x, 0, z]); ln = [L*.50, L*.33, L*.26]; r = [.0082, .0070, .0060, .0032]; c = 0; d = smin(d, cap(P, (x*.45, .004, .50), tuple(p), .0055, .0085), .010)
        for j in range(3):
            c += [.05, .16, .22][j]*(1+.5*(i % 2)); q = p+ln[j]*np.array([np.sin(a)*np.cos(c), -np.sin(c), np.cos(a)*np.cos(c)])
            d = smin(d, cap(P, p, q, r[j], r[j+1]), .004); d = smin(d, ell(P, p, (r[j]*1.28,)*3), .006); p = q
        d = smin(d, cap(P, p, p+np.array([np.sin(a)*.018, -.006, .017]), .0036, .0012), .002)                    # long nail
    p = np.array([-.030, -.004, .515])
    for q, r0, r1 in [((-.066, -.018, .560), .0115, .0085), ((-.092, -.030, .612), .0085, .0062), ((-.100, -.040, .652), .0062, .0030)]:
        d = smin(d, cap(P, p, q, r0, r1), .008); d = smin(d, ell(P, q, (r1*1.25,)*3), .005); p = np.array(q)
    return d+.0011*noise(P, 90, 5)+.0006*noise(P, 260, 6)
# --- shin and foot, origin on the floor under the ankle, toes to -Y
def leg(P):
    d = cap(P, (0, .02, .09), (0, 0, .52), .024, .034); d = smin(d, cap(P, (0, .035, .25), (0, .03, .42), .026, .030), .03); d = smin(d, ell(P, (0, -.012, .55), (.043, .043, .052)), .03)
    d = smin(d, cap(P, (0, .01, .58), (0, .02, 1.25), .036, .055), .03); d = smin(d, cap(P, (0, -.012, .10), (0, -.026, .5), .010, .012), .012)
    d = smin(d, cap(P, (0, .055, .026), (0, -.10, .022), .026, .026), .03); d = smin(d, cap(P, (0, .02, .11), (0, .0, .03), .026, .030), .03)
    for s in (-1, 1): d = smin(d, ell(P, (.027*s, .02, .085), (.011, .012, .013)), .01)
    for i in range(5):
        x = -.030+.0155*i; y = -.165+.012*abs(i-1); d = smin(d, cap(P, (x*.5, -.03, .045), (x, -.115, .016), .006, .009), .008); d = smin(d, cap(P, (x, -.115, .015), (x*1.15, y, .010), .0105, .0080), .004)
        d = smin(d, cap(P, (x*1.15, y, .013), (x*1.18, y-.016, .010), .0045, .0014), .002)
    return smax(d, .001-P[..., 2], .004)+.0011*noise(P, 90, 7)+.0006*noise(P, 230, 8)
if __name__ == '__main__':
    o = sys.argv[1]; mesh(body, (-.33, -.27, -1.08), (.33, .20, .78), .0031, 'body', o)
    mesh(arm, (-.13, -.13, -.05), (.10, .05, .80), .0017, 'arm', o); mesh(leg, (-.09, -.22, -.01), (.09, .11, 1.2), .0025, 'leg', o)
