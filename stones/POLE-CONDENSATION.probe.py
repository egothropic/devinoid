# POLE-CONDENSATION — do zeros accumulate AT the channel poles?
# Real-axis sign crossings per dyadic shell of distance d from s0=-1/2.
# Constant/growing count per octave of d -> accumulation (Picard-type).
# Depth-3, NC=400. Both sides of the pole.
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
t0 = time.time(); NC = 400; s0 = -0.5
for side, sgn_dir in [('left (sigma<-1/2)', -1.0), ('right (sigma>-1/2)', +1.0)]:
    # log-spaced distances d from s0: 1e-6 .. 0.15
    ds = np.logspace(-6, np.log10(0.15), 600)
    xs = s0 + sgn_dir * ds
    vals = np.array([np.real(det_at(x, NC)) for x in xs])
    sgn = np.sign(vals)
    cross = np.where(sgn[:-1] * sgn[1:] < 0)[0]  # index of crossing
    print(f'=== {side}: {len(cross)} total crossings [{time.time()-t0:.0f}s] ===')
    # crossings per octave: shell d in (2^{-(k+1)}, 2^{-k})
    for k in range(2, 23):
        lo_, hi_ = 2.0**(-k-1), 2.0**(-k)
        n = int(np.sum((ds[cross] >= lo_) & (ds[cross] < hi_)))
        if lo_ < 1e-7 or hi_ > 0.2: continue
        print(f'  d in [{lo_:.2e},{hi_:.2e}): zeros={n:3d}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
