# B-SPECTRUM-ONE — where does spec(B) sit, and does 1 have a structural miss?
#
# bulk_ne_zero (det(I−B) ≠ 0 in-window) is finite-rank TRUE — the only
# remaining obligation of that kind. To prove it we need the *mechanism*:
#   (a) do the eigenvalues decay (trace-class signature)?
#   (b) does 1 sit outside a hull (Re λ ≤ 0, |arg λ| > θ, etc.)?
#   (c) does the Sylvester dual RW (the discretized kernel) show why?
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

def Rmat(ns_):
    R_all = np.zeros((nn, len(ns_), nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
    return R_all

def Bmat(s, ns_):
    R_all = Rmat(ns_)
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all)

N = 2000
ns_ = np.arange(1, N + 1)

for s in [0.5, 0.25 + 10j, 0.4 + 50j]:
    B = Bmat(s, ns_)
    lam = np.linalg.eigvals(B)
    lam = np.array(sorted(lam, key=lambda e: -abs(e)))
    print(f'\n=== s = {s}  (61 eigenvalues, sorted by |λ|) ===')
    print('  i   Re λ         Im λ          |λ|       |1−λ|')
    for i in range(12):
        print(f'  {i:2d} {lam[i].real:+11.5f} {lam[i].imag:+11.5f} '
              f'{abs(lam[i]):10.5f} {abs(1 - lam[i]):10.5f}')
    print(f'  ... (tail): λ[-3:] |λ| = '
          f'{abs(lam[-3]):.3e}, {abs(lam[-2]):.3e}, {abs(lam[-1]):.3e}')
    # trace-class signature: Schatten sums of the eigenvalues
    s1 = np.sum(np.abs(lam)); s2 = np.sum(np.abs(lam) ** 2)
    print(f'  Σ|λ| = {s1:.4f}   Σ|λ|² = {s2:.6f}   '
          f'|Tr B| = {abs(np.trace(B)):.4f}   Tr B = {np.trace(B):+.4f}')
    # does 1 have a structural miss? nearest approach + argument
    i1 = np.argmin(np.abs(1 - lam))
    print(f'  closest to 1: λ{i1} = {lam[i1]:+.6f}, |1−λ| = {abs(1-lam[i1]):.3e}')
    print(f'  |det(I−B)| = {abs(np.linalg.det(np.eye(nn) - B)):.4f}')
    # Re λ sign structure — are all eigenvalues off the ≥1 ray?
    pos = np.sum(lam.real > 0)
    print(f'  eigenvalues with Re λ > 0: {pos}   '
          f'max Re λ: {lam.real.max():+.5f}')
print('done')
