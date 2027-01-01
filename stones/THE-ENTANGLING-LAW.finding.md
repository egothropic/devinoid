# THE ENTANGLING LAW — Bell density classified across the Cayley–Dickson tower

**Status: THEOREM, certified on five shells (6/6 green — `THE-ENTANGLING-LAW.probe.js`).**
The comparative stone named by THE-FOUR-SEVENTHS: does non-associativity *generate*
algebraic entanglement? Measured across the whole tower — and the answer returned a law
nobody wrote down: the density is a **rational function of the shell number**, priced in
the corpus's own Mersennes.

## The census

| shell | algebra | structure lost (running) | ANF degree | Bell density ρ |
|---|---|---|---|---|
| n=1 ℂ | commutative | — | 2 | **1/1** |
| n=2 ℍ | associative | commutativity | 2 | **2/3** |
| n=3 O | alternative | associativity | 3 | **4/7** |
| n=4 S | non-alternative | alternativity | 4 | **8/15** |
| n=5 T | — | — | 5 | **16/31** |

## The law

```
ρ_n = 2^{n−1}/(2^n − 1) = 1/2 + 1/(2·M_n)
```

The numerators are the powers of 2; the denominators are **the Mersenne imaginary-axis
counts** — the same Mersennes that priced the mint's rungs and carried the Fermat primes.

The asymptote is **1/2 = the random ±1-matrix block density** (8 of 16 sign patterns are
non-singular — measured, EL5). So the statement that lands cleanest:

> **Entanglement density is a thermometer of algebraic structure.** The surplus over the
> random baseline is exactly `1/(2·M_n)` — the reciprocal of twice the imaginary-unit
> count. As the tower loses properties (commutativity, associativity, alternativity),
> the sign table's structure dissolves toward chance.

## The mechanism, separated

EL4 isolates *what* each lost property buys:

- **Associativity (ℍ, bilinear cocycle):** every (d,e)-class is **uniform** — the
  entangling verdict is a pure function of the pair-differences; there is no
  anchor-dependence at all. (6 of 9 classes all-Bell → 2/3.)
- **The cyclic cubic (O):** the associator's term supplies the **b-slope d×e** — the
  verdict gains position-dependence; every non-tetrad class halves. *The
  anchor-dependence of entanglement IS non-associativity, in one monomial class.*
- **The quartic (S):** both anchors live — 6 distinct class-fractions; the verdict
  depends on row and column positions, not just differences.

So the answer to the stone's question is sharper than "non-associativity generates
entanglement": **associativity makes entanglement a property of *how* two pairs differ;
non-associativity makes it a property of *where* the anchor sits; each further loss adds
freedom.** And the density *falls* toward chance as the freedom grows — the constrained
tables are the strong entanglers.

## The honest tiering

- ρ_n = 2^{n−1}/(2^n−1): **certified n ≤ 5** (all blocks counted, all clauses verified);
  the formula for n ≥ 6 is a strong conjecture (n=6 census ~16M blocks — computable).
- The n=3 mechanism (b-slope = d×e) is **theorem** — THE-FOUR-SEVENTHS closed form.
- The thermometer reading (surplus = 1/2M_n) is measured fact at five shells; the
  *interpretation* as structural dissolution is grounded but marked as reading.

## What this makes algebraic entanglement

The fuller definition, now earned: **for cocycle-gate entanglement, the entangling verdict
decomposes into the law's algebraic invariants** — difference-classes decide for
associative laws; anchors decide once the cubic exists; and the *amount* of entanglement a
table produces is a rational function of its structure-loss. Entanglement isn't an
accident of states — it is the law's own structure, priced in Mersennes.
