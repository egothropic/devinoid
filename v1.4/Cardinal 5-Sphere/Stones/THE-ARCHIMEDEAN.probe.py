# THE-ARCHIMEDEAN — name the archimedean factor A(s)
# det(1-L) = zeta(2s)*D_odd(s)*A(s).  Regress log|det| on the
# log-moduli of named candidates over the strip grid (avoiding
# dips): the fitted exponents ARE the factorization.
# Phase check: Gamma factors carry arg ~ t*log t; polynomials ~t.
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def det_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()
NC = 1500

names = ['log|z(2s)|','log|z(2s+1)|','log|z(2s+2)|',
         'log|2s-1|','log|2s+1|','log|s|','log|s-1/2|',
         'log|G(s)|','log|G(s+1/2)|','log|G(2s)|','sigma','const']
def covs(s):
    z  = complex(mp.zeta(2*s)); z1 = complex(mp.zeta(2*s+1))
    z2 = complex(mp.zeta(2*s+2))
    return np.array([np.log(abs(z)), np.log(abs(z1)), np.log(abs(z2)),
        np.log(abs(2*s-1)), np.log(abs(2*s+1)), np.log(abs(s)),
        np.log(abs(s-0.5)),
        np.log(abs(complex(mp.gamma(s)))),
        np.log(abs(complex(mp.gamma(s+0.5)))),
        np.log(abs(complex(mp.gamma(2*s)))),
        s.real, 1.0])

X, Y = [], []
gam = [float(mp.im(mp.zetazero(k)))/2 for k in range(1,40)]
for sg in np.arange(0.08, 0.46, 0.04):
    for t in np.arange(6, 25, 1.0):
        if any(abs(t-g) < 0.4 for g in gam):   # skip seat dips
            continue
        s = complex(sg, t)
        X.append(covs(s)); Y.append(np.log(abs(det_at(s, NC))))
X, Y = np.array(X), np.array(Y)
print(f'grid: {len(Y)} pts (seat dips excluded) [{time.time()-t0:.0f}s]')
a, res, *_ = np.linalg.lstsq(X, Y, rcond=None)
fit = X@a
for nm, ai in sorted(zip(names, a), key=lambda z: -abs(z[1])):
    print(f'  {ai:+8.3f}  {nm}')
print(f'fit resid: std={np.std(Y-fit):.4f}  max={np.max(np.abs(Y-fit)):.3f}')

# restricted model: only top exponents
keep = [i for i in range(len(names)) if abs(a[i]) > 0.15]
Xs = X[:, keep]
a2, *_ = np.linalg.lstsq(Xs, Y, rcond=None)
print('restricted model:', [(names[i], round(ai,3)) for i,ai in zip(keep,a2)])
print(f'restricted resid: std={np.std(Y-Xs@a2):.4f}')

# phase regression — unwrap arg(det)
print('\n=== phase: arg(det) vs candidate phases ===')
pnames = ['arg z(2s)','arg z(2s+1)','arg(2s-1)','arg s','arg G(s)',
          'arg G(2s)','t','t*log t','const']
def pcovs(s):
    return np.array([np.angle(complex(mp.zeta(2*s))),
        np.angle(complex(mp.zeta(2*s+1))), np.angle(2*s-1),
        np.angle(s), np.angle(complex(mp.gamma(s))),
        np.angle(complex(mp.gamma(2*s))),
        s.imag, s.imag*np.log(s.imag), 1.0])
P, Q = [], []
for row, sg, t in zip(X, np.arange(0.08,0.46,0.04).repeat(19)[:0], []):
    pass
ii = 0
for sg in np.arange(0.08, 0.46, 0.04):
    for t in np.arange(6, 25, 1.0):
        if any(abs(t-g) < 0.4 for g in gam): continue
        s = complex(sg, t)
        P.append(pcovs(s)); Q.append(np.angle(det_at(s, NC)))
P, Q = np.array(P), np.array(Q)
Qu = np.unwrap(Q)
b, *_ = np.linalg.lstsq(P, Qu, rcond=None)
for nm, bi in sorted(zip(pnames, b), key=lambda z: -abs(z[1])):
    print(f'  {bi:+8.3f}  {nm}')
print(f'phase resid std={np.std(Qu-P@b):.3f}')
print(f'\ndone [{time.time()-t0:.0f}s]')
