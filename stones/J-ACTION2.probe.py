# J-ACTION2 — M(s*) ≈ M(s): the pairing is near-identity on M.
# The chirality lives in the deviation D = M_mir − M_c (grows with |σ−1/4|,
# matching the kiss-depth growth). Decompose: is D the ANTISYMMETRIC part?
# i.e. pairing = "flip the J-part": M_mir ≈ M_cᵀ ?  Test conjugated
# candidates too (the pairing s ↦ 1/2−s̄ is conjugate-linear).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Mmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])

J = np.array([[0., -1.], [1., 0.]])
def cands(M):
    Mc = np.conj(M); T = M.T
    return {'M': M, 'Mᵀ': T, 'M̄': Mc, 'M̄ᵀ': Mc.T, 'J·M̄': J@Mc,
            'M̄·J': Mc@J, '−JM̄J': -J@Mc@J, 'J·M̄ᵀ': J@Mc.T, 'M̄ᵀ·Jᵀ': Mc.T@J.T}

CR = [(16.5,0.2419),(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),
      (53.5,0.3578),(57.0,0.4343),(59.5,0.2914)]

print(f'{"t":>5} {"σc":>7} | residual |M_m−f(M_c)|/|M_m| for all candidates')
for tk, sc in CR:
    sm = 0.5 - sc
    Mc = Mmat(sc + 1j*tk); Mm = Mmat(sm + 1j*tk)
    res = sorted(((np.linalg.norm(Mm-f)/np.linalg.norm(Mm), k)
                  for k, f in cands(Mc).items()))
    print(f'{tk:5.1f} {sc:7.4f} | ' + '  '.join(f'{k}={v:.4f}' for v,k in res))
    # deviation structure
    D = Mm - Mc
    S = (D + D.T)/2; A = (D - D.T)/2
    print(f'         |D|={np.linalg.norm(D):.4f}  sym={np.linalg.norm(S)/np.linalg.norm(D):.3f}'
          f'  antisym={np.linalg.norm(A)/np.linalg.norm(D):.3f}'
          f'  D ≈ {np.linalg.norm(A):.4f}·(J-scaled? {np.linalg.norm(A - (A[0,1]-A[1,0])/2*J):.5f} resid)',
          flush=True)
print('done')
