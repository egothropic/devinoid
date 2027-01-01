#!/usr/bin/env python3
# THE-EXACT-EVENNESS — is the landing branch's pairing-evenness
# EXACT? The forcing chain needs: landing branch invariant under
# s -> s*, single zero -> self-paired -> on the line.
#
#   Q1  drift scaling: |lam*(s*) - lam*(s)| vs NC and M —
#       truncation artifact (-> 0) or real drift?
#   Q2  does drift scale with boundary data? correlate
#       per-branch drift with |phi(0)| + |phi'(0)| — the update
#       can only move what reaches the boundary
#   Q3  are the boundary-invisible branches (Sigma u ~ 0,
#       cuspidal-type) EXACTLY even?
import numpy as np, mpmath as mp
mp.mp.dps = 50

def make_grid(M):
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
    return nodes, nn, cw, D

def build(s, nodes, nn, cw, D, NC):
    d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
    def interp_pts(y):
        d = y[:, None] - nodes[None, :]
        with np.errstate(divide='ignore', invalid='ignore'):
            A = cw[None, :] / d
        A[~np.isfinite(A)] = 0.0
        return A / A.sum(axis=1, keepdims=True)
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz, d0

def near1(L, guess=1.0):
    w = np.linalg.eigvals(L)
    return w[np.argmin(np.abs(w - guess))]

print("=" * 70)
print("Q1 — drift scaling in NC and M (s=0.20+9i vs s*=0.30+9i)")
s, ss = 0.20 + 9j, 0.30 + 9j
for M in [40, 60, 80]:
    nodes, nn, cw, D = make_grid(M)
    row = f"  M={M}: "
    for NC in [500, 2000]:
        La, _ = build(s, nodes, nn, cw, D, NC)
        Lb, _ = build(ss, nodes, nn, cw, D, NC)
        drift = abs(near1(La) - near1(Lb))
        row += f"NC={NC}: {drift:.2e}   "
    print(row)

print()
print("=" * 70)
print("Q2/Q3 — drift vs boundary data; cuspidal-type branches")
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]
NC = 2000
for (sg, t) in [(0.20, 9.0), (0.20, 11.0), (0.35, 13.77975)]:
    s = sg + 1j * t; ss = (0.5 - sg) + 1j * t
    La, _ = build(s, nodes, nn, cw, D, NC)
    Lb, _ = build(ss, nodes, nn, cw, D, NC)
    wa, Va = np.linalg.eig(La)
    # right-eigenvector boundary data for each branch
    bound = np.abs(Va[0, :]) + np.abs(d0 @ Va)
    # match each eigenvalue to nearest in spec(s*)
    wb = np.linalg.eigvals(Lb)
    drifts = np.array([min(abs(wa[k] - wb))
                       for k in range(nn)])
    # correlation between drift and boundary data (exclude the
    # top outliers that dominate via near-degeneracy)
    r = np.corrcoef(np.log10(drifts + 1e-16),
                    np.log10(bound + 1e-16))[0, 1]
    quiet = bound < np.median(bound) * 0.1   # boundary-invisible
    print(f"\n  s={s:.3f}: corr(log drift, log boundary) = {r:+.3f}")
    print(f"    boundary-invisible branches ({quiet.sum()}): "
          f"median drift {np.median(drifts[quiet]):.2e}")
    print(f"    boundary-visible   ({(~quiet).sum()}): "
          f"median drift {np.median(drifts[~quiet]):.2e}")
