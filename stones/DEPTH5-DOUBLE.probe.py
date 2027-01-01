# DEPTH5-DOUBLE — resolve pi's double root at s=-2 in det(I6-M6).
# Channels zeta(2s+k) k=0..5: at s=-2 read zeta(-4)=0 (e0 death),
# zeta(-3), zeta(-2)=0 (c2 death), zeta(-1), zeta(0), zeta(1)=POLE (c5).
# Prediction: det(I-M6) ~ d^(deaths - poles) = d^1 — net simple zero.
# Quotient route: det(I-M) = det(I-L)/det(I-B) — no inverse needed
# (cond(I-B) ~ 1e16 makes Res garbage; two LU dets are stable).
# alpha(-2) = 2*(-2)+5 = +1: inside the convergent domain at NC~400.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
c4 = (D @ D @ D @ D)[0, :] / 24.0; c5 = (D @ D @ D @ D @ D)[0, :] / 120.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def factors(s, NC=400):
    ns_ = np.arange(1, NC)
    Bm = np.zeros((nn, nn), dtype=complex)
    Lz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :] \
            - (y**4)[:, None] * c4[None, :] - (y**5)[:, None] * c5[None, :]
        Bm[i] = w @ R
        Lz[i] = Bm[i].copy()
        for k, jet in enumerate([e0, d0, c2, c3, c4, c5]):
            Lz[i] += complex(mp.zeta(2*s+k, zi+1)) * jet
    dB = np.linalg.det(np.eye(nn) - Bm)
    dL = np.linalg.det(np.eye(nn) - Lz)
    return dB, dL, dL / dB

t0 = time.time()
print(f'{"sigma":>7} {"log|dL|":>9} {"log|dB|":>9} {"log|dM|":>9}')
res = {}
for s in np.arange(-2.30, -1.69, 0.02):
    s = float(s)
    if abs(s + 2) < 0.005: continue
    try:
        dB, dL, dM = factors(s)
    except Exception as ex:
        print(f'{s:+.3f}  {ex}'); continue
    res[s] = (abs(dL), abs(dB), abs(dM))
    print(f'{s:+.3f} {np.log10(abs(dL)):9.3f} {np.log10(abs(dB)):9.3f} '
          f'{np.log10(abs(dM)):9.3f}', flush=True)

# order-of-zero fits: log|dM| ~ m*log|s+2| near the rung
print('\norder-of-vanishing fits (points within each d-window):')
for lo, hi in [(0.02, 0.08), (0.08, 0.16), (0.16, 0.30)]:
    pts = [(s, v) for s, v in res.items() if lo < abs(s + 2) < hi]
    if len(pts) >= 3:
        dd = np.log([abs(p[0] + 2) for p in pts])
        for i, tag in enumerate(['dL', 'dB', 'dM']):
            yy = np.log([p[1][i] for p in pts])
            m = np.polyfit(dd, yy, 1)[0]
            print(f'  d in ({lo},{hi}):  {tag} ~ d^{m:+.3f}')
# NC convergence spot-check at s=-1.98 (alpha=+1.04)
print('\nNC-convergence at s=-1.98 (alpha~1):')
for nc in [100, 200, 400, 800]:
    dB, dL, dM = factors(-1.98, nc)
    print(f'  NC={nc}: log|dL|={np.log10(abs(dL)):.3f} '
          f'log|dM|={np.log10(abs(dM)):.3f}', flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
