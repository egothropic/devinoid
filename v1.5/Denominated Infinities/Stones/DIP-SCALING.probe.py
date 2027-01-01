# DIP-SCALING — is the mirror-partner kiss structural or truncation?
# Dip depth at mirror point vs M ∈ {60,100,150,200}, same t, same window.
# Truncation: dip shrinks with M (some power). Structural: flat.
# Then: is the stable depth a π-denominated quantity? (entropy tooth:
# compare against |π^k|_π strata and ζ(2)/ln2 constants.)
import numpy as np, mpmath as mp, time
mp.mp.dps = 50

# (t, σ_c, σ_mir) — the three deepest far crossings
CR = [(29.5,0.3318,0.1682),(53.5,0.3578,0.1422),(57.0,0.4343,0.0657)]
MS = [60, 100, 150, 200]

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

def eig2(s, g, ns_, R_all):
    W = (g['nodes'][:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in g['nodes']])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in g['nodes']])
    Res = np.linalg.solve(np.eye(g['nn']) - Bm, np.eye(g['nn']))
    Mm = np.array([[g['e0'] @ Res @ a, g['e0'] @ Res @ b],
                   [g['d0'] @ Res @ a, g['d0'] @ Res @ b]])
    return np.linalg.eigvals(Mm)

t0 = time.time()
results = {}
for M in MS:
    g, ns_, R_all = build(M)
    print(f'\n=== M={M} (nn={g["nn"]}) [{time.time()-t0:.0f}s] ===', flush=True)
    for tk, sc, sm in CR:
        for tag, ctr in (('c', sc), ('mir', sm)):
            grid = np.linspace(ctr-0.015, ctr+0.015, 31)
            ims = np.zeros((31,2)); prev=None
            for j, sg in enumerate(grid):
                ev = eig2(sg + 1j*tk, g, ns_, R_all)
                if prev is not None and abs(ev[0]-prev[0])+abs(ev[1]-prev[1]) > \
                   abs(ev[0]-prev[1])+abs(ev[1]-prev[0]):
                    ev = ev[::-1]
                ims[j] = [ev[0].imag, ev[1].imag]; prev = ev
            mA = np.min(np.abs(ims[:,0])); mB = np.min(np.abs(ims[:,1]))
            sB = int(np.sum(ims[:-1,1]*ims[1:,1] < 0))
            dip = min(mA, mB)
            results[(M,tk,tag)] = dip
            print(f'  t={tk:5.1f} {tag}σ={ctr:.4f}: min|Im|={dip:.7f}  sgnB={sB}',
                  flush=True)

print('\n=== dip depth vs M (mirror side) ===')
print(f'{"t":>5} | {"M60":>10} {"M100":>10} {"M150":>10} {"M200":>10}  trend')
for tk, sc, sm in CR:
    ds = [results[(M,tk,'mir')] for M in MS]
    ratio = ds[0]/ds[-1] if ds[-1] > 0 else float('inf')
    trend = 'FLAT/structural' if ratio < 3 else f'shrinking ×{ratio:.1f}'
    print(f'{tk:5.1f} | ' + ' '.join(f'{d:10.6f}' for d in ds) + f'  {trend}')

print('\n=== π-denomination check on stable depths ===')
pis = {f'|π^{k}|_π': float(mp.pi**k) for k in [2,4,6]}
pis.update({'ζ(2)/ln2': float(mp.zeta(2)/mp.log(2)), 'ln2': float(mp.log(2)),
            'ζ(2)': float(mp.zeta(2)), '1/ζ(2)': float(1/mp.zeta(2)),
            'ln2/ζ(2)': float(mp.log(2)/mp.zeta(2))})
for tk, sc, sm in CR:
    d = results[(MS[-1],tk,'mir')]
    print(f't={tk}: dip={d:.6f}')
    for k, v in pis.items():
        for mul in [1, 1e-3, 1e-4]:
            if abs(d - v*mul) < d*0.15:
                print(f'    ≈ {k}×{mul} = {v*mul:.6f}')
print(f'done [{time.time()-t0:.0f}s]')
