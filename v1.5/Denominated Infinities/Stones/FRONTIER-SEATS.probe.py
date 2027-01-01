# FRONTIER-SEATS — does the zero-sea follow the valid domain's frontier?
# Depth-4: add c4 = D^4[0,:]/24 channel with zeta(2s+4) boundary.
# If the stratum sigma in (-3/2,-1) fills with dense zeros at depth-4
# (and was uncontrolled at depth-3), each channel rung ADMITS a
# seat-stratum: the ladder is a spectrum-generating mechanism.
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
t0 = time.time()
xs = np.linspace(-1.55, -0.55, 800)
print('=== real-axis crossing density per 0.05 bin, NC=400 ===')
for depth in [3, 4]:
    vals = np.array([np.real(det_at(x, 400, depth)) for x in xs])
    sgn = np.sign(vals)
    np.save(f'FRONTIER-SEATS.d{depth}.npy', np.vstack([xs, vals]))
    print(f'--- depth={depth} [{time.time()-t0:.0f}s] ---')
    for a in np.arange(-1.55, -0.55, 0.05):
        m = (xs >= a) & (xs < a + 0.05)
        si = sgn[m]; vi = vals[m]
        n = int(np.sum(si[:-1] * si[1:] < 0)) if len(si) > 1 else 0
        amp = np.log10(np.abs(vi).mean() + 1e-300)
        print(f'  [{a:+.2f},{a+0.05:+.2f}): crossings={n:3d}'
              f'  mean log10|det|={amp:6.2f}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
