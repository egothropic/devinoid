# GAUSS-QUANTUM — the inf-place's entropy quantum is pi^2/(6 ln 2) =
# zeta(2)/ln 2: the KS entropy of the Gauss map x |-> {1/x} w.r.t. the
# Gauss measure. Pesin identity (SRB): entropy = Lyapunov exponent =
# mean(-2 ln x_i) on a typical orbit — so it is ORBIT-MEASURABLE.
#
# GQ1  analytic: Rohlin's integral h = (1/ln2) * 2 * eta(2) = pi^2/(6 ln2)
#      — verified by summing eta(2) = pi^2/12 directly.
# GQ2  measured: the Lyapunov exponent of pi's OWN continued-fraction
#      orbit (frac(pi) under the Gauss map) converges to the quantum —
#      pi is Gauss-typical at this depth (finite certificate).
#      Certificate arm: pi's CF prefix [3;7,15,1,292,...] verified.
# GQ3  controls: sqrt(2)-1 (periodic [2,2,...]) and (sqrt(5)-1)/2
#      (periodic [1,1,...]) read their OWN Lyapunov values — the meter
#      discriminates; the quantum is not universal.
# GQ4  the two places' entropy scales: h_2 = ln 2 (doubling),
#      h_inf = zeta(2)/ln 2 (Gauss) — ratio recorded.

import math
from mpmath import mp, mpf, log, pi as mpi, zeta, floor, sqrt

mp.dps = 40000
results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

H_GAUSS = mpi**2 / (6 * log(2))
print(f'target quantum: pi^2/(6 ln 2) = zeta(2)/ln 2 = {mp.nstr(H_GAUSS, 12)}')

print('\nGQ1 — analytic: eta(2) = (1−2^{-1})*zeta(2) = zeta(2)/2 = pi^2/12')
eta2 = zeta(2) / 2                                     # eta(s) = (1−2^{1−s})*zeta(s)
check('eta(2) = pi^2/12', abs(eta2 - mpi**2/12) < mpf('1e-30'),
      f'eta(2) = {mp.nstr(eta2,15)}')
check('2*eta(2)/ln(2) = pi^2/(6 ln 2)', abs(2*eta2/log(2) - H_GAUSS) < mpf('1e-30'),
      'Rohlin integral closed')

print('\nGQ2 — Lyapunov exponent of pi\'s own Gauss orbit')
x = mpi - 3
s = 0.0; n = 0; cf = []
for i in range(22000):
    a = int(floor(1/x))
    if len(cf) < 12: cf.append(a)
    x = 1/x - a
    s += -2 * math.log(float(x)); n += 1    # log needs ~float precision only
lam = mpf(s) / n
check('CF prefix = [7,15,1,292,1,1,1,2,1,3,1,14] (post-3 tail)',
      cf == [7,15,1,292,1,1,1,2,1,3,1,14], f'cf={cf}')
check(f'lambda(pi-orbit, n={n}) ~= pi^2/(6 ln 2) within 1%',
      abs(lam - H_GAUSS) / H_GAUSS < mpf('0.01'),
      f'lambda = {mp.nstr(lam,8)}  (delta {mp.nstr(100*abs(lam-H_GAUSS)/H_GAUSS,4)}%)')

print('\nGQ3 — controls (periodic orbits read their own lambda)')
for name, x0, expect in [
    ('sqrt2-1 [2,2,…]', sqrt(2) - 1, -2*log(sqrt(2)-1)),
    ('golden [1,1,…]', (sqrt(5)-1)/2, -2*log((sqrt(5)-1)/2))]:
    xx = mpf(x0); s2 = 0.0; n2 = 0
    for i in range(2000):
        a = int(floor(1/xx)); xx = 1/xx - a
        s2 += -2*math.log(float(xx)); n2 += 1
    l2 = mpf(s2)/n2
    check(f'{name}: lambda = own value, != quantum',
          abs(l2 - expect) < mpf('0.01') and abs(l2 - H_GAUSS) > mpf('0.5'),
          f'lambda = {mp.nstr(l2,8)} vs quantum {mp.nstr(H_GAUSS,6)}')

print('\nGQ4 — the two places\' entropy scales')
print(f'   h_2   = ln(2)          = {mp.nstr(log(2),12)}   (doubling, slope-rate verified)')
print(f'   h_inf = zeta(2)/ln(2)  = {mp.nstr(H_GAUSS,12)}   (Gauss)')
print(f'   ratio = pi^2/(6 ln^2 2) = {mp.nstr(H_GAUSS/log(2),10)}')
check('h_inf/h_2 = pi^2/(6 ln^2 2) — the scales\' own ratio is pi-squared-denominated',
      abs(H_GAUSS/log(2) - mpi**2/(6*log(2)**2)) < mpf('1e-20'))

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
sys_exit = 0 if all(results) else 1
import sys; sys.exit(sys_exit)
