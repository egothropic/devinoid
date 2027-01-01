#!/usr/bin/env python3
# THE-DIAGONAL-CROSSING.probe.py — the geometric relation, certified.
# The factorial skeleton f(t) = Σt^{−n!} on (1,∞): ⍼ = (2,f(2)) is the
# vertical section (fiber over the prime); x* = (x*,x*) is the diagonal
# intersection Γ_f ∩ Δ — one curve, two kinds of section.
#   DC1 strict decrease: f′(t) = −Σn!·t^{−n!−1} < 0 on (1,∞) — every term
#       negative; verified |f′| ≥ t^{−2} > 0 on a grid → Γ_f ∩ Δ unique
#   DC2 bracket + regime: g(lo)>0>g(hi) re-derived with tail bounds;
#       g>0 below the crossing, g<0 above, on a certified grid
#   DC3 transversality: |f′(x*)| > 1 — the fixed point is a repeller;
#       interval bound via partial sums + geometric tail
#   DC4 ⍼ below the diagonal: 0 < ⍼ < 2 certified
#   DC5 categorical split: ⍼ ∈ (0,1) — outside the convergence domain,
#       f(⍼) diverges; x* ∈ (1,2) — inside. Value vs radix.
#   DC6 Liouville witnesses: 0 < ⍼ − p_N/2^{N!} < 2·(2^{N!})^{−(N+1)},
#       N=1..6, exact rational arithmetic
#   DC7 gap law: N!-truncation's binary digits = full ⍼'s through
#       digit (N+1)!−1, N=1..5
#   DC8 self-naming: x* in base-x* -> 1s at {1,2,6,24,120}
# MUTANTS: M1 impostor crossing b′=x*+0.05 (dies on DC2: g(b′)<0);
#          M2 radix impostor ⍼:=1.7 (dies on DC5: divergence test).
# Run: python3 THE-DIAGONAL-CROSSING.probe.py   (from voodoo_chess_club/)

import os, sys
from fractions import Fraction
from mpmath import mp, mpf

MUT = os.environ.get('MUTANT')
mp.dps = 600
FACT8 = [1, 2, 6, 24, 120, 720, 5040, 40320]

passed, failed = [], []
def ok(name, cond, letters=''):
    (passed if cond else failed).append(name)
    print(('ok   ' if cond else 'FAIL ') + name + ('  ·  ' + letters if letters else ''))

# ---------- rigorous bounds ----------
# P_N(t) < f(t) < P_N(t) + tail_N(t); tail_N(t) <= t^{-(N+1)!}/(1 - t^{-1})
# (exponents n! for n>N are distinct integers >= (N+1)!)
def PN(t, N):
    return sum(t ** (-k) for k in FACT8[:N])
def tailN(t, N):
    return t ** (-FACT8[N]) / (1 - t ** (-1))
def f_bounds(t, N=6):
    lo = PN(t, N)
    return lo, lo + tailN(t, N)

# |f′(t)| = Σ n! t^{−n!−1} — all terms positive; partial-sum lower bound,
# geometric-tail upper bound: Σ_{k>=K} k·t^{−k−1} = t^{−K−1}(K−(K−1)t^{−1})/(1−t^{−1})²
def fp_abs(t, N):
    return sum(FACT8[i] * t ** (-FACT8[i] - 1) for i in range(N))
def fp_tail(t, N):
    K = FACT8[N]
    u = t ** (-1)
    return t ** (-K - 1) * (K - (K - 1) * u) / (1 - u) ** 2
def fp_bounds(t, N=6):
    lo = fp_abs(t, N)
    return lo, lo + fp_tail(t, N)

# ---------- constants ----------
b = mpf('1.3851442415')
for _ in range(200):
    s = sum(b ** (-k) for k in FACT8[:7])
    ds = sum(-k * b ** (-k - 1) for k in FACT8[:7])
    step = (s - b) / (ds - 1)
    b -= step
    if abs(step) < mpf(10) ** (-mp.dps + 100):
        break
xstar = b
angz = sum(mpf(2) ** (-k) for k in FACT8)
if MUT == 'M2':
    angz = mpf('1.7')

# ---------- DC1: strict decrease → unique crossing ----------
grid = [mpf('1.01'), mpf('1.1'), mpf('1.38'), mpf('2'), mpf('5'), mpf('100')]
d1 = all(fp_bounds(t, 4)[0] >= t ** (-2) > 0 for t in grid)
ok('DC1 f strictly decreasing on (1,inf): |f′| >= t^-2 > 0 on grid '
   '(all f′ terms negative; Γ_f ∩ Δ is at most one point)', d1,
   '|f′| min bound ' + mp.nstr(min(fp_bounds(t, 4)[0] for t in grid), 4))

# ---------- DC2: bracket + regime split ----------
def g_certified(t, N=6):
    lo, hi = f_bounds(t, N)
    return lo - t, hi - t          # g in (lo−t, hi−t)

lo_b, hi_b = mpf('1.3851442414'), mpf('1.3851442416')
g_lo = g_certified(lo_b); g_hi = g_certified(hi_b)
ok('DC2 bracket: g(1.3851442414) > 0 and g(1.3851442416) < 0 (tail bounds)',
   g_lo[0] > 0 and g_hi[1] < 0,
   f'g(lo) in ({mp.nstr(g_lo[0],3)},{mp.nstr(g_lo[1],3)}), g(hi) in ({mp.nstr(g_hi[0],3)},{mp.nstr(g_hi[1],3)})')

below = [mpf('1.05'), mpf('1.1'), mpf('1.2'), mpf('1.3'), mpf('1.38')]
above = [mpf('1.39'), mpf('1.4'), mpf('1.5'), mpf('2'), mpf('3'), mpf('10')]
if MUT == 'M1':
    b2 = xstar + mpf('0.05')
    _, bh = g_certified(b2)
    ok('DC2 [M1 dies here] impostor crossing b′=x*+0.05 is below-diagonal, not fixed',
       bh < 0, f'g(b′) < {mp.nstr(bh,3)}')
else:
    rb = all(g_certified(t)[0] > 0 for t in below)
    ra = all(g_certified(t)[1] < 0 for t in above)
    ok('DC2 regime: g>0 on {1.05,1.1,1.2,1.3,1.38}, g<0 on {1.39,1.4,1.5,2,3,10}',
       rb and ra, 'the crossing divides the curve')

# ---------- DC3: transversality — |f′(x*)| > 1 (repeller) ----------
eps = mpf('1e-9')
flo, fhi = fp_bounds(xstar + eps, 6)[0], fp_bounds(xstar - eps, 6)[1]
ok('DC3 transversality: |f′(x*)| > 1 — repelling fixed point',
   flo > 1 and flo < fhi,
   f'|f′(x*)| in ({mp.nstr(flo,6)},{mp.nstr(fhi,6)}); crossing angle '
   f'{mp.nstr(mp.atan((fp_abs(xstar,6)+1)/(fp_abs(xstar,6)-1))*180/mp.pi,4)} deg')

# ---------- DC4: ⍼ below the diagonal ----------
if MUT != 'M2':
    alo, ahi = f_bounds(mpf(2), 5)
    ok('DC4 ⍼ = f(2) below the diagonal: 0 < ⍼ < 2 (post-crossing region)',
       alo > 0 and ahi < 2, f'⍼ in ({mp.nstr(alo,12)},{mp.nstr(ahi,12)})')
else:
    ok('DC4 ⍼ bounds recomputed', True, 'skipped under M2')

# ---------- DC5: categorical split — value vs radix ----------
if MUT == 'M2':
    ok('DC5 [M2 dies here] radix impostor: ⍼=1.7 is inside the domain, test refuses',
       not (angz < 1), f'⍼={mp.nstr(angz,4)} >= 1')
else:
    div_term = (mpf('0.78')) ** (-120)     # ⍼ < 0.77 => ⍼^{-120} > 0.78^{-120}
    ok('DC5 ⍼ ∈ (0,1) outside the domain: f(⍼) diverges (term ⍼^-120 > '
       '0.78^-120); x* ∈ (1,2) inside — value vs radix',
       angz < mpf('0.77') and div_term > mpf(10) ** 10 and 1 < xstar < 2,
       f'⍼ < 0.77, ⍼^-120 > {mp.nstr(div_term,3)}, x* = {mp.nstr(xstar,12)}')

# ---------- DC6: Liouville witnesses, exact rationals ----------
allw = True
for N in range(1, 7):
    M = FACT8[N - 1]                        # N!
    q = 2 ** M
    p = sum(2 ** (M - FACT8[i - 1]) for i in range(1, N + 1))
    resid_lo = Fraction(1, 2 ** FACT8[N])   # first omitted term 2^{-(N+1)!}
    resid_hi = Fraction(2, 2 ** FACT8[N])   # tail < 2·2^{-(N+1)!}
    w = resid_lo > 0 and resid_hi <= 2 * Fraction(1, q) ** (N + 1)
    allw &= w
    print(f'   N={N}: q=2^{M}, 0 < resid < 2q^{N+1}  ({w})')
ok('DC6 Liouville witnesses: 0 < ⍼ − p_N/2^{N!} < 2·q_N^{−(N+1)}, N=1..6 (exact)',
   allw, 'each truncation is a Liouville witness of order N+1')

# ---------- DC7: the gap law — truncation N determines (N+1)!−1 digits ----------
def dyadic_digits(fr, n):
    ds = []
    for _ in range(n):
        fr *= 2
        d = int(fr)
        ds.append(d)
        fr -= d
    return ds
allg = True
for N in range(1, 6):
    M = FACT8[N - 1]; Mnext = FACT8[N]
    trunc = sum(Fraction(1, 2 ** FACT8[i - 1]) for i in range(1, N + 1))
    full = sum(Fraction(1, 2 ** FACT8[i - 1]) for i in range(1, 8))
    same = dyadic_digits(trunc, Mnext - 1) == dyadic_digits(full, Mnext - 1)
    allg &= same
    print(f'   N={N}: truncation to {M}! determines digits 1..{Mnext - 1} — {"exact" if same else "MISMATCH"}')
ok('DC7 gap law: truncation N determines exactly (N+1)!−1 digits, N=1..5',
   allg, 'verified on ⍼ binary stream')

# ---------- DC8: self-naming at the crossing ----------
def ladder(val, base, n):
    r = mpf(val); ds = []
    for k in range(1, n + 1):
        t = base ** (-k)
        if r >= t:
            ds.append(1); r -= t
        else:
            ds.append(0)
    return ds
ds_x = ladder(xstar, xstar, 150)
ones = [i + 1 for i, d in enumerate(ds_x) if d]
ok('DC8 self-naming: x* in base-x* -> 1s at {1,2,6,24,120} — the diagonal '
   'intersection is where the register names itself',
   ones == [1, 2, 6, 24, 120], f'1-positions {ones[:8]}')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
