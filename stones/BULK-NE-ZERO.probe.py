# BULK-NE-ZERO — the one finite-rank-tractable obligation:
# is det(I−B_s) bounded away from 0 in-window, and does the margin
# survive the N→∞ limit? slogdet on the 61×61 collocated bulk.
import numpy as np, mpmath as mp
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

def detB(s, N):
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        Bm[i] = w @ (interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
    sgn, logdet = np.linalg.slogdet(np.eye(nn) - Bm)
    return sgn * np.exp(logdet), logdet

print('grid scan, N=2000 — log|det(I−B)| minima over the window')
worst = (1e9, None)
for sig in [0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45]:
    rowmin = (1e9, None)
    for t in range(2, 58, 4):
        d, ld = detB(sig + t * 1j, 2000)
        if ld < rowmin[0]: rowmin = (ld, t)
        if ld < worst[0]: worst = (ld, sig + t * 1j)
    print(f'  σ={sig:.2f}: min log|det| = {rowmin[0]:8.3f} at t={rowmin[1]}')
print(f'window min: log|det| = {worst[0]:.3f} at s = {worst[1]}')

print('\nN-refinement at the window-min point and at a halved ζ-zero:')
for s in [worst[1], 0.25 + 14.134725j]:
    for N in [500, 1000, 2000, 4000]:
        d, ld = detB(s, N)
        print(f'  s={s}, N={N}: |det| = {abs(d):.6e}  log|det| = {ld:.4f}')

print('\nnear-axis and near-desert probes:')
for s in [0.01 + 10j, 0.49 + 10j, 0.25 + 0.5j, 0.499 + 30j]:
    d, ld = detB(s, 2000)
    print(f'  s={s}: log|det| = {ld:.4f}')
print('done')
