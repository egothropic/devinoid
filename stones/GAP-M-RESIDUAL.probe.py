# GAP-M-RESIDUAL — is the (1−B)h−f₁ residual COLLOCATION (M-driven)
# or orbit-truncation (N-driven)? Fix N, vary M.
#
# If M-driven: residual drops spectrally as M grows (rho^{-M}).
# If N-driven: residual ~ N^{-3/2} regardless of M.
import numpy as np, mpmath as mp
mp.mp.dps = 50

def build(M, s, N):
    nodes = np.concatenate([[0.0],
            0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
    nn = len(nodes)
    cw = 1.0 / np.array(
        [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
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
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex)
    b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    f1 = (1.0 + nodes) ** (-2.0 * s)
    g1 = (1.0 + nodes) ** (-(2.0 * s + 1))
    h = f1 - g1
    lhs = (np.eye(nn) - Bm) @ h
    return np.abs(lhs - f1).max()

s = 0.25 + 10j
print('residual |(1-B)h - f1|_inf :')
for M, N in [(60, 500), (60, 2000), (60, 4000), (80, 4000), (100, 4000), (120, 4000)]:
    print(f'  M={M:3d} N={N}: {build(M, s, N):.3e}')
print('done')
