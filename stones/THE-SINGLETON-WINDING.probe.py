#!/usr/bin/env python3
# THE-SINGLETON-WINDING — the relay premise as an argument-
# principle count: for a holomorphic branch lam_k(s), the
# winding of 1 - lam_k(s) around a box = #zeros inside.
# If the seat-owning branch winds exactly 1 around the seat's
# box, the singleton premise is certified in-window.
#
#   S1  winding of 1 - lam*(s) around seat-1's box  (expect 1)
#   S2  same branch around seat-2's box             (expect 0)
#   S3  off-seat box at intermediate height         (expect 0)
#   S4  wide box around seat 1                      (expect 1)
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

gam = [float(mp.zetazero(n).imag) / 2 for n in (1, 2)]

def box_contour(sg0, sg1, t0, t1, n_per_side=30):
    pts = ([sg0 + (sg1 - sg0) * k / n_per_side + 1j * t0
            for k in range(n_per_side)]
         + [sg1 + 1j * (t0 + (t1 - t0) * k / n_per_side)
            for k in range(n_per_side)]
         + [sg1 - (sg1 - sg0) * k / n_per_side + 1j * t1
            for k in range(n_per_side)]
         + [sg0 + 1j * (t1 - (t1 - t0) * k / n_per_side)
            for k in range(n_per_side)])
    return pts

def winding_branch(contour, seed_s, seed_guess=1.0):
    """Seed AT the seat (nearest eigenvalue to seed_guess), walk
    a straight path out to contour[0], then track the branch by
    nearest-eigenvalue continuation around the closed contour;
    return winding of (1 - lam) around 0."""
    w = np.linalg.eigvals(Lmat(seed_s))
    lam = w[np.argmin(np.abs(w - seed_guess))]
    n_out = 20
    path = [seed_s + (contour[0] - seed_s) * k / n_out
            for k in range(1, n_out + 1)]
    fs = []
    for s in path + contour:
        w = np.linalg.eigvals(Lmat(s))
        lam = w[np.argmin(np.abs(w - lam))]
        fs.append(1 - lam)
    fs = np.array(fs[-len(contour):])
    wind = np.sum(np.diff(np.unwrap(np.angle(np.r_[fs, fs[0]]))))
    return wind / (2 * np.pi), np.abs(fs).min()

seat1 = 0.25 + 1j * gam[0]
seat2 = 0.25 + 1j * gam[1]
boxes = [
    ("S1  seat-1 box [0.20,0.30]x[6.3,7.9]", 0.20, 0.30, 6.3, 7.9,
     seat1),
    ("S2  seat-2 box [0.20,0.30]x[9.7,11.3]", 0.20, 0.30, 9.7,
     11.3, seat1),
    ("S3  off-seat box [0.20,0.30]x[12.9,14.1]", 0.20, 0.30,
     12.9, 14.1, seat1),
    ("S4  wide seat-1 [0.10,0.40]x[6.3,7.9]", 0.10, 0.40, 6.3, 7.9,
     seat1),
    ("S5  seat-2-owner on its own box", 0.20, 0.30, 9.7, 11.3,
     seat2),
]
for name, a, b, c, d, seed in boxes:
    ct = box_contour(a, b, c, d)
    wind, mn = winding_branch(ct, seed)
    print(f"{name}:  winding = {wind:+.3f}   min|1-lam| = {mn:.2e}")
