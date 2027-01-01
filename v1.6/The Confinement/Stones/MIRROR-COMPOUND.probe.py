# MIRROR-COMPOUND — is the mirror compound Q_N tail-sized?
#
# MIRROR-DEFECT found D_N/|g'| = 2|Re z - 1/4| exactly — the S33
# kiss mu_c-1 = Q/(lc-1) ~ -2Q realized. The Re-anchoring reduces
# to |Q_N| <= const N^{-3/2}. Here Q is computed DIRECTLY from the
# pairing block at the mirror point:
#   M(s) = [[M11, -1/(2s)], [1, 1+1/s]],   M11 = g_N(s) + 1/2
#   Q = det M - tr M + 1 = (mu-1)(l-1)     (eigen_vieta)
# At the seat z: eigenvalues are {1, 1/2+1/s} exactly (g=0 => M11=1/2).
# At pair(z): the landing root mu_c deviates by the kiss.
#
# Measure:  |Q_N| . N^{3/2}   (compound tail-scale?)
#           mu_c-1 vs Q/(lc-1) (kiss realized?)
#           |Q| vs delta.|g'|    (does compound = drift.slope?)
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

def block_eigs(s, NC):
    g = g_at(np.array([s]), NC)[0]
    M11 = g + 0.5
    M = np.array([[M11, -1 / (2 * s)], [1.0 + 0j, 1 + 1 / s]])
    w = np.linalg.eigvals(M)
    mu = w[np.argmin(np.abs(w - 1))]        # landing root (near 1)
    lc = w[np.argmax(np.abs(w - 1))]        # companion
    Q = np.linalg.det(M) - np.trace(M) + 1  # = (mu-1)(lc-1) vieta
    return g, mu, lc, Q

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
LAD = np.arange(400, 1601, 200)

print('=== MIRROR-COMPOUND: Q at pair(z_N), the kiss, the drift ===')
for k, tk in zip(KNAME, SEATS):
    s = 0.25 + 1j * tk
    print(f'\nseat {k} (t={tk:.3f}):')
    print('    N     |Q|      Q.N^1.5  |mu_c-1|   mu_c-1/Q/(lc-1)  '
          'delta.g\'/Q   lc-1')
    for N in LAD:
        s = newton(s, int(N))
        zs = 0.5 - np.conj(s)
        g, mu, lc, Q = block_eigs(zs, int(N))
        kiss = (mu - 1) / Q * (lc - 1)   # should be ~1 (exact identity)
        delta = s.real - 0.25
        gp = abs((g_at(np.array([s + 1e-4]), int(N))[0]
                  - g_at(np.array([s - 1e-4]), int(N))[0]) / 2e-4)
        print(f'  {N:5d}  {abs(Q):9.3e}  {abs(Q) * N ** 1.5:9.4f}  '
              f'{abs(mu - 1):9.3e}  {abs(mu - 1) / abs(Q / (lc - 1)):7.4f}'
              f'    {abs(delta * gp) / abs(Q):7.4f}   {lc - 1:+.3f}')
print(f'[{time.time()-t0:.0f}s]')
