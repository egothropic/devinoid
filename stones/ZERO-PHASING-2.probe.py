# ZERO-PHASING-2 — the true index profile N(r) of h(z)=(z-s0)*det(z)
# Dense sampling (n=192) so per-step phase change stays < pi: no aliasing.
# index(r) is NONDECREASING in r for h (no poles inside) => zero-count profile.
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
s0 = -0.5
def index_h(r, n, NC):
    ph = np.unwrap(np.angle([r*np.exp(2j*np.pi*k/n) *
        det_at(s0 + r*np.exp(2j*np.pi*k/n), NC) for k in range(n)]))
    d = np.diff(ph)
    return np.sum(d)/(2*np.pi), np.max(np.abs(d))
print('=== index of h=(z-s0)*det vs radius (n=192) ===')
print('    h-index = det-zeros + 1(center) ; max|dphi| < pi means resolved')
for NC in [400]:
    for r in [0.005, 0.010, 0.015, 0.020, 0.030, 0.040, 0.050, 0.060]:
        w, mx = index_h(r, 192, NC)
        tag = 'RESOLVED' if mx < 2.5 else 'ALIASED'
        print(f'  NC={NC} r={r:.3f}: index={w:+.3f} max|dphi|={mx:.2f} {tag}'
              f'   [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
