# EP-BOUNDARY2 — extend the discriminant floor to the cusp line.
# Record t-argmin per σ row (cuspidal-height check) and refine any
# sub-0.05 cell. σ ∈ [0.42, 0.50] — the strip's right edge.
import numpy as np, mpmath as mp, time
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
def evalM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
def disc(s):
    Mm = evalM(s)
    tr = Mm[0,0] + Mm[1,1]
    det = Mm[0,0]*Mm[1,1] - Mm[0,1]*Mm[1,0]
    return tr*tr - 4*det, tr, det

CUSP = [13.7798, 17.7386, 19.4235, 21.3158, 22.7859]   # odd Maass params
SEAT = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862,
        40.9187, 43.3271, 48.0052, 49.7738, 52.9703, 56.4462,
        59.3470, 60.8318]
t0 = time.time()
SGRID = np.arange(0.42, 0.501, 0.02)
TGRID = np.arange(6.0, 68.01, 0.25)
print('extending scan %d x %d toward the cusp line ...' % (len(SGRID), len(TGRID)), flush=True)
for sg in SGRID:
    vals = np.array([abs(disc(complex(sg,tg))[0]) for tg in TGRID])
    j = int(np.argmin(vals))
    tm = TGRID[j]
    near_c = min(abs(tm-c) for c in CUSP)
    near_s = min(abs(tm-s) for s in SEAT)
    tag = 'CUSPIDAL' if near_c < near_s else 'seat'
    print('  σ=%.2f  min|Δ|=%.4f at t=%.2f  (nearest %s height: Δt=%.2f vs %.2f)  (%.0fs)' %
          (sg, vals[j], tm, tag, near_c, near_s, time.time()-t0), flush=True)
    if vals[j] < 0.05:
        print('     *** sub-floor candidate ***', flush=True)
print('total %.0fs' % (time.time()-t0))
