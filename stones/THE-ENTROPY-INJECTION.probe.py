# THE-ENTROPY-INJECTION.probe.py — can an entropy injection subdivide?
# Instrument: resummed Gauss operator, M=60 + node at 0, NC=4000, dps=50.
# A split injection = two eigenvalues near +1 at once, or a branch
# crossing +1 at two sigma's straddling 1/4. Atomic = singleton +1.
# Verdict (measured): n=1 at every probed point — injections atomic;
# and the approach corridor is anchored at sigma = 0.25 even off-seat.
import numpy as np, mpmath as mp, scipy.linalg as sl
mp.mp.dps = 50
M = 60
nodes = np.concatenate([[0.0], 0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array([np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
NC = 4000; ns_ = np.arange(1, NC)

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def eigL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)

sigs = np.linspace(0.15, 0.40, 26)
for t, lab in [(7.0671, 'SEAT g1/2'), (7.10, 'off +0.033'), (7.30, 'off +0.23'),
               (10.5255, 'g2/2 +0.014'), (10.55, 'off'), (9.0, 'mid-rung')]:
    hits = []
    for sg in sigs:
        dl = np.abs(eigL(sg + 1j * t) - 1.0)
        if dl.min() < 0.05:
            hits.append((round(float(sg), 3), round(float(dl.min()), 4),
                         int(np.sum(dl < 0.08))))
    print(f't={t:8.4f} ({lab:11s}): +1-approaches: {hits or "NONE"}')
