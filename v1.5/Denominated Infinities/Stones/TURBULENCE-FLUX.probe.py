# TURBULENCE-FLUX — does spectral agitation derive the sea's density law?
# A: ||Mz|| and ||dMz/dsigma|| across the strip (turbulence profile)
# B: real-eigenvalue flux through lambda=1 vs sigma (the zero-generating rate)
# C: flux per dyadic shell near s=-1/2 — does it reproduce ~18 zeros/octave (prop 1/d)?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
c2 = (D @ D)[0, :] / 2.0; c3 = (D @ D @ D)[0, :] / 6.0
def interp_pts(y):
    d = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / d
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)
def mz_at(s, NC):
    ns_ = np.arange(1, NC)
    Mz = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :] \
            - (y**2)[:, None] * c2[None, :] - (y**3)[:, None] * c3[None, :]
        Mz[i] = w @ R
    for i, zi in enumerate(nodes):
        Mz[i] += complex(mp.zeta(2*s, zi+1)) * e0 \
               + complex(mp.zeta(2*s+1, zi+1)) * d0 \
               + complex(mp.zeta(2*s+2, zi+1)) * c2 \
               + complex(mp.zeta(2*s+3, zi+1)) * c3
    return Mz
def real_eigs(Mz, tol=1e-7):
    ev = np.linalg.eigvals(Mz)
    return sorted(ev[np.abs(ev.imag) < tol].real)
def crossings(lam0, lam1, win=3.0):
    # count real eigenvalue trajectories sweeping through 1 between two sigma slices
    c = 0
    used = set()
    for a in lam0:
        best, bd = None, win
        for j, b in enumerate(lam1):
            if j in used: continue
            if abs(b - a) < bd: best, bd = j, abs(b - a)
        if best is not None:
            used.add(best)
            if (lam0[lam0.index(a)] - 1) * (lam1[best] - 1) < 0: c += 1
    return c
NC = 200; t0 = time.time()
print('=== A: turbulence profile ||Mz||, ||dMz/dsigma|| (h=0.01) ===')
h = 0.01
print(f'{"sigma":>7s} {"||Mz||F":>10s} {"||dMz/ds|":>10s}')
turb = []
for s in np.linspace(-1.04, 0.65, 30):
    if abs(2*s+1) < 1e-9 or abs(2*s) < 1e-9: continue
    Mz0, Mz1 = mz_at(s, NC), mz_at(s + h, NC)
    n0, nd = np.linalg.norm(Mz0), np.linalg.norm(Mz1 - Mz0) / h
    turb.append((s, n0, nd))
    print(f'{s:+.3f}  {n0:10.2f}  {nd:10.2f}', flush=True)
print('=== B: flux through lambda=1, sigma in (-0.95,-0.55), h=0.02 ===')
prev = None
for s in np.linspace(-0.95, -0.55, 21):
    lam = real_eigs(mz_at(s, NC))
    if prev:
        c = crossings(prev[1], lam)
        print(f'{prev[0]:+.3f}->{s:+.3f}: {c} crossings ({c/0.02:.0f}/unit), nreal={len(lam)}', flush=True)
    prev = (s, lam)
print('=== C: flux per octave shell near s=-1/2 ===')
for side in (-1, +1):
    for d in [0.08, 0.04, 0.02, 0.01, 0.005]:
        pts = -0.5 + side * np.linspace(d / 2, d, 8)
        c, prev = 0, None
        for s in pts:
            lam = real_eigs(mz_at(s, NC))
            if prev: c += crossings(prev, lam)
            prev = lam
        print(f'side={side:+d} d~[{d/2:.4f},{d:.3f}]: {c} crossings in octave', flush=True)
print(f'done [{time.time()-t0:.0f}s]')
