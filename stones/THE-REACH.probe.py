# THE-REACH — the premises' quantifier reach, extended
# P1: |R| = |det/zeta(2s)| floor on a wider box
# P2: |G| = |det(s*)/det(s)| regularity on the same box
# hunt: where do the floors get thin? (cuspidal flank, pole
# flank, or a genuine degeneration)
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time(); NC = 1000

gam = [float(mp.im(mp.zetazero(k)))/2 for k in range(1,70)]
sigs = np.arange(0.03, 0.48, 0.04)
ts   = np.arange(3, 60, 2.0)
print(f'box: {len(sigs)} sigma x {len(ts)} t = {len(sigs)*len(ts)} pts, NC={NC}')
minR = (1e9,None); minG = (1e9,None); thinR, thinG = [], []
for sg in sigs:
    for t in ts:
        if any(abs(t-g) < 0.3 for g in gam): continue   # skip seat dips
        s = complex(sg, t); sstar = complex(0.5-sg, t)
        d  = det_at(s, NC)
        d2 = det_at(sstar, NC)
        R  = abs(d/complex(mp.zeta(2*s)))
        G  = abs(d2/d) if abs(d)>1e-14 else np.inf
        if R < minR[0]: minR = (R, s)
        if G < minG[0] and np.isfinite(G): minG = (G, s)
        if R < 0.05: thinR.append((sg,t,R))
        if G < 0.05: thinG.append((sg,t,G))
print(f'min |R| = {minR[0]:.4f} at s={minR[1]:.3f}')
print(f'min |G| = {minG[0]:.4f} at s={minG[1]:.3f}')
print(f'thin |R|<0.05: {len(thinR)} cells {[(round(a,2),round(b,1),round(r,3)) for a,b,r in thinR[:8]]}')
print(f'thin |G|<0.05: {len(thinG)} cells {[(round(a,2),round(b,1),round(g,3)) for a,b,g in thinG[:8]]}')
# per-sigma floor profile
print('\nsigma floor profile (min |R| and min |G| per sigma row):')
for i,sg in enumerate(sigs):
    rowR, rowG = [], []
    for t in ts:
        if any(abs(t-g) < 0.3 for g in gam): continue
        s = complex(sg, t); sstar = complex(0.5-sg, t)
        d = det_at(s, NC); d2 = det_at(sstar, NC)
        rowR.append(abs(d/complex(mp.zeta(2*s))))
        rowG.append(abs(d2/d) if abs(d)>1e-14 else np.inf)
    print(f'sigma={sg:.2f}: minR={min(rowR):.3f}@t={ts[rowR.index(min(rowR))]:.0f}'
          f'  minG={min(g for g in rowG if np.isfinite(g)):.3f}@t={ts[[g for g in rowG if np.isfinite(g)].index(min(g for g in rowG if np.isfinite(g)))]:.0f}', flush=True)
print(f'\ndone [{time.time()-t0:.0f}s]')
