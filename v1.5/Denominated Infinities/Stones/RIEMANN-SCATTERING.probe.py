# RIEMANN-SCATTERING — det(1-L_s) vanishes at s = rho/2 for Riemann
# zeros rho = 1/2 + i*g. The scattering zeros of the Selberg zeta of
# PSL(2,Z): Z(s) inherits zeros where the scattering determinant
# zeta(2s) vanishes, i.e. s = rho/2 on Re s = 1/4. And the Gauss
# operator's first Fredholm factor CARRIES them.
#
# RS1  dip at s = 1/4 + i*g/2 for the first five Riemann zeros.
# RS2  mid-gap controls (between zeros): no dip.
# RS3  attribution: the dip lives in det(1-L_s) (first factor), NOT
#      det(1-L_{s+1}) — the odd-sector factor carries scattering too.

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
W = cw[None, :]/cw[:, None]; DX = nodes[:, None]-nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'): D = W/DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
NC = 4000; ns_ = np.arange(1, NC)

def interp_pts(y):
    d = y[:, None]-nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'): A = cw[None, :]/d
    A[~np.isfinite(A)] = 0.0
    return A/A.sum(axis=1, keepdims=True)

def detL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        R = interp_pts(y)-e0[None, :]-y[:, None]*d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2*s, zi+1))*e0 + complex(mp.zeta(2*s+1, zi+1))*d0
    return np.exp(np.sum(np.log(np.abs(np.diag(sl.lu_factor(np.eye(nn)-Mz)[0])))))

GAMMAS = [14.134725142, 21.022039639, 25.010857580, 30.424876126, 32.935061588]

print('RS1 — dips at s = rho/2 (Re s = 1/4)')
for g in GAMMAS:
    d = detL(0.25 + 0.5j*g)
    check(f'g={g}: |det(1-L_{{rho/2}})| < 5e-4', d < 5e-4, f'{d:.2e}')

print('\nRS2 — mid-gap controls')
for t in [17.5, 23.0, 27.5, 31.5]:
    d = detL(0.25 + 0.5j*t)
    check(f't={t}: |det| > 0.15', d > 0.15, f'{d:.3e}')

print('\nRS3 — attribution: shifted factor flat at the same points')
for g in GAMMAS[:3]:
    d = detL(1.25 + 0.5j*g)
    check(f'g={g}: |det(1-L_{{s0+1}})| > 0.15', d > 0.15, f'{d:.3e}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
