#!/usr/bin/env python3
# THE-ANALYTIC-OBJECT — is the seat-carrying eigenbranch
# lambda*(s) holomorphic? If yes, the residual clause is
# classical function theory: the real-locus of a holomorphic
# function, and the joint Re/Im zero is a simple zero of an
# analytic object.
#
#   A1  Cauchy-Riemann: is lambda* holomorphic in s?
#       (compare d/dsigma vs d/d(it))
#   A2  derivative at seats: |lam'|, arg lam' — universal
#       approach direction?
#   A3  level-curve orthogonality at the seat: gradients of
#       Re(lam-1), Im(lam-1) — perpendicular contours?
#   A4  cuspidal line joint structure: Re/Im at sigma=1/2
#       dips — same transversal zero shape?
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

def Lmat(s, NC=1500):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def near1(s, guess=None):
    w = np.linalg.eigvals(Lmat(s))
    c = 1.0 if guess is None else guess
    return w[np.argmin(np.abs(w - c))]

gam = [float(mp.zetazero(n).imag) / 2 for n in range(1, 6)]

print("=" * 70)
print("A1 — Cauchy-Riemann: holomorphic eigenbranch?")
h = 2e-3
for s in [0.25 + 1j * gam[0], 0.25 + 1j * 9.0, 0.20 + 1j * 11.0,
          0.30 + 1j * 11.0, 0.5 + 1j * 13.77975]:
    l0 = near1(s)
    lp_s = near1(s + h, l0); lm_s = near1(s - h, l0)
    lp_t = near1(s + 1j * h, l0); lm_t = near1(s - 1j * h, l0)
    dsig = (lp_s - lm_s) / (2 * h)
    dt = (lp_t - lm_t) / (2j * h)          # d/d(it) = (1/i) d/dt
    cr = abs(dsig - dt) / (abs(dsig) + 1e-30)
    print(f"  s={s:.3f}: d/dsig={dsig:+.4f}  d/d(it)={dt:+.4f}"
          f"   CR residual {cr:.2e}")

print()
print("=" * 70)
print("A2 — derivative at the seats: |lam'|, arg lam'")
for n, g in enumerate(gam):
    s = 0.25 + 1j * g
    l0 = near1(s)
    lp = near1(s + h, l0); lm = near1(s - h, l0)
    dl = (lp - lm) / (2 * h)
    print(f"  seat {n+1} (t={g:.2f}): lam' = {dl:+.4f}   "
          f"|lam'|={abs(dl):.4f}   arg={np.degrees(np.angle(dl)):+.1f} deg")

print()
print("=" * 70)
print("A3 — level-curve orthogonality at seat 1")
s0 = 0.25 + 1j * gam[0]
for hh in [5e-3]:
    l0 = near1(s0)
    def f(sg, tt):
        return near1(sg + 1j * tt, l0) - 1
    # gradient of Re and Im parts in (sigma,t)
    gRe = np.array([(f(s0.real + hh, s0.imag).real -
                     f(s0.real - hh, s0.imag).real) / (2 * hh),
                    (f(s0.real, s0.imag + hh).real -
                     f(s0.real, s0.imag - hh).real) / (2 * hh)])
    gIm = np.array([(f(s0.real + hh, s0.imag).imag -
                     f(s0.real - hh, s0.imag).imag) / (2 * hh),
                    (f(s0.real, s0.imag + hh).imag -
                     f(s0.real, s0.imag - hh).imag) / (2 * hh)])
    dot = gRe @ gIm / (np.linalg.norm(gRe) * np.linalg.norm(gIm))
    print(f"  grad Re = {gRe}, grad Im = {gIm}")
    print(f"  cos(angle between level curves) = {dot:+.4f}  "
          f"(0 = orthogonal, holomorphic)")

print()
print("=" * 70)
print("A4 — cuspidal line joint structure, sigma=0.5, t=13.77975")
for sg in [0.42, 0.46, 0.49, 0.50, 0.51]:
    s = sg + 1j * 13.77975
    l = near1(s)
    print(f"  sigma={sg}: lam-1 = {l-1:+.4e}   "
          f"|Re|={abs((l-1).real):.2e} |Im|={abs((l-1).imag):.2e}")
