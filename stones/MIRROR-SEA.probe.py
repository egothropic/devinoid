# MIRROR-SEA — is there a second sea at sigma>1/2?
# The pairing s->1/2-s maps the left sea (sigma<0) to sigma>1/2 and
# exchanges the cusps {0,1/2} bounding the desert. Real-axis crossing
# scan sigma in (0.35,1.65): if crossings return, the sea is self-paired.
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
t0 = time.time(); NC = 400
xs = np.linspace(0.35, 1.65, 1300)
vals = np.array([np.real(det_at(x, NC)) for x in xs])
np.save('MIRROR-SEA.vals.npy', np.vstack([xs, vals]))
sgn = np.sign(vals)
print('=== crossing density per 0.05-bin ===')
for a in np.arange(0.35, 1.65, 0.05):
    m = (xs >= a) & (xs < a + 0.05)
    si = sgn[m]; vi = vals[m]
    n = int(np.sum(si[:-1] * si[1:] < 0)) if len(si) > 1 else 0
    amp = np.log10(np.abs(vi).mean() + 1e-300)
    print(f'  [{a:+.2f},{a+0.05:+.2f}): crossings={n:3d}  mean log10|det|={amp:6.2f}',
          flush=True)
print(f'done [{time.time()-t0:.0f}s]')
