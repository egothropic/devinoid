# FLUX-FINE — resolve the sub-grid eigenvalue flux near s=-1/2
# fine h (d/40) in one octave shell; count real-lambda sign crossings
# AND births/deaths of real eigenvalues straddling 1.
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
def real_eigs(Mz, tol=1e-7):
    ev = np.linalg.eigvals(Mz)
    return np.sort(ev[np.abs(ev.imag) < tol].real)
NC = 200; t0 = time.time()
def flux(pts):
    tot_cross, tot_birth, prev = 0, 0, None
    for s in pts:
        lam = real_eigs(mz_at(s, NC))
        if prev is not None:
            p, c, used = prev, lam, set()
            for a in p:
                cand = [(abs(b - a), j) for j, b in enumerate(c) if j not in used]
                if cand:
                    bd, j = min(cand)
                    if bd < 0.15:
                        used.add(j)
                        if (a - 1) * (c[j] - 1) < 0: tot_cross += 1
                        continue
                if abs(a - 1) < 0.3: tot_birth += 1  # vanished near 1
            for j, b in enumerate(c):
                if j not in used and all(abs(b - a) >= 0.15 for a in p) and abs(b - 1) < 0.3:
                    tot_birth += 1  # appeared near 1
        prev = lam
    return tot_cross, tot_birth
print('=== fine flux in octave shells near s=-1/2 ===')
for side in (-1, +1):
    for d in [0.04, 0.02, 0.01]:
        pts = -0.5 + side * np.linspace(d / 2, d, 30)
        c, b = flux(pts)
        print(f'side={side:+d} octave d=[{d/2:.4f},{d:.3f}]: {c} matched crossings + {b} births near 1 (sea expects ~18)', flush=True)
print('=== fine flux in flat sea sigma=(-0.8,-0.7) ===')
pts = np.linspace(-0.8, -0.7, 40)
c, b = flux(pts)
print(f'(-0.8,-0.7): {c} matched crossings + {b} births near 1 (sea expects ~200)')
print(f'done [{time.time()-t0:.0f}s]')
