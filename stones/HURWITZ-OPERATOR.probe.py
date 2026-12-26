# HURWITZ-OPERATOR — the continued transfer operator resolves the
# Selberg zeros ON the critical line, split by Maass parity.
#
# Resummation (exact): f(1/(z+n)) = f(0) + f'(0)/(z+n) + remainder;
# the two head terms resum to Hurwitz zetas zeta(2s,z+1), zeta(2s+1,z+1)
# (analytically continued — alive on Re s = 1/2); the remainder decays
# n^{-2s-2}, absolutely convergent for Re s > -1/2.
#
# Arms:
#   HS1  action-verification: resummed matrix applied to 1/(1+x) matches
#        the raw mp.nsum action at s=2 — the instrument is exact.
#   HS2  the parity split (the datum): at s = 1/2 + i*r_n,
#          ODD  Maass parameters -> det(1 - L_s) dips  (eigenvalue +1)
#          EVEN Maass parameters -> det(1 + L_s) dips  (eigenvalue -1)
#        i.e. Z_Selberg zeros = {lambda = +-1 of L_s}, sign = parity.
#   HS3  off-spectrum controls: neither determinant dips.

import numpy as np
import mpmath as mp
import scipy.linalg as sl
mp.mp.dps = 50

results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

M = 60
nodes = np.concatenate([[0.0], 0.5*(1+np.cos(np.pi*(np.arange(M)+0.5)/M))])
nn = len(nodes)
cw = 1.0/np.array([np.prod(nodes[j]-np.delete(nodes,j)) for j in range(nn)])
W = cw[None, :]/cw[:, None]
DX = nodes[:, None]-nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W/DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]
e0 = np.zeros(nn); e0[0] = 1.0
NC = 4000
ns_ = np.arange(1, NC)

def interp(y):
    d = y[:, None]-nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :]/d
    A[~np.isfinite(A)] = 0.0
    return A/A.sum(axis=1, keepdims=True)

def opmat(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        R = interp(y) - e0[None, :] - y[:, None]*d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2*s, zi+1))*e0 + complex(mp.zeta(2*s+1, zi+1))*d0
    return Mz

def dets(s):
    Mz = opmat(s)
    return (np.exp(np.sum(np.log(np.abs(np.diag(sl.lu_factor(np.eye(nn)-Mz)[0]))))),
            np.exp(np.sum(np.log(np.abs(np.diag(sl.lu_factor(np.eye(nn)+Mz)[0]))))))

print('HS1 — resummed action is exact (s=2, f=1/(1+x))')
Mz2 = opmat(2.0)
f = 1.0/(1.0+nodes)
mv = Mz2 @ f
worst = 0.0
for i in [0, 5, 20, 40, 60]:
    zi = nodes[i]
    direct = float(mp.nsum(lambda n: (zi+n)**(-4.0)/(1+1/(zi+n)), [1, mp.inf]))
    worst = max(worst, abs(mv[i].real - direct))
check('action matches raw sum to 1e-7', worst < 1e-7, f'worst = {worst:.2e}')

print('\nHS2 — the parity split on Re s = 1/2')
ODD  = [13.77975153, 17.73856338, 19.42348156]
EVEN = [9.53369526, 12.17300832, 14.35850952, 16.64425920, 18.18091763]
for r in ODD:
    dm, dp = dets(0.5 + 1j*r)
    print(f'   odd  r={r:<13} det(1-L)={dm:.3e}  det(1+L)={dp:.3e}')
    check(f'odd r={r}: det(1-L) < 1e-3', dm < 1e-3, f'{dm:.2e}')
for r in EVEN:
    dm, dp = dets(0.5 + 1j*r)
    print(f'   even r={r:<13} det(1-L)={dm:.3e}  det(1+L)={dp:.3e}')
    check(f'even r={r}: det(1+L) < 1e-3', dp < 1e-3, f'{dp:.2e}')

print('\nHS3 — off-spectrum controls')
for t in [10.7, 15.9, 20.0]:
    dm, dp = dets(0.5 + 1j*t)
    print(f'   t={t:<13} det(1-L)={dm:.3e}  det(1+L)={dp:.3e}')
    check(f'control t={t}: min > 0.1', min(dm, dp) > 0.1,
          f'min = {min(dm,dp):.3e}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
