# PAIR-TOUCHDOWN — the missing flux: conjugate-pair touchdowns AT lambda=1
# A complex pair (a+-ib) colliding on the real axis at a=1 => det=0.
# Count pairs with |Im|<eps and Re~1 in sea vs desert, plus Im crossings.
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
def mz_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
               + complex(mp.zeta(2*s+1, zi+1)) * d0 \
               + complex(mp.zeta(2*s+2, zi+1)) * c2 \
               + complex(mp.zeta(2*s+3, zi+1)) * c3
    return Mz
NC = 200; t0 = time.time()
def probe(lo, hi, n, tag):
    near, re_cross, prev = 0, 0, None
    for s in np.linspace(lo, hi, n):
        ev = np.linalg.eigvals(mz_at(s, NC))
        soft = [v for v in ev if abs(v.imag) < 0.02 and 0.7 < v.real < 1.3]
        near += len(soft)
        if prev is not None:
            # count eigenvalues whose Re crosses 1 between samples (any Im)
            c0 = sorted(prev.real); c1 = sorted(ev.real)
            for a in c0:
                j = np.argmin(np.abs(c1 - a))
                if abs(c1[j] - a) < 0.2 and (a - 1) * (c1[j] - 1) < 0:
                    re_cross += 1
        prev = ev
    print(f'{tag} ({lo:+.2f},{hi:+.2f}) n={n}: soft touchdowns={near}, Re-crossings={re_cross}')
probe(-0.80, -0.70, 41, 'SEA   ')
probe(-0.60, -0.55, 21, 'SEA-2 ')
probe(+0.10, +0.40, 21, 'DESERT')
probe(+0.55, +0.95, 21, 'RIGHT ')
print(f'done [{time.time()-t0:.0f}s]')
