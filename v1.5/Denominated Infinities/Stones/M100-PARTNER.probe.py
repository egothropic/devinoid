# M100-PARTNER — do the far crossings' partners survive at M=100?
# Truncation hypothesis: dips → true crossings as eigenvalue noise falls
# below dip depth. Structural-asymmetry hypothesis: tangent dips persist.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
src = open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0]
src = src.replace('M = 60', 'M = 100')
exec(src)
ns_ = np.arange(1, 800)
print(f'M={M}, nn={nn}, N={len(ns_)}', flush=True)
R_all = np.zeros((nn, len(ns_), nn), dtype=complex)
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

# far crossings: (t, σ_c, σ_mir)
CR = [(29.5,0.3318,0.1682),(38.5,0.3002,0.1998),(42.5,0.2960,0.2040),
      (50.5,0.3613,0.1387),(53.5,0.3578,0.1422),(57.0,0.4343,0.0657),
      (58.0,0.3608,0.1392),(59.5,0.2914,0.2086)]

t0 = time.time()
print(f'{"t":>5} {"side":>5} | {"min|Im| brA":>13} {"min|Im| brB":>13} {"sgnA":>4} {"sgnB":>4}')
for tk, sc, sm in CR:
    for side, ctr in (('c', sc), ('mir', sm)):
        grid = np.linspace(ctr-0.015, ctr+0.015, 31)
        ims = np.zeros((31,2)); prev = None
        for j, sg in enumerate(grid):
            ev = eig2(sg + 1j*tk)
            if prev is not None and abs(ev[0]-prev[0])+abs(ev[1]-prev[1]) > \
               abs(ev[0]-prev[1])+abs(ev[1]-prev[0]):
                ev = ev[::-1]
            ims[j] = [ev[0].imag, ev[1].imag]; prev = ev
        mA = np.min(np.abs(ims[:,0])); mB = np.min(np.abs(ims[:,1]))
        sA = int(np.sum(ims[:-1,0]*ims[1:,0] < 0)); sB = int(np.sum(ims[:-1,1]*ims[1:,1] < 0))
        print(f'{tk:5.1f} {side:>5} | {mA:13.7f} {mB:13.7f} {sA:4d} {sB:4d}', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
