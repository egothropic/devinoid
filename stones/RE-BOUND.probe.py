# RE-BOUND — the forbidding-lemma candidate: is Re M11 < 1/2 on the whole
# left half-strip sigma<1/4? If yes: no left zeros (Re!=1/2), pairing kills
# right zeros, criterion follows. Scan for violations.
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
viol = []; mx = -1e9; argmax_s = None
sigs = np.arange(0.05, 0.245, 0.01)
ts = np.arange(2.0, 50.01, 0.25)
for sgm in sigs:
    for tt in ts:
        r = M11(sgm + 1j*tt).real
        if r > mx: mx, argmax_s = r, (sgm, tt)
        if r >= 0.5: viol.append((sgm, tt, r))
print(f'sigma in [0.05,0.245) x t in [2,50]: {len(sigs)*len(ts)} cells')
print(f'max Re M11 on left half-strip: {mx:.4f} at {argmax_s}')
print(f'violations Re>=1/2: {len(viol)}')
for v in viol[:10]: print('   ', v)
print(f'done [{time.time()-t0:.0f}s]')
