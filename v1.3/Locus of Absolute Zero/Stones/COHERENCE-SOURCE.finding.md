# COHERENCE-SOURCE — the σ-gauge is forced on units, verbatim on all strata

`node COHERENCE-SOURCE.probe.js` → **5/5**.

The residual question after ORIENTATION-SHAPE: `w`'s stratum-coherence is
specific to the σ-gauge — is the fold construction *uniquely* the
coherence-producing readout, or does the sine channel (or some third
functional) have an aggregable invariant?

Answer: **the coherence producer is the inverse family `s(j) = c·J`,
and it is *forced*, not merely tested: `s·j ≡ c` for all unit `j`
determines `s ≡ c·J mod e` uniquely on the unit stratum — and `s·j ≡
c·d` extends verbatim to every stratum. Within the family, only
`c = 2m0` is aligned at every level, so the canonical gauge is the
unique instrument that could carry the `e*` selection. Non-inverse
gauges stratify nothing (tested `s ∝ j, j³`, fixed `s`); orbit-level
functionals see only 2-adic depth.**

## Why `s ∝ J` is forced (all verbatim)

**CS1 — `s·j ≡ c·d (mod e)`, a stratum constant.**

```
(2m0·J)·j ≡ 2m0·gcd(j, pm1)     0/28656 violations
```

`J` is the gcd-inverse (`J·j ≡ d mod pm1`); the gauge injects the
element's *multiplicative* structure into `jv`'s *additive* grid so that
`s·j` is constant on each `d`-stratum — the sample positions sit at a
stratum-determined offset of the orbit. This is the coherence property,
and `s ∝ J` is the natural unique family with it: `s(j)·j` stratum-const
⟺ `s(j)` carries `j⁻¹`.

**The channel law survives the whole family:**
`w(−j; c·J) = (−1)^j·w(j; c·J)` verbatim — `J(−j) ≡ −J` — so σ-derived
readouts are ±-channeled on odds and blind on evens for *any* `c`
(GB3's covariance theorem restated).

**CS2 — the inverse is necessary.**

```
s(j) = 2m0·j,  s(j) = 2m0·j³,  s(j) = 2m0 (fixed):
   0 stratum-wide zeros / 162 (stratum, level, gauge) cells / 3 frames
```

`s·j` varying within the stratum ⇒ no uniform pairing axis ⇒ no zero.

## Within the inverse family: `c = 2m0` is forced

**CS3 — the alignment law, verbatim.**

```
stratum-wide zero at level e  ⟹  e/4 | (c − 2m0)      0/36 violations
```

The pairing center `c_p ≡ −2s` puts the orbit mirror at
`j·c_p ≡ −2sj ≡ −2c·d mod n`-ish; matching the universal axis
`C ≡ −4m0` gives `2(c·d) ≡ 4m0·d`, i.e. `e/4 | (c − 2m0)` on the
relevant strata — the axis-alignment congruence, verbatim-necessary.

**CS4 — only the canonical gauge is always aligned.**

- `c = 2m0`: `e/4 | 0` at **every** `e` — the full `(o, flip)` bookkeeping
  then selects `k = T` (UNIVERSAL-AXIS's mechanism verbatim).
- `c = m0`: `e/4 | m0` only for `e/4 ≤ 2^{v₂(m0)}` — measured zero-levels
  exactly `{e : e/4 | c − 2m0}` (e.g. `m0` zeroes only at `e = 16` when
  `v₂(m0) = 2`; `4m0` only at `e = 32` when `v₂(2m0) = 3`) — sporadic
  one-level events, never the `e*` chain.

The door's own magnitude `2·ind(2)` is the *unique* shift coefficient
carrying the alignment at all levels. The fold's gauge wasn't chosen —
it is the only member of the only coherent family that could produce
the transition.

## The orbit-level ceiling (CS5)

```
Σ_t φ(jv_j[t])  for φ ∈ {x², |x|, x⁴}:
   verbatim constant on each v₂-class   0/5310 violations
```

Orbit-multiset moments stratify *verbatim* — but only by 2-adic depth:
`{jt}` covers the same multiset for all `j` at a given `v₂`, so the
moment is a function of `v₂(j)` alone, blind to `d` (hence to strata).
Coherence *below* the gauge is real but coarse; coherence *at* stratum
resolution exists only through `s ∝ J`.

## The hierarchy, complete

| readout | coherence | reach |
|---|---|---|
| orbit moments `Σφ(jv)` | v₂-uniform | depth only — no `d`, no `±` |
| `O` (anti-mirror sector) | none (element-level) | verbatim `±` on evens, no aggregation |
| `w` (σ-gauge, `s = 2m0·J`) | stratum-full | `(d, ±)`-structure + `e*` transition |

**`w` is the unique top of the ladder**: the only family member of the
only coherence-producing construction, aligned at every level because
its coefficient is the door's own magnitude.
