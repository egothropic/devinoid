# THE-CARRY-CLOSURE — the deficit IS the unpaid tail, per-atom

probe: `THE-CARRY-CLOSURE.probe.py`
prompt: "the why is in the forced binary flip" — the pairing is a
carry-flip (`neg = ⊼+1`; `u↦1−ū` same shape); landings are completed
carries. Two falsifiers cut: does `1−λ_NC` decompose as the unpaid
tail `Σ_{n>NC}` entry-by-entry, and is the f-pole's residue the
unpaid partner amount?

## C1 — YES: the deficit decomposes, to 3e-8

At seat 1 (`s = 0.25+7.067i`), first-order eigenvalue response to
each unpaid tail block (`δλ_block = u^T·ΔL·v/(u^T v)`):

```
block [1000,1500):  +2.09e-5 +5.92e-5j
block [1500,2000):  −2.83e-5 +7.85e-5j
block [2000,3000):  −1.45e-5 −1.68e-5j
block [3000,4000):  −0.08e-5 −2.95e-5j
Σ predicted:        −2.261e-5 +9.141e-5j
λ(4000)−λ(1000):    −2.258e-5 +9.142e-5j     residual 3.3e-8
```

The eigenvalue's motion toward `+1` is *linearly accounted for by
the unfunded atoms* — the deficit is not an asymptotic analogy; it
is the unpaid tail, decomposed.

## C1b — the per-atom law: `δλ_n ~ n^{−5/2}`, paid coherently

```
seat:    |δλ_n| ~ n^{−2.499}   (predicted −5/2 — the integrand
         whose tail-sum is NC^{−3/2});  phase coherence r = 0.75,
         mean arg aligned with the deficit direction
off-seat:|δλ_n| ~ n^{−2.08}    (WRONG exponent — not the seat's law)
         phase coherence r = 0.43  (scattered)
```

Each digit-atom pays `~n^{−5/2}` toward the landing — and the
payments are *phase-coherent in the deficit's direction*. Off-seat
the tail is shallower (`n^{−2}`-ish) and scattered. The carry
signature — integer rungs, coherent payment — is the seat's own.

## C2 — the pole's residue is the unpaid partner, arithmetized

At the odd cuspidal `sc = 0.5+13.77975i`:

```
lim (s−sc)·f     = −1.564 − 0.294j    (direct)
D(partner)/D'(sc) = −1.568 − 0.299j   (D(0+13.78i)/D'(sc))   MATCH
```

The third lattice's ACTION stratum is now arithmetic: **a cuspidal
`f`-pole carries residue `D(partner)/D'(zero)` — the absent
partner's non-vanishing, per unit slope of the real zero.** Not
just organized — arithmetized.

## What this does to T-D1

The carry-closure reading survived both falsifiers. The theorem's
mechanism-shaped form now:

- **a `+1`-landing is a completed carry**: `λ_∞ = 1` iff the total
  tail `Σ_{n>NC} δλ_n` exactly covers the deficit — a seat is an
  *infinite completion* (the manifest side made spectral: walked,
  never held at finite NC);
- **the tail's integrand is `n^{−5/2}`** — integer-rung funding,
  one digit-atom each — and the closure locus is a scalar condition
  `λ_∞(σ,t) = 1`;
- **the closure's σ-positions are pole-pinned** (E5: `{1/4, 1/2}`
  on the boundary read's own singular structure);
- **the cuspidal component lands immediately** because its
  eigenfunctions are already in the truncated range — the within
  side needs no tail (U4).

Open refinement: phase coherence 0.75, not 1.00 — the atoms pay
coherently *on average* with per-atom phase drift (mean arg 1.96
vs deficit arg 1.72). The carry pays one-way in aggregate; the
per-atom phase walk is itself a measurable object — the cocycle's
microstructure, visible at last.

tier: measured — decomposition residual 3e-8, integrand exponent
exact, residue identity matched. The carry reading is now a
mechanism with a falsifiable per-atom law.
