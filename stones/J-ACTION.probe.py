# J-ACTION — does the pairing act AS the door on the channel pair?
# For each crossing (t, σc): compute M_c = M(σc+it), M_m = M(0.5−σc+it).
# Test candidate J-compositions: J·M, M·J, JMJ⁻¹=−JMJ, J Mᵀ Jᵀ, J Mᵀ, MᵀJᵀ.
# Residual |M_m − f(M_c)|/|M_m| — the smallest names the action.
# Also eigenvector test: does the mirror eigenvector ≈ J·(crossing eigvec)?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
print('precomputing orbit kernels...', flush=True)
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
    T = M.T
    return {'J·M': J@M, 'M·J': M@J, '−JMJ': -J@M@J, 'JMᵀJᵀ': J@T@J.T,
            'J·Mᵀ': J@T, 'Mᵀ·Jᵀ': T@J.T, 'Mᵀ': T, 'M': M}

CR = [(24.0,0.2483),(26.5,0.2491),(20.5,0.2563),(16.5,0.2419),      # near-axis (self-mirrored)
      (29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914)]                                 # far (crossing↔kiss)

print(f'{"t":>5} {"σc":>7} {"σm":>7} | best candidate residuals |M_m−f(M_c)|/|M_m|')
t0 = time.time()
for tk, sc in CR:
    sm = 0.5 - sc
    Mc = Mmat(sc + 1j*tk); Mm = Mmat(sm + 1j*tk)
    res = sorted(((np.linalg.norm(Mm-f)/np.linalg.norm(Mm), k)
                  for k, f in cands(Mc).items()))
    evc, vc = np.linalg.eig(Mc); evm, vm = np.linalg.eig(Mm)
    # eigenvector of M_c nearest real eigenvalue; compare J·v to M_m's
    ic = np.argmin(np.abs(evc.imag)); vc1 = vc[:, ic]/vc[0, ic]
    Jv = J @ vc1
    # normalize M_m eigvecs, compare angles to Jv
    angs = [abs(np.vdot(Jv/np.linalg.norm(Jv), vm[:,k]/np.linalg.norm(vm[:,k])))
            for k in range(2)]
    jalign = max(angs)
    best = res[0]
    print(f'{tk:5.1f} {sc:7.4f} {sm:7.4f} | {best[1]:>7} {best[0]:8.5f}'
          f'   2nd {res[1][1]} {res[1][0]:8.5f}   J·v align {jalign:.4f}',
          flush=True)
print(f'done [{time.time()-t0:.0f}s]')
