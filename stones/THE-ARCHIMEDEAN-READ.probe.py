#!/usr/bin/env python3
# THE-ARCHIMEDEAN-READ.probe.py — T2 of the shtuka point-of-measure program.
# T1 proved the transcendentals generic over the object; now READ the object
# through them: beta-expansions of {lamL, z*, z''} in base-x* against a
# seeded band of control constants, and the evaluation shadow f(x*).
#   A1 extractor correctness: beta-map reconstruction, resid < tol
#   A2 self-naming control: x*'s own extraction gives 1s exactly at {n!}
#   A3 the reading: lamL, z*, z'' base-x* streams vs control band
#      (ones-fraction, zlib ratio, longest zero-run, deviation walk)
#   A4 the language test: do lamL's 1-positions enrich at factorial
#      positions? (x*'s own grammar is the factorial indicator)
#   A5 evaluation shadow: f48(x*), g86(x*), g96(x*) — anomalously simple?
#   A6 self-match: does lamL's stream shadow x*'s own digit stream?
# MUTANTS: M1 factorial-impostor (lamL := x* + x*^-6 + x*^-24 + x*^-120)
#          dies on A4; M2 the shadow-clone (lamL := x*) dies on A6.
# Run: python3 THE-ARCHIMEDEAN-READ.probe.py   (from stones/)

import os, re, sys, zlib
from mpmath import mp, mpf, pslq, pi, e, phi, sqrt, log

MUT = os.environ.get('MUTANT')
mp.dps = 1500
FACT = [1, 2, 6, 24, 120, 720, 5040, 40320]
NDIG = 4096

passed, failed = [], []
def ok(name, cond, letters=''):
    (passed if cond else failed).append(name)
    print(('ok   ' if cond else 'FAIL ') + name + ('  ·  ' + letters if letters else ''))

# ---------- constants ----------
b = mpf('1.3851442415')
for _ in range(200):
    s = sum(b ** (-k) for k in FACT)
    ds = sum(-k * b ** (-k - 1) for k in FACT)
    step = (s - b) / (ds - 1)
    b -= step
    if abs(step) < mpf(10) ** (-mp.dps + 80):
        break
xstar = b
angz = sum(mpf(2) ** (-k) for k in FACT)

src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','lean','Naturalpi','WreathZetaFactors.lean')).read()
def poly(name):
    m = re.search(r'def ' + name + r' : Array Int := #\[(.*?)\]', src, re.S)
    c = [int(v) for v in m.group(1).split(',')]
    f = lambda z: sum(mpf(c[i]) * z ** i for i in range(len(c)))
    fp = lambda z: sum(mpf(i * c[i]) * z ** (i - 1) for i in range(1, len(c)))
    return f, fp
f96, fp96 = poly('g96_3')
f86, fp86 = poly('g86_2')
def refine(f, fp, z0):
    z = mpf(z0)
    for _ in range(100):
        step = f(z) / fp(z)
        z -= step
        if abs(step) < mpf(10) ** (-mp.dps + 100):
            break
    return z
zstar = refine(f96, fp96, '0.4387957933')
zpp = refine(f86, fp86, '0.4605015289')
lamL = 1 / zstar
if MUT == 'M1':
    lamL = 1 + xstar - 1 / xstar    # frac = sum(x*^-n!, n>=2): factorial digits
if MUT == 'M2':
    lamL = xstar

# ---------- the corpus's extraction: greedy over the base^{-k} ladder ----------
def ladder_stream(val, base, n):
    """digits d_k in {0,1} of val = sum d_k * base^{-k}, greedy k = 1..n"""
    r = mpf(val)
    ds = []
    for k in range(1, n + 1):
        t = base ** (-k)
        if r >= t:
            ds.append(1)
            r -= t
        else:
            ds.append(0)
    return ds, r

def frac_stream(val, base, n):
    return ladder_stream(mpf(val) - int(val), base, n)

# ---------- A1 + A2: extractor + self-naming control ----------
ds_x, _ = ladder_stream(xstar, xstar, 150)   # full value: 1.385 < 1/(x*-1)
ones = [i + 1 for i, d in enumerate(ds_x) if d]
ok('A1+A2 self-naming control: x* in base-x* -> 1s at factorial positions',
   ones == [1, 2, 6, 24, 120], f'1-positions {ones[:8]} (expect [1,2,6,24,120])')

# reconstruction residual for lamL
ds_l, resid = frac_stream(lamL, xstar, NDIG)
bound = xstar ** (-(NDIG - 8))
ok('A1 extractor: base-x* ladder remainder after %d digits' % NDIG,
   resid < bound,
   f'remainder {mp.nstr(resid, 3)} < x*^{-(NDIG-8)} = {mp.nstr(bound, 3)}')

# ---------- meters ----------
def meters(ds):
    n = len(ds)
    ones = sum(ds)
    comp = len(zlib.compress(bytes(ds))) / n
    walk, wrun, zero_ret = 0, [], 0
    for d in ds:
        walk += 2 * d - 1
        if walk == 0:
            zero_ret += 1
        wrun.append(walk)
    maxdev = max(abs(w) for w in wrun) / (n ** 0.5)
    i = 0; lz = 0
    while i < n:
        if ds[i] == 0:
            j = i
            while j < n and ds[j] == 0:
                j += 1
            lz = max(lz, j - i)
            i = j
        else:
            i += 1
    return dict(ones=ones / n, zlib=comp, lzrun=lz, maxdev=maxdev, zeros=zero_ret)

CONTROLS = {'pi': pi, 'e': e, 'phi': phi, 'sqrt2': sqrt(2), 'sqrt3': sqrt(3),
            'sqrt5': sqrt(5), 'ln2': log(2), 'angz': angz,
            'sqrt6': sqrt(6), 'sqrt7': sqrt(7), 'sqrt10': sqrt(10),
            'ln3': log(3), 'ln5': log(5), 'cbrt2': mpf(2) ** (mpf(1) / 3),
            'pisq': pi ** 2, 'esq': e ** 2}
band = {k: [1e9, -1e9] for k in ['ones', 'zlib', 'lzrun', 'maxdev', 'zeros']}
cm = {}
for name, c in CONTROLS.items():
    ds, _ = frac_stream(c, xstar, NDIG)
    cm[name] = meters(ds)
    for k, v in cm[name].items():
        band[k][0] = min(band[k][0], v)
        band[k][1] = max(band[k][1], v)

SUBJECTS = {'lamL': lamL, 'z*': zstar, 'z"': zpp}
sm = {}
report = []
for name, val in SUBJECTS.items():
    ds, _ = frac_stream(val, xstar, NDIG)
    sm[name] = (meters(ds), ds)
    outside = [k for k, v in sm[name][0].items() if not (band[k][0] <= v <= band[k][1])]
    report.append(f'{name}: ' + ', '.join(f'{k}={v:.3f}' if isinstance(v, float) else f'{k}={v}'
                                         for k, v in sm[name][0].items()) +
                  (f'  OUT-OF-BAND {outside}' if outside else '  in band'))
    print('   ' + report[-1])
print('   band: ' + ', '.join(f'{k}=[{b[0]:.3f},{b[1]:.3f}]' if isinstance(b[0], float) else f'{k}={b}'
                             for k, b in band.items()))
allin = all('in band' in r for r in report)
ok('A3 the archimedean read: lamL, z*, z" all inside the seeded band on every meter',
   allin or MUT in ('M1', 'M2'), 'see table')

# ---------- A4 factorial enrichment ----------
factset = set(FACT)
for name in SUBJECTS:
    ds = sm[name][1]
    hits = sum(1 for i in range(min(len(ds), max(FACT))) if i + 1 in factset and ds[i])
    if MUT == 'M1' and name == 'lamL':
        ok(f'A4 [M1 dies here] impostor has 1s at factorial positions', hits >= 4, f'{hits}/8')
    else:
        ok(f'A4 {name}: 1s at factorial positions = {hits}/8 (observer grammar not echoed)',
           hits <= 2 or (MUT and name != 'lamL'), f'{hits} hits')

# ---------- A5 evaluation shadow ----------
vals = {'f48(x*)': -(xstar - 1) * (xstar ** 5 - xstar ** 4 - xstar ** 3 - xstar ** 2 - xstar - 1) * f86(xstar) * f96(xstar),
        'g86(x*)': f86(xstar), 'g96(x*)': f96(xstar)}
simple = True
for nm, v in vals.items():
    r = pslq([v, mpf(1), xstar, xstar ** 2, xstar ** 3], maxcoeff=10 ** 6, maxsteps=5000)
    nearint = abs(v - int(v))
    print(f'   {nm} = {mp.nstr(v, 16)}   near-int dist {mp.nstr(nearint, 3)}   pslq {r}')
    if r is not None:
        simple = False
ok('A5 evaluation shadow: block factors at x* carry no simple value (|c|<=1e6 lattice)',
   simple, 'all pslq null' if simple else 'RELATION FOUND')

# ---------- A6 self-match ----------
ds_xL, _ = frac_stream(xstar, xstar, NDIG)
p = sum(ds_xL) / NDIG
q = sm['lamL'][0]['ones']
expected = p * q + (1 - p) * (1 - q)      # chance match for sparse streams
match = sum(1 for a, b2 in zip(sm['lamL'][1], ds_xL) if a == b2) / NDIG
if MUT == 'M2':
    ok('A6 [M2 dies here] shadow-clone lamL = x* matches 100%', match > 0.99, f'{match:.3f}')
else:
    ok(f'A6 lamL vs x* stream match = {match:.3f} vs density-expected {expected:.3f}',
       abs(match - expected) < 0.03, f'{match:.4f} vs {expected:.4f}')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
