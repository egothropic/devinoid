# HORIZON-CURVATURE — is the horizon paced by the curvature channel?
# The build's cusp subtraction removes value (e0) + derivative
# (y*d0) of the interpolant at node 0, leaving O(y^2); the omitted
# orbit tail ~ n^{-(u+2)} gives the measured exponent u+1.
# Test: extend the subtraction by the quadratic channel
# (c2 = (D^2)[0,:]/2) and add its zeta(u+2) boundary term —
# the step-ratio should jump to 2^{u+2} (error ~ NC^{-(u+2)}).
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC, quad=False):
    d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
    c2 = (D @ D)[0, :] / 2.0
    def interp_pts(y):
        d = y[:, None] - nodes[None, :]
        with np.errstate(divide='ignore', invalid='ignore'):
            A = cw[None, :] / d
        A[~np.isfinite(A)] = 0.0
        return A / A.sum(axis=1, keepdims=True)
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        if quad:
            R = R - (y**2)[:, None] * c2[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
               + complex(mp.zeta(2*s+1, zi+1)) * d0
        if quad:
            Mz[i] += complex(mp.zeta(2*s+2, zi+1)) * c2
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
for s in [0.25+7.0667j, 0.30+10j, 0.40+21j]:
    for quad in [False, True]:
        vals = np.array([det_at(s, nc, quad) for nc in [500,1000,2000,4000]])
        steps = np.abs(np.diff(vals)); rates = steps[:-1]/steps[1:]
        sig = np.real(s); a_pred = 1+2*sig if not quad else 2+2*sig
        print(f's={s} quad={quad}: |det|={abs(vals[-1]):.5f} '
              f'ratios '+' '.join(f'{r:.3f}' for r in rates)
              + f'  pred 2^{a_pred:.2f}={2**a_pred:.3f}'
              + f' [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
