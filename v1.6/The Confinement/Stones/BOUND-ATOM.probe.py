# BOUND-ATOM — the rate theorem's step 1: certify the increment bound
#
# ATOM-INCREMENT proved per-atom EXACTNESS (<1%); a bound theorem
# needs the INEQUALITY form:
#     |uT DL_n v| <= B_k * n^(-5/2)      (sigma = 1/4)
#     |dlam_n|    <= rho_n * |uT DL_n v|, rho_n -> 1 (2nd-order corr)
# If the running constant E(n) = |uT DL_n v| * n^(5/2) is EVENTUALLY
# MONOTONE DECREASING, then sup_{n>=N} E(n) = E(N) — a certified bound
# from ONE evaluation. Then:
#     |dlam(N)| <= rho_max * B * zeta(5/2, N) <= (2/3)*rho_max*B*N^(-3/2)
# and |ds| = |dlam|/|lam'| gives the seat bound with C_k computed.
#
# Per seat, over ALL atoms n = 200..1600 (dense — this is a census of
# the whole tail, not a sample):
#   E(n)     running bound constant  -> sup, argmax, monotone check
#   rho(n)   |dlam|/|uT.DL.v|        -> sup, decay rate (fit rho-1 ~ K/n)
#   lam'     eigenvalue slope at seat (for the ds conversion)
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1602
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
    u = UT[:, jT]; v = V[:, j]
    u = u / (u @ v)
    return wv[j], v, u

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
LO, HI = 200, 1600

print('=== BOUND-ATOM: E(n)=|uTDLv|.n^5/2 and rho(n)=|dlam|/|uTDLv| ===')
for k, tk in zip(KNAME, SEATS):
    s = newton(0.25 + 1j * tk, 1600)
    # eigenvalue slope at the seat (finite diff, as in LAMBDA-JACOBIAN)
    h = 1e-4
    lp = pair1(L_at(s + h, 1600))[0]
    lm = pair1(L_at(s - h, 1600))[0]
    lprime = (lp - lm) / (2 * h)

    E = np.zeros(HI - LO + 1)
    RHO = np.zeros(HI - LO)
    lam_n, v, u = pair1(L_at(s, LO))
    for i, n in enumerate(range(LO, HI + 1)):
        wn = (nodes + n) ** (-2.0 * s)
        DLv = wn * (R_max[:, n - 1, :] @ v)
        ex = u @ DLv
        E[i] = abs(ex) * n ** 2.5
        if n < HI:
            lam_n1, v1, u1 = pair1(L_at(s, n + 1))
            RHO[i] = abs(lam_n1 - lam_n) / abs(ex)
            lam_n, v, u = lam_n1, v1, u1

    # monotonicity in the tail: fraction of steps decreasing
    dec = np.mean(np.diff(E) < 0)
    # last-monotone threshold: largest n where E still increases
    ups = np.where(np.diff(E) > 0)[0]
    last_up = LO + ups[-1] if len(ups) else -1
    # running sup from the right (bound constant if monotone)
    runsup = np.maximum.accumulate(E[::-1])[::-1]
    # fit E(n) -> |a| :  E ~ |a| (1 + c/n)  over top half
    nn_ = np.arange(LO, HI + 1, dtype=float)
    m = nn_ > (LO + HI) / 2
    A = np.vstack([np.ones(m.sum()), 1.0 / nn_[m]]).T
    a_fit, c_fit = np.linalg.lstsq(A, E[m], rcond=None)[0]
    # rho - 1 ~ K/n
    nnr = np.arange(LO, HI, dtype=float)
    mr = nnr > (LO + HI) / 2
    Ar = np.vstack([np.ones(mr.sum()), 1.0 / nnr[mr]]).T
    r0, K_fit = np.linalg.lstsq(Ar, RHO[mr], rcond=None)[0]
    # certified candidate constants
    B_cert = runsup[0]                    # sup over whole window
    B_tail = runsup[-(HI - LO) // 4]      # sup over last quarter
    rho_cert = RHO.max()
    C_bound = rho_cert * B_cert * (2.0 / 3.0) / abs(lprime)
    print(f'\nseat {k} (t={tk:.3f}):  |lam\'|={abs(lprime):.4f}  '
          f'arg(lam\')={np.angle(lprime):.3f}')
    print(f'  E(n): sup={B_cert:.4f} @n={LO+int(np.argmax(E))}  '
          f'E(HI)={E[-1]:.4f}  |a|fit={a_fit:.4f} c={c_fit:.1f}')
    print(f'       frac decreasing={dec:.3f}  last increase @n={last_up}  '
          f'sup(last quarter)={B_tail:.4f}')
    print(f'  rho: max={rho_cert:.4f} @n={LO+int(np.argmax(RHO))}  '
          f'rho(HI-1)={RHO[-1]:.4f}  fit rho-1={r0-1:+.2e} + {K_fit:.1f}/n')
    print(f'  => |dlam| <= {rho_cert*B_cert:.4f} * zeta(5/2,N)'
          f'   |ds| <= {C_bound:.4f} * N^(-3/2)   (C/t = '
          f'{C_bound/(2*tk):.4f})')
print(f'[{time.time()-t0:.0f}s]')
