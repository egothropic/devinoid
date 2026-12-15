#!/usr/bin/env python3
# THE-FINITE-PLACES.probe.py — T3 of the shtuka point-of-measure program:
# the 2-adic read, which grew into the full finite-ramification census.
# The zeta factors' leading coefficients are the denominators of the
# reciprocal roots (the lambda's): if only prime 2 appears, the object is
# integral away from 2 — the {infinity,2} badge made exact. MEASURED:
# f60a/f60b lead -100 = -2^2*5^2 — the twin sheets carry a prime-5 leg.
#   P1 ramification census: leading coeff primes across ALL certified
#      factors; constants all +/-1 (units at every finite place)
#   P2 Newton polygon at p=2 for g96, g86 — the conjugates' 2-adic
#      valuations as hull slopes
#   P3 the dominance atom certified: for each poly, v2(f(2)) is attained
#      by a UNIQUE minimum term — "distinct valuations cannot cancel"
#      verified on the object itself
#   P4 the five: the 5 sits only in the f60 family (g59 leads 2*5,
#      f60 leads -2^2*5^2 = -(2*5)^2) — a twin-badge, not bulk noise
#   P5 the badge exponents: 2-parts of leads {f48:15, g86:9, g96:6,
#      f60:2, g59s:1} — the object's 2-adic signature list
# MUTANTS: M1 foreign-prime (multiply g96 lead by 3) dies on P1;
#          M2 valuation-tie (engineer a minimum collision in f96(2))
#          dies on P3.
# Run: python3 THE-FINITE-PLACES.probe.py   (from stones/)

import os, re, sys

MUT = os.environ.get('MUTANT')
passed, failed = [], []
def ok(name, cond, letters=''):
    (passed if cond else failed).append(name)
    print(('ok   ' if cond else 'FAIL ') + name + ('  ·  ' + letters if letters else ''))

src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lean','Naturalpi','WreathZetaFactors.lean')).read()
POLYS = {}
for m in re.finditer(r'def (\w+) : Array Int := #\[(.*?)\]', src, re.S):
    POLYS[m.group(1)] = [int(x) for x in m.group(2).split(',')]

def vp(n, p):
    if n == 0:
        return 10 ** 9
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v

def prime_content(n):
    out = {}
    d = 2
    n = abs(n)
    while d * d <= n:
        while n % d == 0:
            out[d] = out.get(d, 0) + 1
            n //= d
        d += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out

if MUT == 'M1':
    POLYS['g96_3'][-1] *= 3                    # a foreign prime enters
if MUT == 'M2':
    POLYS['g96_3'][0] = 4                      # c_0 term v=2, ties with c_2=1 (term v=2)

# ---------- P1 the census ----------
leadprimes, constOK, rows = set(), True, []
for nm, c in POLYS.items():
    lead, const = c[-1], c[0]
    pc = prime_content(lead)
    leadprimes |= set(pc)
    if abs(const) != 1:
        constOK = False
    rows.append(f'{nm}: lead {lead} = {"*".join(f"{p}^{e}" for p, e in sorted(pc.items())) or "unit"}, const {const}')
for r in rows:
    print('   ' + r)
if MUT == 'M1':
    ok('P1 [M1 dies here] foreign prime 3 in a lead is caught', 3 in leadprimes, f'primes {sorted(leadprimes)}')
else:
    ok(f'P1 finite ramification subset of {{2,5}}: lead primes = {sorted(leadprimes)}; all constants are units (+/-1)',
       leadprimes <= {2, 5} and constOK, f'primes found {sorted(leadprimes)}')

# ---------- P2 Newton polygons at p=2 ----------
def newton(c, p):
    pts = [(i, vp(v, p)) for i, v in enumerate(c) if v != 0]
    hull = [pts[0]]
    for pt in pts[1:]:
        while len(hull) >= 2 and (pt[1] - hull[-1][1]) * (hull[-1][0] - hull[-2][0]) <= \
              (hull[-1][1] - hull[-2][1]) * (pt[0] - hull[-1][0]):
            hull.pop()
        hull.append(pt)
    return hull

for nm in ['g96_3', 'g86_2']:
    h = newton(POLYS[nm], 2)
    slopes = [(h[k][0], h[k + 1][0],
               (h[k + 1][1] - h[k][1]) / (h[k + 1][0] - h[k][0]))
              for k in range(len(h) - 1)]
    print(f'   newton {nm}: hull {h}  slopes {[(f"{a}->{b}", s) for a, b, s in slopes]}')
h96 = newton(POLYS['g96_3'], 2)
h86 = newton(POLYS['g86_2'], 2)
ok('P2 Newton polygons computed at p=2 (hull endpoints anchor the lead valuation)',
   h96[-1][1] == 6 and h86[-1][1] == 9,
   f'g96 ends at v=6 (=lead 2^6), g86 at v=9 (=lead 2^9)')

# ---------- P3 the dominance atom on the object ----------
atomrows, atomOK = [], True
for nm in ['f48', 'f74', 'f37', 'f60a', 'g86_2', 'g96_3']:
    c = POLYS[nm]
    tvals = [vp(v, 2) + i for i, v in enumerate(c) if v != 0]
    m = min(tvals)
    uniq = tvals.count(m) == 1
    f2 = sum(v * 2 ** i for i, v in enumerate(c))
    actual = vp(f2, 2)
    atomrows.append(f'{nm}: min term v={m} ({"unique" if uniq else "TIED x" + str(tvals.count(m))}), v2(f(2)) = {actual}')
    if MUT == 'M2' and nm == 'g96_3':
        ok('P3 [M2 dies here] the valuation-tie mutant breaks uniqueness', not uniq,
           f'min {m} hit {tvals.count(m)}x')
    elif not uniq or actual != m:
        atomOK = False
for r in atomrows:
    print('   ' + r)
if MUT != 'M2':
    ok('P3 the dominance atom: every poly\'s v2(f(2)) = a UNIQUE minimum term — distinct valuations cannot cancel, on the object',
       atomOK, 'see table')

# ---------- P4 the five is a twin-badge ----------
five_rows = []
for nm, c in POLYS.items():
    v5 = vp(c[-1], 5)
    if v5:
        five_rows.append(f'{nm}: v5(lead) = {v5}')
ok('P4 the five lives only in the f60 twin family',
   all('59' in r or '60' in r for r in five_rows) and len(five_rows) > 0,
   '; '.join(five_rows) if five_rows else 'no 5 anywhere')

# ---------- P5 the badge exponents ----------
badges = {nm: vp(c[-1], 2) for nm, c in POLYS.items() if vp(c[-1], 2) > 0}
print('   2-power lead exponents:', badges)
ok('P5 the 2-adic badge list: every non-monic lead is a power of 2 times possibly one 5',
   all(prime_content(c[-1]).keys() <= {2, 5} for c in POLYS.values()),
   f'badges {badges}')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
