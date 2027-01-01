# MAYER-SELBERG — the visible tooth: does det(1-L_s)*det(1-L_{s+1})
# vanish at the Selberg zeta's spectral zeros s = 1/2 + i*r_n?
#
# Mayer's theorem: Z_Selberg(s) of PSL(2,Z)\H equals the Fredholm
# determinant product. Its spectral zeros are the Maass cusp-form
# parameters r_n = 9.53369526135, 12.17300832, 13.77975153, ...
# (Hejhal/Then — cite-tier inputs).
#
# MS1  baseline: det(1-L_1) ~ 0 (lambda_0 = 1 — already probed) and
#      det(1-L_2) > 0 — the machine works at real s.
# MS2  the spectral dips: |det(1-L_s)| and |det(1-L_{s+1})| at
#      s = 1/2 + i*r_n — one factor should crash vs off-line controls.
# MS3  controls: s = 1/2 + i*t for t NOT a Maass parameter — no dip.
#
# Instrument: Chebyshev collocation of L_s (same as GAUSS-OPERATOR,
# complex weights (z+n)^{-2s}); Fredholm det = prod(1 - lambda_i).

import numpy as np
import mpmath as mp
mp.mp.dps = 50

results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

M = 55
nodes = np.concatenate([[0.0], 0.5*(1+np.cos(np.pi*(np.arange(M)+0.5)/M))])
nn = len(nodes)
cw = 1.0 / np.array([np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
NC = 40000
ns_ = np.arange(1, NC)

def interp(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        W = cw[None, :] / d
    W[~np.isfinite(W)] = 0.0
    W /= W.sum(axis=1, keepdims=True)
    return W

def detL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi + ns_)
        w = (zi + ns_)**(-2.0*s)
        Mz[i] = w @ interp(y)
        # tail n>=NC: exact Hurwitz zeta against the f(0) node — at Re s = 1/2
        # the series is only conditionally convergent, this is load-bearing
        Mz[i, 0] += complex(mp.zeta(2*s, zi + NC))
    lam = np.linalg.eigvals(Mz)
    lam = lam[np.abs(lam) <= 1.5]
    return np.prod(1 - lam)

print('MS1 — real-s baseline')
d1 = abs(detL(1.0)); d2 = abs(detL(2.0))
check('det(1-L_1) ~ 0 (Perron pole)', d1 < 1e-6, f'|det| = {d1:.2e}')
check('det(1-L_2) nonzero', d2 > 0.1, f'|det| = {d2:.4f}')

print('\nMS2 — spectral zeros: s = 1/2 + i*r_n')
RS = [9.53369526135, 12.17300832, 13.77975153]
dips = {}
for r in RS:
    s = 0.5 + 1j*r
    da = abs(detL(s)); db = abs(detL(s + 1))
    dips[r] = (da, db)
    print(f'   r={r:<14}  |det(1-L_s)|={da:.4e}   |det(1-L_(s+1))|={db:.4e}')
    check(f'spectral dip at r={r}: one factor < 0.15',
          min(da, db) < 0.15, f'min = {min(da,db):.4e}')

print('\nMS3 — controls: off-spectrum points, no dip')
CTRLS = [10.7, 14.5, 18.0]
for t in CTRLS:
    s = 0.5 + 1j*t
    da = abs(detL(s)); db = abs(detL(s + 1))
    print(f'   t={t:<14}  |det(1-L_s)|={da:.4e}   |det(1-L_(s+1))|={db:.4e}')
    check(f'control t={t}: min factor > 0.3', min(da, db) > 0.3,
          f'min = {min(da,db):.4e}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
