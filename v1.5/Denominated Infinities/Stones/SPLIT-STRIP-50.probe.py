# SPLIT-STRIP-50 — bowtie census extension t in [30,50].
# steps must scale ~40*dt*ln(NC) (aliasing audit): dt=20, NC=800
# -> steps=800 baseline; line rect rerun at 1600 for convergence.
# Expected: ~15 seats (gamma/2 in [30,50]: 30.42..49.40), halves of
# zeta zeros 60.83..98.83.
import numpy as np, mpmath as mp, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
t0 = time.time()
def winding(a, b, c, dd, steps):
    path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
    pts = []
    for p, q in zip(path[:-1], path[1:]):
        pts += [p + (q - p) * k / steps for k in range(steps)]
    z = np.array([cardinal_zeta(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
rects = [
    ('t30-50 left  [0.05,0.20]', 0.05, 0.20, 30.0, 50.0),
    ('t30-50 line  [0.20,0.30]', 0.20, 0.30, 30.0, 50.0),
    ('t30-50 right [0.30,0.45]', 0.30, 0.45, 30.0, 50.0),
]
for tag, a, b, c, dd in rects:
    w = winding(a, b, c, dd, 800)
    print(f'{tag} steps=800: winding {w:+.2f}   [{time.time()-t0:.0f}s]', flush=True)
w2 = winding(0.20, 0.30, 30.0, 50.0, 1600)
print(f't30-50 line steps=1600: winding {w2:+.2f}   [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
