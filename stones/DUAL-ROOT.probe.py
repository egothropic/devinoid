# DUAL-ROOT — user's conjecture: the kiss depth is a DUAL-ROOT COMPOUND
# quantity, not a simple (d,t) law. Candidates:
#   (a) dip ≈ |Im λ_companion(σ_c)| — the partner inherits the
#       companion root's phase at the crossing point
#   (b) dip ≈ |Im(λ_c·λ_m)| compound of both roots
#   (c) dip ≈ √|disc M(σ_m)|/2 — kiss = near-degeneracy of the pair
#   (d) dip ≈ |λ_m − λ_c| root displacement under the mirror
# For each far crossing: eigenvalues at s_c (λ_B real, λ_A companion)
# and at s_m (μ dips). Compare all candidates.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eigs(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm), Mm

CR = [(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914)]
print(f'{"t":>5} {"dip":>10} {"Imλcmp":>10} {"½Imλcmp":>10} {"√|Δ|/2":>10} '
      f'{"|μ−λc|":>10} {"|Im(λcλm)|":>11} {"best ratio":>10}')
for tk, sc in CR:
    sm = 0.5 - sc
    e_c, Mc = eigs(sc + 1j*tk)
    lam = e_c[np.argmin([abs(e.imag) for e in e_c])]          # crossing root (≈real)
    cmp_ = e_c[np.argmax([abs(e.imag) for e in e_c])]         # companion root
    # mirror: refine dip on a window
    grid = np.linspace(sm-0.02, sm+0.02, 81)
    best = (9e9, None, None)
    prev = None
    for sg in grid:
        e_m, Mm = eigs(sg + 1j*tk)
        for e in e_m:
            if abs(e.imag) < best[0]:
                best = (abs(e.imag), e, Mm)
    dip, mu, Mm = best
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    disc = tr*tr - 4*det
    cands = {'Imλcmp': abs(cmp_.imag), '½Imλcmp': abs(cmp_.imag)/2,
             '√|Δ|/2': float(np.sqrt(abs(disc)))/2, '|μ−λc|': abs(mu-lam),
             '|Im(λc·μ)|': abs((lam*mu).imag), '½|λ1−λ2|m': abs(eigs(sm+1j*tk)[0][0]-eigs(sm+1j*tk)[0][1])/2}
    ratios = {k: v/dip for k,v in cands.items()}
    bk = min(ratios, key=lambda k: abs(np.log(ratios[k])))
    print(f'{tk:5.1f} {dip:10.7f} {abs(cmp_.imag):10.7f} {abs(cmp_.imag)/2:10.7f} '
          f'{float(np.sqrt(abs(disc)))/2:10.7f} {abs(mu-lam):10.7f} {abs((lam*mu).imag):11.7f} '
          f'{bk}={ratios[bk]:.3f}', flush=True)
    print(f'      λc={lam:.5f}  λcmp={cmp_:.5f}  μ={mu:.5f}  ratios: ' +
          '  '.join(f'{k}={v:.3f}' for k,v in ratios.items()), flush=True)
print('done')
