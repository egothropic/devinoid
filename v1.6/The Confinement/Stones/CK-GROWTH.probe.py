# CK-GROWTH — the C_k growth law in t_k (the forall's real price)
#
# The per-seat clause discharges individually for ANY C_k (the tail
# converges unconditionally). What the forall needs is a polynomial
# bound on the family: C_k ~ t^beta — beta finite = uniform machinery
# exists; super-polynomial = clauses still true but family-level.
# Extends seats to k=10..19 (t ~ 27..40): compute C_k directly
# (NUM tail fit, NUMERATOR-DERIVED method) + the decomposition
# |a|.|g'|/(|lam'|.|den|) to see WHICH factor drives the growth.
import numpy as np, time
import mpmath as mp
mp.mp.dps = 40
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
SEATS = np.array([float(mp.zetazero(j).imag) for j in range(11, 21)]) / 2.0
NCS = np.array([300, 400, 500, 700, 900, 1100, 1400])

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=80):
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
    u = UT[:, jT]; v = V[:, j]
    return wv[j], v, u / (u @ v)

print('=== CK-GROWTH: C_k(t) law on seats 10-19 (t ~ 27-40) ===')
hdr = (f'{"k":>4} {"t_k":>7} | {"alpha":>6} {"Ck":>8} | {"|a|":>9} '
       f'{"|g''|":>7} {"|lam''|":>7} {"Cpred":>7} {"Ck/t":>6}')
print(hdr); print('-' * len(hdr))
rows = []
for k, tk in enumerate(SEATS, start=10):
    zinf = newton(0.25 + 1j * tk, 1600)
    # NUM tail fit (NUMERATOR-DERIVED method)
    nums = np.abs(g_at(np.array([zinf]), NC=0) if False else
                  [g_at(np.array([zinf]), int(N))[0] for N in NCS])
    lo = np.log(NCS.astype(float))
    al, lc = np.polyfit(lo, np.log(nums), 1)
    Ck = np.exp(lc)
    # decomposition factors
    lam, v, u = pair1(L_at(zinf, 1600))
    a = ((D2 @ v)[0] / 2.0) * u.sum()
    lp = pair1(L_at(zinf + 1e-3, 1600))[0]
    lm = pair1(L_at(zinf - 1e-3, 1600))[0]
    lam_p = (lp - lm) / 2e-3
    gp = g_at(np.array([zinf + 1e-3, zinf - 1e-3]), 1600)
    g_p = (gp[0] - gp[1]) / 2e-3
    Cpred = abs(a * g_p / (lam_p * (1.5 + 2j * tk)))
    rows.append((tk, Ck, abs(a), abs(g_p), abs(lam_p), Cpred))
    print(f'{k:4d} {tk:7.3f} | {-al:6.3f} {Ck:8.3f} | {abs(a):9.1f} '
          f'{abs(g_p):7.3f} {abs(lam_p):7.3f} {Cpred:7.3f} {Ck/tk:6.3f}')
tk_ = np.array([r[0] for r in rows]); Ck_ = np.array([r[1] for r in rows])
b, lq = np.polyfit(np.log(tk_), np.log(Ck_), 1)
print(f'\nC_k ~ t^{b:.2f} * {np.exp(lq):.3f}   — beta finite = '
      'family-uniform machinery exists; super-poly = per-clause only')
print(f'[{time.time()-t0:.0f}s]')
