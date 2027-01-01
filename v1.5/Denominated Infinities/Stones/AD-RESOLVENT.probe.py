#!/usr/bin/env python3
# AD-RESOLVENT — the remaining half of the Ad stone: does the FULL
# resolvent's adjoint carry the EP lattice, or is it a boundary-block
# phenomenon only?
#
# Ad(B) = B^{-T} (x) B on nn^2-dim operator space; eigenvalues are the
# ratio lattice b_i/b_j. det(I - Ad(B_s)) = prod_{i,j}(1 - b_i/b_j)
# has nn trivial zeros (i=j). Off-diagonal zeros = eigenvalue
# degeneracies b_i = b_j — the resolvent-side image of the block's
# discriminant-zero. Question: do the 9 EPs sit at resolvent
# degeneracies, or only at BLOCK degeneracies?
import numpy as np, mpmath as mp
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
def evalB(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all)

def admargin(s):
    b = np.linalg.eigvals(evalB(s))
    b = b[np.argsort(-np.abs(b))][:40]  # leading sector (tail is tiny)
    iu = np.triu_indices(len(b), 1)
    diff = np.abs(b[iu[0]] - b[iu[1]])               # degeneracy margin
    ratio = np.abs(b[iu[0]]/b[iu[1]] - 1)            # Ad-unit margin
    near = int(np.sum(ratio < 0.05))
    return diff.min()/max(np.abs(b).max(),1e-12), ratio.min(), near

EP = [(0.45650,7.22126),(0.53574,15.26264),(0.55912,20.50732),
      (0.56727,24.00922),(0.59707,30.51988),(0.61780,44.49227),
      (0.61905,48.02235),(0.61838,56.01912),(0.61157,61.49227)]
EIM = [(0.2674,25.026),(0.3086,41.535),(0.2759,42.475),(0.3022,46.324),
       (0.3205,47.404),(0.2776,49.508),(0.2851,50.749),(0.3024,51.944),
       (0.2798,57.252),(0.2793,59.486),(0.3087,63.85)]
ZEROS = [14.1347,21.0220,25.0109,30.4249,32.9351,37.5862,40.9187,
         43.3271,48.0052,49.7738,52.9703,56.4462,59.3470,60.8318,65.1125]

print("=== full-resolvent adjoint margin: min|b_i-b_j| (rel) / min|b_i/b_j -1| / #{ratios<5%} ===")
print("--- EPs (block degeneracies — does B degenerate too?) ---")
for sg,tg in EP:
    dm, rm, nr = admargin(complex(sg,tg))
    print(f"  EP t={tg:7.3f} sg={sg:.4f}: degen-margin={dm:.4f}  Ad-margin={rm:.4f}  near-1={nr}")
print("--- seats ---")
for z in ZEROS[:8]:
    dm, rm, nr = admargin(complex(0.25, z/2))
    print(f"  seat t={z/2:6.2f}: degen-margin={dm:.4f}  Ad-margin={rm:.4f}  near-1={nr}")
print("--- eigen-Im events ---")
for sg,tg in EIM[:6]:
    dm, rm, nr = admargin(complex(sg,tg))
    print(f"  eIm t={tg:7.3f}: degen-margin={dm:.4f}  Ad-margin={rm:.4f}  near-1={nr}")
print("--- strip field (generic points for contrast) ---")
fld = []
for sg in np.linspace(0.20, 0.70, 11):
    for tg in np.linspace(5, 68, 22):
        dm, rm, nr = admargin(complex(sg,tg))
        fld.append((dm, rm, nr, sg, tg))
fld.sort()
print("smallest degen-margins in-field:")
for dm,rm,nr,sg,tg in fld[:8]:
    print(f"  sigma={sg:.3f} t={tg:6.2f}: degen={dm:.4f} Ad={rm:.4f} near-1={nr}")
print(f"\nfield medians: degen={np.median([f[0] for f in fld]):.4f} "
      f"Ad={np.median([f[1] for f in fld]):.4f} near-1={np.median([f[2] for f in fld]):.0f}")
print("\nverdict questions: (1) are EP Ad-margins the field minima? "
      "(2) does the resolvent degenerate at EPs or stay clear?")
