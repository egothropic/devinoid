#!/usr/bin/env python3
# THE-PROOF-PROBE — which proof-ingredients exist inside the object?
#
#   X1  Newton identities: is Z_C trace-generated?
#       det(1-L) = exp(-Sum_j tr(L^j)/j) — convergence in J would
#       make the determinant's coefficients TRACE data (orbit-counted
#       in the Ruelle sense — the 2-face's integrality route).
#   X2  the traces themselves — printed for structure.
#   X3  the push exclusion: corrected lam_inf's Im=0 crossings
#       (beats) happen off-lattice too — but is Re=+1 reached only
#       on the lattices? The push value at each beat crossing.
#   X4  positivity: is the seat eigenfunction essentially real?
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
D2 = D @ D
dd0 = D2[0, :]

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def bulk(s, n_lo, n_hi):
    ns_ = np.arange(n_lo, n_hi)
    if len(ns_) == 0: return np.zeros((nn, nn), dtype=complex)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
    return Mz

def Lmat(s, NC=4000):
    Mz = bulk(s, 1, NC)
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

gam1 = float(mp.zetazero(1).imag) / 2
SEAT = 0.25 + 1j * gam1

print("=" * 70)
print("X1 — Newton identities: det(1-L) = exp(-Sum tr(L^j)/j)?")
s = 0.3 + 1j * 7.0
L = Lmat(s)
det_direct = np.linalg.det(np.eye(nn) - L)
Lk = np.eye(nn, dtype=complex)
sacc = 0j
traces = []
for j in range(1, 13):
    Lk = Lk @ L
    tr = np.trace(Lk)
    traces.append(tr)
    sacc += tr / j
    est = np.exp(-sacc)
    print(f"  J={j:2d}: tr(L^j) = {tr:+.4e}   "
          f"exp-sum = {est:.6e}   ratio vs det = {abs(est/det_direct):.4f}")
print(f"  det direct = {det_direct:.6e}")

print()
print("=" * 70)
print("X2 — trace values for structure (s = 0.25+7.067i)")
L2 = Lmat(SEAT)
Lk = np.eye(nn, dtype=complex)
for j in range(1, 7):
    Lk = Lk @ L2
    print(f"  tr(L^{j}) = {np.trace(Lk):+.6e}")

print()
print("=" * 70)
print("X3 — the push exclusion: Re at every Im=0 (beat) crossing")
NCC = 1500
def corrected_nearest(s):
    L = Lmat(s, NCC)
    w, V = np.linalg.eig(L)
    w2, U = np.linalg.eig(L.T)
    i = int(np.argmin(np.abs(w - 1)))
    lam, v = w[i], V[:, i]
    j = int(np.argmin(np.abs(w2 - lam)))
    u = U[:, j] / (U[:, j] @ v)
    a = (dd0 @ v) * np.sum(u) / 2
    return lam + a * complex(mp.zeta(2 * s + 2, NCC))
sigs = np.arange(0.10, 0.45, 0.01)
print("  t       beat sigma (Im=0)   Re(lam_inf-1) at beat")
for t in np.concatenate([[gam1],
        np.arange(6.0, 13.0, 0.75)]):
    prev = None
    beats = []
    for sg in sigs:
        l = corrected_nearest(sg + 1j * t) - 1
        if prev is not None and np.sign(l.imag) != np.sign(prev.imag):
            beats.append((sg, l.real))
        prev = l
    tag = " (seat)" if abs(t - gam1) < 0.01 else ""
    for sg, re in beats:
        print(f"  t={t:5.2f}{tag:7s}  sigma={sg:.3f}          {re:+.4f}")

print()
print("=" * 70)
print("X4 — positivity: is the seat eigenfunction essentially real?")
L = Lmat(SEAT)
w, V = np.linalg.eig(L)
i = int(np.argmin(np.abs(w - 1)))
v = V[:, i]
ph = np.exp(-1j * np.angle(v[np.argmax(np.abs(v))]))
vr = v * ph
print(f"  |v| range: {np.abs(v).min():.3e} .. {np.abs(v).max():.3e}")
print(f"  Im after phase-stripping: max |Im v| = "
      f"{np.abs(vr.imag).max():.3e}  (scale {np.abs(v).max():.3e})")
print(f"  sign changes in Re v: "
      f"{int(np.sum(np.diff(np.sign(vr.real)) != 0))}")
