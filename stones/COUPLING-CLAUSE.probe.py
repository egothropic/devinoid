# COUPLING-CLAUSE — phase-free landing ⟹ shadow-depth?
#
# The clause (ELEMENT-OF-ABSOLUTE-ZERO / §22-23): a seat is a COUPLED
# product — phase-free landing (+1 eigenvalue) AT the shadow depth
# (σ = 1/4 = |π⁴|_π rung). An off-line zero = a decoupled product:
# phase-free landing at wrong depth.
#
# In the Infinite Denominational vein: denominational depths are the
# dyadic rungs {1/2, 1/4, 1/8, 3/8, 1/16, ...}. GD4 caveat: species
# are never currency-sealed — forcing lives at FIBER level.
#
# Measures, over the strip t ∈ [5,60]:
#   P(t) = min_σ |near1(M) - 1|      (depth of the phase-free approach)
#   D(t) = argmin σ                  (where the approach happens)
#   1. does D → 1/4 as P → 0?        (phase collapse forces depth collapse)
#   2. do secondary dips sit at denominational rungs (halving ladder)?
#   3. the deepest INCOMPLETE approaches — rung or off-rung?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1200)

def dM(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    return np.linalg.det(np.eye(2) - Mm)

# denominational rungs: dyadic depths in the strip (halving ladder)
RUNGS = sorted(set(
    [1/4, 1/8, 3/8] + [k/16 for k in (1,3,5,7)] + [k/32 for k in range(1,16,2)]))
RUNGS = [r for r in RUNGS if 0.05 < r < 0.45]

SIG = np.linspace(0.06, 0.44, 27)          # σ-grid
TS = np.linspace(5.0, 60.0, 111)           # t-grid
t0 = time.time()
P = np.zeros(len(TS)); D = np.zeros(len(TS))
profs = []
for k, tk in enumerate(TS):
    vals = np.array([abs(dM(sg + 1j*tk)) for sg in SIG])
    profs.append(vals)
    i = int(np.argmin(vals)); P[k] = vals[i]; D[k] = SIG[i]
    if k % 20 == 0:
        print(f'  t={tk:5.1f}  P={P[k]:.2e} at σ={D[k]:.3f} [{time.time()-t0:.0f}s]', flush=True)

profs = np.array(profs)
print('\n=== (1) does D → 1/4 as P → 0? ===')
order = np.argsort(P)
for j in order[:15]:
    print(f'  P={P[j]:.3e}   D={D[j]:.3f}   t={TS[j]:.1f}')

print('\n=== (2) denominational occupancy ===')
# fraction of argmin positions within tol of a rung
for tol in [0.01, 0.02]:
    on = sum(1 for d in D if min(abs(d-r) for r in RUNGS) < tol)
    base = sum(2*tol for r in RUNGS)/0.38
    print(f'  tol={tol}: {on}/{len(D)} argmins on rungs '
          f'({on/len(D)*100:.0f}%) vs uniform baseline {base*100:.0f}%')

print('\n=== (3) secondary dips vs rungs ===')
# local minima of each σ-profile: do secondary dips sit at rungs?
sec = []
for k in range(len(TS)):
    v = profs[k]
    for i in range(1, len(SIG)-1):
        if v[i] < v[i-1] and v[i] < v[i+1]:
            sec.append((SIG[i], v[i], TS[k]))
deep = sorted(sec, key=lambda z: z[1])[:20]
for sg, v, tk in deep:
    r = min(RUNGS, key=lambda r: abs(r-sg))
    print(f'  dip |dM|={v:.3e} at σ={sg:.3f} (t={tk:.1f})  '
          f'nearest rung {r:.3f} off {abs(sg-r):.3f}')
print(f'done [{time.time()-t0:.0f}s]')
