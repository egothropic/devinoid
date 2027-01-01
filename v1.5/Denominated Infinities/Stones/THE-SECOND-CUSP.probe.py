# THE-SECOND-CUSP.probe.py — the even sheet carries its own
# cusp at s=0 (the φ'(0)/ζ(2s+1) channel), separate from the
# odd sheet's pole at s=1/2. Winding index + rescaling checks.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-SINGLETON-WINDING.probe.py').read().split('gam = ')[0])

def wind(f, c, r=0.03, n=60, NC=300):
    ang = []
    for k in range(n):
        s = c + r*np.exp(2j*np.pi*k/n)
        w = np.linalg.eigvals(Lmat(s, NC=NC))
        ang.append(np.angle(f(w)))
    return np.diff(np.unwrap(np.array(ang + [ang[0]]))).sum()/(2*np.pi)

d1m = lambda w: np.prod(1-w); d1p = lambda w: np.prod(1+w)
print('--- winding indices ---')
print('det(1+L) around s=0   :', round(wind(d1p, 0.0), 3))
print('det(1+L) around s=0.2 :', round(wind(d1p, 0.2), 3))
print('det(1-L) around s=0   :', round(wind(d1m, 0.0), 3))
print('det(1-L) around s=0.5 :', round(wind(d1m, 0.5), 3))
print('--- |s*det(1+L)| approach (simple-pole rescaling) ---')
for s in [0.05, 0.03, 0.02, 0.01, -0.01, -0.02, -0.03]:
    w = np.linalg.eigvals(Lmat(s, NC=300))
    print(f'  s={s:+.2f}  |s*det(1+L)| = {abs(s*np.prod(1+w)):.4f}')
