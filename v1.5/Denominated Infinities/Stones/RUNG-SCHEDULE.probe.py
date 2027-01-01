#!/usr/bin/env python3
"""RUNG-SCHEDULE — is the coincidence a rigid product?
Per sigma: two event streams per tracked eigenbranch —
  RUNG events: arg lam crosses pi*Z  -> (t, |lam|)
  CLOSURES:  |lam| crosses 1          -> (t, phase/pi)
Confinement signatures:
  rung times sigma-invariant (lattice rigid in t)
  |lam|=1 events land on rungs only at strata
"""
import numpy as np, mpmath as mp, json
mp.mp.dps = 30
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split('if __name__')[0])

NC = 150; K = 6
results = {}
for sg in [0.20, 0.25, 0.375, 0.50]:
    rungs, closures = [], []
    prev = None; prev_t = None
    for t in np.arange(8.0, 20.0, 0.1):
        w = sorted(np.linalg.eigvals(Lmat(mp.mpc(sg, t), NC)), key=lambda z: -abs(z))[:K]
        if prev is not None:
            for z in w:
                p = min(prev, key=lambda q: abs(z - q))
                if abs(z - p) < 0.03:
                    # rung: arg crosses a multiple of pi
                    pa, pb = float(mp.arg(p)/mp.pi), float(mp.arg(z)/mp.pi)
                    if np.floor(pa) != np.floor(pb) or np.ceil(pa) != np.ceil(pb):
                        rungs.append((round(float(t),2), round(float(abs(z)),5),
                                    int(np.round((pa+pb)/2))))
                    # closure: |lam| crosses 1
                    if (abs(p)-1)*(abs(z)-1) < 0:
                        closures.append((round(float(t),2),
                                         round(float(mp.arg(z)/mp.pi) % 1.0, 4)))
        prev, prev_t = w, t
    results[str(sg)] = dict(rungs=rungs, closures=closures)
    print(f'\nsigma={sg}: {len(rungs)} rung-events, {len(closures)} closures', flush=True)
    print('  rungs (t, |lam|, rung-int):')
    for r in rungs[:12]: print(f'    {r}', flush=True)
    print('  closures (t, phase/pi):')
    for c in closures[:12]: print(f'    {c}', flush=True)
json.dump(results, open('RUNG-SCHEDULE.events.json','w'), indent=1)
print('DONE', flush=True)
