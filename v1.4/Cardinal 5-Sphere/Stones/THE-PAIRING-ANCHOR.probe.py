# THE-PAIRING-ANCHOR — structure of the pairing's update
# dM = M(s*) - M(s): rank, input/output concentration, and
# whether the boundary zeta-terms carry the Riemann FE.
import numpy as np, mpmath as mp
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])

def chi(u):
    return complex(mp.power(mp.pi, u - mp.mpf('0.5')) *
                   mp.gamma((1 - u)/2) / mp.gamma(u/2))

M = 60; NC = 1500
nodes, nn, cw, D = make_grid(M)

print('=== dM structure ===')
for sg, t in [(0.20,10.0),(0.22,18.0)]:
    s = sg + 1j*t; ss = (0.5 - sg) + 1j*t
    Ma,_ = build(s, nodes, nn, cw, D, NC)
    Mb,_ = build(ss, nodes, nn, cw, D, NC)
    dM = Mb - Ma
    U,S,Vt = np.linalg.svd(dM)
    cn = np.linalg.norm(dM, axis=0)
    rn = np.linalg.norm(dM, axis=1)
    print(f's={s}: rank-1 frac={S[0]**2/(S**2).sum():.4f} '
          f'sv={np.round(S[:4],2)}')
    print(f'  in-cols top5: {np.argsort(-cn)[:5]} '
          f'{np.round(-np.sort(-cn)[:5],2)}')
    print(f'  out-rows top5: {np.argsort(-rn)[:5]}')

print('=== boundary zeta ratios under pairing ===')
for sg, t in [(0.20,10.0),(0.22,18.0)]:
    s = sg + 1j*t; ss = (0.5 - sg) + 1j*t; u = 2*s
    ch = chi(u)
    for q in [1.0, 1.5, 2.0]:
        za = complex(mp.zeta(u, q))
        zb = complex(mp.zeta(2*ss, q))
        pred = np.conj(ch*za)   # Riemann-FE prediction (q=1 only)
        print(f'  s={s} q={q}: ratio={zb/za:.4f} '
              f'fe-pred(q=1)={pred/za:.4f} chi={ch:.4f}')
