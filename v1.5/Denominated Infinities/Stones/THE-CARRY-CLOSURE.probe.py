#!/usr/bin/env python3
# THE-CARRY-CLOSURE — is the accretion deficit literal carry-arrears?
#
#   C1  deficit decomposition: at a seat, does 1 − λ_NC decompose
#       term-by-term as the unpaid tail? First-order eigenvalue
#       response per tail atom n>NC: delta-lambda_n = u^T dL_n v/(u^T v).
#       Carry reading predicts: (a) delta_n ~ n^{-5/2} — the integrand
#       whose sum is the NC^{-3/2} tail; (b) arg(delta_n) coherent —
#       a carry pays toward +1 in ONE direction, not scattered.
#   C2  the f-pole's arithmetic: at the odd cuspidal, f = D(s*)/D(s)
#       has a simple pole. Its residue should be EXACTLY the unpaid
#       partner: Res f = D(partner)/D'(zero) — the absent partner's
#       non-vanishing per unit slope. Checkable entry-by-entry.
#   C3  off-seat control: where no seat exists, does the "carry" still
#       pay coherently? (Scattered phases off-seat = the coherence is
#       the seat's own signature, not a generic tail property.)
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

def bulk(s, n_lo, n_hi):
    """The orbit sum over n in [n_lo, n_hi) only — no boundary read."""
    ns_ = np.arange(n_lo, n_hi)
    if len(ns_) == 0:
        return np.zeros((nn, nn), dtype=complex)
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

def Dz(s): return np.linalg.det(np.eye(nn) - Lmat(s))
def pair(s): return (0.5 - s.real) + 1j * s.imag

def eigpair(L, tgt):
    """Right eigvec v (Lv=lv) and left eigvec u (u^T L = l u^T),
       for the eigenvalue nearest tgt. Bilinear normalization."""
    w, V = np.linalg.eig(L)
    i = int(np.argmin(np.abs(w - tgt)))
    lam, v = w[i], V[:, i]
    w2, U = np.linalg.eig(L.T)
    j = int(np.argmin(np.abs(w2 - lam)))
    u = U[:, j]
    return lam, v, u / (u @ v)

gam1 = float(mp.zetazero(1).imag) / 2
SEAT = 0.25 + 1j * gam1
OFF  = 0.25 + 1j * 11.3
NC0 = 1000

print("=" * 70)
print("C1 — the deficit decomposes as unpaid tail?")
print(f"     seat 1: s = 0.25+{gam1:.4f}i, truncation NC = {NC0}")
L = Lmat(SEAT, NC0)
lam, v, u = eigpair(L, 1.0)
print(f"  lambda_NC = {lam:.8f}   1−lam = {1-lam:.3e}")

blocks = [(1000, 1500), (1500, 2000), (2000, 3000), (3000, 4000)]
pred = 0j
print("  first-order shift per unpaid block:")
for lo, hi in blocks:
    dL = bulk(SEAT, lo, hi)
    dl = (u @ (dL @ v))
    pred += dl
    print(f"    n in [{lo},{hi}): delta-lambda = {dl:+.3e}")
lam2 = np.linalg.eigvals(Lmat(SEAT, 4000))
lam2 = lam2[np.argmin(np.abs(lam2 - 1))]
print(f"  predicted shift sum: {pred:+.3e}")
print(f"  actual  lambda(4000)-lambda({NC0}) = {lam2 - lam:+.3e}")
print(f"  decomposition residual: {abs(pred - (lam2 - lam)):.3e}")

print()
print("C1b — per-atom scaling and phase coherence")
print("     carry prediction: delta_n ~ n^{-5/2} (the tail integrand),")
print("     all phases aligned with (1 - lambda_NC) — coherent payment")
Ns = np.arange(NC0, NC0 + 200)
dl_n = np.empty(len(Ns), dtype=complex)
for k, n in enumerate(Ns):
    dL = bulk(SEAT, n, n + 1)
    dl_n[k] = u @ (dL @ v)
# scaling: |dl_n| ~ n^alpha ?
la = np.polyfit(np.log(Ns), np.log(np.abs(dl_n)), 1)
print(f"  |delta_n| ~ n^{la[0]:.3f}   (carry predicts -2.5)")
phase0 = np.angle(1 - lam)
r = np.abs(np.mean(np.exp(1j * (np.angle(dl_n) - phase0))))
print(f"  phase coherence r vs deficit direction: {r:.4f}  (1 = one-way)")
print(f"  mean arg(delta_n) = {np.angle(np.mean(dl_n)):.4f}   "
      f"arg(1-lam) = {phase0:.4f}")

print()
print("=" * 70)
print("C3 — off-seat control (moved up: do the atoms pay coherently")
print("     where no seat exists?)")
L3 = Lmat(OFF, NC0)
lam3, v3, u3 = eigpair(L3, 1.0)
print(f"  off-seat nearest: lam = {lam3:.6f}   1-lam = {1-lam3:.3e}")
dl3 = np.empty(len(Ns), dtype=complex)
for k, n in enumerate(Ns):
    dL = bulk(OFF, n, n + 1)
    dl3[k] = u3 @ (dL @ v3)
r3 = np.abs(np.mean(np.exp(1j * (np.angle(dl3) - np.angle(1 - lam3)))))
la3 = np.polyfit(np.log(Ns), np.log(np.abs(dl3) + 1e-30), 1)
print(f"  |delta_n| ~ n^{la3[0]:.3f}   phase coherence r = {r3:.4f}")

print()
print("=" * 70)
print("C2 — the f-pole's residue IS the unpaid partner")
sc = 0.5 + 1j * 13.77975
# direct residue: lim_{s->sc} (s - sc) f(s), approached along sigma
for dd in [0.004, 0.002, 0.001, 0.0005]:
    s = sc - dd
    f = Dz(pair(s)) / Dz(s)
    res = (s - sc) * f
    print(f"  (s-sc)*f at sigma={s.real}: {res:+.4f}")
# the claimed decomposition: Res f = D(partner)/D'(sc)
Dp = Dz(pair(sc))
h = 1e-4
Dprime = (Dz(sc + h) - Dz(sc - h)) / (2 * h)
print(f"  D(partner = 0+13.78i) = {Dp:+.4f}")
print(f"  D'(sc)  [FD, sigma-dir] = {Dprime:+.4f}")
print(f"  D(partner)/D' = {Dp / Dprime:+.4f}")
print("  match ⟹ the pole pays exactly the partner's non-vanishing,")
print("  normalized by the zero's slope — the residue IS the")
print("  unpaid-carry amount, arithmetized")
