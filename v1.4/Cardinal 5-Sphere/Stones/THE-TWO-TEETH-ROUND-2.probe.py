#!/usr/bin/env python3
# THE-TWO-TEETH, ROUND 2 — the teeth meet the instrument again.
#
#   U1  next rung: winding census [18,22] — seats 6,7 (t=18.79, 20.46)
#   U2  the 14.42 red: correct even-sector values in det(1+L_s)
#   U3  blind census: does the instrument COMPUTE the Maass spectrum?
#   U4  sigma-graded accretion exponent: NC^{-2} predicted at sigma=1/2
#   U5  the dial at seat 4: coefficient-criticality beyond seat 1
#   U6  det(1-L_s^2) = det(1-L_s)*det(1+L_s) — internal consistency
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

def Lmat(s, c1=1.0, c2=1.0, NC=4000):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += c1 * complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + c2 * complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def Dz(s, **kw):     return np.linalg.det(np.eye(nn) - Lmat(s, **kw))
def Dplus(s, **kw):  return np.linalg.det(np.eye(nn) + Lmat(s, **kw))
def minE1(s, **kw):  return np.min(np.abs(np.linalg.eigvals(Lmat(s, **kw)) - 1.0))

def winding(fn, a, b, c, dd, steps=120):
    path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
    pts = []
    for p, q in zip(path[:-1], path[1:]):
        pts += [p + (q - p) * k / steps for k in range(steps)]
    z = np.array([fn(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2*np.pi)

gam = [float(mp.zetazero(n).imag)/2 for n in (1, 2, 3, 4, 5, 6, 7)]

print("=" * 70)
print("U1 — next rung: winding census on [18,22] (seats 6,7)")
w_line = winding(Dz, 0.20, 0.30, 18.0, 22.0)
w_full = winding(Dz, 0.05, 0.45, 18.0, 22.0)
r_full = winding(lambda s: Dz(s)/complex(mp.zeta(2*s)), 0.05, 0.45, 18.0, 22.0)
print(f"  D-winding  line strip: {w_line:+.1f}  (expect −2)")
print(f"  D-winding  full strip: {w_full:+.1f}  (expect −2)")
print(f"  R-winding  full strip: {r_full:+.1f}  (0 ⟹ extends)")
for i, t in enumerate(gam[5:], 6):
    print(f"  seat {i}: |D(1/4+{t:.4f}i)| = {abs(Dz(0.25+1j*t)):.3e}")

print()
print("=" * 70)
print("U2 — the 14.42 red: correct even-sector eigenvalues in det(1+L)")
print("     (14.42051 was a garbled table value; the third even is")
print("      r = 14.35851 — the red may be a lookup, not the instrument)")
for t, sector in [(14.42051, 'even?'), (14.35851, 'even'),
                  (16.13807, 'even'), (16.64426, 'even'),
                  (18.18092, 'even'), (21.31579, 'odd ')]:
    vm = abs(Dz(0.5 + 1j*t)); vp = abs(Dplus(0.5 + 1j*t))
    print(f"  r={t:8.5f} [{sector}]: |det(1−L)| = {vm:.3e}   "
          f"|det(1+L)| = {vp:.3e}")

print()
print("=" * 70)
print("U3 — blind census: local minima of |det(1±L)| on sigma=1/2")
print("     the instrument computes the spectrum; we compare AFTER")
ts = np.arange(8.0, 22.01, 0.05)
vm_ = np.array([abs(Dz(0.5 + 1j*t)) for t in ts])
vp_ = np.array([abs(Dplus(0.5 + 1j*t)) for t in ts])
def minima(v):
    return [(ts[i], v[i]) for i in range(1, len(v)-1)
            if v[i] < v[i-1] and v[i] < v[i+1] and v[i] < 0.05]
print("  det(1−L) dips (odd sector expected):")
for t, v in minima(vm_):
    print(f"    t = {t:6.2f}   |D| = {v:.2e}")
print("  det(1+L) dips (even sector expected):")
for t, v in minima(vp_):
    print(f"    t = {t:6.2f}   |D+| = {v:.2e}")
print("  literature: odd 13.78, 17.74, 19.42, 21.32 ;")
print("              even 9.53, 12.17, 14.36, 16.14, 16.64, 18.18, 19.48")

print()
print("=" * 70)
print("U4 — sigma-graded accretion: the exponent is POSITION-graded")
print("     resummation order 2*sigma+1: NC^{-3/2} at sigma=1/4 seats,")
print("     NC^{-2} predicted at sigma=1/2 cuspidal seats")
print("  sigma=1/4, seat 1 (control):")
row = [minE1(0.25 + 1j*gam[0], NC=nc) for nc in [500, 1000, 2000, 4000]]
rat = [row[i]/row[i+1] for i in range(3)]
print(f"    min|E-1|: {[f'{v:.2e}' for v in row]}  ratios {[f'{r:.2f}' for r in rat]}")
print("  sigma=1/2, odd cuspidal r=13.77975:")
row = [minE1(0.5 + 1j*13.77975, NC=nc) for nc in [500, 1000, 2000, 4000]]
rat = [row[i]/row[i+1] for i in range(3)]
print(f"    min|E-1|: {[f'{v:.2e}' for v in row]}  ratios {[f'{r:.2f}' for r in rat]}")
print("  ratio ~2.83 = 2^{3/2} at sigma=1/4 ; ~4.00 = 2^2 at sigma=1/2")
print("  sigma=1/2, even cuspidal r=9.5337 in det(1+L): land -1 instead")
row = [np.min(np.abs(np.linalg.eigvals(Lmat(0.5 + 1j*9.5337, NC=nc)) + 1.0))
       for nc in [500, 1000, 2000, 4000]]
rat = [row[i]/row[i+1] for i in range(3)]
print(f"    min|E+1|: {[f'{v:.2e}' for v in row]}  ratios {[f'{r:.2f}' for r in rat]}")

print()
print("=" * 70)
print("U5 — the dial at seat 4: does a FRESH seat slide under c1?")
print("     (BOUNDARY-DIALS moved seat 1; is the response universal?)")
sigs = np.linspace(0.20, 0.30, 21)
for c1 in [0.98, 1.00, 1.02]:
    row = [minE1(sg + 1j*gam[3], c1=c1) for sg in sigs]
    i = int(np.argmin(row))
    print(f"  c1={c1:4.2f}: argmin sigma={sigs[i]:.3f}  min|E-1|={row[i]:.4f}")

print()
print("=" * 70)
print("U6 — internal consistency: det(1-L^2) = det(1-L)*det(1+L)?")
for s in [0.3 + 1j*7.0, 0.2 + 1j*11.0, 0.4 + 1j*13.0]:
    L = Lmat(s)
    d2 = np.linalg.det(np.eye(nn) - L @ L)
    dp = Dz(s) * Dplus(s)
    print(f"  s={s}: det(1-L^2) = {d2:.6e}   prod = {dp:.6e}   "
          f"ratio = {abs(d2/dp):.6f}")
