# THE-G-DIVISOR — G's pole/zero profile at cuspidal heights
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
NC=1500
for t, tag in [(13.77975,'CUSP r1'), (15.0,'non-cusp'), (17.73856,'CUSP r2'), (19.0,'non-cusp')]:
    row=[]
    for sg in [0.40, 0.44, 0.47, 0.49, 0.497]:
        s = complex(sg, t); sstar = complex(0.5-sg, t)
        row.append(abs(det_at(sstar, NC)/det_at(s, NC)))
    print(f't={t:8.4f} {tag:9s}: ' + ' '.join(f'{g:.3e}' for g in row), flush=True)
for t, tag in [(13.77975,'CUSP pair t'), (15.0,'non-cusp')]:
    row=[]
    for sg in [0.10, 0.06, 0.03, 0.01, 0.003]:
        s = complex(sg, t); sstar = complex(0.5-sg, t)
        row.append(abs(det_at(sstar, NC)/det_at(s, NC)))
    print(f't={t:8.4f} {tag:12s}: ' + ' '.join(f'{g:.3e}' for g in row), flush=True)
