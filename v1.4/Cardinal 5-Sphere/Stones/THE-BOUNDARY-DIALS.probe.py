#!/usr/bin/env python3
# THE-BOUNDARY-DIALS — the boundary read has two channels:
#   zeta(2s,.)  reads phi(0)   (value channel,     e0)
#   zeta(2s+1,.) reads phi'(0) (derivative channel, d0)
# The pairing rewrites these coefficients. If the seat's DEPTH is a
# boundary-weight condition, dialing c1 (value) / c2 (derivative)
# should move the seat-line sigma — exposing the confinement law.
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
def Lmat(s, c1=1.0, c2=1.0):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += c1 * complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + c2 * complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz
def minE1(s, c1=1.0, c2=1.0):
    return np.min(np.abs(np.linalg.eigvals(Lmat(s, c1, c2)) - 1.0))

g1 = float(mp.zetazero(1).imag); t = g1 / 2
sigmas = [0.18, 0.21, 0.235, 0.25, 0.265, 0.28, 0.32]

print("D1 — seat position vs VALUE-channel dial c1 (c2=1)")
for c1 in [0.0, 0.25, 0.5, 1.0, 1.5, 2.0]:
    row = [minE1(sg + 1j * t, c1=c1) for sg in sigmas]
    i = int(np.argmin(row))
    print(f"  c1={c1:4.2f}: argmin sigma={sigmas[i]:.3f}  min|E-1|={row[i]:.4f}"
          f"   profile={np.round(row, 3)}")

print("\nD2 — seat position vs DERIVATIVE-channel dial c2 (c1=1)")
for c2 in [0.0, 0.5, 1.0, 1.5, 2.0]:
    row = [minE1(sg + 1j * t, c2=c2) for sg in sigmas]
    i = int(np.argmin(row))
    print(f"  c2={c2:4.2f}: argmin sigma={sigmas[i]:.3f}  min|E-1|={row[i]:.4f}"
          f"   profile={np.round(row, 3)}")

print("\nD3 — kill the bulk's boundary-adjacent weights? sanity of the dial")
row = [minE1(sg + 1j * t, c1=1.0, c2=1.0) for sg in sigmas]
print(f"  unperturbed: argmin={sigmas[int(np.argmin(row))]:.3f}  min={min(row):.5f}")

print("\nD4 — height response: does c1 move the seat in t as well?")
for c1 in [0.5, 1.0, 1.5]:
    ts = np.linspace(6.6, 7.5, 10)
    row = [minE1(0.25 + 1j * tt, c1=c1) for tt in ts]
    i = int(np.argmin(row))
    print(f"  c1={c1}: argmin t={ts[i]:.3f}  min={row[i]:.4f}")

print("\nD5 — FINE DIAL: the seat's sigma is a smooth function of c1")
sigs = np.linspace(0.20, 0.30, 9)
ts2 = np.linspace(6.5, 7.6, 12)
for c1 in [0.90, 0.95, 0.98, 1.00, 1.02, 1.05, 1.10]:
    best = (1e9, None, None)
    for sg in sigs:
        for tt in ts2:
            v = minE1(sg + 1j * tt, c1=c1)
            if v < best[0]:
                best = (v, sg, tt)
    print(f"  c1={c1:5.2f}: seat dip -> sigma={best[1]:.3f} t={best[2]:.3f}  min|E-1|={best[0]:.4f}")
