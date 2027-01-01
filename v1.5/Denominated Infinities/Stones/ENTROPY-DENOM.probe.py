# ENTROPY-DENOM — C(t) = w0·(W∘ln(z+n))·R·v0 as an entropy functional.
# (1) sweep |C|, arg C vs t at axis σ=0.25 and at σ=0.35 (field pts)
# (2) boundary decomposition: split C into per-node i contributions,
#     check i=0 / i=nn-1 dominance -> C ≈ 2-3 term boundary sum?
# (3) denomination tests: |C|, arg C vs known constants
#     (ln2/zeta(2), euler gamma, ln(2pi), pi fractions, ln2 etc.)
import numpy as np, mpmath as mp
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
Z = nodes[:, None] + ns_[None, :]

def channel(s):
    W = Z ** (-2.0 * s)
    B = np.einsum('in,inj->ij', W, R_all)
    w, vl = np.linalg.eig(B.T)   # left eigenvectors
    wr, vr = np.linalg.eig(B)
    k = np.argmax(np.abs(wr))
    v0 = vr[:, k]
    o = np.argsort(-np.abs(w)); wl = vl[:, o[0]]
    # bi-orthonormalize left vec
    wl = wl / (wl @ v0)
    L = W * np.log(Z)            # W∘ln(z+n),  (i,n)
    Rv = np.einsum('inj,j->in', R_all, v0)       # (i,n)
    contrib_i = wl * np.einsum('in,in->i', L, Rv)  # per-row-i contribution
    C = contrib_i.sum()
    return C, contrib_i, np.abs(wr[k])

import math
consts = {'ln2/zeta(2)': math.log(2)/(math.pi**2/6), 'euler_g': 0.5772156649,
          'ln(2pi)': math.log(2*math.pi), 'ln2': math.log(2), 'pi/2': math.pi/2,
          '1/zeta(2)': 1/(math.pi**2/6), 'zeta(3)': 1.2020569}
print('=== C(t) sweep + boundary decomposition ===')
print(f'{"t":>6} {"σ":>5} {"|C|":>10} {"argC":>8} {"i0%":>6} {"i60%":>6} {"other%":>7} {"|C|*t":>10} {"|C|*t^2":>10}')
res = []
for tk in [14.1, 21.0, 25.0, 30.4, 32.9, 37.6, 40.9, 43.3, 48.0, 49.8, 53.0, 56.4, 59.3, 60.8, 65.1]:
    for sg in (0.25, 0.35):
        C, ci, lam0 = channel(sg + 1j*tk)
        a = np.abs(ci); tot = a.sum()
        i0 = a[0]/tot*100; i60 = a[nn-1]/tot*100
        print(f'{tk:6.1f} {sg:5.2f} {abs(C):10.4f} {np.degrees(np.angle(C)):8.1f} {i0:6.1f} {i60:6.1f} {100-i0-i60:7.1f} {abs(C)*tk:10.2f} {abs(C)*tk*tk:10.2f}', flush=True)
        res.append((tk, sg, C, ci))
print('\n=== denomination scans (axis σ=0.25 rows) ===')
for tk, sg, C, ci in res:
    if sg != 0.25: continue
    for name, k in consts.items():
        r = abs(C)/k
        if 0.8 < r < 1.25:
            print(f'  t={tk}: |C|={abs(C):.4f} ≈ {r:.3f} × {name}({k:.4f})')
        rt = abs(C)*tk/k
        if 0.8 < rt < 1.25:
            print(f'  t={tk}: |C|·t={abs(C)*tk:.2f} ≈ {rt:.3f} × {name}')
        rt2 = abs(C)*tk*tk/k
        if 0.8 < rt2 < 1.25:
            print(f'  t={tk}: |C|·t²={abs(C)*tk*tk:.2f} ≈ {rt2:.3f} × {name}')
print('\n=== top-3 |contrib_i| per axis row (who carries C) ===')
for tk, sg, C, ci in res:
    if sg != 0.25: continue
    o = np.argsort(-np.abs(ci))[:4]
    parts = ' '.join(f'i={j}:{ci[j]/C*100:+.0f}%' for j in o)
    print(f'  t={tk:5.1f}: {parts}   sum3={sum(abs(ci[j]) for j in o[:3])/sum(abs(ci))*100:.0f}%')
