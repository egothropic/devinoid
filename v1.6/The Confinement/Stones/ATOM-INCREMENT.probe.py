# ATOM-INCREMENT — split the residual: perturbation vs asymptotics
#
# LAMBDA-TAIL confirmed shape (alpha ~ 3/2) but left a 30%-scale
# k-shaped constant residual. Three candidates: running-a drift,
# z_inf error, eigenvalue-hop. This probe tests the increment
# PER ATOM at fixed s = z_inf, three ways at sampled n:
#   A) measured   delta = lam_{n+1}(z_inf) - lam_n(z_inf)
#   B) exact 1st-order  u^T DL_n v / (u^T v)   (full matrix product)
#   C) asymptotic       a_n * n^{-(2s+2)}      (QED form)
# A vs B isolates perturbation theory error; B vs C isolates the
# asymptotic expansion (1+z_i/n) drop; A vs C = the whole story.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1600
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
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
D2 = D @ D
SEATS = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                  32.935062, 37.586178, 40.918719, 43.327073,
                  48.005150, 49.773832]) / 2.0
NS = np.array([250, 400, 600, 800, 1000, 1300])

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=60):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

def L_at(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    return B + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0)

def pair1(L):
    wv, V = np.linalg.eig(L)
    j = int(np.argmin(np.abs(wv - 1.0)))
    wT, UT = np.linalg.eig(L.T)
    jT = int(np.argmin(np.abs(wT - 1.0)))
    u = UT[:, jT]
    v = V[:, j]
    u = u / (u @ v)
    return wv[j], v, u

print('=== ATOM-INCREMENT: measured | exact uT.DL.v | a.n^-(2s+2) ===')
print('    ratios: r1=exact/meas (perturbation)  r2=asym/exact (expansion)')
hdr = (f'{"k":>3} {"n":>5} | {"|meas|":>9} {"|exact|":>9} {"|asym|":>9} | '
       f'{"r1mag":>6} {"r2mag":>6} {"r2arg":>6}')
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    s = newton(0.25 + 1j * tk, 1600)
    for n in NS:
        lam_n, v, u = pair1(L_at(s, n))
        lam_n1 = pair1(L_at(s, n + 1))[0]
        meas = lam_n1 - lam_n
        # exact first order: u^T diag(w_n) R_n v  (atom n's own increment)
        wn = (nodes + n) ** (-2.0 * s)
        DLv = wn * (R_max[:, n - 1, :] @ v)
        exact = u @ DLv
        a_n = ((D2 @ v)[0] / 2.0) * u.sum()
        asym = a_n * n ** (-2.0 * s - 2.0)
        r1 = exact / meas; r2 = asym / exact
        print(f'{k:3d} {n:5d} | {abs(meas):9.2e} {abs(exact):9.2e} '
              f'{abs(asym):9.2e} | {abs(r1):6.3f} {abs(r2):6.3f} '
              f'{np.angle(r2):6.3f}')
    print('-' * len(hdr))
print(f'[{time.time()-t0:.0f}s] r1~1 => perturbation fine; r2 = the '
      'expansion''s own correction factor (structure readable).')
