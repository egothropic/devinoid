#!/usr/bin/env python3
# AD-PHASES — correction pass on AD-RESOLVENT: the door J = -1 = eps^2
# sits at ratio -1 on Ad, not +1; the resolvent's Ad-unit circle should
# be read at the four QPSK phases {1, i, -1, -i}, the door's own cycle.
#
# For each s: leading-40 eigenvalues of B_s -> all ratios b_i/b_j with
# |ratio| in [0.75, 1.35] (near-unit annulus) -> (a) min distance to each
# phase, (b) arg histogram of the near-unit ratios.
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

PHASES = {'+1':1.0, '+i':1j, '-1':-1.0, '-i':-1j}
def adphases(s):
    b = np.linalg.eigvals(evalB(s))
    b = b[np.argsort(-np.abs(b))][:40]
    R = b[:,None]/b[None,:]
    iu = np.triu_indices(len(b), 1)
    r = R[iu]
    ann = r[(np.abs(r) > 0.75) & (np.abs(r) < 1.35)]
    mind = {k: np.abs(ann - v).min() if len(ann) else np.nan
            for k,v in PHASES.items()}
    return mind, ann

EP = [(0.45650,7.22126),(0.53574,15.26264),(0.55912,20.50732),
      (0.56727,24.00922),(0.59707,30.51988),(0.61780,44.49227),
      (0.61905,48.02235),(0.61838,56.01912),(0.61157,61.49227)]
ZEROS = [14.1347,21.0220,25.0109,30.4249,32.9351,37.5862]
EIM = [(0.2674,25.026),(0.3086,41.535),(0.2759,42.475),(0.3022,46.324)]

print("=== resolvent Ad ratios vs the door's four phases ===")
print("--- EPs ---")
for sg,tg in EP:
    m, ann = adphases(complex(sg,tg))
    print(f"  EP t={tg:7.3f}: " + "  ".join(f"{k}:{m[k]:.4f}" for k in m)
          + f"  |near-unit n={len(ann)}")
print("--- seats ---")
for z in ZEROS:
    m, ann = adphases(complex(0.25, z/2))
    print(f"  seat t={z/2:6.2f}: " + "  ".join(f"{k}:{m[k]:.4f}" for k in m)
          + f"  |near-unit n={len(ann)}")
print("--- eigen-Im ---")
for sg,tg in EIM:
    m, ann = adphases(complex(sg,tg))
    print(f"  eIm t={tg:7.3f}: " + "  ".join(f"{k}:{m[k]:.4f}" for k in m)
          + f"  |near-unit n={len(ann)}")
print("--- field medians (contrast) ---")
res = {k: [] for k in PHASES}
args = []
for sg in np.linspace(0.20,0.70,11):
    for tg in np.linspace(5,68,22):
        m, ann = adphases(complex(sg,tg))
        for k in m: res[k].append(m[k])
        args += list(np.angle(ann))
for k in PHASES:
    print(f"  {k}: median min-dist {np.median(res[k]):.4f}, "
          f"min {np.nanmin(res[k]):.4f}")
args = np.array(args)
print(f"\nnear-unit ratio count total {len(args)}; arg histogram "
      f"(8 bins of 45deg):")
h,_ = np.histogram(np.degrees(args)+180, bins=8, range=(0,360))
for i,c in enumerate(h):
    print(f"  {i*45:3d}-{(i+1)*45:3d}deg rel-to-+1: {c}")
