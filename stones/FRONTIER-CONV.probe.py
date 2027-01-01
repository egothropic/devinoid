# FRONTIER-CONV — the real discriminator: does det CONVERGE in (-1.5,-1)?
# Zeros can be NC-stable even where det diverges (locked to dominant
# channel). The valid-domain test is |det_NC| stabilizing with NC.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
c4 = (D @ D @ D @ D)[0, :] / 24.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def det_at(s, NC, depth):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        if depth >= 4:
            R = R - (y**4)[:, None] * c4[None, :]
        Mz[i] = w @ R
    try:
        for i, zi in enumerate(nodes):
            Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
                   + complex(mp.zeta(2*s+1, zi+1)) * d0 \
                   + complex(mp.zeta(2*s+2, zi+1)) * c2 \
                   + complex(mp.zeta(2*s+3, zi+1)) * c3
            if depth >= 4:
                Mz[i] += complex(mp.zeta(2*s+4, zi+1)) * c4
    except ValueError:
        return complex('inf')
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
sigs = [-1.45, -1.40, -1.35, -1.30, -1.20, -1.10, -0.90, -0.70]
print(f'{"sigma":>6} {"depth":>5} ' + ' '.join(f'{"NC="+str(n):>14}' for n in [100,200,400,800]))
for depth in [3, 4]:
    for x in sigs:
        row = [det_at(x, NC, depth) for NC in [100, 200, 400, 800]]
        lg = [np.log10(abs(v)+1e-300) for v in row]
        conv = abs(row[3]-row[2]) < abs(row[2]-row[1]) < abs(row[1]-row[0])
        print(f'{x:+.2f}  d{depth}   ' +
              ' '.join(f'{l:14.2f}' for l in lg) +
              ('   CONVERGING' if conv else ''), flush=True)
print(f'done [{time.time()-t0:.0f}s]')
