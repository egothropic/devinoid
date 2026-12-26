#!/usr/bin/env python3
# THE-MONODROMY — is the eigenbranch single-valued? Continue
# the seat-1 branch analytically around contours; if it returns
# to a DIFFERENT eigenvalue after one loop, an exceptional
# point (sheet swap) lies inside — the branch is a branch of
# an algebraic function, not a global function.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

gam1 = float(mp.zetazero(1).imag) / 2
seat1 = 0.25 + 1j * gam1

def box_contour(sg0, sg1, t0, t1, n=40):
    return ([sg0 + (sg1 - sg0) * k / n + 1j * t0 for k in range(n)]
          + [sg1 + 1j * (t0 + (t1 - t0) * k / n) for k in range(n)]
          + [sg1 - (sg1 - sg0) * k / n + 1j * t1 for k in range(n)]
          + [sg0 + 1j * (t1 - (t1 - t0) * k / n) for k in range(n)])

def monodromy(seed, contour, n_loops=3):
    w = np.linalg.eigvals(Lmat(seed, NC=500))
    lam0 = w[np.argmin(np.abs(w - 1.0))]
    lam = lam0
    path = [seed + (contour[0] - seed) * k / 15 for k in range(1, 16)]
    for s in path:
        w = np.linalg.eigvals(Lmat(s, NC=500))
        lam = w[np.argmin(np.abs(w - lam))]
    returns = []
    for loop in range(n_loops):
        for s in contour:
            w = np.linalg.eigvals(Lmat(s, NC=500))
            lam = w[np.argmin(np.abs(w - lam))]
        returns.append(lam)
    return lam0, returns

for name, a, b, c, d in [
        ("narrow [0.20,0.30]x[6.3,7.9]", 0.20, 0.30, 6.3, 7.9),
        ("wide   [0.10,0.40]x[6.3,7.9]", 0.10, 0.40, 6.3, 7.9)]:
    lam0, ret = monodromy(seat1, box_contour(a, b, c, d))
    w0 = np.linalg.eigvals(Lmat((a + b) / 2 + 1j * c, NC=500))
    print(f"{name}:  start lam = {lam0:.6f}")
    for i, r in enumerate(ret):
        gap = np.min(np.abs(w0 - r))
        print(f"    after loop {i+1}: lam = {r:.6f}   "
              f"dist-to-start-branch = {abs(r - lam0):.3e}")
