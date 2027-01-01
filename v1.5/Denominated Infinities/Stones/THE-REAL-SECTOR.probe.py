#!/usr/bin/env python3
# THE-REAL-SECTOR — is L(1/4+it) self-adjoint in some bilinear form?
# If the operator's spectrum is REAL on the pairing's fixed line,
# then +1 landings are real-eigenvalue crossings (codim-1, forced by
# the beat's continuity) — the crease-ownership mechanism the 2-face
# used. Off the line eigenvalues are complex; +1 hits are codim-2.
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

gam1 = float(mp.zetazero(1).imag)
gam2 = float(mp.zetazero(2).imag)

print("R1 — spectrum reality on the fixed line vs off it")
print("     (top-8 eigenvalues by |.|;  Im-measure = mean |Im| of top 8)")
for sg, tt, tag in [
    (0.25, gam1 / 2, "ON-LINE at seat 1"),
    (0.25, 8.0,      "ON-LINE generic t=8"),
    (0.25, gam2 / 2, "ON-LINE at seat 2"),
    (0.25, 12.0,     "ON-LINE generic t=12"),
    (0.22, gam1 / 2, "off-line sigma=0.22"),
    (0.28, gam1 / 2, "off-line sigma=0.28"),
    (0.35, gam1 / 2, "off-line sigma=0.35"),
    (0.45, gam1 / 2, "off-line sigma=0.45 (near pole shadow)"),
]:
    E = np.linalg.eigvals(Lmat(sg + 1j * tt))
    E = E[np.argsort(-np.abs(E))][:8]
    im = np.mean(np.abs(np.imag(E)))
    print(f"  {tag:38s}: mean|Im|={im:.4f}   lam1={E[0]:.4f}")
    if sg == 0.25 and tt == gam1 / 2:
        print("    on-line top-8:", np.round(E, 4))

print("\nR2 — reality profile along t ON the line: does the spectrum stay real?")
for tt in [5.0, 6.0, 7.067, 8.0, 9.0, 10.0, 10.511, 11.0, 12.0, 13.0]:
    E = np.linalg.eigvals(Lmat(0.25 + 1j * tt))
    E = E[np.argsort(-np.abs(E))][:8]
    print(f"  t={tt:6.3f}: mean|Im| top8 = {np.mean(np.abs(np.imag(E))):.4f}   "
          f"max|Im| = {np.max(np.abs(np.imag(E))):.4f}")

print("\nR3 — reality profile along t OFF the line (sigma=0.30 control)")
for tt in [5.0, 7.067, 8.0, 10.0, 10.511, 12.0]:
    E = np.linalg.eigvals(Lmat(0.30 + 1j * tt))
    E = E[np.argsort(-np.abs(E))][:8]
    print(f"  t={tt:6.3f}: mean|Im| top8 = {np.mean(np.abs(np.imag(E))):.4f}   "
          f"max|Im| = {np.max(np.abs(np.imag(E))):.4f}")
