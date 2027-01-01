# THE-ASSEMBLY-LAW.probe.py — seat-depth vs digit-depth, exact exponent
# NC = digit-atoms included; min|lam-1| = C*NC^(-3/2); corridor locked at sigma=1/4.
# Run: python3 THE-ASSEMBLY-LAW.probe.py   (NC=32000 row takes ~60s)
import numpy as np, mpmath as mp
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

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def eigL(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)

t1 = mp.zetazero(1).imag / 2
print('--- depth law at sigma=0.25, seat t =', mp.nstr(t1, 15))
prev = None
for NC in [500, 1000, 2000, 4000, 8000, 16000, 32000]:
    d = np.abs(eigL(0.25 + 1j * complex(t1), NC) - 1.0).min()
    print(f'NC={NC:>6}: {d:.3e}' + (f'  ratio {prev/d:.3f}' if prev else ''))
    prev = d
print('--- corridor (sigma profile), NC=16000')
row = [(sg, np.abs(eigL(sg + 1j * complex(t1), 16000) - 1.0).min())
       for sg in [0.22, 0.24, 0.25, 0.26, 0.28]]
print(' '.join(f'{sg}:{d:.1e}' for sg, d in row))
