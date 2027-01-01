# PAIR-SUM-REFINE — is the mirror's pair-sum a point (0.500) or a triangle?
# For each §27 crossing (t, σc): refine σc on its own branch via fine
# interpolation of Im=0; refine the partner crossing near 0.5−σc on either
# branch; report pair-sum σc+σp. Triangle test: scatter of sums vs 10^-5.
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

def refine_cross(tk, s_lo, s_hi, steps=41):
    """find the Im=0 crossing of whichever branch crosses in [s_lo,s_hi];
       returns (sigma_cross, branch_im_profile_min) or None."""
    grid = np.linspace(s_lo, s_hi, steps)
    ims = np.zeros((steps, 2))
    ev_prev = None
    for j, sg in enumerate(grid):
        ev = eig2(sg + 1j*tk)
        if ev_prev is not None:   # continuity-match labels
            if abs(ev[0]-ev_prev[0])+abs(ev[1]-ev_prev[1]) > \
               abs(ev[0]-ev_prev[1])+abs(ev[1]-ev_prev[0]):
                ev = ev[::-1]
        ims[j] = [ev[0].imag, ev[1].imag]
        ev_prev = ev
    best = None
    for b in range(2):
        for i in range(steps-1):
            if ims[i,b]*ims[i+1,b] < 0:
                sg = grid[i] - ims[i,b]*(grid[i+1]-grid[i])/(ims[i+1,b]-ims[i,b])
                if best is None or abs(sg-(s_lo+s_hi)/2) < abs(best-(s_lo+s_hi)/2):
                    best = sg
    return best

CR = [(24.0,0.2483),(55.5,0.2378),(56.0,0.2352),(26.5,0.2491),(12.5,0.2516),
      (48.0,0.2244),(36.0,0.2626),(41.5,0.2738),(33.5,0.2604),(49.5,0.2717),
      (59.5,0.2914),(44.5,0.2226),(32.5,0.2447),(38.5,0.3002),(10.5,0.2519),
      (53.5,0.3578),(30.5,0.2247),(58.0,0.3608),(20.5,0.2563),(42.5,0.2960),
      (16.5,0.2419),(50.5,0.3613),(25.0,0.2531),(57.0,0.4343),(29.5,0.3318)]

t0 = time.time()
print(f'{"t":>5} {"σc ref":>8} {"σp ref":>8} {"pair-sum":>9} {"dev":>9}')
sums = []
for tk, sc in CR:
    sc2 = refine_cross(tk, sc-0.006, sc+0.006)
    if sc2 is None:
        print(f'{tk:5.1f}  crossing {sc:.4f} did not refine'); continue
    sp = refine_cross(tk, 0.5-sc2-0.02, 0.5-sc2+0.02)
    if sp is None:
        print(f'{tk:5.1f} {sc2:8.5f}  NO PARTNER near {0.5-sc2:.4f}'); continue
    s = sc2 + sp
    sums.append(s)
    print(f'{tk:5.1f} {sc2:8.5f} {sp:8.5f} {s:9.5f} {s-0.5:+9.5f}', flush=True)
if sums:
    s = np.array(sums)
    print(f'\nn={len(s)} pair-sums: mean={s.mean():.5f} std={s.std():.5f}'
          f' min={s.min():.5f} max={s.max():.5f}')
    print(f'triangle width (max-min): {s.max()-s.min():.5f}'
          f'  — shrink→0 = point axis; persist = triangular axis')
print(f'done [{time.time()-t0:.0f}s]')
