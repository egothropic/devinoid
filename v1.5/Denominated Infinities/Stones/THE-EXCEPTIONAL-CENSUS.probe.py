#!/usr/bin/env python3
# THE-EXCEPTIONAL-CENSUS — the wide-box winding=0 with a zero
# inside says the eigenbranch isn't single-valued there: an
# exceptional point (eigenvalue coalescence) lives in the box,
# or the tracked function picks up opposite-index structure.
# Locate it:
#   C1  gap scan: min |lam_i - lam_j| over the wide box
#   C2  winding bisect: which sub-box flips the count to 0
import numpy as np, mpmath as mp
mp.mp.dps = 50

exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

gam1 = float(mp.zetazero(1).imag) / 2
seat1 = 0.25 + 1j * gam1

# C1 — eigenvalue-gap census over the wide box
print("C1  gap census over [0.10,0.40]x[6.3,7.9]:")
best = []
for sig in np.linspace(0.10, 0.40, 13):
    for t in np.linspace(6.3, 7.9, 13):
        w = np.linalg.eigvals(Lmat(sig + 1j * t, NC=500))
        w = np.sort_complex(w)
        gaps = np.abs(np.diff(w))
        k = np.argmin(gaps)
        best.append((gaps[k], sig, t, w[k], w[k + 1]))
best.sort()
for g, sg, t, l1, l2 in best[:6]:
    print(f"    gap={g:.3e} at ({sg:.3f},{t:.3f}): "
          f"{l1:.4f} vs {l2:.4f}")

# C2 — winding bisect on sigma-width, t window fixed
def box_contour(sg0, sg1, t0, t1, n=24):
    return ([sg0 + (sg1 - sg0) * k / n + 1j * t0 for k in range(n)]
          + [sg1 + 1j * (t0 + (t1 - t0) * k / n) for k in range(n)]
          + [sg1 - (sg1 - sg0) * k / n + 1j * t1 for k in range(n)]
          + [sg0 + 1j * (t1 - (t1 - t0) * k / n) for k in range(n)])

def wind(contour, seed):
    w = np.linalg.eigvals(Lmat(seed, NC=500))
    lam = w[np.argmin(np.abs(w - 1.0))]
    path = [seed + (contour[0] - seed) * k / 15 for k in range(1, 16)]
    fs = []
    for s in path + contour:
        w = np.linalg.eigvals(Lmat(s, NC=500))
        lam = w[np.argmin(np.abs(w - lam))]
        fs.append(1 - lam)
    fs = np.array(fs[-len(contour):])
    return np.sum(np.diff(np.unwrap(np.angle(np.r_[fs, fs[0]])))) \
        / (2 * np.pi)

print("\nC2  winding vs box half-width (t in [6.3,7.9]):")
for hw in (0.02, 0.03, 0.05, 0.07, 0.09, 0.12, 0.15):
    w_ = wind(box_contour(0.25 - hw, 0.25 + hw, 6.3, 7.9), seat1)
    print(f"    sigma in [0.25-{hw:.2f}, 0.25+{hw:.2f}]:  "
          f"winding = {w_:+.3f}")

print("\nC2b winding vs t-height (sigma in [0.20,0.30]):")
for ht in (0.3, 0.5, 0.7, 0.9, 1.1, 1.3):
    w_ = wind(box_contour(0.20, 0.30, gam1 - ht, gam1 + ht), seat1)
    print(f"    t in [{gam1-ht:.2f},{gam1+ht:.2f}]:  "
          f"winding = {w_:+.3f}")
