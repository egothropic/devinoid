#!/usr/bin/env python3
# THE-STRIP-CENSUS — the locus clause at DET level: det(1-L_s)
# is single-valued holomorphic; its zeros pair under s->s*
# (det-FE). In a symmetric box sigma in [1/4-d, 1/4+d], a pair
# costs winding 2, a fused pair on the fixed line costs 1.
# Expected seats in t in [5,23]: the 8 cardinal seats
# (gam_n/2, n=1..8). Winding 8 => every det-zero is on the line.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

seats = [float(mp.zetazero(n).imag) / 2 for n in range(1, 9)]
print("seats at t =", [f"{t:.3f}" for t in seats])

def box_contour(sg0, sg1, t0, t1, n_sig=30, n_t=240):
    return ([sg0 + (sg1 - sg0) * k / n_sig + 1j * t0
             for k in range(n_sig)]
          + [sg1 + 1j * (t0 + (t1 - t0) * k / n_t)
             for k in range(n_t)]
          + [sg1 - (sg1 - sg0) * k / n_sig + 1j * t1
             for k in range(n_sig)]
          + [sg0 + 1j * (t1 - (t1 - t0) * k / n_t)
             for k in range(n_t)])

def wind_vals(fs):
    fs = np.array(fs)
    return np.sum(np.diff(np.unwrap(np.angle(np.r_[fs, fs[0]])))) \
        / (2 * np.pi), np.min(np.abs(fs))

NC = 500
ct = box_contour(0.05, 0.45, 5.0, 23.0)
f1, f2 = [], []
for s in ct:
    Mm = Lmat(s, NC=NC)
    f1.append(np.linalg.det(np.eye(Mm.shape[0]) - Mm))
    f2.append(np.linalg.det(np.eye(Mm.shape[0]) - Mm @ Mm))
w1, m1 = wind_vals(f1)
w2, m2 = wind_vals(f2)
print(f"strip box [0.05,0.45]x[5,23]:  "
      f"wind det(1-L)={w1:+.3f} (min|det|={m1:.2e})   "
      f"wind det(1-L^2)={w2:+.3f} (min={m2:.2e})")
print(f"expected if line-confined: {len(seats)}")
