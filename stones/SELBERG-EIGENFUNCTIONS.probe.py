# SELBERG-EIGENFUNCTIONS — the unit eigenvectors at the spectral dips are
# genuine continuous eigenfunctions (cusp-form avatars), not grid
# artifacts: L_s u = +/- u holds OFF the collocation nodes.
#
# SE1  eigenvalue accuracy: |lambda - sign| < 1e-6 at each spectral r_n.
# SE2  off-grid fixed-point residual < 1e-6 relative on interior points.
# SE3  parity consistency: odd sector -> +1 eigenspace, even -> -1.

import numpy as np
import mpmath as mp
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

def opmat(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        R = interp_pts(y)-e0[None, :]-y[:, None]*d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2*s, zi+1))*e0 + complex(mp.zeta(2*s+1, zi+1))*d0
    return Mz

def act(s, z, u):
    y = 1.0/(z+ns_); w = (z+ns_)**(-2.0*s)
    R = interp_pts(y)-e0[None, :]-y[:, None]*d0[None, :]
    return w@(R@u) + complex(mp.zeta(2*s, z+1))*u[0] + complex(mp.zeta(2*s+1, z+1))*(d0@u)

SECTORS = [('odd ', 13.77975153, +1.0), ('odd ', 17.73856338, +1.0),
           ('even',  9.53369526, -1.0), ('even', 12.17300832, -1.0)]
for tag, r, sig in SECTORS:
    s = 0.5 + 1j*r
    lam, V = np.linalg.eig(opmat(s))
    k = np.argmin(np.abs(lam - sig))
    u = V[:, k]
    check(f'{tag} r={r}: unit eigenvalue, |lam-sign| < 1e-6',
          abs(lam[k]-sig) < 1e-6, f'err = {abs(lam[k]-sig):.2e}')
    resid = []
    for z in np.linspace(0.05, 0.95, 8):
        lu = act(s, z, u)
        uz = (interp_pts(np.array([z]))@u)[0]
        resid.append(abs(lu - sig*uz)/max(abs(uz), 1e-9))
    check(f'{tag} r={r}: off-grid L u = sign*u, resid < 1e-6',
          max(resid) < 1e-6, f'max = {max(resid):.2e}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
