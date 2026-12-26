#!/usr/bin/env python3
# THE-TWO-TEETH — probing the two registered open clauses.
#
#   T-D1 (THE-DISCRETENESS-THEOREM): does accretion force integer rungs?
#        kills: off-lattice det-zero at c1=1 exact; fractional accretion
#        law at a true seat; split quadratic in the certified family.
#   T-F1 (THE-GLOBAL-FACTORIZATION): does D = ζ(2s)·C(s)·F(s) hold
#        globally? kills: a winding defect of R on any widened contour;
#        a det-zero off both lattices; D ≠ classical det(1−L_s).
#
# Instrument: the same discretized L_s as THE-CARDINAL-ZETA.py
# (Chebyshev M=60, Hurwitz-resummed boundary read, orbit truncation NC).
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
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 \
               + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz

def Dz(s, NC=4000):    return np.linalg.det(np.eye(nn) - Lmat(s, NC))
def Dplus(s, NC=4000): return np.linalg.det(np.eye(nn) + Lmat(s, NC))
def pair(s):           return (0.5 - s.real) + 1j * s.imag

def winding(fn, a, b, c, dd, steps=120):
    path = ([a + 1j*c, b + 1j*c, b + 1j*dd, a + 1j*dd, a + 1j*c])
    pts = []
    for p, q in zip(path[:-1], path[1:]):
        pts += [p + (q - p) * k / steps for k in range(steps)]
    z = np.array([fn(p) for p in pts])
    return -np.sum(np.diff(np.unwrap(np.angle(np.append(z, z[0]))))) / (2*np.pi)

gam = [float(mp.zetazero(n).imag)/2 for n in (1, 2, 3, 4, 5)]

print("=" * 70)
print("T1 — T-F1 extension hunt: R-winding on a WIDER window")
print("     certified: [5,14] holds seats 1-3;  probe: [14,18] holds 4,5")
w_line = winding(Dz, 0.20, 0.30, 14.0, 18.0)
w_full = winding(Dz, 0.05, 0.45, 14.0, 18.0)
r_full = winding(lambda s: Dz(s)/complex(mp.zeta(2*s)), 0.05, 0.45, 14.0, 18.0)
print(f"  D-winding  line strip [0.20,0.30]×[14,18]: {w_line:+.1f}  (expect −2)")
print(f"  D-winding  full strip [0.05,0.45]×[14,18]: {w_full:+.1f}  (expect −2)")
print(f"  R-winding  full strip [0.05,0.45]×[14,18]: {r_full:+.1f}  (0 ⟹ extends)")
for i, t in enumerate(gam[3:], 4):
    print(f"  seat {i}: |D(1/4+{t:.4f}i)| = {abs(Dz(0.25+1j*t)):.3e}")

print()
print("=" * 70)
print("T2 — the parity complement: det(1+L_s) at the cuspidal census")
print("     Chang–Mayer: det(1−L_s²) = det(1−L_s)·det(1+L_s);")
print("     odd → det(1−L_s), even → det(1+L_s)")
for t, sector in [(13.77975, 'odd'), (17.73856, 'odd'), (19.42348, 'odd'),
                  (9.53370, 'even'), (12.17300, 'even'), (14.42051, 'even')]:
    vm = abs(Dz(0.5 + 1j*t)); vp = abs(Dplus(0.5 + 1j*t))
    print(f"  r={t:8.5f} [{sector:4s}]: |det(1−L)| = {vm:.3e}   "
          f"|det(1+L)| = {vp:.3e}")
print("  even dips in det(1+L) + flat in det(1−L) ⟹ our D IS the")
print("  classical parity factor — identification sub-claim evidence")

print()
print("=" * 70)
print("T3 — the pairing-to-pole question: |f| across σ at t = 13.77975")
print("     det-FE: D(s*) = f(s)·D(s). Cuspidal dip at σ=1/2, partner at")
print("     σ=0 measured NONZERO — so f must be singular AT the dip:")
print("     pole of f carries the unpaired zero, or the FE breaks.")
for sg in [0.42, 0.46, 0.48, 0.49, 0.495, 0.498]:
    s = sg + 1j*13.77975
    d = Dz(s); dp = Dz(pair(s))
    print(f"  σ={sg:5.3f}: |D(s)| = {abs(d):.3e}   |D(s*)| = {abs(dp):.3e}   "
          f"|f| = {abs(dp/d):.3e}")
print("  |f| ~ C/(σ−1/2) approaching the dip ⟹ f has a POLE at the")
print("  cuspidal zero: the pairing survives, pole-carried — the two")
print("  lattices differ by pairing-type, not just position")
print("  contrast, scattering seat t = 7.0674 (self-paired, f finite):")
for sg in [0.20, 0.24, 0.248]:
    s = sg + 1j*gam[0]
    d = Dz(s); dp = Dz(pair(s))
    print(f"  σ={sg:5.3f}: |D(s)| = {abs(d):.3e}   |D(s*)| = {abs(dp):.3e}   "
          f"|f| = {abs(dp/d):.3e}")

print()
print("=" * 70)
print("T4 — T-D1 accretion at FRESH seats (outside the certified window)")
print("     min|λ−1| vs orbit truncation NC — registered law ~C/NC;")
print("     a fractional or stalled law at a true seat kills T-D1")
for t, kind in [(gam[3], 'seat 4'), (gam[4], 'seat 5'), (11.3, 'off-seat')]:
    row = []
    for NC in [500, 1000, 2000, 4000]:
        ev = np.linalg.eigvals(Lmat(0.25 + 1j*t, NC))
        row.append(np.min(np.abs(ev - 1.0)))
    print(f"  {kind:8s} t={t:7.4f}: " +
          "   ".join(f"NC={nc}:{v:.2e}" for nc, v in
                   zip([500, 1000, 2000, 4000], row)))

print()
print("=" * 70)
print("T5 — off-lattice sweep: coarse log|D| map, widened window")
print("     any deep minimum off σ=1/4 and σ=1/2 kills both teeth")
sigs = [0.08, 0.12, 0.16, 0.20, 0.30, 0.34, 0.38, 0.42, 0.46]
tt = np.linspace(14.05, 17.95, 40)
worst = (None, np.inf)
for sg in sigs:
    col = [np.log10(abs(Dz(sg + 1j*t)) + 1e-30) for t in tt]
    i = int(np.argmin(col))
    print(f"  σ={sg:4.2f}: min log10|D| = {col[i]:7.3f} at t = {tt[i]:.3f}")
    if col[i] < worst[1]:
        worst = ((sg, tt[i]), col[i])
print(f"  deepest off-line minimum: {worst[1]:.3f} at {worst[0]}")
print("  (for scale: seat dips reach log10 ~ −5 … −6)")
