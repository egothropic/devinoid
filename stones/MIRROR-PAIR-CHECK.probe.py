# MIRROR-PAIR-CHECK — does each §27 crossing (σ,t) have a partner at (0.5−σ,t)?
# near1 tracked ONE branch; the mirror partner may live on the OTHER.
# For each recorded crossing: scan both eigenvalues over σ' in a window
# around 0.5−σ_c at same t; report min|Im λ| per branch + sign-changes.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
print('precomputing orbit kernels...', flush=True)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eig2(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.eigvals(Mm)

# the 26 crossings (t, σ) from §27 output
CR = [(24.0,0.2483),(55.5,0.2378),(56.0,0.2352),(26.5,0.2491),(12.5,0.2516),
      (48.0,0.2244),(36.0,0.2626),(41.5,0.2738),(33.5,0.2604),(49.5,0.2717),
      (59.5,0.2914),(44.5,0.2226),(32.5,0.2447),(38.5,0.3002),(10.5,0.2519),
      (53.5,0.3578),(30.5,0.2247),(58.0,0.3608),(20.5,0.2563),(42.5,0.2960),
      (16.5,0.2419),(50.5,0.3613),(25.0,0.2531),(57.0,0.4343),(29.5,0.3318),
      (57.0,0.4343)]  # (dedup keeps 25 unique rows)
CR = sorted(set(CR))

t0 = time.time()
print(f'{"t":>5} {"σc":>7} {"σmir":>7} | {"min|Im|} br0":>14} {"br1":>14} {"sgn0":>4} {"sgn1":>4}   pair?')
pairs = 0; total = 0
for tk, sc in CR:
    sm = 0.5 - sc
    grid = np.linspace(sm - 0.03, sm + 0.03, 61)
    im0 = np.zeros(61); im1 = np.zeros(61)
    for j, sg in enumerate(grid):
        ev = eig2(sg + 1j*tk)
        im0[j], im1[j] = ev[0].imag, ev[1].imag
    m0 = np.min(np.abs(im0)); m1 = np.min(np.abs(im1))
    s0 = int(np.sum(im0[:-1]*im0[1:] < 0)); s1 = int(np.sum(im1[:-1]*im1[1:] < 0))
    found = (m0 < 1e-3 or m1 < 1e-3 or s0 > 0 or s1 > 0)
    if found: pairs += 1
    total += 1
    print(f'{tk:5.1f} {sc:7.4f} {sm:7.4f} | {m0:14.6f} {m1:14.6f} {s0:4d} {s1:4d}   {"PAIR" if found else ""}',
          flush=True)
print(f'\n{total} crossings, {pairs} with a mirror-window phase-free event on either branch')
print(f'done [{time.time()-t0:.0f}s]')
