#!/usr/bin/env python3
"""THE-THIRD-CUSP — is there a sixth marked point?
E5's real-axis census showed candidate singularities at
s=-1 (~1e6-3e9) and s=-1/2 (~15, mild). But the resummed
representation converges only for Re s > -1/2 — s=-1 is
outside validity, s=-1/2 at the edge. Winding + residue +
NC-stability: genuine det-pole vs representation artifact.
"""
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split('gam = ')[0])

def wind(f, c, r=0.03, n=40, NC=200):
    ang = []
    for k in range(n):
        s = c + r*np.exp(2j*np.pi*k/n)
        w = np.linalg.eigvals(Lmat(s, NC=NC))
        ang.append(np.angle(f(w)))
    return np.diff(np.unwrap(np.array(ang + [ang[0]]))).sum()/(2*np.pi)

d1m = lambda w: np.prod(1-w); d1p = lambda w: np.prod(1+w)
print('--- winding indices ---', flush=True)
for c in [-1.0, -0.5, -0.75]:
    for NC in [200, 300]:
        wm = wind(d1m, c, NC=NC); wp = wind(d1p, c, NC=NC)
        print(f'  c={c:+.2f} NC={NC}:  d- = {wm:+.3f}   d+ = {wp:+.3f}', flush=True)

print('--- |(s-s0)*det| residue approach ---', flush=True)
for s0 in [-1.0, -0.5]:
    for ds in [0.03, 0.02, 0.01, -0.01, -0.02]:
        s = s0 + ds
        wm = np.linalg.eigvals(Lmat(s, NC=300)); wp = wm
        rm = abs(ds*np.prod(1-wm)); rp = abs(ds*np.prod(1+wp))
        print(f'  s={s:+.3f}  |(s-s0)*d-|={rm:9.3e}   |(s-s0)*d+|={rp:9.3e}', flush=True)
