#!/usr/bin/env python3
"""DEPTH-FORCING — do |lam|=1 closures exist off-stratum?
Empty strata sigma=1/8, 3/8: track eigenvalue bands over t,
collect every |lam|=1 crossing, read its phase (arg/pi mod 1).
Phases generic -> decoupled (confinement supported).
Crossing on a rung -> off-stratum completion (refuted).
"""
import numpy as np, mpmath as mp, json
mp.mp.dps = 30
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split('if __name__')[0])

NC = 150; K = 8
def eig(s): return np.linalg.eigvals(Lmat(s, NC))

results = {}
for sg in [0.125, 0.375]:
    crossings = []
    prev = None; prev_t = None
    for t in np.arange(8.0, 24.0, 0.08):
        w = sorted(np.linalg.eigvals(Lmat(mp.mpc(sg, t), NC)), key=lambda z: -abs(z))[:K]
        if prev is not None:
            for z in w:
                p = min(prev, key=lambda q: abs(z - q))
                if abs(z - p) < 0.03:
                    a, b = abs(p), abs(z)
                    if (a-1)*(b-1) < 0:
                        f = (1-a)/(b-a); tc = prev_t + f*(t-prev_t)
                        # one eval at interpolated t for phase
                        wt = sorted(np.linalg.eigvals(Lmat(mp.mpc(sg, tc), NC)),
                                    key=lambda z2: -abs(z2))[:K]
                        zc = min(wt, key=lambda z2: abs(z2 - z))
                        ph = float(mp.arg(zc)/mp.pi) % 1.0
                        crossings.append((tc, abs(zc), ph))
        prev, prev_t = w, t
    results[str(sg)] = crossings
    print(f'\nsigma={sg}: {len(crossings)} |lam|=1 closures', flush=True)
    for tc, m, ph in crossings:
        d = min(abs(ph), abs(ph-0.5), abs(ph-1.0))
        print(f'  t={tc:6.3f}  |lam|={m:.5f}  phase/pi={ph:7.4f}  dist-rung={d:7.4f}', flush=True)

json.dump(results, open('DEPTH-FORCING.crossings.json','w'), indent=1)
print('DONE', flush=True)
