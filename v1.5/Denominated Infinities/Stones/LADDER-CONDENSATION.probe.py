# LADDER-CONDENSATION — is the log-accumulation law universal?
# zeros-per-octave shells around s0 in {-1.0 (d4), 0.0 (d3), +0.5 (d3)}.
# If every channel pole condenses: the ladder IS a condensation ladder.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
c4 = (D @ D @ D @ D)[0, :] / 24.0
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
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        if depth >= 4:
            R = R - (y**4)[:, None] * c4[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
            if depth >= 4:
                Mz[i] += complex(mp.zeta(2*s+4, zi+1)) * c4
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time(); NC = 400
def shells(s0, side, depth):
    ds = np.logspace(-5, np.log10(0.10), 400)
    xs = s0 + side * ds
    vals = np.array([np.real(det_at(x, NC, depth)) for x in xs])
    sgn = np.sign(vals)
    cross = ds[np.where(sgn[:-1] * sgn[1:] < 0)[0]]
    counts = []
    for k in range(2, 17):
        lo_, hi_ = 2.0**(-k-1), 2.0**(-k)
        if hi_ > 0.15 or lo_ < 1e-6: continue
        counts.append((lo_, hi_, int(np.sum((cross >= lo_) & (cross < hi_)))))
    return cross, counts
for s0, depth, tag in [(-1.0, 4, 's0=-1.0 depth4'),
                       ( 0.0, 3, 's0= 0.0 depth3'),
                       ( 0.5, 3, 's0=+0.5 depth3')]:
    for side, nm in [(-1.0,'left'), (+1.0,'right')]:
        cross, counts = shells(s0, side, depth)
        print(f'=== {tag} {nm} side: {len(cross)} zeros [{time.time()-t0:.0f}s]')
        for lo_, hi_, n in counts:
            print(f'  d [{lo_:.1e},{hi_:.1e}): {n:3d}')
print(f'done [{time.time()-t0:.0f}s]')
