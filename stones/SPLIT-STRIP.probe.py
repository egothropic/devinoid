# SPLIT-STRIP — the bowtie detector: mirrored half-strip winding census.
# Pairing sigma -> 1/2-sigma maps left half-strip (0,1/4) to right (1/4,1/2).
# Off-line zeros must come in V4 orbits (twin isosceles triangles):
#   W(left)=W(right)>0 => straddling pair exists (RH-for-Z_C fails)
#   W(left)=W(right)=0 => all strip zeros collapsed on the line.
# Canonical Z_C (depth-2 cardinal zeta), NC=800.
import numpy as np, mpmath as mp, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
t0 = time.time()
def winding(a, b, c, dd, steps=100):
    path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
    pts = []
    for p, q in zip(path[:-1], path[1:]):
        pts += [p + (q - p) * k / steps for k in range(steps)]
    z = np.array([cardinal_zeta(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
rects = [
    ('t 5-14 left  [0.05,0.20]', 0.05, 0.20, 5.0, 14.0),
    ('t 5-14 line  [0.20,0.30]', 0.20, 0.30, 5.0, 14.0),
    ('t 5-14 right [0.30,0.45]', 0.30, 0.45, 5.0, 14.0),
    ('t14-30 left  [0.05,0.20]', 0.05, 0.20, 14.0, 30.0),
    ('t14-30 line  [0.20,0.30]', 0.20, 0.30, 14.0, 30.0),
    ('t14-30 right [0.30,0.45]', 0.30, 0.45, 14.0, 30.0),
    ('t30-50 left  [0.05,0.20]', 0.05, 0.20, 30.0, 50.0),
    ('t30-50 line  [0.20,0.30]', 0.20, 0.30, 30.0, 50.0),
    ('t30-50 right [0.30,0.45]', 0.30, 0.45, 30.0, 50.0),
]
for tag, a, b, c, dd in rects:
    w = winding(a, b, c, dd)
    print(f'{tag}: winding {w:+.2f}   [{time.time()-t0:.0f}s]', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
