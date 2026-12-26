# THE-BEAT-AND-PUSH.probe.py — is the seat a beat x push alignment?
# Hypothesis: the eigenvalue branch has TWO internal coordinates:
#   beat = phase-winding in t  (Im lambda crosses 0 — phase-zero fires)
#   push = radial pressure in sigma (where the phase-zero lands vs +1)
# If they are separate dials: off-line sigma still fires the beat, but
# the crossing lands OFF +1. Seat = beat-zero AND push-zero together.
# Both internal to the flow — nothing imported.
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
print(f'seat t0 = {t0:.10f}  (gamma_1/2)')

def track(sg, ts, lam_seed=None):
    """Track a branch through the t-sweep by continuity.
    Seed AT the seat: eigenvalue nearest +1 at t0."""
    if lam_seed is None:
        E = eigL(sg + 1j * t0)
        lam_seed = E[np.argmin(np.abs(E - 1.0))]
    lam = lam_seed
    out = []
    for t in ts:
        E = eigL(sg + 1j * t)
        lam = E[np.argmin(np.abs(E - lam))]
        out.append(lam)
    return lam_seed, np.array(out)

# Track the seat branch in sigma at fixed t0 — OUTWARD from the seat
lam_branch = {}
lam = 1.0
for sg in list(np.linspace(0.25, 0.21, 9)) + list(np.linspace(0.25, 0.29, 9))[1:]:
    E = eigL(sg + 1j * t0)
    lam = E[np.argmin(np.abs(E - lam))]
    lam_branch[round(sg, 4)] = lam
    print(f'branch at t0: sigma={sg:.3f}  lambda={lam.real:+.6f}{lam.imag:+.6f}i  |lam|={abs(lam):.4f}  |lam-1|={abs(lam-1):.2e}')

def near1(sg, t, lam_prev):
    E = eigL(sg + 1j * t)
    return E[np.argmin(np.abs(E - lam_prev))]

print('\n=== beat scan: Im(lambda) crossings near the seat, per sigma ===')
for sg in [0.21, 0.23, 0.25, 0.27, 0.29]:
    seed = lam_branch[round(sg, 4)]
    # coarse two-sided sweep from t0, tracking the branch
    ts_up = np.linspace(t0, t0 + 0.4, 41)
    lam = seed; up = []
    for t in ts_up:
        lam = near1(sg, t, lam); up.append(lam)
    lam = seed; dn = []
    for t in np.linspace(t0, t0 - 0.4, 41)[1:]:
        lam = near1(sg, t, lam); dn.append(lam)
    ts = np.concatenate([np.linspace(t0, t0 - 0.4, 41)[1:][::-1], ts_up])
    lam = np.concatenate([np.array(dn)[::-1], np.array(up)])
    im = lam.imag
    beats = []
    for k in range(len(ts) - 1):
        if im[k] * im[k + 1] < 0 and lam[k].real > 0.3:
            f = abs(im[k]) / (abs(im[k]) + abs(im[k + 1]))
            beats.append((ts[k] + f * (ts[k + 1] - ts[k]),
                          lam[k] + f * (lam[k + 1] - lam[k])))
    print(f'\nsigma={sg}:  seed={seed.real:+.5f}{seed.imag:+.5f}i')
    for tb, lb in beats:
        print(f'   beat t*={tb:9.5f}  lambda(t*)={lb.real:+.6f}{lb.imag:+.2e}i  |lam|={abs(lb):.6f}  miss={lb.real-1:+.6f}')
    if not beats:
        print('   no Im->0 crossing in t0 +/- 0.4')
