# TETRA-SCAN — dedicated hunt for a TRUE double phase-free event:
# both eigenvalues Im→0 simultaneously = max(|Im1|,|Im2|) → 0.
# Scan (σ,t) strip; record minima of the max-|Im| field + where.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def maxIm(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    return max(abs(e.imag) for e in ev), sorted(ev, key=lambda e: abs(e.imag))

# coarse scan
best = []
t0 = time.time()
for tk in np.arange(3.0, 65.5, 0.5):
    row = []
    for sg in np.arange(0.05, 0.46, 0.025):
        m, ev = maxIm(sg + 1j*tk)
        row.append((m, sg, ev))
    row.sort()
    best.append((row[0][0], tk, row[0][1], row[0][2]))   # row min
    print(f't={tk:5.1f}: min-max|Im|={row[0][0]:.5f} at σ={row[0][1]:.3f}  '
          f'λ={row[0][2][0]:+.4f},{row[0][2][1]:+.4f}', flush=True)
best.sort()
print('\n=== 12 deepest double-approach cells ===')
for m, tk, sg, ev in best[:12]:
    print(f'max|Im|={m:.5f}  t={tk:5.1f}  σ={sg:.3f}   λ={ev[0]:+.4f}, {ev[1]:+.4f}')
print(f'\nscan {time.time()-t0:.0f}s — global floor: {best[0][0]:.5f}')
