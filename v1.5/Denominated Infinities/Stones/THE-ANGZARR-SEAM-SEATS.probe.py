#!/usr/bin/env python3
# THE-ANGZARR-SEAM-SEATS — does the seam-instrument mark the seat heights?
# The pairing acts on sigma at FIXED t; the angzarr reads t. If seat
# heights are arithmetically distinguished on the seam-circle (lens
# minima/maxima), the angzarr locates where the two channels couple —
# where to look for the object-side connection.
import numpy as np, mpmath as mp
mp.mp.dps = 60
N = 18
fact = [mp.factorial(n) for n in range(1, N + 1)]
def S(t):
    t = mp.mpf(t)
    return abs(mp.fsum(mp.e ** (1j * f * t) for f in fact))

gam = [mp.zetazero(n).imag for n in range(1, 21)]
seats = [g / 2 for g in gam]

print("A1 — |S_18| at the 20 seat heights")
vals = np.array([float(S(t)) for t in seats])
for n, (t, v) in enumerate(zip(seats, vals), 1):
    print(f"  seat {n:2d}: t={float(t):9.4f}   |S18|={v:6.3f}")
print(f"  mean={vals.mean():.3f}  min={vals.min():.3f}  max={vals.max():.3f}")

print("\nA2 — controls: 200 random t in [5, 45] and 200 near-seat offsets")
rng = np.random.RandomState(7)
ctrl = np.array([float(S(mp.mpf(str(x)))) for x in rng.uniform(5, 45, 200)])
print(f"  random: mean={ctrl.mean():.3f}  frac|S|<2.0 = {(ctrl < 2.0).mean():.3f}  "
      f"frac|S|<3.0 = {(ctrl < 3.0).mean():.3f}")
offs = np.array([float(S(t + mp.mpf(str(d)))) for t, d in
                 zip(np.repeat(seats, 10), rng.uniform(-1.5, 1.5, 200))])
print(f"  near-seat offsets: mean={offs.mean():.3f}  frac|S|<2.0 = {(offs < 2.0).mean():.3f}")
print(f"  seats:             mean={vals.mean():.3f}  frac|S|<2.0 = {(vals < 2.0).mean():.3f}  "
      f"frac|S|<3.0 = {(vals < 3.0).mean():.3f}")

print("\nA3 — are seats at LOCAL minima of |S_18|? (scan +-0.05 around each seat)")
loc_min = 0
for t in seats:
    grid = np.array([float(S(t + mp.mpf(str(d)))) for d in np.linspace(-0.05, 0.05, 41)])
    v0 = float(S(t))
    if v0 <= grid.min() + 1e-9:
        loc_min += 1
print(f"  seats at local min (+-0.05 window): {loc_min}/20")
# control: same test on 20 random points
rmin = 0
rt = rng.uniform(5, 45, 20)
for x in rt:
    grid = np.array([float(S(mp.mpf(str(x + d)))) for d in np.linspace(-0.05, 0.05, 41)])
    if float(S(mp.mpf(str(x)))) <= grid.min() + 1e-9:
        rmin += 1
print(f"  random at local min (same window): {rmin}/20")

print("\nA4 — phase-resolved: which factorial depths drive the seat values?")
for n, t in enumerate(seats[:6], 1):
    phs = np.array([float(mp.fmod(f * t, 2 * mp.pi)) for f in fact])
    coh = np.abs(np.exp(1j * phs).sum(axis=0))
    print(f"  seat {n}: tail-coherence |sum e^(i n! t)| = {coh:.3f}   "
          f"mean phase/pi = {phs.mean()/np.pi:.3f}")
