# XSTAR-TAPE — does the inf-side transcendental's binary tape saturate?
# Three-sided control for THE-SLOPE-RATE: pi's tape saturates, the
# Angzarr's fails completely (H_k/k = 0.0000). x* = Fable's number,
# f(b) = Sum b^{-n!} fixed point, is the unseated point at the inf-place.
#
# XT0  certificate: x* = 1.3851442415... (FABLES-NUMBER bracket), resid
# XT1  H_k/k >= 1 - bias - slack on x*'s binary tape
# XT2  conditional h_k ~ 1 (raw k<=12 hard, MM-corrected through 14)
# XT3  controls: 1/7 (periodic, must fail) and e (expected saturate)
#
# Finite-depth certificate, NOT normality — same tier as THE-SLOPE-RATE.

import sys, math
from mpmath import mp, mpf, power, findroot, e as mpe

mp.dps = 200000
NB = 600000

def f(b):
    return sum(power(b, -math.factorial(n)) for n in range(1, 11))

results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

print('XT0 — computing x* (fixed point of f(b) = Σ b^{−n!})')
x = findroot(lambda b: f(b) - b, (mpf('1.3'), mpf('1.5')))
resid = abs(f(x) - x)
check('x* within 1e-10 of FABLES-NUMBER value, resid < 1e-190000',
      abs(x - mpf('1.38514424159176')) < mpf('1e-10') and resid < mpf('1e-190000'),
      f'x* = {mp.nstr(x,15)}, resid = {mp.nstr(resid,2)}')

def tape_of(frac, nbits):
    v = int(frac * (mpf(2) ** nbits))
    s = bin(v)[2:].rjust(nbits, '0')
    return s

def Hk(bits, N, k):
    cnt = {}; w = 0; mask = (1 << k) - 1
    for i in range(k - 1): w = ((w << 1) | (bits[i] == '1')) & mask
    n = 0
    for i in range(k - 1, N):
        w = ((w << 1) | (bits[i] == '1')) & mask
        cnt[w] = cnt.get(w, 0) + 1; n += 1
    H = 0.0
    for c in cnt.values():
        p = c / n; H -= p * math.log2(p)
    return H, n

def battery(bits, label, kmax):
    N = len(bits)
    Hp, Bp = 0.0, 0.0
    rows = []
    for k in range(1, kmax + 1):
        h, n = Hk(bits, N, k)
        bias = (2**k - 1) / (2 * n * math.log(2))
        hk = (h + bias) - (Hp + Bp)
        rows.append((k, h, bias, hk))
        print(f'   {label} k={k:2d}  H_k={h:.5f}  H_k/k={h/k:.5f}  h_k*={hk:.5f}  bias~{bias:.1e}')
        Hp, Bp = h, bias
    return rows

print('\nXT1–XT2 — x* binary tape (' + str(NB) + ' bits)')
xs = tape_of(x - 1, NB)
check('tape well-formed: ' + str(NB) + ' binary digits, only 0/1',
      len(xs) == NB and set(xs) <= {'0', '1'},
      'prefix ' + xs[:24] + '… (recorded)')
rows = battery(xs, 'x*', 14)
worst = max((k - h - b) for k, h, b, _ in rows)
check('XT1 — H_k/k ≥ 1 − bias − 0.02 for k ≤ 14', worst < 0.02,
      f'worst deficit = {worst:.5f}')
raw_ok = all((rows[k] [1] - rows[k-1][1]) > 0.99 for k in range(3, 12))
check('XT2a — raw h_k ≥ 0.99 for k = 4..12', raw_ok,
      f'min raw h_k = {min(rows[k][1]-rows[k-1][1] for k in range(3,12)):.5f}')
mm_ok = all(r[3] > 0.99 for r in rows[3:])
check('XT2b — bias-corrected h_k* ≥ 0.99 through k = 14', mm_ok,
      f'min h_k* = {min(r[3] for r in rows[3:]):.5f}')

print('\nXT3 — controls')
t17 = tape_of(mpf(1)/7, 200000)
r17 = battery(t17, '1/7', 12)
check('1/7 (periodic) FAILS saturation', any(r[0] - r[1] - r[2] > 0.5 for r in r17),
      f'max deficit {max(r[0]-r[1]-r[2] for r in r17):.3f} bits — meter discriminates')
te = tape_of(mpe - 2, 200000)
re_ = battery(te, 'e', 12)
check('e saturates (ORBIT-CENSUS M1 consistent)',
      all(r[3] > 0.99 for r in re_[3:]),
      f'min h_k* = {min(r[3] for r in re_[3:]):.5f}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
sys.exit(0 if all(results) else 1)
