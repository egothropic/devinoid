#!/usr/bin/env python3
# THE-ZERO-POLE-WINDING — the argument principle at the
# meromorphic line. det(1-L_s) is holomorphic except at
# s = 1/2 (real), where zeta(2s) blows up through a rank-1
# boundary term (u (x) e0). Winding = zeros - poles.
#
#   Z1  box around cuspidal-1  sigma=0.5, r=13.78
#   Z2  box around cuspidal-2/3 (17.74, 19.42)
#   Z3  box around the REAL pole point s = 1/2: zeros - poles
#   Z4  the cuspidal strip  sigma in [0.40,0.60], t in [11,22]
#       — channel-2 confinement census
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split(
    'boxes = [')[0].split('gam = ')[0])

def box_contour(sg0, sg1, t0, t1, n_sig=30, n_t=200):
    return ([sg0 + (sg1 - sg0) * k / n_sig + 1j * t0
             for k in range(n_sig)]
          + [sg1 + 1j * (t0 + (t1 - t0) * k / n_t)
             for k in range(n_t)]
          + [sg1 - (sg1 - sg0) * k / n_sig + 1j * t1
             for k in range(n_sig)]
          + [sg0 + 1j * (t1 - (t1 - t0) * k / n_t)
             for k in range(n_t)])

def wind_det(ct, NC=500):
    fs = np.array([np.linalg.det(np.eye(nn) - Lmat(s, NC=NC))
                   for s in ct])
    w = np.sum(np.diff(np.unwrap(np.angle(np.r_[fs, fs[0]]))))
    return w / (2 * np.pi), np.min(np.abs(fs))

cuspidals = [13.78, 17.74, 19.42]

for name, ct in [
    ("Z1  cusp-1 box [0.40,0.60]x[12.5,15.0]",
     box_contour(0.40, 0.60, 12.5, 15.0, n_t=50)),
    ("Z2  cusp-2/3 [0.40,0.60]x[16.5,20.5]",
     box_contour(0.40, 0.60, 16.5, 20.5, n_t=80)),
    ("Z3  real pole pt [0.30,0.70]x[-1,+1]",
     box_contour(0.30, 0.70, -1.0, 1.0, n_t=40)),
    ("Z4  cusp strip [0.40,0.60]x[11,22]",
     box_contour(0.40, 0.60, 11.0, 22.0, n_t=220)),
]:
    w, mn = wind_det(ct)
    print(f"{name}:  zeros-poles = {w:+.3f}   min|det| = {mn:.2e}")
