# KHINCHIN-TYPICAL — the measure side of the inf-orbit: is pi's
# continued-fraction orbit Gauss-Kuzmin typical?
#
# KQ1  Khinchin's constant by product: K_0 = prod (1+1/(k(k+2)))^{log2 k}
#      = 2.6854520010... (classical — verify the product's value)
# KQ2  pi's CF digits: geometric mean -> K_0 (finite-depth certificate);
#      Levy exponent ln q_n / n -> pi^2/(12 ln 2) = h_inf/2 — the
#      GAUSS-QUANTUM's own quantum re-measured through the denominators
# KQ3  Gauss-Kuzmin digit law: P(a=k) = log2((k+1)^2/(k(k+2))) — KS
#      statistic on pi's CF digits
# KQ4  controls: golden CF (all 1s) and e's patterned CF read their own
#      statistics — meter discriminates

import math
from mpmath import mp, mpf, log, pi as mpi, floor, sqrt, e as mpe

mp.dps = 40000
results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

print('KQ1 — Khinchin constant K_0 via product + analytic tail')
lnK = 0.0; KK = 200000
for k in range(1, KK + 1):
    lnK += math.log(k)/math.log(2) * math.log1p(1.0/(k*(k+2)))
lnK += (math.log(KK) + 1.0) / (KK * math.log(2))   # tail ∫_K^∞ ln t/t²·dt = (ln K+1)/(K ln2)
K0 = math.exp(lnK)
K0_BANK = 2.685452001065306
check('K_0 product+tail = 2.6854520010…', abs(K0 - K0_BANK) < 1e-7,
      f'K_0 = {K0:.12f}')

def cf_orbit(x0, n):
    x = mpf(x0); digs = []
    p0, p1, q0, q1 = mpf(1), mpf(0), mpf(0), mpf(1)   # convergents
    for i in range(n):
        a = int(floor(1/x))
        digs.append(a)
        x = 1/x - a
        p0, p1 = p1, a*p1 + p0
        q0, q1 = q1, a*q1 + q0
    return digs, q1

print('\nKQ2 — pi CF digits: Khinchin geometric mean + Levy exponent')
N = 22000
digs, qN = cf_orbit(mpi - 3, N)
gm = math.exp(sum(math.log(d) for d in digs) / N)
check(f'geom mean of {N} pi CF digits ~= K_0 within 3%',
      abs(gm - float(K0_BANK)) / float(K0_BANK) < 0.03,
      f'geom mean = {gm:.6f} vs K_0 = {float(K0_BANK):.6f}')
levy = float(log(qN) / N)
H_HALF = float(mpi**2 / (12*log(2)))
check('Levy exponent ln q_n/n ~= pi^2/(12 ln 2) = h_inf/2 within 1.5%',
      abs(levy - H_HALF)/H_HALF < 0.015,
      f'ln q_n/n = {levy:.6f} vs {H_HALF:.6f} — the quantum halved, re-measured')

print('\nKQ3 — Gauss-Kuzmin digit law on pi CF')
gk = lambda k: math.log2((k+1)**2 / (k*(k+2)))
KAP = 40
obs = [0]*(KAP+1); tail = 0
for d in digs:
    if d <= KAP: obs[d] += 1
    else: tail += 1
D = 0.0; cum_obs = cum_exp = 0.0
for k in range(1, KAP+1):
    cum_obs += obs[k]/N
    cum_exp += gk(k)
    D = max(D, abs(cum_obs - (cum_exp)))
check(f'KS statistic vs Gauss-Kuzmin law < 0.01 (n={N})', D < 0.01,
      f'D = {D:.5f}, tail mass {tail/N:.4f} (expected tail ~ {1-sum(gk(k) for k in range(1,KAP+1)):.4f})')

print('\nKQ4 — controls')
for name, ds in [
    ('golden [1,1,…]', [1]*3000),
    ('e CF [1,2m,1 patterned]', [2*(i//3+1) if i%3==1 else 1 for i in range(3000)])]:
    g = math.exp(sum(math.log(d) for d in ds)/len(ds))
    check(f'{name}: geom mean {g:.4f} far from K_0 — meter discriminates',
          abs(g - float(K0_BANK)) > 0.5)

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
