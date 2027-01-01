# LANDINGS-DENOMINATIONAL — are the phase-free landing sites dyadic?
#
# The clause (§24-25): landings mint only at denominational rungs
# {k/2^m} — the dyadic ladder, mirror-closed about 1/4.
# Test: local minima of |dM(σ+it)| in σ — do they sit ON dyadic rungs?
#
# Controls: (a) uniform-position baseline; (b) 3-adic rungs {k/3^m} —
# is the preference specifically 2-adic or generic-rational?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000)
N = len(ns_)

print('precomputing orbit kernels (s-independent)...', flush=True)
t0 = time.time()
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
print(f'  done [{time.time()-t0:.0f}s]', flush=True)

def dM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)          # (nn,N)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.det(np.eye(2) - Mm)

SIG = np.linspace(0.05, 0.45, 81)            # step 0.005
TS = np.linspace(5.0, 60.0, 111)             # step 0.5
RUNGS2 = sorted(k/(2**m) for m in (3,4,5,6) for k in range(1,2**m,2)
                if 0.05 < k/(2**m) < 0.45)
RUNGS3 = sorted(k/(3**m) for m in (2,3,4) for k in range(1,3**m)
                if k % 3 != 0 and 0.05 < k/(3**m) < 0.45)

t0 = time.time()
dips = []                                     # (σ*, |dM|, t) refined minima
for k, tk in enumerate(TS):
    vals = np.array([abs(dM(sg + 1j*tk)) for sg in SIG])
    for i in range(1, len(SIG)-1):
        if vals[i] < vals[i-1] and vals[i] < vals[i+1]:
            # parabolic refine on log|dM|
            y0,y1,y2 = np.log(vals[i-1]), np.log(vals[i]), np.log(vals[i+1])
            denom = y0 - 2*y1 + y2
            shift = 0.5*(y0 - y2)/denom if abs(denom) > 1e-12 else 0.0
            shift = float(np.clip(shift, -1, 1))
            sg = SIG[i] + shift*(SIG[1]-SIG[0])
            dips.append((sg, vals[i], tk))
    if k % 25 == 0:
        print(f'  t={tk:.1f} [{time.time()-t0:.0f}s] dips so far: {len(dips)}',
              flush=True)

dips.sort(key=lambda z: z[1])
print(f'\ntotal local minima: {len(dips)}')

# dyadic distance of a point
def dd(sg, rungs): return min(abs(sg-r) for r in rungs)

print('\n=== deepest 20 local minima — σ* vs rungs ===')
for sg, v, tk in dips[:20]:
    d2 = dd(sg, RUNGS2); r2 = min(RUNGS2, key=lambda r: abs(r-sg))
    d3 = dd(sg, RUNGS3); r3 = min(RUNGS3, key=lambda r: abs(r-sg))
    print(f'  t={tk:5.1f} |dM|={v:.3e} σ*={sg:.4f}  '
          f'dyad: {r2:.4f} off {d2:.4f}   triad: {r3:.4f} off {d3:.4f}')

print('\n=== occupancy: minima within tol of rung vs baseline ===')
n = len(dips)
for tol in (0.003, 0.006):
    on2 = sum(1 for sg,_,_ in dips if dd(sg, RUNGS2) < tol)
    on3 = sum(1 for sg,_,_ in dips if dd(sg, RUNGS3) < tol)
    base2 = len(RUNGS2)*2*tol/0.4
    base3 = len(RUNGS3)*2*tol/0.4
    print(f'  tol={tol}: dyadic {on2}/{n} ({on2/n*100:.0f}%) '
          f'base {base2*100:.0f}%   triadic {on3}/{n} ({on3/n*100:.0f}%) '
          f'base {base3*100:.0f}%')

print('\n=== depth-weighted: top-30 deepest vs rung distance ===')
deep = dips[:30]
med2 = sorted(dd(sg,RUNGS2) for sg,_,_ in deep)
med3 = sorted(dd(sg,RUNGS3) for sg,_,_ in deep)
print(f'  median dyadic distance of deep dips: {med2[15]:.4f}')
print(f'  median triadic distance:             {med3[15]:.4f}')
print(f'  (uniform median: {0.4/(2*len(RUNGS2)):.4f} dyadic, '
      f'{0.4/(2*len(RUNGS3)):.4f} triadic)')
print(f'done [{time.time()-t0:.0f}s]')
