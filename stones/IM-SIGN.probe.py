# IM-SIGN — is Im M11 sign-definite on the right half-strip sigma>1/4?
# If Im M11 < 0 for all sigma>1/4 (t>0), then {M11=1/2} cannot sit right of the
# line; the pairing then forces the criterion. Scan sign(Im) over the region.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def M11(s):
    Bm = np.zeros((nn, nn), dtype=complex); a = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return e0 @ Res @ a
t0 = time.time()
viol = 0; mn = 1e9; mx = -1e9; worst = None
sigs = np.arange(0.255, 0.451, 0.015)
ts = np.arange(2.0, 50.01, 0.5)
grid = np.zeros((len(sigs), len(ts)))
for i, sgm in enumerate(sigs):
    for j, tt in enumerate(ts):
        v = M11(sgm + 1j*tt).imag
        grid[i, j] = v
        if v < mn: mn, at = v, (sgm, tt)
        if v > mx: mx, atop = v, (sgm, tt)
        if v > 0: viol += 1; worst = (sgm, tt, v)
print(f'sigma rows {sigs[0]}..{sigs[-1]}, t cols {ts[0]}..{ts[-1]}')
print(f'Im M11 range on sigma>1/4: [{mn:.4f} at {at}, {mx:.4f} at {atop}]')
print(f'sign violations (Im>0): {viol} / {grid.size}' + (f'  worst={worst}' if viol else ''))
# also the left side for the mirror datum
violL = 0; mxL = -1e9
for i, sgm in enumerate(np.arange(0.05, 0.246, 0.015)):
    for j, tt in enumerate(ts):
        v = M11(sgm + 1j*tt).imag
        if v > mxL: mxL = v
        if v > 0: violL += 1
print(f'left half-strip sigma<1/4: max Im={mxL:.4f}, Im>0 cells: {violL}')
print(f'done [{time.time()-t0:.0f}s]')
