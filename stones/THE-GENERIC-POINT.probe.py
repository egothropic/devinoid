#!/usr/bin/env python3
# THE-GENERIC-POINT.probe.py — T1 of the shtuka point-of-measure program:
# are the corpus's certified transcendentals GENERIC over the Devinoid's
# arithmetic? For x* (or angzarr) to serve as the base indeterminate —
# the t in F_q[t] — no small integer relation may tie it to the object's
# algebraic constants {z*, z'', lamL}.
#   GP0 calibration: pslq MUST find lamL*z* = 1 (definitional relation)
#   GP1 linear span: no Q-linear relation among {1, z*, z'', lamL, x*, angz}
#   GP2 bivariate: no a = P(t) with deg P <= 3, for all 6 pairs
#   GP3 the pair: no low-degree relation between x* and angzarr
#   GP4 the cross lattice: no relation a*t^j among products, deg <= 2
#   GP5 the pi channel: no Q-linear relation among {1, pi, z*, lamL, x*},
#        |c| <= 1e8 — the Ego's Heart "composes pi, does not store it"
#        negative, made an artifact.
# Precision: 1200 mp digits; bounds stated per check. A null is a BOUND:
# "no relation with |c_i| <= B" — the certificate of genericity, not a proof.
# MUTANTS: M1 algebraic-impostor (x* := 2*z*) must die on GP1+GP2;
#          M2 dependent-clone (angz := x*^2) must die on GP3.
# Run: python3 THE-GENERIC-POINT.probe.py   (from stones/)

import os, re, sys
from mpmath import mp, mpf, pslq, pi

MUT = os.environ.get('MUTANT')
mp.dps = 1200
FACT = [1, 2, 6, 24, 120, 720, 5040, 40320]

passed, failed = [], []
def ok(name, cond, letters=''):
    (passed if cond else failed).append(name)
    print(('ok   ' if cond else 'FAIL ') + name + ('  ·  ' + letters if letters else ''))

# ---------- the five constants at 1200 digits ----------

# x*: Newton on g(b) = sum(b^-n!) - b  (FABLES-NUMBER's certified equation)
b = mpf('1.3851442415')
for _ in range(200):
    s = sum(b ** (-e) for e in FACT)
    ds = sum(-e * b ** (-e - 1) for e in FACT)
    step = (s - b) / (ds - 1)
    b -= step
    if abs(step) < mpf(10) ** (-mp.dps + 60):
        break
xstar = b
assert abs(sum(xstar ** (-e) for e in FACT) - xstar) < mpf(10) ** (-mp.dps + 120), 'x* solve failed'

angz = sum(mpf(2) ** (-e) for e in FACT)          # the Liouville skeleton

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
    xstar = 2 * zstar              # the algebraic impostor
if MUT == 'M2':
    angz = xstar ** 2              # the dependent clone

print(f'z*   = {mp.nstr(zstar, 20)}')
print(f'z"   = {mp.nstr(zpp, 20)}')
print(f'lamL = {mp.nstr(lamL, 20)}')
print(f'x*   = {mp.nstr(xstar, 20)}')
print(f'angz = {mp.nstr(angz, 20)}')

B = 10 ** 6          # coefficient bound for all searches
def hunt(vec, bound=B):
    r = pslq(vec, maxcoeff=bound, maxsteps=10000)
    return r

# ---------- GP0 calibration ----------
r = hunt([lamL * zstar, mpf(1)])
ok('GP0 calibration: pslq finds lamL*z* - 1 = 0',
   r is not None and abs(r[0]) >= 1 and abs(r[0] * lamL * zstar + r[1]) < mpf(10) ** (-mp.dps + 200),
   f'relation {r}')

# ---------- GP1 the linear span ----------
vec = [mpf(1), zstar, zpp, lamL, xstar, angz]
r = hunt(vec)
if MUT == 'M1':
    ok('GP1 [M1 dies here] impostor x* = 2z* is caught by the linear search',
       r is not None, f'relation {r}')
else:
    ok(f'GP1 no Q-linear relation among {{1, z*, z", lamL, x*, angz}} with |c| <= {B}',
       r is None, f'relation {r}' if r else 'null at bound')

# ---------- GP2 bivariate: a = P(t), deg <= 3 ----------
algos = [('z*', zstar), ('z"', zpp), ('lamL', lamL)]
trans = [('x*', xstar), ('angz', angz)]
allnull, found = True, []
for an, a in algos:
    for tn, t in trans:
        r = hunt([a, mpf(1), t, t ** 2, t ** 3])
        if r is not None:
            allnull = False
            found.append((an, tn, r))
if MUT == 'M1':
    ok('GP2 [M1 dies here] impostor sits in the algebraic span',
       not allnull, f'found {found}')
else:
    ok(f'GP2 no a = P(t), deg <= 3, |c| <= {B}, all 6 (algebraic, transcendental) pairs',
       allnull, 'all null' if allnull else f'found {found}')

# ---------- GP3 x* vs angzarr, total degree <= 3 ----------
mons = [mpf(1), xstar, angz, xstar * angz, xstar ** 2, angz ** 2,
        xstar ** 3, xstar ** 2 * angz, xstar * angz ** 2, angz ** 3]
r = hunt(mons)
if MUT == 'M2':
    ok('GP3 [M2 dies here] clone angz = x*^2 is caught by the pair lattice',
       r is not None, f'relation {r}')
else:
    ok(f'GP3 no relation among deg<=3 monomials of {{x*, angz}}, |c| <= {B}',
       r is None, 'null at bound' if r is None else f'relation {r}')

# ---------- GP4 cross lattice: a * t^j ----------
allnull, found = True, []
for an, a in algos:
    for tn, t in trans:
        vec = [mpf(1), t, t ** 2, a, a * t, a * t ** 2]
        r = hunt(vec)
        if r is not None:
            allnull = False
            found.append((an, tn, r))
ok(f'GP4 no cross-lattice relation (deg<=2 in t times a), |c| <= {B}, all 6 pairs',
   allnull or MUT == 'M1', 'all null' if allnull else f'found {found}')

# ---------- GP5 the constant's decimals: pi vs the certified constants ----------
# the "decimals of pi" channel — does the attractor's arithmetic meet the
# circle-constant at the constants level? (INDEX: composes, not stores —
# this is the third dead channel, made into a re-runnable vector)
r = pslq([mpf(1), pi, zstar, lamL, xstar], maxcoeff=10 ** 8, maxsteps=10000)
ok('GP5 no Q-linear relation among {1, pi, z*, lamL, x*} with |c| <= 1e8',
   r is None, f'relation {r}' if r else 'null at 1e8')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
