# EIGEN-MASS — does the eve clause's last measured factor decompose
# through the QED's object-internal scalar?
#
# TAIL-ARITHMETIC (proven, discretized object):
#   δλ_n = a·n^{−2s−2} + O(n^{−2σ−3}),   a = (P″(0)/2)·Σ_i u_i
# Summed:  δλ_N ≈ a·ζ(2s+2,N) ≈ a·N^{−2s−1}/(2s+1)
#          = a·N^{−3/2}·e^{−i·2t·ln N}/(1.5+2it)   at σ=1/4
# NUMERATOR-DERIVED computed  NUM_k(N) = g_N(z_k(∞)) ~ C_k·N^{−3/2}
# Prediction:  C_k ≈ |a_k|/|1.5+2it_k|   (complex-quotient check too)
# The decomposition  a_k = (P″(0)/2)·(Σ_i u_i):  boundary curvature
# times left-eigenvector mass — is either factor structured in k?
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
# C_k computed in NUMERATOR-DERIVED (this ladder): copied for comparison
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

print('=== EIGEN-MASS: a_k = (P"(0)/2) * sum_i u_i  vs  computed C_k ===')
hdr = (f'{"k":>3} {"t_k":>7} | {"1-lam":>8} | {"|sum u|":>8} {"|P2/2|":>7} '
       f'{"|a|":>8} {"|a/den|":>8} {"Ck":>7} | {"arg a":>7} {"arg den":>7} {"sum":>7}')
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    L = L_at(zinf, 1600)
    wv, V = np.linalg.eig(L)
    j = int(np.argmin(np.abs(wv - 1.0)))
    lam = wv[j]; v = V[:, j]
    wT, UT = np.linalg.eig(L.T)
    jT = int(np.argmin(np.abs(wT - 1.0)))
    u = UT[:, jT]
    u = u / (u @ v)                     # u^T v = 1 (literal transpose)
    P2 = (D2 @ v)[0]                    # P''(0)
    sm = u.sum()                        # Σ_i u_i
    a = (P2 / 2.0) * sm
    den = 1.5 + 2j * tk
    print(f'{k:3d} {tk:7.3f} | {abs(lam-1):8.2e} | {abs(sm):8.4f} '
          f'{abs(P2/2):7.4f} {abs(a):8.4f} {abs(a/den):8.4f} {Ck_meas[k]:7.4f} | '
          f'{np.angle(a):7.3f} {np.angle(den):7.3f} {np.angle(a/den):7.3f}')
print(f'\n[{time.time()-t0:.0f}s] |a/den| vs Ck: agreement = a_k IS the numerator;')
print('|sum u| or |P2/2| tracking Ck''s bumps = the mass/curvature face earns keep.')
