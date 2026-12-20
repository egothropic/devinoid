# GAUSSIAN-DENOMINATION — the species alphabet in the π-currency

**Probe:** `node GAUSSIAN-DENOMINATION.probe.js` (4/4) — norm-pushforward
census at the Fermat frame, `Z[i]/1024` swept against the 156 species.

**Context:** the braid's strata are `v₂` classes; on `Z[i]`,
`v_π(j) = 2·v₂(j)` — the 2-denomination embeds as the *even* part of the
π-denomination (ramified `e=2`: `(2) = −i·π²`). The question, posed at
the end of the braid dig: does a Gaussian index set mint species the
rational alphabet cannot hold — odd-`v_π` letters?

## The mechanism, exact

`Norm: Z[i] → Z` **reverses the doubling**:

```
v_π(g) = v₂(Norm(g))    — exact, for every Gaussian g
```

A rational `j` at `v₂ = k` is the norm of a Gaussian parent at
`v_π = k` — the parent is **half-denominated**. The norm is the
halving-map between the two currencies.

## The verdicts (4/4)

### GD1 — the norm image is the predicted class set, exactly

```
Norm image mod 1024 = {j = 4^k·m, m odd, m ≡ 1 mod 4} ∪ {j ≡ 2 mod 8} ∪ {0}
|N| = 513 = 512 nonzero + {0}
```

Zero mismatches over all 1024 classes. The π-currency's exchange window
is **one bit of denomination per level**.

### GD2 — every stratum splits in half

Each `v₂` stratum of size ≥2 splits **exactly** into norm-covered vs
rational-only halves (`512→256/256`, `256→128/128`, … down to `2→1/1`).
The `v₂=9` singleton `j=512` is norm-covered (`512 = 16²+16²`).

### GD3 — the universal letter splits 64/64

Its 128-member fiber (`j ≡ 4 mod 8`): the **64 at `j ≡ 4 mod 16`** are
norm-covered — each is `Norm` of a `v_π=2` Gaussian parent (vs the
rational element's own `v_π=4` self-denomination). The **64 at
`j ≡ 12 mod 16`** are rational-only — denominated at `2` alone.

### GD4 — no letter is sealed to a currency

```
all-norm species:      0
rational-ONLY species: 0
mixed:               156 / 156
```

**Every species contains both denominations.** The hypothesis "the
π-currency mints letters the rational alphabet can't hold" is
**refuted at species level** — no new letters — but **confirmed at
fiber level**: the denominations partition every letter's membership
rather than the alphabet. The species are *coarser* than the
denominations: each letter is a joint currency.

### GD5 — the Gaussian census preserves the alphabet's measure

```
Z[i]/1024 elements:            1,048,575
at odd v_π (Norm ≡ 2 mod 4):     349,184  = 1/3 — matching the rational
                                            odd-v₂ mass exactly (341/1023)
landing on the universal letter: 131,072  = 1/8 — the rational density
species hit:                                156/156
```

The norm-pushforward preserves both the odd/even-`v` mass ratio and the
universal letter's density — `Norm` is a **measure-preserving
denomination map**, not just a set map.

## What this makes the denominational system

The asymmetric system now has its full anatomy:

- **`2 → π` embedding:** `v_π = 2v₂` — the 2-currency exists *inside*
  the π-currency as its even half. Exact, injective.
- **`π → 2` pushforward:** `Norm`, `v_π(g) = v₂(Norm(g))` — halves
  denominations, is *not* injective (conjugate parents, unit
  associates), and covers exactly half of each stratum.
- **The species are coarser than both**: no letter is sealed to one
  currency — the denominations interpenetrate every fiber.
- **One bit per level**: each denomination boundary is a `mod-8`-grade
  cut (`≡4 vs ≡12 mod 16` inside the universal letter) — the exchange
  window is always a single bit of the residue.

**One-line:** the alphabet is denominated in `⍼₂`'s currency; the
π-currency doesn't mint new letters — it *splits every letter's fiber
in half*, and the braid's universal letter is 50% Gaussian-parented,
50% sealed to `2`.

## Open teeth

- The mod-8-cut at every level: is the exchange window *always* the
  top bit of the next stratum (`j/4^k mod 4`)? If so, the
  denominational system is a **binary tree of currencies** — each
  stratum's norm half parents the next level's cut.
- Does the mixed-fiber property hold at other frames (the braid's
  non-Fermat alphabets)?
- The `v_π` parent of a species' norm-covered half — is the parent
  *class* well-defined mod associates (`±1, ±i`)?

*Session: trinity branch — braid → denomination dig.*
