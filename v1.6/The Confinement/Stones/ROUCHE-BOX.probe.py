# ROUCHE-BOX — the Q-bound's proof-shape, measured
#
# Q = g_N(pair z_N)/z_N* — the determinant at the mirror point.
# No crease-conjugation exists (weights rescale by x^{4u}, real).
# The non-circular bound route: Rouché on circles |s - s_c| = r
# around the crease point s_c = 1/4 + i*Im(z_N). If the linear
# model L(s) = g_N(s_c) + g'_N(s_c)(s - s_c) dominates the remainder
# R(s) = g_N(s) - L(s) on the circle, z_N lies inside:
#     |z_N - s_c| <= r   =>   |Re z_N - 1/4| <= r
# Critical kappa: smallest r = kappa*N^{-3/2} with margin > 0.
# If kappa stays bounded across seats/rungs, the rate bound
# |Q_N| <= c*N^{-3/2} is Rouché-certifiable uniformly.
import numpy as np, mpmath as mp, time
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1602
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
ZA = (nodes + 1.0)[:, None] + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = (nodes + 1.0) + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=30):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

def gp(s, NC, h=1e-4):
    return (g_at(np.array([s + h]), NC)[0]
            - g_at(np.array([s - h]), NC)[0]) / (2 * h)

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
RUNGS = [400, 800, 1200, 1600]
NTH = 32
TH = np.linspace(0, 2 * np.pi, NTH, endpoint=False)
KAP = [1, 2, 4, 8, 16, 32, 64]

print('=== ROUCHE-BOX: critical kappa for |s - s_c| = kappa*N^-1.5 ===')
print('margin = min|L| - max|g - L| on the circle;  >0 certifies\n')
prev = {}
for k, tk in zip(KNAME, SEATS):
    s = 0.25 + 1j * tk
    row = []
    for N in RUNGS:
        s = newton(s, N)
        sc = 0.25 + 1j * s.imag          # crease point, same t
        gc = g_at(np.array([sc]), N)[0]
        gpc = gp(sc, N)
        kappa_crit = None
        for kap in KAP:
            r = kap * N ** -1.5
            pts = sc + r * np.exp(1j * TH)
            gv = g_at(pts, N)
            L = gc + gpc * (pts - sc)
            margin = np.abs(L).min() - np.abs(gv - L).max()
            if margin > 0:
                kappa_crit = kap
                break
        row.append((s, kappa_crit))
        drift = s.real - 0.25
        print(f'seat {k} N={N}: drift={drift:.3e} '
              f'|drift|*N^1.5={abs(drift)*N**1.5:.3f} '
              f'kappa*={kappa_crit}  |g\'|={abs(gpc):.3f} '
              f'|g(sc)|={abs(gc):.3e}')
    print()
print(f'[{time.time()-t0:.0f}s]')
