# ZERO-PHASING-4 — is the crowd REAL or float64 cancellation noise?
# Recompute det at cluster points in mpmath (LU, dps=50) vs np.linalg.det.
# If they disagree wildly -> the vortex sea was numerical noise.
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
def mz_np(s, NC):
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
    return np.eye(nn) - Mz
def det_mp(A):
    # partial-pivot LU in mpmath -> det = sign * prod(diag U)
    A = mp.matrix(A.tolist()); n = A.rows
    sgn = 1
    for k in range(n):
        p = max(range(k, n), key=lambda i: abs(A[i, k]))
        if abs(A[p, k]) == 0: return mp.mpc(0)
        if p != k:
            for j in range(n): A[k, j], A[p, j] = A[p, j], A[k, j]
            sgn = -sgn
        for i in range(k+1, n):
            f = A[i, k] / A[k, k]
            for j in range(k+1, n):
                A[i, j] -= f * A[k, j]
    d = mp.mpc(sgn)
    for k in range(n): d *= A[k, k]
    return d
t0 = time.time()
pts = [(-0.51, 0.0), (-0.49, 0.0), (-0.5, 0.01), (-0.4971, 0.002),
       (-0.525, 0.0), (-0.5, 0.03)]
print(f'{"point":>20} {"float64 det":>26} {"mp50 det":>26} {"rel.diff":>10}')
for x, y in pts:
    s = x + 1j*y
    A = mz_np(s, 400)
    d64 = np.linalg.det(A)
    try:
        dmp = det_mp(A)
        rel = abs(d64 - complex(dmp)) / (abs(dmp) + 1e-300)
        print(f'  ({x:+.4f},{y:+.4f}) {d64.real:+.4e}{d64.imag:+.4e}j '
              f'{mp.nstr(mp.re(dmp),6):>12}{mp.nstr(mp.im(dmp),6):>12} '
              f'{rel:9.2e} [{time.time()-t0:.0f}s]', flush=True)
    except Exception as e:
        print(f'  ({x:+.4f},{y:+.4f}) {d64:+.4e}  mp failed: {e}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
