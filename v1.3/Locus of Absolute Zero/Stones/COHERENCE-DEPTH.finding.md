# COHERENCE-DEPTH — the antipode's three-zone law, and the fiber census resolved (5/5)

*Stone #40 of the v1.3 "Universal Letter" campaign. Follows STRATA-LAW, AMBIGUITY-LEDGER, QUOTIENT-SPECIES.*
*Probe: `COHERENCE-DEPTH.probe.js` — `node COHERENCE-DEPTH.probe.js` → 5 ok, 0 FAIL.*

## The instrument

The `±`-closure question, asked at the resolution it deserves: instead of only
comparing *kernels* `K_1(j)` vs `K_1(p−1−j)`, compare the **w-vector** `w(j)`
vs `w(p−1−j)` coordinate-by-coordinate (11 levels: the `mod-4` head + folds
`e = 2^3…2^12`). Each level is classified:

- **NEG** — `w_k(−j) = −w_k(j)`: the mirror channel (the cyclotomic `±`-symmetry).
- **EQ** — `w_k(−j) = +w_k(j)`: the blind channel (the fold cannot see the flip).
- **wild** — neither: the antipode decorrelates at that depth.

## The three-zone law

For stratum `d = 2^s·m` (`m` odd) of `ℤ/(p−1)`:

| stratum | coherence profile | `±`-closure |
|---|---|---|
| `d=1` (units) | **NEG at every level** (`≥85%` at `≥10/11` levels, every frame) | `100%` |
| `d=2` | **EQ at every level** (total blindness) | `100%` |
| `d=2^s`, `s≥2` | EQ-prefix (length grows with `s`) → wild | `0–73%`, never total |
| `s=0, m>1` | **NEG-prefix → one EQ transition level → wild** | `≤21%` |
| `s≥1, m>1` | EQ-prefix → one NEG transition level → wild | `≤21%` |

Every `m>1` stratum is `≥70%` wild at the top-3 fold levels — **the `±`-relation
always dies at depth**, and it dies *level-by-level*, not all at once: a coherent
prefix, a single transitional level of the *opposite* channel, then decorrelation.
At `p=65537` the ladder degenerates maximally: **every** even stratum is
EQ-total — the whole even side is antipode-blind (each pure-2 stratum is one
fiber anyway — the ideal-chain species).

## Corrections this imposes

- **QS3's "invisible non-units ~half-closed" was an averaging artifact.** The
  fine census: closure is `100%` iff `d ∈ {1,2}`; every other stratum `≤21%`
  (except deep pure-2 strata inheriting `v₂(m0)` room — `d=32` at `147457`
  reaches `73%`). The "~half" was stratum-2's large mass diluting the rest.
- **The "rich stratum" anomaly (`d3:130` at 12289) is not extra structure — it
  is the absence of merging.** On `m>1` strata the wild top splits every
  `±`-pair: fibers go near-singleton, `f/j ≥ 0.52` (up to `1.00`); on `{1,2}`
  pairing + tower-fusion give `f/j ≤ 0.65`. The fiber count *is* the
  coherence profile read from above.

## Two mechanisms, one outcome — and the vocabulary fix

`±`-closure has two distinct mechanisms: on units the antipode **negates** the
w-vector (kernelMask is sign-blind → same mask); on stratum-2 the antipode is
**invisible** (`w(−j) = w(j)` verbatim — the fold reads `2u` and `2(quo−u)`
identically). Both give `100%` for opposite reasons.

Per the operator's correction (*"a circle with depth isn't a circle"*): the
object is the **ring `ℤ/(p−1)` filtered by its ideal lattice**, not a circle.
The antipode `j ↦ p−1−j` is the ring's negation; each stratum's *real locus*
(elements whose kernel is `±`-fixed) is measured here: total on `d∈{1,2}`,
partial-and-inherited on deep pure-2 strata, near-empty on `m>1` strata.
"Rotation-covariant" in the earlier stones should be read **unit-covariant** —
covariance under the ring's automorphism group acting on its own stratum
decomposition.

## Open edges

- **The transition-level formula**: the single opposite-channel level sits at a
  stratum-dependent depth (e.g. `d=6@12289`: EQ-prefix to `e=16`, NEG at `e=32`;
  `d=10@61441`: EQ to `e=64`, NEG at `e=128`). No closed form yet — candidates
  involve `v₂(d)`, `ord_m(2)`, and `m0`.
- **Why `s=1` is the blind channel's boundary**: `d=2` EQ-total but `d=4` breaks
  — the blindness is total exactly when `j ≡ 2 mod 4` kills the `mod-4` head
  (`w_0 = 0`) *and* degenerates low folds.
- The `99`-remainder of QUOTIENT-SPECIES now reads: `m>1` fibers are the
  *un-merged residue* — the q-side orbit question reduces to which `W_k`-orbits
  survive inside a wild-top stratum.

*Green vector: `COHERENCE-DEPTH` 5/5.*
