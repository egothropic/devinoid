# SPLIT-STRIP-FINE — verify the t14-30 left half-strip anomaly (winding -1)
# 1. |Z_C| grid over [0.05,0.20]x[14,30] -> locate candidate zero
# 2. tiny-circle winding around minima (adaptive steps)
# 3. re-run the rectangle winding at steps=400 (aliasing check)
import numpy as np, mpmath as mp, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
t0 = time.time()
print('=== |Z_C| minima grid, [0.05,0.20]x[14,30] ===')
ss = np.linspace(0.05, 0.20, 13); tt = np.linspace(14, 30, 27)
mins = []
for s in ss:
    for t in tt:
        mins.append((abs(cardinal_zeta(s + 1j*t)), s, t))
mins.sort()
for v, s, t in mins[:6]:
    print(f'  |Z_C({s:.3f}+{t:.2f}i)| = {v:.4e}', flush=True)
print(f'[{time.time()-t0:.0f}s]')
def circ(s0, r, steps):
    pts = s0 + r * np.exp(2j * np.pi * np.arange(steps) / steps)
    z = np.array([cardinal_zeta(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
print('=== tiny-circle winding at top minima ===')
for v, s, t in mins[:3]:
    for st in (200, 600):
        w = circ(s + 1j * t, 0.02, st)
        print(f'  r=0.02 @{s:.3f}+{t:.2f}i steps={st}: index {w:+.2f}', flush=True)
print('=== rectangle winding at steps=400 ===')
def winding(a, b, c, dd, steps):
    path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
    pts = []
    for p, q in zip(path[:-1], path[1:]):
        pts += [p + (q - p) * k / steps for k in range(steps)]
    z = np.array([cardinal_zeta(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
print(f'  left [0.05,0.20]x[14,30] steps=400: {winding(0.05,0.20,14.0,30.0,400):+.2f}  [{time.time()-t0:.0f}s]')
print(f'done [{time.time()-t0:.0f}s]')
