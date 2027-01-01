# SEA-CERTIFY — tiny-circle index around off-axis dips.
# +1 => true zero inside; 0 => fringe minimum only.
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
def index_at(z0, r, n=32):
    ph = np.unwrap(np.angle([det_at(z0 + r*np.exp(2j*np.pi*k/n), NC)
                             for k in range(n)]))
    return np.sum(np.diff(ph))/(2*np.pi)
dips = [(-0.520,0.0010),(-0.520,0.0019),(-0.520,0.0027),
        (-0.550,0.0012),(-0.550,0.0027),(-0.550,0.0049),
        (-0.580,0.0006),(-0.580,0.0025)]
for sg, t in dips:
    w = index_at(sg+1j*t, 0.0004)
    print(f'  dip ({sg:+.3f},{t:.4f}): index={w:+.3f}'
          f'  {"ZERO inside" if w>0.5 else "fringe only"}'
          f' [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
