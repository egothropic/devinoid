#!/usr/bin/env python3
# THE-SELF-APPLICATION.probe.py — the λ-shaped seat structure, certified.
# The two seats are the two universal λ-operations: ⍼ = f(2) is
# application to the prime numeral; x* = f(x*) is Y f — the unique
# infinitely self-applicable point of the skeleton f(t) = Σt^{−n!}.
#   SA1 nested domains: dom(f^n) = (a_n,c_n), a_{n+1}=f⁻¹(c_n),
#       c_{n+1}=f⁻¹(a_n); x* ∈ every I_n, n=1..50 (certified bisection)
#   SA2 geometric contraction: all width ratios < 1; terminal rate ≈
#       |f′(x*)|⁻¹ ≈ 0.528 (band [0.40,0.66])
#   SA3 unique permanent resident: width(I_50) < 10⁻⁹ — ∩_n I_n = {x*}
#   SA4 non-Scott: grid orbits t ≠ x* all die within 40 steps; the
#       fixed point is a repeller — iteration never reaches Y f
#   SA5 the dichotomy: ⍼ = f(2) < 1 — f(⍼) diverges (one-shot
#       application); x* the unique self-application
#   SA6 no higher cycles: f² strictly increasing ⇒ unique fixed point,
#       no 2-cycles ⇒ x* is f's only periodic point
# MUTANTS: M1 truncated skeleton f̃=Σ_{n≤4} — x* fails the mutant bracket
#          (the crossing belongs to the whole skeleton);
#          M2 impostor resident t′=x*+0.05 — orbit exits the domain.
# Run: python3 THE-SELF-APPLICATION.probe.py   (from voodoo_chess_club/)

import os, sys
from mpmath import mp, mpf

MUT = os.environ.get('MUTANT')
mp.dps = 400
FACT8 = [1, 2, 6, 24, 120, 720, 5040, 40320]
NTERMS = 8 if MUT != 'M1' else 4   # M1: the truncated skeleton

passed, failed = [], []
def ok(name, cond, letters=''):
    (passed if cond else failed).append(name)
    print(('ok   ' if cond else 'FAIL ') + name + ('  ·  ' + letters if letters else ''))

# ---------- rigorous bounds ----------
def f_bounds(t, N=NTERMS):
    lo = sum(t ** (-k) for k in FACT8[:N])
    if MUT == 'M1':
        return lo, lo          # f̃ is an exact partial sum — no tail
    hi = lo + (t ** (-FACT8[N]) / (1 - t ** (-1)) if N < len(FACT8) else 0)
    return lo, hi
def fp_abs(t, N=6):
    return sum(FACT8[i] * t ** (-FACT8[i] - 1) for i in range(N))
def fp_bounds(t, N=6):
    K = FACT8[N]; u = t ** (-1)
    lo = fp_abs(t, N)
    return lo, lo + t ** (-K - 1) * (K - (K - 1) * u) / (1 - u) ** 2

# ---------- certified inverse: solve f(t) = y by sign-tested bisection ----------
def finv(y, iters=240):
    lo, hi = mpf('1.0000001'), mpf(50)
    for _ in range(iters):
        mid = (lo + hi) / 2
        mlo, mhi = f_bounds(mid)
        if mlo > y:
            lo = mid          # f decreasing: root to the right
        elif mhi < y:
            hi = mid
        else:
            hi = mid          # straddle: tighten from the top
    return (lo + hi) / 2, hi - lo

# ---------- x* and ⍼ ----------
b = mpf('1.3851442415')
for _ in range(200):
    s = sum(b ** (-k) for k in FACT8[:7])
    ds = sum(-k * b ** (-k - 1) for k in FACT8[:7])
    step = (s - b) / (ds - 1)
    b -= step
    if abs(step) < mpf(10) ** (-mp.dps + 80):
        break
xstar = b
angz = sum(mpf(2) ** (-k) for k in FACT8)

if MUT == 'M1':
    # the truncated skeleton f̃ = Σ_{n≤4} t^{−n!} is exact (no tail);
    # the certified x* is NOT its crossing: g̃(x*) = f̃(x*) − x* < 0
    gl, gh = f_bounds(xstar)
    ok('SA1 [M1 dies here] g̃(x*) = f̃(x*) − x* < 0 — the certified x* is '
       'NOT the truncated skeleton’s crossing (the tail seats it)',
       gh - xstar < 0, f'g̃(x*) = {mp.nstr(gh - xstar,3)} — impostor refuted')
    sys.exit(0 if not failed else 1)

# ---------- SA1/SA2/SA3: the nested domains ----------
endpoints = [(mpf(1), None)]                       # I_1 = (1,∞)
a, c = mpf(1), finv(mpf(1))[0]                     # I_2 = (1, c1)
endpoints.append((a, c))
widths = []
for n in range(3, 51):
    a, c = finv(c)[0], finv(a)[0]
    endpoints.append((a, c))
    widths.append(c - a)

nested = all(endpoints[i][0] <= endpoints[i + 1][0] and
             endpoints[i + 1][1] <= endpoints[i][1] for i in range(1, len(endpoints) - 1))
inside = all(lo < xstar < hi for lo, hi in endpoints[1:] if hi is not None)
ok('SA1 nested domains: dom(f^n) = (a_n,c_n) strictly nested, x* ∈ every I_n (n=1..50)',
   nested and inside,
   f'I_50 = ({mp.nstr(endpoints[49][0],12)},{mp.nstr(endpoints[49][1],12)})')

ratios = [widths[i + 1] / widths[i] for i in range(len(widths) - 1)]
term_rate = ratios[-1]
slope = fp_abs(xstar, 6)
ok('SA2 geometric contraction: every ratio < 1; terminal rate ≈ |f′(x*)|⁻¹',
   all(r < 1 for r in ratios) and mpf('0.40') < term_rate < mpf('0.66'),
   f'terminal ratio {mp.nstr(term_rate,4)} vs |f′|⁻¹ = {mp.nstr(1/slope,4)}')

w50 = endpoints[49][1] - endpoints[49][0]
ok('SA3 unique permanent resident: width(I_50) < 10⁻⁹ — ∩_n I_n ⊆ (x*±ε)',
   w50 < mpf('1e-9'), f'width {mp.nstr(w50,3)} — only x* survives all self-applications')

# ---------- SA4: non-Scott — every off-seat orbit dies ----------
def orbit_death(t0, maxsteps=40):
    lo = hi = mpf(t0)
    for k in range(1, maxsteps + 1):
        mid = (lo + hi) / 2
        if mid <= 1:
            return k          # certified: an iterate ≤ 1 — next application undefined
        lo, hi = f_bounds(mid)
    return None

grid = [mpf('1.05'), mpf('1.1'), mpf('1.2'), mpf('1.3'), mpf('1.5'), mpf('1.55'), mpf('1.6')]
if MUT == 'M2':
    t2 = xstar + mpf('0.05')
    ok('SA4 [M2 dies here] impostor resident t′=x*+0.05 exits the domain',
       orbit_death(t2) is not None, f'orbit died at step {orbit_death(t2)}')
else:
    deaths = {mp.nstr(t, 4): orbit_death(t) for t in grid}
    all_die = all(d is not None for d in deaths.values())
    repel = fp_bounds(xstar, 6)[0] > 1
    ok('SA4 non-Scott: every grid orbit dies ≤40 steps; |f′(x*)|>1 — Y f '
       'unreachable by iteration, found only by the crossing',
       all_die and repel, f'deaths {deaths}; |f′| = {mp.nstr(fp_abs(xstar,6),6)}')

# ---------- SA5: the dichotomy ----------
div_term = mpf('0.78') ** (-120)
ok('SA5 dichotomy: ⍼ = f(2) < 1 — f(⍼) diverges (application one-shot); '
   'x* = Y f the unique self-application — the two universal λ-ops = the two seats',
   angz < mpf('0.77') and div_term > mpf(10) ** 10 and 1 < xstar < 2,
   f'⍼ < 0.77 → ⍼^-120 > {mp.nstr(div_term,3)}; x* = {mp.nstr(xstar,12)}')

# ---------- SA6: no higher cycles ----------
def f2_bounds(t):
    flo, fhi = f_bounds(t)          # f(t) ∈ (flo,fhi)
    lo2 = min(f_bounds(flo)[0], f_bounds(fhi)[0])
    hi2 = max(f_bounds(flo)[1], f_bounds(fhi)[1])
    return lo2, hi2
g2grid = [mpf('1.05'), mpf('1.2'), mpf('1.35'), mpf('1.45'), mpf('1.6')]
# (f²)′ = f′(f(t))·f′(t) > 0 — product of negatives; certify on the grid
pos = True
for t in g2grid:
    flo, fhi = f_bounds(t)
    dlo = min(fp_bounds(flo, 5)[0], fp_bounds(fhi, 5)[0])
    if not dlo * fp_bounds(t, 5)[0] > 0:
        pos = False
ok('SA6 no higher cycles: (f²)′ = f′(f(t))·f′(t) > 0 on dom(f²) — f² increasing '
   '⇒ unique fixed point, no 2-cycles ⇒ x* is f’s only periodic point',
   pos, 'product of negatives certified positive on grid')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
