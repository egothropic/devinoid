#!/usr/bin/env python3
# THE-TAIL-ARITHMETIC — is the unpaid tail the boundary read's own
# next rung?
#
#   Model: delta-lambda_n = u^T dL_n v ~ (v''(0)/2)(Sum u_i)(z+n)^{-2s-2}
#          => delta_n ~ n^{-2s-2},  tail ~ a*zeta(2s+2, NC)
#
#   A1  phase unwound: delta_n * n^{+2it} should have CONSTANT phase —
#       the r=0.75 "drift" is the orbit weight's own rotation, and its
#       slope per log n should be -2t = -gamma_1 (the seat's height)
#   A2  modulus: delta_n * n^{2s+2} -> constant a (converging in 1/n)
#   A3  the coefficient named: a = (v''(0)/2)*(Sum u_i) — the
#       eigenfunction's boundary curvature times the left mass
#   A4  the tail-sum: lambda(4000)-lambda(1000) vs a*zeta(2s+2)-segment
#   A5  cuspidal contrast: same analysis where the landing is flat —
#       is a=0 there (why no tail is needed)?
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
dd0 = D2[0, :]          # second derivative at z=0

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

def eigpair(L, tgt):
    w, V = np.linalg.eig(L)
    i = int(np.argmin(np.abs(w - tgt)))
    lam, v = w[i], V[:, i]
    w2, U = np.linalg.eig(L.T)
    j = int(np.argmin(np.abs(w2 - lam)))
    u = U[:, j]
    return lam, v, u / (u @ v)

def atom_responses(s, lam, v, u, ns):
    out = np.empty(len(ns), dtype=complex)
    for k, n in enumerate(ns):
        dL = bulk(s, n, n + 1)
        out[k] = u @ (dL @ v)
    return out

gam1 = float(mp.zetazero(1).imag) / 2
SEAT = 0.25 + 1j * gam1
CUSP = 0.50 + 1j * 13.77975
NC0 = 1000
Ns = np.arange(NC0, NC0 + 300)

print("=" * 70)
print("A1–A3 — the per-atom law at seat 1: n^{-(2s+2)} exactly?")
L = Lmat(SEAT, NC0)
lam, v, u = eigpair(L, 1.0)
print(f"  lambda = {lam:.8f}")
dl = atom_responses(SEAT, lam, v, u, Ns)

# unwind the predicted phase: delta_n * n^{+2it} should be phase-flat
tt = SEAT.imag
unwound = dl * Ns ** (2j * tt)
r_raw = np.abs(np.mean(np.exp(1j * np.angle(dl))))
r_unw = np.abs(np.mean(np.exp(1j * np.angle(unwound))))
print(f"  phase coherence raw (r)      = {r_raw:.4f}")
print(f"  phase coherence unwound      = {r_unw:.4f}   "
      f"(->1 confirms phase = the weight's own -2t*ln n)")
# measured slope of arg vs ln n
ph = np.unwrap(np.angle(dl))
sl = np.polyfit(np.log(Ns), ph, 1)[0]
print(f"  arg(delta_n) vs ln n slope   = {sl:.4f}   "
      f"(predicted -2t = {-2*tt:.4f} = -gamma_1)")

# modulus: delta_n * n^{2s+2} -> a
amp = dl * Ns ** (2 * SEAT + 2)
a_meas = np.mean(amp[-50:])
print(f"\n  delta_n * n^{{2s+2}} -> {a_meas:+.5f}   "
      f"(last-50 mean; spread {np.std(amp[-50:]):.2e})")
vpp = dd0 @ v                       # v''(0) via collocation 2nd deriv
sumu = np.sum(u)
a_pred = vpp * sumu / 2
print(f"  predicted a = v''(0)*Sum(u)/2 = {a_pred:+.5f}")
print(f"     v''(0) = {vpp:+.4f}   Sum(u) = {sumu:+.4f}")
print(f"  ratio meas/pred = {a_meas/a_pred:+.4f}")

print()
print("A4 — the tail segment: actual vs a*zeta(2s+2,·) difference")
lam4 = np.linalg.eigvals(Lmat(SEAT, 4000))
lam4 = lam4[np.argmin(np.abs(lam4 - 1))]
actual = lam4 - lam
seg = a_meas * (mp.zeta(2*SEAT+2, NC0) - mp.zeta(2*SEAT+2, 4000))
print(f"  actual   lambda(4000)-lambda(1000) = {actual:+.4e}")
print(f"  a*[zeta(2s+2,1000)-zeta(2s+2,4000)] = {complex(seg):+.4e}")
print(f"  ratio = {actual/complex(seg):+.4f}")

print()
print("=" * 70)
print("A5 — cuspidal contrast: why does the spectral line need no tail?")
L5 = Lmat(CUSP, NC0)
lam5, v5, u5 = eigpair(L5, 1.0)
print(f"  lambda = {lam5:.8f}   (lands at floor already)")
dl5 = atom_responses(CUSP, lam5, v5, u5, Ns)
tt5 = CUSP.imag
unw5 = dl5 * Ns ** (2j * tt5)
amp5 = dl5 * Ns ** (2 * CUSP + 2)
vpp5 = dd0 @ v5
sumu5 = np.sum(u5)
la5 = np.polyfit(np.log(Ns), np.log(np.abs(dl5) + 1e-30), 1)[0]
print(f"  |delta_n| ~ n^{la5:.3f}   (seat: -2.499)")
print(f"  v''(0) = {vpp5:+.4f}   Sum(u) = {sumu5:+.4f}   "
      f"a_pred = {vpp5*sumu5/2:+.4f}")
print(f"  delta_n*n^{{2s+2}} last-50 mean = {np.mean(amp5[-50:]):+.5f}")
r5u = np.abs(np.mean(np.exp(1j*np.angle(unw5 + 1e-30))))
print(f"  unwound coherence r = {r5u:.4f}")
