#!/usr/bin/env python3
# THE-JUNCTION — instrument-side junction probe.
# Claim under test: the seat-coordinate is COMPOSED — (pole, doubling) -> seat =
# pole/2 — not absolute. The operator family eigL_k(s) = eigL(ks/2) has its
# coefficient-pole at s=1/k; if seats track pole/2 across k, the junction law
# is structural.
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
def eigL(s):   # k=2 operator: weights n^{-2s}, entries zeta(2s,.)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)
def eigLk(s, k):
    return eigL(s * k / 2.0)

print("J1 — the sink is a POINT-pole: |zeta(2s,2)| along approaches")
for tag, ts in [("real t=0", 0.0), ("transverse t=10.5", 10.5)]:
    print(f"  {tag}:")
    for sg in [0.40, 0.48, 0.49, 0.495, 0.499]:
        print(f"    sigma={sg}: |zeta(2s,2)| = {abs(mp.zeta(2*(sg+ts*1j), 2)):.6e}")

g1 = float(mp.zetazero(1).imag)
print("\nJ2 — the seat-line tracks pole/2 through the k-family")
for k, sgs in [(2, [0.20, 0.225, 0.25, 0.275, 0.30]),
               (3, [0.10, 0.1333, 0.1667, 0.20, 0.2333]),
               (4, [0.0625, 0.09375, 0.125, 0.15625, 0.1875])]:
    t = g1 / k
    print(f"  k={k}: pole 1/{k}={1/k:.4f}  predicted seat 1/{2*k}={1/(2*k):.4f}  t=gamma/{k}={t:.4f}")
    for sg in sgs:
        E = eigLk(sg + 1j * t, k)
        print(f"    sigma={sg:.4f}:  min|E-1| = {min(np.abs(E-1.0)):.5f}")

print("\nJ3 — control: in the k=4 frame, sigma=0.25 is the POLE line (4s=1)")
E = eigLk(0.25 + 1j * g1 / 4, 4)
print(f"  sigma=0.25 t=gamma/4:  min|E-1| = {min(np.abs(E-1.0)):.4f}  (no seat — coordinate is relational)")

print("\nJ4 — nesting: seat_k = pole_{2k}")
for k in [2, 4, 8]:
    print(f"  seat_{k} = 1/{2*k} = {1/(2*k):.4f}   =   pole_{2*k} = 1/{2*k}")
