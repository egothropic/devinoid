#!/usr/bin/env python3
# THE-CARDINAL-ZERO — the complete reach: at a cardinal zero the
# boundary read's VALUE channel vanishes at its own node
# (zeta(2s,1) = zeta(rho) = 0). Is the kernel state held by the
# derivative channel alone?
#
#   C1  seat eigenfunction's boundary data: v(0), v'(0), and the
#       row-0 equation decomposed by channel
#   C2  channel shares at the seat: who holds the state —
#       bulk vs derivative-channel magnitudes
#   C3  cuspidal contrast: at sigma=1/2, zeta(2s,1) != 0 —
#       both channels alive (the vanishing is the SCATTERING
#       seat's own datum)
#   C4  node-locality: zeta(2s,z+1) nonzero for z>0 — the
#       zero lives exactly at the node
import numpy as np, mpmath as mp
mp.mp.dps = 50

M = 60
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
d0 = D[0, :]
e0 = np.zeros(nn); e0[0] = 1.0

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def Lmat(s, NC=4000):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    bulk0 = None
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def seat_vec(s):
    L = Lmat(s)
    w, V = np.linalg.eig(L)
    i = int(np.argmin(np.abs(w - 1)))
    return w[i], V[:, i], L

gam1 = float(mp.zetazero(1).imag) / 2

print("=" * 70)
print("C1/C2 — seat eigenfunction boundary data + channel shares")
s = 0.25 + 1j * gam1
lam, v, L = seat_vec(s)
v0 = v[0]; vp0 = d0 @ v
row0 = (L @ v)[0]
ns_ = np.arange(1, 4000)
y = 1.0 / (0.0 + ns_); wgt = (0.0 + ns_) ** (-2 * s)
R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
bulk0 = wgt @ (R @ v)
val0 = complex(mp.zeta(2 * s, 1)) * v0
der0 = complex(mp.zeta(2 * s + 1, 1)) * vp0
print(f"  |lam-1| = {abs(lam-1):.2e}")
print(f"  v(0) = {v0:+.4f}   v'(0) = {vp0:+.4f}")
print(f"  (Lv)(0) = {row0:+.4f}   vs v(0) = {v0:+.4f}")
print(f"  channel shares of (Lv)(0):")
print(f"    bulk       {bulk0:+.4f}   |.|={abs(bulk0):.3f}")
print(f"    value ch.  {val0:+.4f}   |.|={abs(val0):.3e}  "
      f"<- zeta(rho) factor")
print(f"    deriv ch.  {der0:+.4f}   |.|={abs(der0):.3f}")
print(f"    sum        {bulk0+val0+der0:+.4f}")

print()
print("=" * 70)
print("C3 — cuspidal contrast at sigma=1/2, t=13.77975")
s = 0.5 + 1j * 13.77975
lam, v, L = seat_vec(s)
v0 = v[0]; vp0 = d0 @ v
val0 = complex(mp.zeta(2 * s, 1)) * v0
der0 = complex(mp.zeta(2 * s + 1, 1)) * vp0
print(f"  |lam-1| = {abs(lam-1):.2e}")
print(f"  zeta(2s,1) = {complex(mp.zeta(2*s,1)):+.4f}  "
      f"(NONZERO — value channel alive)")
print(f"  value ch. |.|={abs(val0):.3f}   deriv ch. "
      f"|.|={abs(der0):.3f}")

print()
print("=" * 70)
print("C4 — node-locality of the vanishing")
s = 0.25 + 1j * gam1
for z in [0.0, 1e-4, 1e-3, 1e-2, 0.1, 0.5]:
    zv = complex(mp.zeta(2 * s, z + 1))
    print(f"  z={z:8.4f}: |zeta(2s, z+1)| = {abs(zv):.4e}")
