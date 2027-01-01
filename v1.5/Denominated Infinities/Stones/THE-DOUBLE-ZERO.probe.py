#!/usr/bin/env python3
# THE-DOUBLE-ZERO — det(1-L_s) is single-valued holomorphic:
# its winding counts zeros with NO branch ambiguity. Compare:
#   det-winding vs tracked-branch winding, narrow vs wide box.
# Also: winding of det(1-L^2) = det(1-L)det(1+L) — the
# doubled system (the V4 = {+-1} split) — does the seat's
# partner structure show up in the doubled winding?
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

def box_contour(sg0, sg1, t0, t1, n=24):
    return ([sg0 + (sg1 - sg0) * k / n + 1j * t0 for k in range(n)]
          + [sg1 + 1j * (t0 + (t1 - t0) * k / n) for k in range(n)]
          + [sg1 - (sg1 - sg0) * k / n + 1j * t1 for k in range(n)]
          + [sg0 + 1j * (t1 - (t1 - t0) * k / n) for k in range(n)])

def wind_vals(fs):
    fs = np.array(fs)
    return np.sum(np.diff(np.unwrap(np.angle(np.r_[fs, fs[0]])))) \
        / (2 * np.pi)

NC = 500
for name, a, b, c, d in [
        ("narrow [0.20,0.30]x[6.3,7.9]", 0.20, 0.30, 6.3, 7.9),
        ("wide   [0.10,0.40]x[6.3,7.9]", 0.10, 0.40, 6.3, 7.9),
        ("tall   [0.20,0.30]x[5.77,8.37]", 0.20, 0.30, 5.77, 8.37),
]:
    ct = box_contour(a, b, c, d)
    f1, f2 = [], []
    for s in ct:
        Mm = Lmat(s, NC=NC)
        f1.append(np.linalg.det(np.eye(Mm.shape[0]) - Mm))
        f2.append(np.linalg.det(np.eye(Mm.shape[0]) - Mm @ Mm))
    w1, w2 = wind_vals(f1), wind_vals(f2)
    print(f"{name}:  wind det(1-L)={w1:+.3f}   "
          f"wind det(1-L^2)={w2:+.3f}   "
          f"min|det|={np.min(np.abs(f1)):.2e}")
