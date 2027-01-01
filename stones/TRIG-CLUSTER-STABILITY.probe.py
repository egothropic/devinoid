# TRIG-CLUSTER-STABILITY — do the ring members SEAT or DRIFT?
# Genuine det-zeros hold position vs NC; truncation dress drifts.
# Pattern-search |det| minima from the topo seeds at NC 400/800/1600.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def det_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
def f(x, y, NC): return abs(det_at(x+1j*y, NC))
def hooke_jeeves(x0, y0, NC, step=0.008, tol=1e-6, maxev=200):
    x, y, v, ev = x0, y0, f(x0,y0,NC), 1
    while step > tol and ev < maxev:
        improved = False
        for dx, dy in [(step,0),(-step,0),(0,step),(0,-step)]:
            vn = f(x+dx, y+dy, NC); ev += 1
            if vn < v: x, y, v, improved = x+dx, y+dy, vn, True
        if not improved: step /= 2
    return x, y, v, ev
seeds = [(-0.525, 0.0), (-0.470, 0.010), (-0.460, 0.020), (-0.525, 0.030)]
print(f'{"seed":>18} ' + '  '.join(f'{"NC="+str(n):>26}' for n in [400,800,1600]) + '   drift')
for sx, sy in seeds:
    pos = []
    for NC in [400, 800, 1600]:
        x, y, v, ev = hooke_jeeves(sx, sy, NC)
        pos.append((x, y, v))
        print(f'  ({sx:+.3f},{sy:+.3f}) NC={NC}: -> ({x:+.5f},{y:+.5f}) '
              f'|det|={v:.3e} [{ev} evals, {time.time()-t0:.0f}s]', flush=True)
    drift = np.hypot(pos[2][0]-pos[0][0], pos[2][1]-pos[0][1])
    print(f'  => drift NC400->1600 = {drift:.5f}   depths '
          f'{pos[0][2]:.2e} -> {pos[2][2]:.2e}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
