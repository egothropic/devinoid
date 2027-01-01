# THE-CANONICAL-RATIO — every prime has a drift home, and we can name it (5/5 GREEN)

**Stone**: the "fifthing," generalized. FOREIGN-MINT's `u = (2+i)/(2−i)` is one
instance of a universal construction: for every split prime, `u_p = π/conj(π)`
— `|u|_∞ = 1` exactly, denominators `p^t`, infinite order — a **per-prime
aperiodic rotation**. Each prime's canonical home = **minimal conductor n**
where it splits with distinct conjugate primes (`−1 ∉ ⟨p mod n⟩`).

Probe: `THE-CANONICAL-RATIO.probe.js` — 5/5, all exact.

## The table (primes ≤ 97)

```
2→ζ7   3→ζ8   5→ζ4   7→ζ3  11→ζ5  13→ζ3  17→ζ4  19→ζ3  23→ζ7  29→ζ4
31→ζ3 37→ζ3  41→ζ4 43→ζ3  47→ζ11 53→ζ4  59→ζ8  61→ζ3  67→ζ3  71→ζ5
73→ζ3 79→ζ3  83→ζ8 89→ζ4  97→ζ3
```

The census over primes ≤ 200: `ζ3:21 · ζ4:12 · ζ5:4 · ζ7:3 · ζ8:3 · ζ11:1 · ζ15:1`
— **the minimal conductor is a new classification function on the primes**, and
the register's own fields cover the bulk.

## The law

```
p ≡ 1 mod 3  →  ζ₃   (Eisenstein — the corpus's eigen-sector)
p ≡ 1 mod 4  →  ζ₄   (Gaussian — the drift's home)
p ≡ 11 mod 12 → various: ζ₅, ζ₇, ζ₈, ζ₁₁, ... — the hard class
Completeness: n = p−1 always works (ord = 1, −1 ∉ {1}) — every
prime inherits a drift home; the minimal one is canonical.
```

**The surprises in the corners:**

- **2's drift home is ζ₇** — the badge itself denominates as a drift in the
  corpus's own register (2 splits as two degree-3 primes there). The register
  we built for deposits can mint the badge's aperiodic counter.
- **3's home is ζ₈, not ζ₃** — 3 *ramifies* in its own cyclotomic field; it
  drifts in the badge's deeper house.
- **13 → ζ₃, not ζ₄** — `13 ≡ 1 mod 12` splits in BOTH quadratics; minimality
  chooses Eisenstein. The canonical rule resolves the two-homes ambiguity.

## Explicit constructions (CR2, CR3)

```
u₅  = (3+4i)/5        u₁₃ = (5+12i)/13      u₁₇ = (15+8i)/17
u₂₉ = (21+20i)/29     u₃₇ = (35+12i)/37     u₇  = (8−7ω)/7
```

All reduced through t=8, all aperiodic (not among the field's roots of unity).

The hard class, built from cubic lifts of `Φ₇ mod 23 = (x³+10x²+9x+22)(x³+14x²+13x+22)`:

- **`u₂₃` denominates in `23^t·631^t` exactly** (t≤4) — the 23-axis +1 valuation
  per epoch, carrying the fully-split companion 631 ≡ 1 mod 7; the ramified 7
  cancels entirely from the ratio
- `u₃` (ζ₈): denominators `3^t` — `729` at t=6
- `u₁₁` (ζ₅): denominators `11^t` — `161051` at t=5

## What this completes

```
PRIME-MINTS:      every prime denominates itself (representation)
CANONICAL-RATIO:  every prime carries a DRIFT (infinite-order
                  element denominating its powers) — the
                  anti-rollback axis exists at EVERY place
```

The register's memory is no longer bounded by `{∞,2}` or even `{∞,2,3,5}`:
**each prime offers its own valuation axis, at a conductor the corpus can now
compute.** The multi-adic architecture is total.

## Open, named

- **the drift-cost curve** — denominator growth per epoch is +1 valuation at
  every place measured; is the *coefficient* (rational height per epoch)
  uniform?
- **canonical tie-breaks** — `p ≡ 1 mod 12` has two quadratic homes;
  minimality chose, but a co-canonical pair (`u_p` in both) is a two-place
  drift worth measuring
- **the ownership map** — now well-posed: each prime's canonical conductor IS
  the register that owns its memory
- **non-abelian mints** — Kronecker–Weber bounds this template to abelian
  homes; prime drift in non-abelian extensions is a different door entirely

## Tier

**Verified**: the table (computed, exhaustive ≤200), the explicit ratios
(reduced denominators measured), completeness ≤97. **Declared**: the minimal-
conductor rule as the canon. **Reading**: "drift home," "memory axis per
place" — grounded, as in FOREIGN-MINT.

→ `THE-CANONICAL-RATIO.probe.js` (5/5)
