#!/usr/bin/env python3
# THE-GAUGE-PAIRING — is the det-FE operator-level after all?
# The angzarr certified the seam free; so the pairing's trace must be
# in sigma-dependence: L_s vs L_s*. If M(s*) ~ D1 M(s)^T D2 (diagonal
# gauge + transpose), det inherits the FE while the spectrum doesn't
# pair — explaining all three negative measurements at once.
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
def Lmat(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def gauge_residual(A, B, mode):
    """min over diagonal D1,D2 of ||A - D1 B D2|| / ||A||, row/col scaling."""
    if mode == 'T':
        B = B.T
    # optimal diagonal gauge: D1[i] D2[j] ~ A[i,j]/B[i,j]
    # iterate: D1 = mean(A/B along rows), D2 = cols, alternating LS
    r = A / np.where(np.abs(B) > 1e-14, B, np.nan)
    d1 = np.nanmean(r, axis=1); d2 = np.nanmean(r, axis=0)
    for _ in range(30):
        R = A / np.where(np.abs(B) > 1e-14, B, np.nan) / d2[None, :]
        d1 = np.nanmean(R, axis=1)
        R = A / np.where(np.abs(B) > 1e-14, B, np.nan) / d1[:, None]
        d2 = np.nanmean(R, axis=0)
    resid = np.linalg.norm(A - d1[:, None] * B * d2[None, :]) / np.linalg.norm(A)
    return resid

print("G1 — gauge-transpose test: M(s*) =? D1 M(s)^T D2")
for sg, tt in [(0.20, 7.0), (0.22, 10.5), (0.30, 7.0)]:
    s1 = sg + 1j * tt
    s2 = (0.5 - sg) + 1j * tt          # the pairing s*
    Ms, Ms2 = Lmat(s1), Lmat(s2)
    print(f"  sigma={sg} <-> {0.5 - sg}:")
    print(f"    plain-diff      ||Ms*-Ms||/||Ms*||   = {np.linalg.norm(Ms2-Ms)/np.linalg.norm(Ms2):.4f}")
    print(f"    transpose-diff  ||Ms*-Ms^T||/||Ms*||  = {np.linalg.norm(Ms2-Ms.T)/np.linalg.norm(Ms2):.4f}")
    print(f"    conj-diff       ||Ms*-conj(Ms)||      = {np.linalg.norm(Ms2-np.conj(Ms))/np.linalg.norm(Ms2):.4f}")
    print(f"    conj-transpose  ||Ms*-Ms^dagger||     = {np.linalg.norm(Ms2-Ms.conj().T)/np.linalg.norm(Ms2):.4f}")
    rT = gauge_residual(Ms2, Ms, 'T')
    rI = gauge_residual(Ms2, Ms, 'I')
    print(f"    gauge residual: transpose-mode = {rT:.4f}   identity-mode = {rI:.4f}")

print("\nG2 — where does the difference live? rank structure of Ms* - f(Ms)")
sg, tt = 0.22, 10.5
Ms, Ms2 = Lmat(sg + 1j * tt), Lmat((0.5 - sg) + 1j * tt)
for name, X in [("Ms* - Ms", Ms2 - Ms), ("Ms* - Ms^T", Ms2 - Ms.T),
                ("Ms* - conj(Ms)", Ms2 - np.conj(Ms))]:
    sv = np.linalg.svd(X, compute_uv=False)
    print(f"  {name:16s}: top-5 sing vals {np.round(sv[:5], 4)}   "
          f"top1/total = {sv[0]/sv.sum():.3f}")
