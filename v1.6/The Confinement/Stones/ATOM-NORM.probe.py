# ATOM-NORM — the continuum transfer's norm bound, measured
#
# The transfer needs ||L - L_N|| -> 0 in a topology that carries
# zeros. In the truncation family: L - L_N = sum_{n>N} DL_n, and
# the SAME summation as BOUND-ATOM at operator level:
#     ||DL_n||_op <= A_k n^{-(2sigma+2)}  =>  ||L - L_N|| <= C N^{-(2s+1)}
# Boundary columns don't depend on NC — DL_n is the atom matrix
# w_n . R_n alone, so all 1400 atoms cost one 61x61 op each.
#
# Measures per seat s = z_inf:
#   E_n = ||DL_n||_op . n^{5/2}         (norm-increment bound)
#   ||sum_{n>N} DL_n|| vs sum||DL_n||   (weave survives in norm?)
#   ||Lmat(s) - L_at(s,1600)||          (cross-model faithfulness:
#                                        exact mp.zeta + 4000-orbit
#                                        vs EM-tail model)
#   eig-nearest-1 of Lmat vs L_at       (spectral agreement)
import numpy as np, mpmath as mp, time
mp.mp.dps = 30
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

def L_at(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    return B + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0)

def atom_L(s, n):
    """Delta L_n = atom n's operator contribution (boundary cols
    are NC-independent)."""
    wn = (nodes + n) ** (-2.0 * s)
    return wn[:, None] * R_max[:, n - 1, :]

SEATS = np.array([14.134725, 30.424876, 43.327073, 49.773832]) / 2.0
KNAME = [0, 3, 7, 9]
LO, HI = 200, 1600

print('=== ATOM-NORM: ||dL_n||_op and the norm-tail ===')
for k, tk in zip(KNAME, SEATS):
    s = newton(0.25 + 1j * tk, 1600)
    E = np.array([np.linalg.norm(atom_L(s, n), 2) * n ** 2.5
                  for n in range(LO, HI + 1)])
    nn_ = np.arange(LO, HI + 1, dtype=float)
    m = nn_ > (LO + HI) / 2
    A_ = np.vstack([np.ones(m.sum()), 1.0 / nn_[m]]).T
    a_fit, c_fit = np.linalg.lstsq(A_, E[m], rcond=None)[0]
    # norm-tail: ||sum_{n>N} DL_n|| at a few N (triangle vs actual)
    tails = []
    for N in [400, 800, 1200]:
        acc = np.zeros((nn, nn), dtype=complex)
        for n in range(N + 1, HI + 1):
            acc += atom_L(s, n)
        tails.append(np.linalg.norm(acc, 2) * N ** 1.5)
    print(f'\nseat {k} (t={tk:.3f}):')
    print(f'  E_n = ||dL_n||.n^2.5 :  sup={E.max():.4f} '
          f'@n={LO + int(np.argmax(E))}  E(HI)={E[-1]:.4f}  '
          f'fit={a_fit:.4f}(1{c_fit:+.1f}/n)')
    print(f'  frac decreasing={np.mean(np.diff(E) < 0):.3f}  '
          f'||sum dL_n>N||.N^1.5 at N=400/800/1200: '
          f'{tails[0]:.4f} {tails[1]:.4f} {tails[2]:.4f}')
    # cross-model
    LM = Lmat(s)
    LA = L_at(s, 1600)
    d = np.linalg.norm(LM - LA, 2)
    w1 = np.linalg.eigvals(LM); w2 = np.linalg.eigvals(LA)
    j1 = np.argmin(np.abs(w1 - 1)); j2 = np.argmin(np.abs(w2 - 1))
    print(f'  ||Lmat - L_at(1600)|| = {d:.3e}   '
          f'rel={d / np.linalg.norm(LM, 2):.3e}')
    print(f'  eig~1: Lmat {w1[j1]:.9e}   L_at {w2[j2]:.9e}   '
          f'diff {abs(w1[j1]-w2[j2]):.3e}')
print(f'[{time.time()-t0:.0f}s]')
