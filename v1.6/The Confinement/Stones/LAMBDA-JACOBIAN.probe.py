# LAMBDA-JACOBIAN — the dλ/dg factor closing the numerator
#
# EIGEN-MASS: the QED's a_k overshoots C_k by 2.5-18x. Prediction:
#   C_k = |a_k|·|g'_k| / (|λ'_k|·|1.5+2it|)   since NUM = δλ·g'/λ'
# If λ−1 = c_k·g locally (seat is a simple det-zero), c_k = λ'/g' is a
# per-seat scalar and C_k = |a_k/c_k|/|den| — full derivation.
# Check 1: does |a·g'/(λ'·den)| reproduce computed C_k?
# Check 2: is c_k = λ'/g' structured (smooth in k? bump-mirroring?)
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
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
D2 = D @ D
SEATS = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                  32.935062, 37.586178, 40.918719, 43.327073,
                  48.005150, 49.773832]) / 2.0
Ck_meas = np.array([1.3244, 2.4326, 1.7394, 1.4294, 1.1475,
                    4.3764, 12.4942, 8.9125, 13.7397, 8.7882])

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

def eig1(s, NC):
    wv, V = np.linalg.eig(L_at(s, NC))
    j = int(np.argmin(np.abs(wv - 1.0)))
    wT, UT = np.linalg.eig(L_at(s, NC).T)
    jT = int(np.argmin(np.abs(wT - 1.0)))
    return wv[j], V[:, j], UT[:, jT]

print('=== LAMBDA-JACOBIAN: C_k = |a.g''/(lam''.den)| vs measured ===')
hdr = (f'{"k":>3} {"t_k":>7} | {"|lam''|":>8} {"|g''|":>8} {"|c|":>6} | '
       f'{"|a|":>8} {"Cpred":>7} {"Ck":>7} {"ratio":>6} | {"arg c":>7}')
print(hdr); print('-' * len(hdr))
hs = 1e-3
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    lam, v, u = eig1(zinf, 1600)
    u = u / (u @ v)
    P2 = (D2 @ v)[0]
    a = (P2 / 2.0) * u.sum()
    # slopes at the seat
    lp = eig1(zinf + hs, 1600)[0]; lm = eig1(zinf - hs, 1600)[0]
    lam_p = (lp - lm) / (2 * hs)
    gp = g_at(np.array([zinf + hs, zinf - hs]), 1600)
    g_p = (gp[0] - gp[1]) / (2 * hs)
    c = lam_p / g_p
    den = 1.5 + 2j * tk
    Cpred = abs(a * g_p / (lam_p * den))
    print(f'{k:3d} {tk:7.3f} | {abs(lam_p):8.3f} {abs(g_p):8.3f} '
          f'{abs(c):6.2f} | {abs(a):8.3f} {Cpred:7.3f} {Ck_meas[k]:7.3f} '
          f'{Cpred/Ck_meas[k]:6.3f} | {np.angle(c):7.3f}')
print(f'\n[{time.time()-t0:.0f}s] ratio ~ 1.000 across k = numerator fully derived;')
print('|c| trend reads how the lambda-face and g-face shear against each other.')
