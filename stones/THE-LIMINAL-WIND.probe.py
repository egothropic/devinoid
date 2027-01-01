# THE-LIMINAL-WIND — wind the liminal cusps inside the EXTENDED domain
# The channel ladder: each boundary channel subtracted shifts the
# summable domain left by Dsigma=1/2. Cubic channel (c3, zeta(u+3))
# reaches Re s > -1 — inside which u=-1 (s=-1/2) and u=-2 (s=-1)
# become windable. Predicted: simple pole at each (the channels'
# own zeta-poles) -> winding -1. Control s=-3/4 -> 0.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def det_at(s, NC, depth):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        if depth >= 2: R = R - (y**2)[:, None] * c2[None, :]
        if depth >= 3: R = R - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
               + complex(mp.zeta(2*s+1, zi+1)) * d0
        if depth >= 2: Mz[i] += complex(mp.zeta(2*s+2, zi+1)) * c2
        if depth >= 3: Mz[i] += complex(mp.zeta(2*s+3, zi+1)) * c3
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
print('=== sanity: exponent + consistency ===')
s = 0.30+10j
for depth in [2,3]:
    vals = np.array([det_at(s, nc, depth) for nc in [125,250,500,1000]])
    steps = np.abs(np.diff(vals)); rates = steps[:-1]/steps[1:]
    sig = np.real(s); a_pred = depth+2*sig
    print(f'depth={depth}: ratios '+' '.join(f'{r:.2f}' for r in rates)
          + f'  pred 2^{a_pred:.2f}={2**a_pred:.2f}  |det|={abs(vals[-1]):.5f}')
print('consistency: det(s) original vs cubic:',
      abs(det_at(s,1000,0)-det_at(s,1000,3))/abs(det_at(s,1000,0)), flush=True)

print('\n=== winding indices (cubic-extended instrument) ===')
def wind(s0, r=0.03, n=32, NC=400):
    ang = []
    for k in range(n):
        z = s0 + r*np.exp(2j*np.pi*k/n)
        ang.append(np.angle(det_at(z, NC, 3)))
    return np.diff(np.unwrap(np.array(ang+[ang[0]]))).sum()/(2*np.pi)
for s0 in [-0.5, -0.75, -1.0]:
    for NC in [200, 400]:
        w = wind(s0, NC=NC)
        print(f'  s0={s0:+.2f} NC={NC}:  winding {w:+.3f}', flush=True)

print('\n=== |(s-s0)*det| residue approach ===')
for s0 in [-0.5, -1.0]:
    for ds in [0.03, 0.02, 0.01, -0.01, -0.02, -0.03]:
        s = s0 + ds
        d = det_at(s, 400, 3)
        print(f'  s={s:+.3f}:  |det|={abs(d):9.3e}   |(s-s0)*det|={abs(ds*d):9.3e}')
print(f'\ndone [{time.time()-t0:.0f}s]')
