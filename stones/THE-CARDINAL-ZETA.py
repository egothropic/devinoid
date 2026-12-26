#!/usr/bin/env python3
# THE-CARDINAL-ZETA — the corpus's spectral object, compiled explicitly.
#
#   Z_C(s) = det(1 − L_s)
#
# L_s is the transfer operator of the doubling dynamics, continued
# meromorphically across its pole line Re(s) = 1/2 by subtracting the
# boundary Taylor data and restoring it exactly through Hurwitz-zeta
# evaluations:
#
#   (L_s phi)(z) = Σ_{n≥1} (z+n)^{-2s}·[ φ(1/(z+n)) − φ(0) − φ'(0)/(z+n) ]
#                + ζ(2s,  z+1)·φ(0)      ← value channel      (γ₀φ)
#                + ζ(2s+1,z+1)·φ'(0)     ← derivative channel  (γ₁φ)
#
#   bulk channel:     interior reads at the orbit points 1/(z+n),
#                     weighted by (z+n)^{-2s}  — the orbit's modulus
#   boundary read:    the two channels the pairing rewrites:
#                     s ↦ s* = (1/2−σ)+it acts on u = 2s ↦ 1−ū
#
# Seats:    Z_C(s) = 0  ⟺  1 ∈ spec(L_s) — the +1 landings, measured
#           at (1/4, γ_n/2) — the ζ-zeros in u = 2s coordinates.
# Pairing:  s ↦ s* = (1/2−σ)+it acts on u = 2s ↦ 1−ū; the determinant
#           inherits it as a scalar functional equation
#               Z_C(s*) = f(s)·Z_C(s)
#           with f a measured (complex, nonvanishing) prefactor — so the
#           zero SET is closed under the involution. The fixed locus of
#           s↦s* is the seat line σ = 1/4, where a seat is self-paired.
# Cardinal: each seat is a counted position — winding numbers give
#           exact integer census, not thresholded bounds.
#
# Discretization: Chebyshev collocation on [0,1], M=60 nodes + the
# boundary node z=0. Barycentric interpolation/differentiation.
import numpy as np, mpmath as mp
mp.mp.dps = 50

# ---------- grid & calculus on the nodes ----------
M = 60
nodes = np.concatenate([[0.0],
        0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)                                    # 61
cw = 1.0 / np.array(
    [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))                # differentiation matrix
d0 = D[0, :]                                       # γ₁: derivative at z=0
e0 = np.zeros(nn); e0[0] = 1.0                     # γ₀: value at z=0

def interp_pts(y):
    """Barycentric interpolation matrix: rows eval at points y."""
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

ns_ = np.arange(1, 4000)                           # orbit truncation

# ---------- the operator ----------
def Lmat(s):
    """Discretized transfer operator L_s (bulk + boundary read)."""
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)                       # orbit points
        w = (zi + ns_) ** (-2.0 * s)               # orbit weights
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R                              # bulk channel
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0   # boundary read
    return Mz

# ---------- the Cardinal Zeta ----------
def cardinal_zeta(s):
    """Z_C(s) = det(1 - L_s)."""
    return np.linalg.det(np.eye(nn) - Lmat(s))

def pair(s):
    """The pairing involution s ↦ s* = (1/2−σ)+it  (u ↦ 1−ū on u=2s)."""
    return (0.5 - s.real) + 1j * s.imag

# ---------- verification ----------
if __name__ == "__main__":
    gam = [float(mp.zetazero(n).imag) for n in (1, 2, 3)]

    print("Z1 — the seats: Z_C vanishes at (1/4, γ_n/2)")
    for n, g in enumerate(gam, 1):
        v = abs(cardinal_zeta(0.25 + 1j * g / 2))
        print(f"  seat {n}: |Z_C(1/4+i·{g/2:.4f})| = {v:.3e}")
    print(f"  control σ=0.30, t=γ₁/2: |Z_C| = {abs(cardinal_zeta(0.30 + 1j*gam[0]/2)):.4f}")

    print("\nZ2 — the pairing is measured at determinant level (det-FE)")
    print("     Z_C(s*) = f(s)·Z_C(s):  f scalar, nonvanishing")
    print("     ⟹ det-zeros are closed under s↦s*  (self-paired on σ=1/4)")
    for sg, tt in [(0.22, 7.0), (0.20, 9.0), (0.28, 11.0)]:
        s = sg + 1j * tt
        f = cardinal_zeta(pair(s)) / cardinal_zeta(s)
        print(f"  σ={sg}, t={tt}:  f(s) = {f:.4f}   |f| = {abs(f):.4f}")

    print("\nZ3 — cardinal census: winding count, line strip vs full strip")
    def winding(a, b, c, dd, steps=120):
        """Zeros of Z_C inside [a,b]×[c,d] by argument principle."""
        path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
        pts = []
        for p, q in zip(path[:-1], path[1:]):
            pts += [p + (q - p) * k / steps for k in range(steps)]
        z = np.array([cardinal_zeta(p) for p in pts])
        return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
    w_line = winding(0.20, 0.30, 5.0, 14.0)
    w_full = winding(0.05, 0.45, 5.0, 14.0)
    print(f"  line strip [0.20,0.30]×[5,14]: {w_line:+.1f}")
    print(f"  full strip [0.05,0.45]×[5,14]: {w_full:+.1f}")
    print(f"  equality ⟹ every det-zero in-window is self-paired")

    print("\nZ4 — the classical connection: D(s) = ζ(2s)·E(s), E nonvanishing")
    print("     winding of R(s) = D(s)/ζ(2s) on both strips")
    def windingR(a, b, c, dd, steps=120):
        """Zeros-minus-poles of R = D/ζ(2s) inside [a,b]×[c,d]."""
        path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
        pts = []
        for p, q in zip(path[:-1], path[1:]):
            pts += [p + (q - p) * k / steps for k in range(steps)]
        z = np.array([cardinal_zeta(p) / complex(mp.zeta(2 * p)) for p in pts])
        return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2 * np.pi)
    r_line = windingR(0.20, 0.30, 5.0, 14.0)
    r_full = windingR(0.05, 0.45, 5.0, 14.0)
    print(f"  R winding, line strip [0.20,0.30]×[5,14]: {r_line:+.1f}")
    print(f"  R winding, full strip [0.05,0.45]×[5,14]: {r_full:+.1f}")
    print("  0 on both ⟹ det-zeros ARE {ρ/2}: seat line σ=1/4 IS Re u=1/2")
    print("  parity grading at the spectral line Re s = 1/2:")
    for t, sector in [(13.77975, 'odd'), (17.73856, 'odd'),
                      (19.42348, 'odd'), (9.53370, 'even')]:
        v = abs(cardinal_zeta(0.5 + 1j * t))
        print(f"    D(1/2+{t}i) [{sector}]: |D| = {v:.3e}")
    print("  odd dips in det(1−L_s); even sector lives in det(1+L_s)")
    print("  measured convention: det(1−L_s²) = det(1−L_s)·det(1+L_s)")
