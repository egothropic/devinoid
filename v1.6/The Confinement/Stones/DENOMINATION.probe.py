# DENOMINATION — is the minting forced-unique?
#
# The design question (the contract's IsDenomination): does the
# Devinoid's minting leave freedom? A denomination of seat s is a
# sequence z with z_N a seat-zero of g_N (the N-th read's M11 = 1/2)
# converging to s. If g_N has exactly ONE zero in each seat's
# neighborhood, every denomination to s is eventually the SAME
# tracked sequence — the minting forces a unique form, and
# "bound inside the type" vs "bound as property" is vacuous
# in content. If zeros multiply (rogue/spurious mintings), the
# distinction is real.
#
# Method: warm-start Newton to the tracked seat z_g(N); then seed
# Newton from a grid in a disk of radius r around it; cluster
# converged roots; count DISTINCT zeros inside the disk. Also
# report the nearest competing root's distance (the basin margin).
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1602
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=60):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

def newton_vec(sarr, NC, h=1e-3, it=18):
    s = np.asarray(sarr, dtype=complex).copy()
    for _ in range(it):
        f0 = g_at(s, NC)
        fp = (g_at(s + h, NC) - g_at(s - h, NC)) / (2 * h)
        good = np.abs(fp) > 1e-14
        s = np.where(good, s - np.where(good, f0 / np.where(good, fp, 1), 0), s)
    return s

# first-ten ζ halves as seat seeds (all inside t <= 50 window)
TS = np.array([14.134725, 25.010858, 32.935062, 43.327073,
               49.773832]) / 2
RUNGS = [400, 800, 1600]
R_DISK = 0.45          # seat spacing in t is ~1.5+; disk stays intra-seat
GRID = 3               # 3x3 seeds per disk

print('=== DENOMINATION: zeros of g_N per seat-disk ===')
print('seat   N     n_zeros  nearest_competitor   tracked |g|')
nuniq = ntot = 0
for tk in TS:
    s_track = 0.25 + 1j * tk
    prev = s_track
    for N in RUNGS:
        z = newton(prev, N, it=25)
        prev = z
        # disk seeds around the tracked zero
        xs = np.linspace(z.real - R_DISK, z.real + R_DISK, GRID)
        ys = np.linspace(z.imag - R_DISK, z.imag + R_DISK, GRID)
        seeds = (xs[None, :] + 1j * ys[:, None]).ravel()
        roots = newton_vec(seeds, N)
        # cluster roots inside the disk
        inside = roots[np.abs(roots - z) < R_DISK]
        # distinct roots: cluster by 1e-4
        uniq = []
        for r_ in sorted(inside, key=lambda w: (w.real, w.imag)):
            if all(abs(r_ - u) > 1e-4 for u in uniq):
                uniq.append(r_)
        comp = min((abs(u - z) for u in uniq if abs(u - z) > 1e-4),
                   default=np.nan)
        gres = abs(g_at(np.array([z]), N)[0])
        nuniq += (len(uniq) == 1); ntot += 1
        print(f'k t={tk:6.3f} N={N:5d}  {len(uniq):3d}      '
              f'{comp if np.isfinite(comp) else -1:10.4f}        {gres:.2e}')

print(f'\nunique-minting cells: {nuniq}/{ntot}')
print(f'[{time.time()-t0:.0f}s]')
