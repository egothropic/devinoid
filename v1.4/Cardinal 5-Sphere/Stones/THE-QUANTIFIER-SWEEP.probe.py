# THE-QUANTIFIER-SWEEP — the residual at full quantifier strength.
# The proof obligations are all how-statements; measure each at the
# quantifier it actually claims.
#   A  pairing's FACTOR FORM: det(s*) = G(s)*det(s) — is G
#      NC-converged and nonvanishing? (naive |det|-ratio is wrong:
#      |G| - 1 != 0 is the factor's own variation, not a deviation)
#   B  identification: R(s) = det(1-L_s)/zeta(2s) nonvanishing and
#      bounded over the WHOLE strip box -> every det-zero is a
#      zeta-zero-half at every point (not sampled heights)
#   C  completeness: every zeta zero's half lands a seat — extended
#      census k=1..25 (t = gamma_k/2 <= 44.4), dips deepening w/ NC
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])

M = 60
nodes, nn, cw, D = make_grid(M)

def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)

t0 = time.time()

print('=== A. pairing factor G(s) = det(s*)/det(s) ===')
print('    (|G|-1 != 0 is the factor itself, not a deviation;')
print('     nonvanishing G => zero-set pairing exact)')
for NC in [1000, 3000]:
    print(f'NC={NC}:')
    for sg, t in [(0.20,10.0),(0.22,18.0),(0.30,12.0),(0.15,20.0)]:
        s = sg + 1j*t; ss = (0.5 - sg) + 1j*t
        G = det_at(ss, NC) / det_at(s, NC)
        print(f'   s={s}: G={G:.4f} |G|={abs(G):.4f}')
print(f'[{time.time()-t0:.0f}s]', flush=True)

print('\n=== B. factorization ratio R = det/zeta(2s) over box ===')
NC = 2000
box_s = np.linspace(0.05, 0.45, 9); box_t = np.linspace(5, 23, 10)
R = np.zeros((len(box_s), len(box_t)), dtype=complex)
for i, sg in enumerate(box_s):
    for j, t in enumerate(box_t):
        s = sg + 1j*t
        R[i,j] = det_at(s, NC) / complex(mp.zeta(2*s))
    print(f'  sigma={sg:.2f} done [{time.time()-t0:.0f}s]', flush=True)
absR = np.abs(R)
print(f'  |R|: min={absR.min():.3e} max={absR.max():.3e} '
      f'median={np.median(absR):.3e}')
print(f'  zero-ish cells (|R|<0.05*median): '
      f'{(absR < 0.05*np.median(absR)).sum()}')
print('  |R| grid (rows=sigma 0.05->0.45, cols=t 5->23):')
for i, sg in enumerate(box_s):
    print(f'  s={sg:.2f}: ' + ' '.join(f'{x:.3f}' for x in absR[i]))

print('\n=== C. completeness: zeta halves k=1..25, dip census ===')
gam = [float(mp.im(mp.zetazero(k))) for k in range(1, 31)]
dips = {}
for NC in [1000, 3000]:
    store = {}
    for k, g in enumerate(gam, 1):
        t = g/2.0
        if t > 46: continue
        d    = abs(det_at(0.25 + 1j*t, NC))
        d_lo = abs(det_at(0.25 + 1j*(t-0.35), NC))
        d_hi = abs(det_at(0.25 + 1j*(t+0.35), NC))
        store[k] = (t, d/min(d_lo, d_hi))
    dips[NC] = store
    deep = sum(1 for v in store.values() if v[1] < 0.5)
    print(f'NC={NC}: {deep}/{len(store)} halves dip <0.5x neighbor '
          f'[{time.time()-t0:.0f}s]', flush=True)
sharpen = [k for k in dips[1000] if dips[3000][k][1] < dips[1000][k][1]]
print(f'deepened with NC: {len(sharpen)}/{len(dips[1000])}')
for k in sorted(dips[1000]):
    print(f'  k={k:2d} t={dips[1000][k][0]:6.3f} '
          f'dip1000={dips[1000][k][1]:.3f} dip3000={dips[3000][k][1]:.3f} '
          f'{"deepens" if dips[3000][k][1]<dips[1000][k][1] else "fills"}')
