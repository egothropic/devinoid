# MIRROR-DEFECT — is the Re-drift the truncation's own symmetry breaking?
#
# `weight_mirror` (proved): each weight entry mirrors EXACTLY,
# W(1/4-u+it) = W(1/4+u+it) * x^{4u}. But g_N = e0T(I-B_N)^{-1}a - 1/2
# involves the resolvent, which does NOT commute the shared rescaling
# — so g_N inherits only an approximate pairing, degraded by the
# truncation. If the defect |g_N(pair z)| at seat points is ~N^{-3/2},
# then the Re-drift IS the symmetry breaking: zeros lie within
# defect/|g'| of their mirrors, and pairing + isolation pin them to
# the line up to exactly the tail scale.
#
# Measure at each warm-started seat z_N on the ladder:
#   D_N      = |g_N(pair(z_N))|            (mirror residual)
#   D_N * N^{3/2}                        (tail-scale check)
#   |g'_N(z_N)|                          (defect-radius conversion)
#   D_N/|g'| vs |Re z_N - 1/4|           (does defect size = drift?)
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

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=12):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
LAD = np.arange(400, 1601, 200)

print('=== MIRROR-DEFECT: g_N(pair(z_N)) residual vs Re-drift ===')
for k, tk in zip(KNAME, SEATS):
    s = 0.25 + 1j * tk
    print(f'\nseat {k} (t={tk:.3f}):')
    print('    N    |g(pair z)|   D.N^1.5    |g\'|     D/|g\'|    '
          '|Re-1/4|  ratio')
    for N in LAD:
        s = newton(s, int(N))
        zs = np.conj(s)                       # conj then mirror:
        zs = 0.5 - zs                         # pair = 1/2 - conj(s)
        D = abs(g_at(np.array([zs]), int(N))[0])
        gp = abs((g_at(np.array([s + 1e-4]), int(N))[0]
                  - g_at(np.array([s - 1e-4]), int(N))[0]) / 2e-4)
        drift = abs(s.real - 0.25)
        ratio = (D / gp) / drift if drift > 1e-12 else np.nan
        print(f'  {N:5d}  {D:10.3e}  {D * N ** 1.5:9.4f}  '
              f'{gp:8.4f}  {D / gp:9.2e}  {drift:8.2e}  {ratio:6.3f}')
print(f'[{time.time()-t0:.0f}s]')
