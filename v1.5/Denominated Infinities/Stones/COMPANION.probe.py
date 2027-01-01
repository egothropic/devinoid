# COMPANION — is Re λcmp = 1/2 exact? M=100 refinement of the crossing
# eigenvalue pair; also Im λcmp denomination + correlations.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50

def build(M, N=700):
    src = open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0]
    src = src.replace('M = 60', f'M = {M}')
    g = {'mp': mp, 'np': np}
    exec(src, g)
    ns_ = np.arange(1, N)
    R_all = np.zeros((g['nn'], len(ns_), g['nn']), dtype=complex)
    for i, zi in enumerate(g['nodes']):
        y = 1.0 / (zi + ns_)
        R_all[i] = g['interp_pts'](y) - g['e0'][None, :] - y[:, None] * g['d0'][None, :]
    return g, ns_, R_all

def eigs(s, g, ns_, R_all):
    W = (g['nodes'][:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in g['nodes']])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in g['nodes']])
    Res = np.linalg.solve(np.eye(g['nn']) - Bm, np.eye(g['nn']))
    Mm = np.array([[g['e0'] @ Res @ a, g['e0'] @ Res @ b],
                   [g['d0'] @ Res @ a, g['d0'] @ Res @ b]])
    return np.linalg.eigvals(Mm)

CR = [(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914),(16.5,0.2419),(24.0,0.2483)]
for M in [60, 100]:
    g, ns_, R_all = build(M)
    print(f'\n=== M={M} ===')
    print(f'{"t":>5} {"σc":>7} | {"λc":>16} {"λcmp":>18} {"Re−½":>10} {"|λcmp|":>8}')
    for tk, sc in CR:
        # refine crossing σ by bisection on the small-Im branch
        lo, hi = sc-0.01, sc+0.01
        ev = eigs(lo+1j*tk, g, ns_, R_all)
        ilo = min(e.imag for e in ev) if abs(ev[0].imag) < abs(ev[1].imag) else ev[1].imag
        # simpler: scan 41 pts for sign change of small-Im branch
        grid = np.linspace(sc-0.005, sc+0.005, 41)
        ims = []
        for sg in grid:
            ev = eigs(sg+1j*tk, g, ns_, R_all)
            i2 = sorted(ev, key=lambda e: abs(e.imag))
            ims.append((i2[0].imag, i2[1]))
        ims = np.array([x[0] for x in ims])
        cmp_at = None
        for j in range(40):
            if ims[j]*ims[j+1] < 0:
                w = -ims[j]/(ims[j+1]-ims[j])
                sref = grid[j] + w*(grid[j+1]-grid[j])
                ev = eigs(sref+1j*tk, g, ns_, R_all)
                i2 = sorted(ev, key=lambda e: abs(e.imag))
                lam, cmp_ = i2[0], i2[1]
                print(f'{tk:5.1f} {sref:7.4f} | {lam.real:+.6f}{lam.imag:+.6f}j '
                      f'{cmp_.real:+.6f}{cmp_.imag:+.6f}j {cmp_.real-0.5:+10.6f} '
                      f'{abs(cmp_):8.5f}', flush=True)
                break
print('done')
