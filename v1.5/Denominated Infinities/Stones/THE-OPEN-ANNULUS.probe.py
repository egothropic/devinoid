# THE-OPEN-ANNULUS.probe.py — the gcd=1 analog at infinity
# 2-face: gcd=1 of cycle lengths => unique eigenvalue on |z|=1 (owner).
# Infinity-face MEASURED: the unit circle is a repelled annulus —
# EMPTY at generic t (clearance ~0.13-0.48, NC-stable), occupied by
# exactly ONE eigenvalue at each seat — the +1 landing, never another
# phase (no cyclotomic siblings anywhere).
# Result: seats 1-8: 8/8 singleton on-circle; 6 generic heights: 0/6.
# Conjugate seat also singleton.
import numpy as np, mpmath as mp
mp.mp.dps = 50
M = 60
nodes = np.concatenate([[0.0], 0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array([np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def make_eig(NC):
    ns_ = np.arange(1, NC)
    def eigL(s):
        Mz = np.zeros((nn, nn), dtype=complex)
        for i, zi in enumerate(nodes):
            y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
            R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
            Mz[i] = w @ R
            Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
        return np.linalg.eigvals(Mz)
    return eigL
def census(eigL, tag, s):
    E = eigL(s); E = E[np.argsort(-np.abs(E))]
    on = [z for z in E if abs(abs(z)-1.0) < 0.01]
    lam_seat = E[np.argmin(np.abs(E - 1.0))]
    others = [z for z in E if abs(z - lam_seat) > 1e-6]
    clearance = min(abs(abs(z)-1.0) for z in others)
    print(f'{tag:22s} on-circle(.01)={len(on)}  clearance={clearance:.4f}  seat={lam_seat.real:+.5f}{lam_seat.imag:+.5f}i')
    for z in on[1:4]:
        print(f'      extra: {z.real:+.5f}{z.imag:+.5f}i  |z|={abs(z):.6f}')
print('=== seats 1-8, sigma=0.25 (NC=4000) ===')
eigL = make_eig(4000)
for k in range(1,9):
    t = float(mp.zetazero(k).imag)/2.0
    census(eigL, f'seat{k} t={t:.4f}', 0.25+1j*t)
print('=== generic heights — the empty annulus ===')
for t in [8.0, 9.3, 11.0, 13.7, 14.8, 17.2]:
    census(eigL, f't={t}', 0.25+1j*t)
print('=== NC-stability of the empty annulus (t=9.3) ===')
for NC in [2000, 8000]:
    census(make_eig(NC), f'NC={NC}', 0.25+1j*9.3)
print('=== conjugate seat 1 ===')
census(eigL, 't=-7.0674', 0.25-1j*7.067362570867347)
