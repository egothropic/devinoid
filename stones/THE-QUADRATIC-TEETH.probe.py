# THE-QUADRATIC-TEETH — residuals #2 and #12 of the pair-quadratic.
#
#   delta(s) = M11(s) - 1/2,   M = V^T (1-B)^{-1} U
#   Q(sigma,t) = delta(sigma,t) * delta(1/2 - sigma, t)
#
# Measured law:  Q = Q(t) + r(t) * (sigma - 1/4)^2.
#
# R2  — is it EXACTLY quadratic?  Fit Q + r*ds^2 + c*ds^4 on a fine
#        sigma grid; report the ds^4 coefficient and fit residuals.
# R12 — sign structure of r(t): scan height; flag sign changes /
#        near-zeros (an r=0 height is a new regime); check seats.
#
# NC convention: R2 uses NC=3000 (accuracy); R12 uses NC=2000 (speed —
# coefficients were NC-stable to ~3% in THE-PAIR-QUADRATIC).

import numpy as np
import mpmath as mp
mp.mp.dps = 50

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

def interp(y):
    d = y[:, None]-nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :]/d
    A[~np.isfinite(A)] = 0.0
    return A/A.sum(axis=1, keepdims=True)

def blockM(s, NC):
    ns_ = np.arange(1, NC)
    B = np.zeros((nn, nn), dtype=complex)
    u = np.zeros(nn, dtype=complex); v = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        R = interp(y) - e0[None, :] - y[:, None]*d0[None, :]
        B[i] = w @ R
        u[i] = complex(mp.zeta(2*s, zi+1))
        v[i] = complex(mp.zeta(2*s+1, zi+1))
    U = np.column_stack([u, v])
    V = np.column_stack([e0, d0])
    return V.T @ np.linalg.solve(np.eye(nn)-B, U)

def delta(s, NC):
    return blockM(s, NC)[0, 0] - 0.5

# ---------- R2: is the product exactly quadratic? ----------
print('R2 — quartic-term hunt at t=5.0 (NC=3000)')
t0 = 5.0
sigs = [0.025+0.025*k for k in range(10)] + [0.25]
Qpts = {}
for sig in sigs:
    if sig in Qpts:
        continue
    d1 = delta(complex(sig, t0), 3000)
    d2 = delta(complex(0.5-sig, t0), 3000)
    Qpts[sig] = d1*d2
    ds = sig-0.25
    print(f'   sig={sig:.3f}  ds2={ds*ds:.6f}  Q = {Qpts[sig].real:+.6f}{Qpts[sig].imag:+.6f}j')

xs = np.array(sorted(Qpts)); ds2 = (xs-0.25)**2
A2 = np.column_stack([np.ones(len(xs)), ds2])
A4 = np.column_stack([np.ones(len(xs)), ds2, ds2**2])
qs = np.array([Qpts[s] for s in xs])
c2, *_ = np.linalg.lstsq(A2, qs, rcond=None)
c4, *_ = np.linalg.lstsq(A4, qs, rcond=None)
r2 = np.max(np.abs(A2@c2 - qs)); r4 = np.max(np.abs(A4@c4 - qs))
print(f'   quadratic fit:  Q0={c2[0]:+.6f}  r={c2[1]:+.6f}   maxres={r2:.2e}')
print(f'   quartic   fit:  Q0={c4[0]:+.6f}  r={c4[1]:+.6f}  c={c4[2]:+.6f}   maxres={r4:.2e}')
dax = delta(complex(0.25, t0), 3000)
print(f'   axis check: delta(1/4)^2 = {dax*dax:+.6f}   vs fit Q0 = {c4[0]:+.6f}')

# ---------- R12: r(t) sign structure ----------
print('\nR12 — r(t) across height (NC=2000, sigma pairs .10/.40 and .20/.30)')
seats = {7.0667:'gamma1/2', 10.5101:'gamma2/2', 12.5220:'gamma3/2'}
tgrid = [1.0+0.5*k for k in range(23)] + sorted(seats)
tgrid = sorted(set(round(t,4) for t in tgrid))
print('      t        Re r        Im r        note')
for t in tgrid:
    da = delta(complex(0.10, t), 2000); db = delta(complex(0.40, t), 2000)
    dc = delta(complex(0.20, t), 2000); dd = delta(complex(0.30, t), 2000)
    Qa, Qb = da*db, dc*dd
    r = (Qa - Qb)/((0.15)**2 - (0.05)**2)
    note = seats.get(t, '')
    flag = ''
    if abs(r.real) < 0.003: flag += ' [Re~0]'
    if abs(r.imag) < 0.003: flag += ' [Im~0]'
    print(f'   {t:7.4f}  {r.real:+11.6f}  {r.imag:+11.6f}  {note}{flag}')
print('done')
