# PHASE-COLLISION — the Tetraghost collision: phase-free channel x +1-landing
#
# The ghost's forcing template (TETRAGHOST-EIGEN-ENGINE, CONFINEMENT-SPACE):
# spectrum confined to a lattice BY MECHANISM — the landing's phase is
# quantized to the V4 addresses {+1,-1}. The seat = collision of
#   (a) the phase-free channel:  Im(near1) = 0
#   (b) the landing value:       |near1| = 1  (and Re>0 for +1)
# An off-line zero = a DECOUPLED collision: Im=0 crossing at sigma!=1/4
# where |near1| ~ 1 — phase-free landing at wrong depth.
#
# Per t-slice: find every Im(near1)=0 crossing in sigma; record
# (sigma_cross, Re near1, |near1|-1). Collisions off-axis with |λ|~1
# would be the collapse signature; collisions at sigma~1/4 are seats.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000)
N = len(ns_)
print('precomputing orbit kernels...', flush=True)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def near1(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    ev = np.linalg.eigvals(Mm)
    return ev[np.argmin(np.abs(ev - 1))], Mm

SIG = np.linspace(0.05, 0.45, 81)            # step 0.005
TS = np.linspace(5.0, 60.0, 111)
seats = [g/2 for g in [float(x) for x in
         open('Voltage_Binary/zeta-zeros-100k.local.txt')
         .read().split()[:40]]]

t0 = time.time()
crossings = []                                # (sigma, Reλ, |λ|, t)
for k, tk in enumerate(TS):
    im = np.zeros(len(SIG)); lam = np.zeros(len(SIG), dtype=complex)
    for j, sg in enumerate(SIG):
        lam[j], _ = near1(sg + 1j*tk)
        im[j] = lam[j].imag
    for i in range(len(SIG)-1):
        if im[i]*im[i+1] < 0:
            sg = SIG[i] - im[i]*(SIG[i+1]-SIG[i])/(im[i+1]-im[i])
            lx = lam[i] + (lam[i+1]-lam[i])*(sg-SIG[i])/(SIG[i+1]-SIG[i])
            crossings.append((sg, lx.real, abs(lx), tk))
    if k % 25 == 0:
        print(f'  t={tk:.1f} [{time.time()-t0:.0f}s] crossings: {len(crossings)}',
              flush=True)

print(f'\ntotal Im(near1)=0 crossings: {len(crossings)}')
# collision = crossing with |lambda| near 1
crossings.sort(key=lambda z: abs(z[2]-1))
print('\n=== deepest phase-free crossings (closest to |λ|=1) ===')
print(f'{"t":>6} {"σ_cross":>8} {"Re λ":>9} {"|λ|−1":>11}   seat?')
for sg, re, ab, tk in crossings[:25]:
    seat = 'SEAT' if any(abs(tk-st) < 0.3 for st in seats) and abs(sg-0.25) < 0.01 else ''
    tag = '  <== OFF-AXIS COLLISION' if abs(sg-0.25) > 0.02 and abs(ab-1) < 0.05 else ''
    print(f'{tk:6.1f} {sg:8.4f} {re:9.4f} {ab-1:+11.4f}   {seat}{tag}')

print('\n=== crossing σ-distribution: where does the phase channel open? ===')
pos = [sg for sg,_,_,_ in crossings]
# histogram-ish summary
buckets = {}
for sg in pos:
    key = round(sg/0.05)*0.05
    buckets[key] = buckets.get(key,0)+1
for k in sorted(buckets):
    print(f'  σ≈{k:.2f}: {"#"*buckets[k]} {buckets[k]}')
# how many crossings have |λ|-1 < 0.1 (near-magnitude-1)?
near = [c for c in crossings if abs(c[2]-1) < 0.1]
print(f'\ncrossings with |λ|−1 within 0.1: {len(near)}')
print('  σ positions:', sorted(set(round(c[0],3) for c in near)))
print(f'done [{time.time()-t0:.0f}s]')
