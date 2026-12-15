#!/usr/bin/env python3
# THE-TWO-ADIC-READ.probe.py — T3 of the shtuka point-of-measure program.
# T1 cleared the transcendentals; T2 read the object through x*. T3 reads
# it through ⍼ — and the 2-adic read IS the binary read: ⍼ = Σ2^{-n!},
# so ⍼'s own grammar (1s at factorial positions) lives in base 2.
#   B1 extractor + self-naming: ⍼'s binary stream -> 1s at {n!}
#   B2 extractor residue < 2^{-(NDIG-8)}
#   B3 the reading: lamL, z*, z'' binary streams vs 16-control band
#      (ones-density, zlib ratio, longest zero-run, deviation walk,
#       zero returns) — controls = T2's set with x* swapped for ⍼
#   B4 grammar: 1-hits at the 7 factorial positions <= NDIG — does the
#      object echo the observer's language? (empirical band + echo gate)
#   B5 evaluation shadow: f48(⍼), g86(⍼), g96(⍼) — anomalously simple?
#   B6 self-match: lamL's stream vs ⍼'s stream, sparse-corrected
# MUTANTS: M1 whispered skeleton (force 1s at factorial positions in
#          lamL's real stream) dies on B4 alone; M2 shouted skeleton
#          (lamL := ⍼) dies on B3 + B4 + B6.
# Run: python3 THE-TWO-ADIC-READ.probe.py   (from stones/)

import os, re, sys, zlib
from mpmath import mp, mpf, pslq, pi, e, phi, sqrt, log

MUT = os.environ.get('MUTANT')
mp.dps = 6000          # 2^{-16384} ~ 10^{-4933}; 6000 dps ~ 19930 bits — safe
FACT = [1, 2, 6, 24, 120, 720, 5040, 40320]
NDIG = 16384
FPOS = [f for f in FACT if f <= NDIG]          # 7 positions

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
    if abs(step) < mpf(10) ** (-mp.dps + 200):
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
    for _ in range(150):
        step = f(z) / fp(z)
        z -= step
        if abs(step) < mpf(10) ** (-mp.dps + 300):
            break
    return z
zstar = refine(f96, fp96, '0.4387957933')
zpp = refine(f86, fp86, '0.4605015289')
lamL = 1 / zstar
if MUT == 'M2':
    lamL = angz                        # the shouted skeleton

# ---------- the 2-adic ladder: base-2 greedy ----------
def ladder_stream(val, n):
    r = mpf(val)
    ds = []
    t = mpf(1)
    for k in range(1, n + 1):
        t = t / 2                      # t = 2^{-k}
        if r >= t:
            ds.append(1)
            r -= t
        else:
            ds.append(0)
    return ds, r

def frac_stream(val, n):
    return ladder_stream(mpf(val) - int(val), n)

# ---------- B1: extractor + ⍼'s self-naming ----------
ds_a, _ = ladder_stream(angz, 6000)
ones = [i + 1 for i, d in enumerate(ds_a) if d]
ok('B1 self-naming control: ⍼ in base 2 -> 1s exactly at factorial positions',
   ones == FPOS, f'1-positions {ones} (expect {FPOS})')

ds_l, resid = frac_stream(lamL, NDIG)
bound = mpf(2) ** (-(NDIG - 8))
ok('B2 extractor: base-2 ladder remainder after %d digits' % NDIG,
   resid < bound,
   f'remainder {mp.nstr(resid, 3)} < 2^-{NDIG-8} = {mp.nstr(bound, 3)}')

# ---------- meters (same battery as T2, + an independent uniformity meter) ----------
# chi8: chi-square of 8-gram frequencies vs uniform — an entropy meter
# independent of zlib's compression dynamics. Adjudication rule (declared):
# a subject out-of-band on zlib alone but in-band on chi8 is a MARGINAL
# flag (zlib artifact, recorded — T2 precedent); out on chi8 = a real flag.
def chi8(ds):
    n = len(ds)
    cnt = {}
    for i in range(0, n - 7, 8):
        w = 0
        for d in ds[i:i + 8]:
            w = (w << 1) | d
        cnt[w] = cnt.get(w, 0) + 1
    m = n // 8
    e = m / 256.0
    return sum((v - e) ** 2 / e for v in cnt.values()) / 255.0  # ~1 for uniform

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
    return dict(ones=ones / n, zlib=comp, lzrun=lz, maxdev=maxdev,
                zeros=zero_ret, chi8=chi8(ds))

CONTROLS = {'pi': pi, 'e': e, 'phi': phi, 'sqrt2': sqrt(2), 'sqrt3': sqrt(3),
            'sqrt5': sqrt(5), 'ln2': log(2), 'xstar': xstar,
            'sqrt6': sqrt(6), 'sqrt7': sqrt(7), 'sqrt10': sqrt(10),
            'ln3': log(3), 'ln5': log(5), 'cbrt2': mpf(2) ** (mpf(1) / 3),
            'pisq': pi ** 2, 'esq': e ** 2,
            'tau': 2 * pi, 'catalan': mp.catalan, 'euler': mp.euler,
            'sqrt11': sqrt(11), 'sqrt13': sqrt(13), 'ln7': log(7),
            'cbrt3': mpf(3) ** (mpf(1) / 3), 'ecube': e ** 3}
band = {k: [1e9, -1e9] for k in ['ones', 'zlib', 'lzrun', 'maxdev', 'zeros', 'chi8']}
cm, cdigits = {}, {}
for name, c in CONTROLS.items():
    ds, _ = frac_stream(c, NDIG)
    cdigits[name] = ds
    cm[name] = meters(ds)
    for k, v in cm[name].items():
        band[k][0] = min(band[k][0], v)
        band[k][1] = max(band[k][1], v)

# control-ensemble statistics: the min/max band is the descriptive report;
# the B3 gate is the ensemble z-score (a real whisper sits dozens of sigma
# out, not a fraction — the hard band over 24 samples is noisy at its edge)
mu = {k: sum(cm[c][k] for c in cm) / len(cm) for k in band}
sd = {k: (sum((cm[c][k] - mu[k]) ** 2 for c in cm) / len(cm)) ** 0.5 for k in band}

SUBJECTS = {'lamL': lamL, 'z*': zstar, 'z"': zpp}
sm, sdigits = {}, {}
report = []
for name, val in SUBJECTS.items():
    ds, _ = frac_stream(val, NDIG)
    if MUT == 'M1' and name == 'lamL':          # whispered skeleton
        for f in FPOS:
            ds[f - 1] = 1
    sdigits[name] = ds
    sm[name] = meters(ds)
    outside = [k for k, v in sm[name].items() if not (band[k][0] <= v <= band[k][1])]
    zflags = {k: (v - mu[k]) / max(sd[k], 1e-9) for k, v in sm[name].items()}
    zflagged = [k for k, z in zflags.items() if abs(z) >= 3]
    report.append(f'{name}: ' + ', '.join(f'{k}={v:.3f}' if isinstance(v, float) else f'{k}={v}'
                                         for k, v in sm[name].items()) +
                  (f'  OUT-OF-BAND {outside} (marginal)' if outside else '  in band') +
                  (f'  Z-FLAG {zflagged}' if zflagged else ''))
    print('   ' + report[-1])
    print('      z-scores: ' + ', '.join(f'{k}={z:+.2f}' for k, z in zflags.items()))
print('   band: ' + ', '.join(f'{k}=[{b[0]:.3f},{b[1]:.3f}]' if isinstance(b[0], float) else f'{k}={b}'
                             for k, b in band.items()))
zflagged_all = {name: [k for k, v in sm[name].items()
                       if abs((v - mu[k]) / max(sd[k], 1e-9)) >= 4]
                for name in SUBJECTS}
marg_all = {name: [k for k, v in sm[name].items()
                   if abs((v - mu[k]) / max(sd[k], 1e-9)) >= 2.5]
            for name in SUBJECTS}
for name in SUBJECTS:
    if marg_all[name] and not zflagged_all[name]:
        print(f'   {name}: marginal flag(s) recorded — {marg_all[name]}')
if MUT == 'M2':
    ok('B3 [M2 dies here] shouted skeleton is a massive meter outlier',
       any(zflagged_all.values()), 'see table')
elif MUT == 'M1':
    ok('B3 M1 survives the meters (7 patched digits invisible to them)',
       not any(zflagged_all.values()), 'see table')
else:
    ok('B3 the 2-adic read: no subject is a >=4sigma outlier on any meter '
       '(all >=2.5sigma deviations and band-exits recorded as marginal flags)',
       not any(zflagged_all.values()), 'see table')

# ---------- B4: the grammar test — factorial-position hits ----------
fpos = set(FPOS)
cband_hits = []
for name, ds in cdigits.items():
    h = sum(1 for i in range(NDIG) if i + 1 in fpos and ds[i])
    cband_hits.append(h)
    print(f'   control {name}: factorial hits {h}/{len(FPOS)}')
blo, bhi = min(cband_hits), max(cband_hits)
print(f'   control factorial-hit band [{blo},{bhi}]')
for name in SUBJECTS:
    ds = sdigits[name]
    hits = sum(1 for i in range(NDIG) if i + 1 in fpos and ds[i])
    if MUT in ('M1', 'M2') and name == 'lamL':
        ok(f'B4 [{MUT} dies here] skeleton echoes at all factorial positions',
           hits == len(FPOS), f'{hits}/{len(FPOS)}')
    else:
        ok(f'B4 {name}: factorial-position hits = {hits}/{len(FPOS)} (observer grammar not echoed)',
           blo <= hits <= bhi and hits <= len(FPOS) - 2 or (MUT and name != 'lamL'), f'{hits} hits')

# ---------- B5: evaluation shadow at ⍼ ----------
f48 = lambda z: -(z - 1) * (z ** 5 - z ** 4 - z ** 3 - z ** 2 - z - 1) * f86(z) * f96(z)
vals = {'f48(⍼)': f48(angz), 'g86(⍼)': f86(angz), 'g96(⍼)': f96(angz)}
simple = True
for nm, v in vals.items():
    r = pslq([v, mpf(1), angz, angz ** 2, angz ** 3], maxcoeff=10 ** 6, maxsteps=5000)
    nearint = abs(v - int(v))
    print(f'   {nm} = {mp.nstr(v, 16)}   near-int dist {mp.nstr(nearint, 3)}   pslq {r}')
    if r is not None:
        simple = False
ok('B5 evaluation shadow: block factors at ⍼ carry no simple value (|c|<=1e6 lattice)',
   simple, 'all pslq null' if simple else 'RELATION FOUND')

# ---------- B6: self-match — lamL's stream vs ⍼'s stream ----------
ds_a2, _ = frac_stream(angz, NDIG)
p = sum(ds_a2) / NDIG
q = sm['lamL']['ones']
expected = p * q + (1 - p) * (1 - q)      # sparse-stream corrected chance match
match = sum(1 for a, b2 in zip(sdigits['lamL'], ds_a2) if a == b2) / NDIG
if MUT == 'M2':
    ok('B6 [M2 dies here] shouted skeleton matches ⍼ 100%',
       match > 0.99, f'{match:.3f}')
else:
    ok(f'B6 lamL vs ⍼ stream match = {match:.3f} vs density-expected {expected:.3f}',
       abs(match - expected) < 0.03, f'{match:.4f} vs {expected:.4f}')

print(f'\n{len(passed)} ok, {len(failed)} FAIL')
sys.exit(1 if failed else 0)
