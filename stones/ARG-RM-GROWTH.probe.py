# ARG-RM-GROWTH — the exhaustion certificate: does arg r_M's drift along the
# right edge equal the seat staircase for all T?
#   r_M(0.45+it) = dM(0.05+it)/dM(0.45+it)   (the horizontal pairing ratio)
#   N(T) = -Delta_arg r_M / 2pi   should equal  N_zeta(2T)  at every height.
# Per-denomination check: arg slip between consecutive seats ~ -2pi each;
# remainder |arg r_M - 2pi N_zeta(2T)| should stay BOUNDED (the S(T)-class
# oscillation), not drift.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)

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

def rM(t):   # pairing ratio on the right edge
    return dM(0.05 + 1j*t) / dM(0.45 + 1j*t)

T0, T1, steps = 2.0, 60.0, 900
ts = np.linspace(T0, T1, steps + 1)
phi = np.zeros(steps + 1)          # continuous arg of r_M
prev = None; acc = 0.0
t0 = time.time()
for k, tt in enumerate(ts):
    v = rM(tt); a = np.angle(v)
    if prev is not None:
        d = a - prev
        if d > np.pi: d -= 2*np.pi
        if d < -np.pi: d += 2*np.pi
        acc += d
    phi[k] = acc; prev = a
    if k % 100 == 0:
        print(f'  [{k:>3d}/{steps}] t={tt:.1f}  arg r_M={acc:+.2f}  [{time.time()-t0:.0f}s]', flush=True)

# zeta zero ordinates /2 (object heights) up to 60
gam = [float(mp.zetazero(n).imag) for n in range(1, 45)]
seats = [g/2 for g in gam if T0 < g/2 <= T1]
def Nzeta2(t): return sum(1 for g in gam if g <= 2*t)

print('\n=== growth law: N(T) = -arg r_M / 2pi vs N_zeta(2T) ===')
print(f'{"t":>6s} {"-arg r_M/2pi":>14s} {"N_zeta(2t)":>10s} {"resid (rad)":>12s}')
for ck in range(10, int(T1)+1, 5):
    k = int(round((ck - T0) / (T1 - T0) * steps))
    nobj = -phi[k] / (2*np.pi); nz = Nzeta2(ck)
    resid = (-phi[k]) - 2*np.pi*nz
    print(f'{ck:6.1f} {nobj:14.3f} {nz:10d} {resid:12.3f}')

print('\n=== per-denomination: arg slip between consecutive seats ===')
for a_, b_ in zip(seats[:-1], seats[1:]):
    ka = int(round((a_ - T0)/(T1-T0)*steps)); kb = int(round((b_ - T0)/(T1-T0)*steps))
    slip = -(phi[kb] - phi[ka]) / (2*np.pi)
    print(f'  seat {a_:6.3f} -> {b_:6.3f}:  slip = {slip:+.3f}  (expect ~1)')

# remainder envelope: does arg r_M - 2pi*Nzeta(2t) stay bounded?
res = [(-phi[k]) - 2*np.pi*Nzeta2(ts[k]) for k in range(steps+1)]
print(f'\nremainder range: [{min(res):+.3f}, {max(res):+.3f}] rad  '
      f'(bounded? |resid| max = {max(abs(min(res)),abs(max(res))):.3f} rad)')
print(f'monotone drift?  d(arg)/dt < 0 fraction: '
      f'{np.mean(np.diff(phi) < 0):.3f}')
print(f'total: -arg r_M(60)/2pi = {-phi[-1]/(2*np.pi):+.3f}   seats = {len(seats)}')
print(f'done [{time.time()-t0:.0f}s]')
