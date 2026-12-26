#!/usr/bin/env python3
# THE-BLIND-SEAT — scan for +1 eigenvalues of L_s over (sigma, t) with NO
# zetazero input. The audit's instrument upgrade: if the operator truly owns
# the seats, a blind scan must recover gamma_n/2 without being told them.
# Caveat (filed in the stone): even blind recovery is consistency with
# Mayer's theorem, not necessity — but it is evidence the instrument
# computes rather than verifies.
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
ns_ = np.arange(1, 4000)
def eigL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)

# BLIND: t in [6,12] step 0.1, sigma in {0.22, 0.25, 0.28}; flag d(E,+1)<0.02
hits = []
for sg in [0.22, 0.25, 0.28]:
    col = []
    for t in np.arange(6.0, 12.0, 0.1):
        E = eigL(sg + 1j*t)
        col.append((t, min(np.abs(E - 1.0))))
    for t, d in col:
        if d < 0.02:
            hits.append((sg, t, d))
    print(f'sigma={sg}: min over window = {min(d for _,d in col):.5f}')
print('\nBLIND hits (d<0.02):')
for sg, t, d in hits:
    print(f'  sigma={sg}  t={t:.2f}  d={d:.5f}')
# comparison AFTER the blind pass only
print('\nvs gamma/2:', [f'{float(mp.zetazero(k).imag)/2:.4f}' for k in [1, 2]])
