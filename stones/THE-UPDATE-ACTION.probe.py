# THE-UPDATE-ACTION v2 — pairing update on the lander OFF-axis.
# s* = s pointwise on the axis, so evenness is tested at paired
# points s=(0.25-d)+it*, s*=(0.25+d)+it*. Track the lander from
# its axis value by eigenvector overlap, then measure
# ||dM v|| vs footprint per branch.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])

SEATS = [7.067, 10.511, 12.505]
DELTA = 0.05
NC = 1500
t0 = time.time()
for M in [40, 60, 80]:
    nodes, nn, cw, D = make_grid(M)
    d0 = D[0, :]
    for t_st in SEATS:
        # lander eigenvector at the axis
        sa = 0.25 + 1j*t_st
        Ma, _ = build(sa, nodes, nn, cw, D, NC)
        wa, Va = np.linalg.eig(Ma)
        ja = int(np.argmin(np.abs(wa - 1.0)))
        v0 = Va[:, ja]
        # off-axis paired points
        s  = (0.25 - DELTA) + 1j*t_st
        ss = (0.25 + DELTA) + 1j*t_st
        Ms_, _ = build(s,  nodes, nn, cw, D, NC)
        Ms2, _ = build(ss, nodes, nn, cw, D, NC)
        dM = Ms2 - Ms_
        w1, V1 = np.linalg.eig(Ms_)
        ov = np.abs(V1.conj().T @ v0)
        j = int(np.argmax(ov))
        bound = np.abs(V1[0, :]) + np.abs(d0 @ V1)
        act = np.abs(dM @ V1).max(axis=0)
        norm = act / (bound + 1e-16)
        rank = int(np.sum(norm < norm[j]))
        # also the actual drift of the tracked branch
        w2 = np.linalg.eigvals(Ms2)
        drift = min(abs(w1[j] - w2))
        print(f'M={M} t*={t_st} d={DELTA}: lander ov={ov[j]:.3f} '
              f'foot={bound[j]/np.median(bound):.2f}x '
              f'act/foot={norm[j]/np.median(norm):.3f}x '
              f'({rank}/{nn} less-acted) drift={drift:.2e}',
              flush=True)
    print(f'  [{time.time()-t0:.0f}s]', flush=True)
