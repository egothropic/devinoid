#!/usr/bin/env python3
"""DEPTH-CHANNEL — is sigma confined to the halving strata?
Confinement prediction: eigenvalue magnitudes dock at |lambda|=1
preferentially at stratum abscissae {1/2, 1/4, 1/8, ...}.
Measure the residence density rho(sigma) = fraction of
(top-8 eigenvalue, t) samples with |log|lam|| < eps, over a
fine sigma grid. Peaks at strata = docking at addresses;
secondary peaks at 1/8, 3/8, 5/8 = deeper-stratum evidence.
"""
import numpy as np, mpmath as mp, json, sys
mp.mp.dps = 50
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split('if __name__')[0])

NC = 200; K = 8; EPS = 0.08
sigmas = np.arange(0.12, 0.64, 0.02)
ts = np.arange(8.0, 24.0, 0.1)

out = []
for sg in sigmas:
    cnt = 0; tot = 0; near1 = []
    for t in ts:
        w = np.linalg.eigvals(Lmat(mp.mpc(sg, t), NC))
        mags = np.sort(np.abs(w))[::-1][:K]
        near1 += [float(m) for m in mags]
        cnt += int(np.sum(np.abs(np.log(np.maximum(mags,1e-12))) < EPS))
        tot += len(mags)
    rho = cnt / tot
    # also: median |log|lam|| — how close the band sits to the circle
    med = float(np.median(np.abs(np.log(np.maximum(near1,1e-12)))))
    out.append(dict(sigma=float(sg), rho=rho, med=med))
    print(f'  sig={sg:.2f}  rho={rho:.4f}  med|log|={med:.4f}', flush=True)

json.dump(out, open('DEPTH-CHANNEL.rho.json','w'), indent=1)
print('\nSTRATA CHECK:')
for o in out:
    tag = ''
    for st in [1/8, 1/4, 3/8, 1/2, 5/8]:
        if abs(o['sigma']-st) < 0.011: tag = f'  <-- stratum {st:.3f}'
    bar = '#'*int(o['rho']*400)
    print(f"  {o['sigma']:.2f}  {o['rho']:.4f} {bar}{tag}")
