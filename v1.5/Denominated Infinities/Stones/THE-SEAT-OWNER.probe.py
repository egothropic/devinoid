#!/usr/bin/env python3
# THE-SEAT-OWNER — is 1 - lam*(s) a single analytic object (the
# infinity-face's f48: the factor that OWNS the seats)?
#
#   K1  branch uniqueness: track the eigenvalue branch by
#       continuity along sigma=1/4 from seat 1 upward — do all
#       in-window seats live on ONE branch?
#   K2  factor identity: (1 - lam*(s))/zeta(2s) bounded and
#       nonvanishing on the seat line?
#   K3  branch pairing: lam*(s*) vs lam*(s) — does the seat
#       branch pair to itself?
#   K4  channel census: at the cuspidal dip (sigma=1/2), is the
#       landing eigenvalue a DIFFERENT branch? (channels live on
#       different branches => branch split = T-F1 mechanism)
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

def Lmat(s, NC=2000):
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

def eigs(s):
    return np.linalg.eigvals(Lmat(s))

def track_from(s0, path):
    """Walk `path` (list of s); at each step take the eigenvalue
    nearest the previous branch value. Returns branch values."""
    w = eigs(s0)
    lam = w[np.argmin(np.abs(w - 1))]
    out = [lam]
    for s in path:
        w = eigs(s)
        lam = w[np.argmin(np.abs(w - lam))]
        out.append(lam)
    return out

gam = [float(mp.zetazero(n).imag) / 2 for n in range(1, 9)]

print("=" * 70)
print("K1 — one branch carries all seats? (walk sigma=0.25, "
      "t = gam1/2 -> 22)")
ts = np.arange(gam[0], 22.0, 0.1)
br = track_from(0.25 + 1j * gam[0], [0.25 + 1j * t for t in ts])
br = np.array(br)
for n, g in enumerate(gam):
    if g < gam[0] - 0.05 or g > 22: continue
    i = int(np.argmin(np.abs(ts - g)))
    # seat landing on the tracked branch vs best other eigenvalue
    w = eigs(0.25 + 1j * ts[i])
    d = np.sort(np.abs(w - 1))
    print(f"  seat {n+1} (t={g:.3f}): tracked |lam*-1| = "
          f"{abs(br[i]-1):.2e}   branch dist to 1: "
          f"min {d[0]:.2e}, 2nd {d[1]:.2e}")
# branch smoothness: max step jump
jumps = np.abs(np.diff(br))
print(f"  max branch jump along walk: {jumps.max():.3e} "
      f"(smooth if << eigenvalue spacing)")

print()
print("=" * 70)
print("K2 — (1 - lam*)/zeta(2s) on the seat line")
# re-track from seat 1 to each probe t (short walks)
for t in [8.0, 10.0, gam[1], 15.0, gam[2]]:
    path = [0.25 + 1j * u for u in np.arange(gam[0], t, 0.1)]
    lam = track_from(0.25 + 1j * gam[0], path)[-1]
    z = complex(mp.zeta(2 * (0.25 + 1j * t)))
    r = (1 - lam) / z if abs(z) > 1e-9 else np.nan
    tag = " (seat)" if any(abs(t - g) < 0.05 for g in gam) else ""
    print(f"  t={t:6.3f}{tag:7s}: 1-lam* = {1-lam:+.3e}   "
          f"zeta(2s) = {z:+.3e}   ratio = {r}")

print()
print("=" * 70)
print("K3 — branch pairing: lam*(s) vs lam*(s*) off-line")
for t in [9.0, 11.0]:
    # track branch from seat line to sigma=0.20 and to 0.30
    path_l = [sg + 1j * t for sg in np.arange(0.25, 0.19, -0.01)]
    path_r = [sg + 1j * t for sg in np.arange(0.25, 0.31, 0.01)]
    lam_l = track_from(0.25 + 1j * t, path_l)[-1]   # s   = .20+it
    lam_r = track_from(0.25 + 1j * t, path_r)[-1]   # s*  = .30+it
    print(f"  t={t}: lam*(0.20+it) = {lam_l:+.4f}   "
          f"lam*(0.30+it) = {lam_r:+.4f}")
    print(f"        conj match: |lam*-conj(lam)| = "
          f"{abs(lam_r - np.conj(lam_l)):.3e}   "
          f"|lam*-lam| = {abs(lam_r - lam_l):.3e}")

print()
print("=" * 70)
print("K4 — cuspidal channel on a different branch?")
# track seat-branch from seat line to sigma=0.5 at cuspidal height
t_cusp = 13.77975
path = [0.25 + 1j * u for u in np.arange(gam[0], t_cusp, 0.1)]
lam_seat_t = track_from(0.25 + 1j * gam[0], path)[-1]
path = [sg + 1j * t_cusp for sg in np.arange(0.25, 0.51, 0.02)]
w0 = eigs(0.25 + 1j * t_cusp)
lam = w0[np.argmin(np.abs(w0 - lam_seat_t))]
print(f"  seat branch at sigma=0.25: {lam_seat_t:+.4f}  "
      f"(|lam-1| = {abs(lam_seat_t-1):.2e})")
for s, l in zip(path, track_from(0.25 + 1j * t_cusp, path)):
    w = eigs(s)
    d = np.sort(np.abs(w - 1))
    print(f"  sigma={s.real:.2f}: tracked lam* = {l:+.4f} "
          f"|lam*-1|={abs(l-1):.2e}   nearest-to-1 "
          f"{d[0]:.2e} (2nd {d[1]:.2e})")
