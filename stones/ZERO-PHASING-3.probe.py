# ZERO-PHASING-3 — the decisive cheap datum: |det|(theta) on a fine arc.
# If the vortex crowd is real, |det| dips to ~0 at multiple angles.
# Also: |det| along the REAL axis (1-D zeros are unambiguous sign-crossings).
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
s0 = -0.5; NC = 400

print('=== |det|(theta) on r=0.01, 0..90 deg, 0.25-deg steps ===')
ths = np.linspace(0, np.pi/2, 361)
vals = np.array([det_at(s0 + 0.01*np.exp(1j*th), NC) for th in ths])
lg = np.log10(np.abs(vals) + 1e-300)
print('log10|det| profile minima (< -0.5 below neighbors):')
for j in range(1, 360):
    if lg[j] < lg[j-1]-0.5 and lg[j] < lg[j+1]-0.5:
        print(f'  th={np.degrees(ths[j]):6.2f}deg  log10|det|={lg[j]:.2f}'
              f'  |det|={abs(vals[j]):.3e}')
print('range: min', f'{lg.min():.2f}', 'max', f'{lg.max():.2f}')

print('=== |det| on real axis x in (-0.56,-0.44), 600 pts ===')
xs = np.linspace(-0.56, -0.44, 600)
re = np.array([det_at(x, NC) for x in xs])
sgn = np.sign(np.real(re))
cross = [i for i in range(599) if sgn[i]*sgn[i+1] < 0]
print('real-axis sign crossings:', [f'{xs[i]:.4f}' for i in cross])
print(f'done [{time.time()-t0:.0f}s]')
