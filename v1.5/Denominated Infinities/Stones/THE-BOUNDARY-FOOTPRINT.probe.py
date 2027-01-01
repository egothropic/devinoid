# THE-BOUNDARY-FOOTPRINT — is the seat landing branch
# boundary-invisible? If yes, the pairing's rank-1 boundary
# update cannot move it: exact evenness is STRUCTURAL, not a
# 1/M extrapolation -> the operator-side skeleton suffices,
# no adelic mechanism required.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])

# seat milestones: t* = gamma/2 (zeta-zero heights halved)
SEATS = [7.067, 10.511, 12.505, 15.143, 16.922]
NC = 1500
t0 = time.time()
for M in [40, 60, 80]:
    nodes, nn, cw, D = make_grid(M)
    d0 = D[0, :]
    for t_st in SEATS:
        s = 0.25 + 1j * t_st
        Mz, _ = build(s, nodes, nn, cw, D, NC)
        w, V = np.linalg.eig(Mz)
        bound = np.abs(V[0, :]) + np.abs(d0 @ V)
        # landing branch: eigenvalue nearest +1
        j = int(np.argmin(np.abs(w - 1.0)))
        rank = int(np.sum(bound < bound[j]))
        print(f'M={M} t*={t_st}: lander lam={w[j]:.4f} '
              f'footprint={bound[j]:.2e}  median={np.median(bound):.2e} '
              f'ratio={bound[j]/np.median(bound):.3f} '
              f'({rank}/{nn} quieter)', flush=True)
    print(f'  [{time.time()-t0:.0f}s]', flush=True)
