# QUASICRYSTAL-SHORE — where does the zero-sea end?
# det(sigma) is REAL on the real axis: sign crossings = true 1-D zeros.
# Scan sigma in (-1.05, -0.35), bin the crossing density -> the sea's
# shore profile. Does it fill the gap to the next channel-pole at -1?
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
def det_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
NC = 400
xs = np.linspace(-1.05, -0.35, 1400)
vals = np.zeros(1400)
for i, x in enumerate(xs):
    vals[i] = np.real(det_at(x, NC))
    if (i+1) % 100 == 0:
        print(f'  {i+1}/1400 [{time.time()-t0:.0f}s]', flush=True)
sgn = np.sign(vals)
np.save('QUASICRYSTAL-SHORE.vals.npy', np.vstack([xs, vals]))
print('=== crossing density per 0.05-bin ===')
for a in np.arange(-1.05, -0.35, 0.05):
    m = (xs >= a) & (xs < a + 0.05)
    si = sgn[m]; vi = vals[m]
    n = int(np.sum(si[:-1] * si[1:] < 0)) if len(si) > 1 else 0
    amp = np.log10(np.abs(vi).mean() + 1e-300)
    print(f'  [{a:+.2f},{a+0.05:+.2f}): crossings={n:3d}  mean log10|det|={amp:6.2f}')
print(f'done [{time.time()-t0:.0f}s]')
