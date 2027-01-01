# THE-PAIRED-PUSH.probe.py — is the push function reciprocal under the flip?
# Claim: on the beat locus {Im lambda = 0}, the landing value obeys
#   lambda_beat(sigma) * lambda_beat(1/2 - sigma) = 1
# — the eigenvalue-level shadow of phi(1-s) = 1/phi(s).
# If exact: sigma=1/4 is the FIXED point where the pairing forces
# lambda^2 = 1 -> lambda = +/-1, and phase-0 selects +1.
# Method: bisect Im(lambda)=0 on the seat branch to ~1e-5 in t at each sigma.
import numpy as np, mpmath as mp, scipy.linalg as sl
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
NC = 4000; ns_ = np.arange(1, NC)

def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def eigL(s):
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Mz[i] = w @ R
        Mz[i] += complex(mp.zeta(2 * s, zi + 1)) * e0 + complex(mp.zeta(2 * s + 1, zi + 1)) * d0
    return np.linalg.eigvals(Mz)

t0 = float(mp.zetazero(1).imag) / 2.0

def branch_at(sg, t, ref):
    E = eigL(sg + 1j * t)
    return E[np.argmin(np.abs(E - ref))]

def beat_sigma(sg, seed):
    """Find the beat-crossing nearest t0 on the branch seeded at (0.25,t0).
    Sweep then bisect on Im(lambda), tracking by continuity."""
    ts = np.linspace(t0 - 0.3, t0 + 0.3, 61)
    lam = seed; prev_im = None; prev_t = None; prev_l = None
    cross = None
    for t in ts:
        l = branch_at(sg, t, lam); lam = l
        if prev_im is not None and prev_im * l.imag < 0 and l.real > 0.3:
            if cross is None or abs(t - t0) < abs(cross[0] - t0):
                cross = (t, prev_t, l, prev_l)
        prev_im, prev_t, prev_l = l.imag, t, l
    if cross is None:
        return None
    t_hi, t_lo = cross[0], cross[1]  # Im>0 side vs <0 side (order may swap)
    l_hi, l_lo = cross[2], cross[3]
    for _ in range(22):  # bisect
        t_mid = 0.5 * (t_hi + t_lo)
        l_mid = branch_at(sg, t_mid, l_hi)
        if l_mid.imag * l_hi.imag > 0:
            t_hi, l_hi = t_mid, l_mid
        else:
            t_lo, l_lo = t_mid, l_mid
    f = abs(l_hi.imag) / (abs(l_hi.imag) + abs(l_lo.imag))
    return t_hi + f * (t_lo - t_hi), l_hi + f * (l_lo - l_hi)

# seed the branch at the seat
E0 = eigL(0.25 + 1j * t0)
seed = E0[np.argmin(np.abs(E0 - 1.0))]
print(f'seed lambda(0.25, t0) = {seed.real:+.8f}{seed.imag:+.8f}i')

print(f'\n{"d":>5} {"lam(0.25-d)":>14} {"lam(0.25+d)":>14} {"product":>12} {"|prod-1|":>10}')
for d in [0.01, 0.02, 0.03, 0.04, 0.05, 0.07, 0.10]:
    bm = beat_sigma(0.25 - d, seed)
    bp = beat_sigma(0.25 + d, seed)
    if bm and bp:
        lm, lp = bm[1].real, bp[1].real
        print(f'{d:5.2f} {lm:14.7f} {lp:14.7f} {lm*lp:12.7f} {abs(lm*lp-1):10.2e}')
    else:
        print(f'{d:5.2f}  beat not found ({"left" if bm is None else "right"})')
