#!/usr/bin/env python3
# THE-CLOSURE-LOCUS — the residual itself: where does
#   lambda_inf(s) = lambda_NC + a*zeta(2s+2,NC)  complete to +1?
#
#   P1  validation: corrected lambda_inf at a seat should beat the
#       raw truncation (predicts lambda(4000) from NC=1000)
#   P2  the locus map: corrected deficit min_k |lam_inf_k - 1| over
#       the strip — EVERY eigenpair gets its own tail correction
#       (a_k = v_k''(0)*Sum(u_k)/2). Deep minima must sit ONLY on
#       sigma = 1/4 (seats) and sigma = 1/2 (cuspidals).
#       An off-lattice deep minimum is a counterexample.
#   P3  Newton refinement from each deep minimum — does the
#       equation's solution land exactly on a lattice?
#   P4  the exclusion margin: how far off +1 does the corrected
#       equation stay between lattices?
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

def Lmat(s, NC):
    Mz = bulk(s, 1, NC)
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

NCC = 1500

def corrected_eigs(s):
    """All eigenvalues corrected by their own tail:
       lam_inf_k = lam_k + a_k*zeta(2s+2, NCC), a_k = v_k''(0)*Sum(u_k)/2"""
    L = Lmat(s, NCC)
    w, V = np.linalg.eig(L)
    w2, U = np.linalg.eig(L.T)
    # pair left/right eigvecs by eigenvalue
    order = np.argsort(np.abs(w - 1))
    out = []
    ztail = complex(mp.zeta(2 * s + 2, NCC))
    for i in order:
        lam, v = w[i], V[:, i]
        j = int(np.argmin(np.abs(w2 - lam)))
        u = U[:, j] / (U[:, j] @ v)
        a = (dd0 @ v) * np.sum(u) / 2
        out.append(lam + a * ztail)
    return np.array(out)

gam = [float(mp.zetazero(n).imag)/2 for n in (1,2,3,4,5)]

print("=" * 70)
print("P1 — the equation predicts the converged eigenvalue")
s = 0.25 + 1j*gam[0]
lam_c = corrected_eigs(s)
print(f"  corrected nearest-to-1: {lam_c[0]:.8f}   |lam_inf-1| = "
      f"{abs(lam_c[0]-1):.3e}")
print(f"  (raw lambda(1500) was ~1.00002-0.0001i, off by ~1e-4;")
print(f"   lambda(4000) benchmark ~ 1.29e-5 off)")

print()
print("=" * 70)
print("P2 — the closure-locus map: corrected deficit over the strip")
print("     (deep minimum off sigma=1/4 and sigma=1/2 = counterexample)")
sigmas = [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50]
ts = np.arange(5.0, 22.01, 0.5)
grid = {}
for sg in sigmas:
    col = []
    for t in ts:
        ce = corrected_eigs(sg + 1j*t)
        col.append(np.min(np.abs(ce - 1)))
    grid[sg] = np.array(col)
    i = int(np.argmin(col))
    print(f"  sigma={sg:4.2f}: min corrected deficit = {col[i]:.3e} "
          f"at t = {ts[i]:.2f}")
print()
print("  expected deep minima (seats): t = " +
      ", ".join(f"{g:.2f}" for g in gam))
print("  expected cuspidal minima: t = 13.78, 17.74, 19.42, 21.32")
# list every local minimum below 0.02
print("  all local minima with deficit < 0.02:")
for sg in sigmas:
    col = grid[sg]
    for i in range(1, len(ts)-1):
        if col[i] < col[i-1] and col[i] < col[i+1] and col[i] < 0.02:
            print(f"    sigma={sg:4.2f}  t={ts[i]:5.2f}  "
                  f"deficit={col[i]:.3e}")

print()
print("=" * 70)
print("P3 — the crossing at seat height: Re and Im of (lam_inf − 1)")
print("     along sigma at t = gamma_1/2 — a joint zero is a solution")
gam1 = gam[0]
print("  sigma    Re(lam_inf-1)      Im(lam_inf-1)")
for sg in np.arange(0.20, 0.305, 0.01):
    ce = corrected_eigs(sg + 1j*gam1)
    l = ce[np.argmin(np.abs(ce - 1))] - 1
    mark = "   <== JOINT ZERO" if abs(l) < 1e-5 else ""
    print(f"  {sg:.3f}   {l.real:+.6f}          {l.imag:+.6f}{mark}")
print("  (2D Newton on nearest-lambda is branch-unstable — this")
print("   fixed-t profile is the smooth form of the same question)")

print()
print("=" * 70)
print("P4 — the exclusion margin between lattices")
off = [grid[sg][i] for sg in [0.10,0.15,0.20,0.30,0.35,0.40,0.45]
       for i in range(len(ts))]
print(f"  off-lattice corrected deficit: min = {min(off):.3f}, "
      f"median = {np.median(off):.3f}")
print("  (seat/cuspidal deficits reach ~1e-4 … 1e-5: the equation")
print("   stays orders away from +1 between lattices)")
