#!/usr/bin/env python3
# THE-DIALECT-SORT — which windows independently resolve the acceptance domain?
# Per dialect: does its own machinery output sigma=1/4, select it by measurement,
# or merely restate it? Arithmetic tests instant; eigL scans for the empirical half.
import numpy as np, mpmath as mp
mp.mp.dps = 50

print("=" * 60)
print("ARITHMETIC TESTS (instant)")
print("=" * 60)

# T1 GEOMETRIC: which involution's fixed locus is the seat line?
# FE pairing on rho: rho -> 1 - conj(rho); fixed locus Re rho = 1/2.
# Transported to w = rho/2: w -> 1/2 - conj(w); fixed locus Re w = 1/4.
rho = mp.mpc(0.3, 7.0)
im = 1 - mp.conj(rho)
print(f"T1 geometric: FE pairing fixes Re(rho)=1/2; transported "
      f"w->1/2-conj(w) fixes Re w = {mp.re((rho/2 + (mp.mpf('0.5')-mp.conj(rho/2)))/2)}"
      f"  => domain = 1/4 DERIVED")
# conjugation alone fixes the real axis, not the line — the seat-owning
# pairing is the FE reflection, not bare conjugation.

# T2 COORDINATE: the shadow = anchor/2, orbit-state 1 of x->x/2
anchor = mp.mpf('0.5')
shadow = anchor / 2
orbit = [anchor / 2**k for k in range(1, 6)]
print(f"T2 coordinate: anchor 1/2 --/2--> {shadow} = 0.01_2; "
      f"orbit-states {[str(o) for o in orbit]} => 1/4 DERIVED")

# T3 JUNCTION: unique interior position adjacent to the sink under doubling
# positions adjacent to anchor: its image (1/4) and preimage (1, outside domain)
print(f"T3 junction: neighbors of sink under x->x/2: image {anchor/2} "
      f"(interior), preimage {anchor*2} (boundary/outside) "
      f"=> unique interior adjacency = 1/4 DERIVED")

# T4 METRIC: Im(w1*conj(w2)) for a pair {sigma+it, (1/2-sigma)+it}
# = tau(1-4*sigma)/2 => reality condition selects sigma=1/4 — but this is
# the PAIR's own arithmetic: definitional display, not selection.
for sg, t in [(0.2, 5.0), (0.25, 5.0), (0.3, 3.0)]:
    w1 = mp.mpc(sg, t); w2 = mp.mpc(mp.mpf('0.5') - sg, t)
    u = w1 * mp.conj(w2)
    print(f"T4 metric: sigma={sg} tau={t}: Im(u)={mp.im(u):+.4f} "
          f"= tau*(1-4sg)/2 = {t*(1-4*sg)/2:+.4f}  (definitional display)")

# T5 ORBIT dialect candidate-family: which dyadics are orbit-states?
# 1/4 = state 1; deeper dyadics are states but NOT the shadow.
# Empirical half below: blind scan at sigma=1/8, 3/16.

print("=" * 60)
print("EMPIRICAL TESTS (eigL scans — selection machinery)")
print("=" * 60)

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
def eigL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)

# T6 CORRIDOR/SPECTRAL: sigma-sweep at seat height t = gamma_2/2 = 10.511
# The spectral machinery's own readout of WHERE the off-line +1 locus sits.
t_seat = float(mp.zetazero(2).imag) / 2
print(f"T6 corridor: sigma-sweep at t={t_seat:.3f} — min|E-1| and min|E+1|")
for sg in [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40]:
    E = eigL(sg + 1j * t_seat)
    dm = min(np.abs(E - 1.0)); dp = min(np.abs(E + 1.0))
    print(f"  sigma={sg:.2f}:  d(-1 corr)={dm:.5f}   d(+1 corr)={dp:.5f}")

# T7 ORBIT empirical: deeper dyadics host no seats — blind scan
# sigma in {1/8, 3/16}, t in [6,12] step 0.3 — predict floor ~0.05, no hits.
print("T7 orbit-empirical: deeper-dyadic blind scan")
for sg in [0.125, 0.1875]:
    best = (None, 9.9)
    for t in np.arange(6.0, 12.0, 0.3):
        E = eigL(sg + 1j * t)
        d = min(np.abs(E - 1.0))
        if d < best[1]: best = (t, d)
    print(f"  sigma={sg}: min d over window = {best[1]:.5f} at t={best[0]:.1f} "
          f"(orbit-state but NOT the shadow => no seat predicted)")
