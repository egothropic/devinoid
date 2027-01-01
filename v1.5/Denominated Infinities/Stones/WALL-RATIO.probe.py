# WALL-RATIO — does c60/c0 = -1 exactly at seats and miss off-axis?
# §50 clause form: confinement ⟺ wall-ratio never -1 off-axis.
# Sweep σ through the axis at zero heights (seats) and at non-zero t.
import numpy as np, mpmath as mp
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
Z = nodes[:, None] + ns_[None, :]

def wall_ratio(s):
    W = Z ** (-2.0 * s)
    B = np.einsum('in,inj->ij', W, R_all)
    w, vl = np.linalg.eig(B.T); wr, vr = np.linalg.eig(B)
    k = np.argmax(np.abs(wr)); v0 = vr[:, k]
    o = np.argsort(-np.abs(w)); wl = vl[:, o[0]]; wl = wl / (wl @ v0)
    L = W * np.log(Z)
    Rv = np.einsum('inj,j->in', R_all, v0)
    ci = wl * np.einsum('in,in->i', L, Rv)
    return ci[60]/ci[0], ci[0], ci[60]

for tk, seat in [(14.134725,'zero1'),(25.010858,'zero5'),(40.918719,'zero13'),
                 (18.0,'nonzero'),(47.0,'nonzero')]:
    print(f'\n=== t={tk} ({seat}) — wall ratio c60/c0 vs σ ===')
    for sg in [0.15,0.20,0.23,0.245,0.25,0.255,0.27,0.30,0.35]:
        r, c0, c60 = wall_ratio(sg + 1j*tk)
        print(f'  σ={sg:.3f}: c60/c0 = {r:+.6f}   |c0|={abs(c0):.3f} |c60|={abs(c60):.3f} |1+r|={abs(1+r):.5f}', flush=True)
