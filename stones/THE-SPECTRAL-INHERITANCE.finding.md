# THE-SPECTRAL-INHERITANCE — finding

date: 2025-12-13 · status: **verified** (arithmetic claims proven; mechanism registered open)
probe: `python3 THE-SPECTRAL-INHERITANCE.probe.py` → **12/12**
preregistration: THE-SPECTRAL-INHERITANCE.preregistration.md

## Claim

The Devinoid's blocks do not have independent spectra. The determinant
of a larger SCC can **contain the whole determinant of a smaller SCC** —
spectral inheritance without any node-level quotient.

## What was measured (all exact over Z[z])

**I1 — whole-det embedding, 37 → 74.** The 74-type SCC's characteristic
polynomial contains the 37-type SCC's *entire* determinant, once:

```
f_74 = f_37 · (z-1)^2 (z^2+z+1)^2 · A_72
```

`f_37 = (z-1)^2(z^2+z+1)^2·g_72` carries over with multiplicities
preserved (the doubled small factors appear squared-again in the
quotient). `A_72` is fresh spectral content: `gcd(A_72, g_72) = 1`.
The orbit census already hinted at this: the 74-block's min-weight
orbit count doubles the 37-block's (3 → 6).

**I2 — factor-level sharing, 188 → 650.** The pentanacci polynomial

```
P(z) = z^5 - z^4 - z^3 - z^2 - z - 1 = (z^6 - 2z^5 + 1)/(z-1)
```

is the degree-5 irreducible factor of `det_188` AND divides the bulk's
squarefree core `f_1533`, each time with multiplicity 1. Hence:

```
f_1533 = P · A_19 · B_19 · q_1490
```

The true unfactored residual is **q_1490** (was q_1495).
`gcd(P, A_19) = gcd(P, B_19) = 1` — P is a third, distinct piece, not
part of the parity twins.

**I3 — nothing else shares.** `gcd(f_1533, det_k)` mod p is 0 for
k ∈ {2,7,12,13} (three primes) and exactly P for k=15. P divides no
other block det.

## What the mechanism is NOT (proven negatives)

- **~~Not a regular cover~~ — RETRACTED (see amendment).** The C3 DFS
  iterated `(b,w)` edge tuples as node ids and found no involution. In
  fact the two-sided refinement's mate map IS a fixed-point-free
  weight-preserving digraph automorphism on the 74-block — the cover is
  regular, and its deck involution is the group's central `R_{−I}`
  (THE-POLAR-DECK C2–C3).
- **~~Not a divisor / equitable partition~~ — RETRACTED (see amendment).**
  The C4 test used *total* weight profiles including edges leaving the
  SCC, which do not enter the block determinant. With internal edges
  only, every in-class is exactly doubled and the obstruction vanishes:
  **the 74-block IS a graph fibration of the 37-block** — an
  IN-equitable partition into 37 pairs whose quotient digraph is
  *isomorphic* to the 37-block (THE-BULK-FIBRATION C8, canonical match).
- Orbit counts don't nest (the 74's weight-4 orbit at n=2 has no
  37-source) — the cover is spectral-combinatorial, not orbit-literal.
  The containment is a **fibration**: cell-constant vectors form an
  M-invariant subspace acting as M_37.

## q_1490 census transfer (C5, verified-tier)

Subtracting P's mod-p factor degrees from the logged q_1495 census
degree-lists is consistent at all 14 primes, and the residual signature
is unchanged: 32–49 factors per prime, max factor scattering
208–742, no consistent block structure. ~~The **irreducible / large
Galois group** verdict transfers to q_1490~~ — **REFUTED**: q_1490
splits through the fibration as `g40·g60·g181·g302·q907`
(THE-BULK-FIBRATION C4). The census signature survives because
mod-p factor degrees don't reveal the factorization — a cautionary
data point for census-based irreducibility verdicts.

## The corrected ledger

```
det_650 = det_Qin(644°) · fiber(991°)              [THE-BULK-FIBRATION]
det_Qin = (z+1)(z-1)^3(z^2+z+1)^2 · P · f5a^3 f5b^3 g18
          · g40·g60·g181·g302                      (all verified | det_650)
fiber   = (z+1)(z-1)^3(z^2+z+1)^2 · f5a^2 f5b^2 g18 · A19·B19 · q907
f_1533  = P · A_19 · B_19 · g40·g60·g181·g302 · q_907
f_74    = f_37 · (z-1)^2 (z^2+z+1)^2 · A_72 (quotient IS the 37-block)
f_60    = A_59 · B_59  (A_59 = 30-cell quotient det, exact — both twins)
```

## Interpretation (reading-tier)

The "conjugate-twin" thread resolved into **three distinct phenomena**:
parity twins (A_19/B_19 = h(z^2), Aurifeuilian — living in the 650's
*fiber*), identical-twin blocks (the two 60s), and spectral inheritance
(37→74 whole-det, 188→bulk factor-P). **The embedding mechanism is now
named: graph fibrations** — the 74-block is a regular ℤ/2-cover of the
37-block (deck = `R_{−I}`, THE-POLAR-DECK), and the 650-block carries a
252-cell IN-fibration plus a
distinct 115-cell OUT-fibration whose dets carve the spectrum into
quotient (structured) and fiber (residual + Aurifeuilian) parts. The
remaining open pieces: q_907 and the origin of the pairing structure.

`P`'s reverse `1 - z - z^2 - z^3 - z^4 - z^5` is the characteristic
signature of a 5-deep self-loop motif — but no node carries literal
weight-{1..5} loops (the attractor's weights are {2..6}), so the motif
is emergent, not literal.

## Addendum — the row-structure doubling

Every node in every block has out-degree exactly 22 (in-degrees vary).
In the 37- and 74-blocks the *out-weight multisets* coincide class-for-
class with exactly doubled multiplicities — the 74-block carries two
copies of the 37-block's row data, wired to different targets:

```
multiset (out-weights)                    37-block   74-block
(2,3x4,4x7,5x8,6x3)                          26         52
(2,3x5,4x8,5x5,6x3)                           6         12
(2x2,3x6,4x6,5x6,6x2)                         3          6
(4th class)                                   2          4
```

So the embedding is built from *the same weighted row alphabet* — the
74-block is a non-regular "double wiring" of the 37's transition table.
This is the fingerprint to match when naming the mechanism: whatever
generates the 74 from the 37 doubles the rows, reroutes the targets, and
preserves the spectrum.
