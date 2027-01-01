# AMPLITUDE-LAW — the bounded-growth question for the element.
# Model: zero shift under the NC-tail perturbation is
#   dz_k(N) ~ - delta g_N(z_inf) / g'(z_inf)
# so the spiral amplitude should be
#   A_k  ~  |tail_N(z_inf)| / |g'_k|
# Measure per seat: A_k (spiral fit), |g'_k| at z_inf, and test
#   A_k * |g'_k|  vs t_k   (the tail's own height-law)
#   A_k           vs 1/|g'| (the stiffness route)
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1600
ns_all = np.arange(1, NMAX + 1)
NZ = 256
MZ = np.arange(NZ)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + NZ
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = (nodes[:, None] + ns_all[None, :])
EYE = np.eye(nn)
print(f'R built [{time.time() - t0:.0f}s]', flush=True)

RHOS = np.array([14.134725, 21.022040, 25.010858, 30.424876, 32.935062,
                 37.586178, 40.918719, 43.327073, 48.005150, 49.773832,
                 52.970321, 56.446248, 59.347040, 60.831779, 65.112544,
                 67.079811])
SEATS = RHOS / 2.0

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=40):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

# 20-rung ladder (Nyquist safe for 2t <= 50)
NCL = np.unique(np.round(np.exp(np.linspace(np.log(250), np.log(1600), 20))).astype(int))
print('rungs:', len(NCL), flush=True)

rows = []
print(f'\n{"seat":>4} {"t_k":>7} {"alpha":>6} {"A_k":>9} {"|gp|":>9} '
      f'{"A*|gp|":>9} {"(A|gp|)/t":>9}')
for k, tk in enumerate(SEATS):
    z0 = 0.25 + 1j * tk
    zinf = newton(z0, NMAX)
    gp = abs((g_at(np.array([zinf + 1e-3]), NMAX)[0]
              - g_at(np.array([zinf - 1e-3]), NMAX)[0]) / 2e-3)
    zprev = z0
    zs = []
    for c in NCL[:-1]:
        zprev = newton(zprev, c, it=20)
        zs.append(zprev)
    zs = np.array(zs); Ns = NCL[:-1].astype(float)
    dz = zs - zinf; mdz = np.abs(dz)
    ok = mdz > mdz.max() * 1e-3
    lN = np.log(Ns[ok])
    a_fit, lnA = np.polyfit(lN, np.log(mdz[ok]), 1)
    A = np.exp(lnA)
    rows.append((k, tk, a_fit, A, gp))
    print(f'{k:4d} {tk:7.3f} {a_fit:6.2f} {A:9.2e} {gp:9.2e} '
          f'{A * gp:9.2e} {A * gp / tk:9.3f}', flush=True)

rows = np.array([(k, tk, a, A, gp) for k, tk, a, A, gp in rows])
tk_, A_, gp_ = rows[:, 1], rows[:, 3], rows[:, 4]
# log-log fits: A vs t, |g'| vs t, A*|g'| vs t
for name, v in [('A_k', A_), ('|gp_k|', gp_), ('A_k*|gp_k|', A_ * gp_)]:
    b, c = np.polyfit(np.log(tk_), np.log(v), 1)
    print(f'log-log {name:12s} ~ t^{b:.3f}  (const {np.exp(c):.3e})')
print(f'\ndone [{time.time() - t0:.0f}s]')
