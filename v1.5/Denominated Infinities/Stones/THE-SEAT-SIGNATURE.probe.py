#!/usr/bin/env python3
# THE-SEAT-SIGNATURE — does each det-zero's +1-eigenvector carry an
# internal "floor" signature? The 2-face mechanism-proof ran:
# signature (Z(t) subset Q8) + rigid translation + clash. The
# oo-face analog needs the +1-corridor's confinement to be a
# construction fact — so we read the eigenvector anatomy at the
# seats and at off-line near-misses.
import numpy as np, mpmath as mp
mp.mp.dps = 50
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
def Lmat(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return Mz
def plus1_eigvec(s):
    w, V = np.linalg.eig(Lmat(s))
    j = np.argmin(np.abs(w - 1.0))
    return w[j], V[:, j]

gam = [float(mp.zetazero(n).imag) for n in (1, 2, 3)]

def signature(v, label):
    """The floor-signature analog: where does the eigenvector's mass
    live? Entry magnitudes, phases, and the floor (small-entry) set."""
    m = np.abs(v); m /= m.max()
    ph = np.angle(v)
    # mass concentration: top-k share
    srt = np.sort(m)[::-1]
    top5 = srt[:5].sum() / srt.sum()
    # floor set: entries < 1% of max
    floor = np.where(m < 0.01)[0]
    # node locations of the dominant entries
    dom_idx = np.argsort(m)[-5:][::-1]
    print(f"  {label}:")
    print(f"    top5 mass share = {top5:.3f}   floor size (<1%) = {len(floor)}")
    print(f"    dominant nodes (z, |v|, phase/pi):")
    for i in dom_idx:
        print(f"      z={nodes[i]:.4f}  |v|={m[i]:.3f}  ph={ph[i]/np.pi:+.3f}pi")
    if len(floor):
        print(f"    floor nodes z = {np.round(nodes[floor], 3)}")
    return m, ph

print("S1 — the +1 eigenvector at each seat (the internal signature)")
sigs = []
for n, g in enumerate(gam, 1):
    lam, v = plus1_eigvec(0.25 + 1j * g / 2)
    print(f"  seat {n}:  lambda = {lam:.6f}  (off +1 by {abs(lam-1):.2e})")
    sigs.append(signature(v, f"seat {n}  s=1/4+i{g/2:.4f}"))

print("\nS2 — signature STABILITY across seats (self-same internals?)")
for a in range(3):
    for b in range(a + 1, 3):
        corr = np.corrcoef(sigs[a], sigs[b])[0, 1]
        print(f"  seat{a+1} vs seat{b+1}: |v| profile corr = {corr:.4f}")

print("\nS3 — off-line near-eigenvector: same signature or different coset?")
for sg, tt in [(0.22, gam[0] / 2), (0.30, gam[0] / 2), (0.25, gam[0] / 2 + 0.5)]:
    lam, v = plus1_eigvec(sg + 1j * tt)
    print(f"  near-miss s={sg}+i{tt:.3f}: closest lam={lam:.4f} |lam-1|={abs(lam-1):.4f}")
    signature(v, f"off-line s={sg}+i{tt:.3f}")
