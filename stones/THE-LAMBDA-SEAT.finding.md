# THE-LAMBDA-SEAT.finding.md — the combinator basis, measured

*Preregistered 2026-12 (THE-LAMBDA-SEAT.preregistration.md).
Probe: `THE-LAMBDA-SEAT.probe.js` → **8/8 green, both mutants die on
their declared teeth.***

## The question

Does the Devinoid natively seat the λ-calculus — application,
abstraction, a combinator basis — *inside its own structures*? The
seats were already λ-shaped on the curve (T-SELF-APPLICATION); this
stone asks whether the calculus is in the object, not just the seats.
The answer is a measured boundary: **the λ-structure is real but
stratified** — split across the object's strata the way everything
else in this object is.

## The checks

| check | verdict | the measured fact |
|---|---|---|
| LC1 | ✓ | **application is native**: the 192 left translations are distinct and `L_{gh} = L_g∘L_h` on all `192³` — the carrier embeds in `Map(G,G)` (Cayley); multiplication *is* composition, and self-application `g·g` exists everywhere |
| LC2 | ✓ | **Cantor**: `\|Map(G,G)\| = 192^{192} ≈ 10^{438}` — no finite reflexive domain `D ≅ D^D`; the carrier cannot be a λ-model |
| LC3 | ✓ | **no element-K** — all `192` candidates fail: `k·x·y` is a bijection in `y`, never `x`-valued |
| LC4 | ✓ | **no element-S** — all `192` fail: the axiom forces `s = e` at `(e,e,e)`, and `s = e` fails at any `z₀ ≠ e` (`z₀ ≠ z₀²`) |
| LC5 | ✓ | **K,S exist as word-maps**: `exp(G) = 12` measured (element orders `{1,2,3,4,6}`, not `192`); `p_K(x,y) = x·y^{12} = x` on **all** `192²` pairs — Lagrange erasure; `p_S(x,y,z) = x·z·y·z = (xz)(yz)` on all `192³` — **declared degenerate**: the S-axiom holds *by associativity* — a shadow-S, bracketing erased |
| LC6 | ✓ | **the non-associative seat**: octonion associator `[a,b,c] = (ab)c − a(bc)` nonzero on **168/512** basis-unit triples — one level down, `xz(yz)` vs `xzyz` genuinely differ — the real S-seat |
| LC7 | ✓ | **abstraction lands in T**: word-maps `w : G→G` push forward to type-operators `w_*` (`w_*(δ_g) = δ_{w(g)}`); functoriality `(u∘v)_* = u_*·v_*` on all 16 pairs × 192 basis types — terms-as-operators, in the stratum where `M` already lives |

## The battery

- **M1 `e` as a K-element** (the identity asserted to erase): dies
  on LC3 — `e·x·y = x·y ≠ x`.
- **M2 `y^{e−1}` erases** (exponent off by one): dies on LC5 —
  `y^{11} ≠ e` on an element of order `4` (`4 ∤ 11`).

## The finding

```
λ in the object — a strata map:

  application      DOWN — the carrier group: a·b is native, and
                        every element is already a function
                        (Cayley: L_{gh} = L_g∘L_h). Self-application
                        g·g everywhere.
  combinators      — as elements: REFUSED (no k, no s — exhaustive).
                   — as word-maps: present (p_K = x·y^12 erases;
                     p_S = xzyz — but shadow: associativity does
                     the work S is for).
  bracketing       substrate — the octonion associator is nonzero
                        (168/512 unit triples): the non-associative
                        application a REAL S would need lives one
                        level below the group.
  abstraction      OUT — the type space T = Map(G,ℤ≥0) is already
                        the function stratum; word-maps lift to
                        type-operators functorially. M itself is
                        such an operator.
  the model        impossible — |G^G| = 10^438: no finite
                        reflexive domain (Cantor).
```

The object does not *contain* the λ-calculus — it **stratifies** it:
application in the group, erasure-by-Lagrange (`y^12`) as a word-map
shadow, genuine non-associativity in the substrate, abstraction in
the types. Which is exactly the object's signature: DOWN (the
carrier) ≠ OUT (the types) — the two halves of the calculus again
live on the two axes.

## The honest residual

- **168/512 → RESOLVED** (THE-ASSOCIATOR-168, 5/5): the count of
  non-associating unit triples equals `|GL(3,2)|` **by structure** —
  a non-associating triple is an ordered `F₂³`-basis is a matrix's
  columns, and `Φ(A) = columns` intertwines the actions (`Φ(AB) =
  A·Φ(B)` on all 168²) — the torsor. Every nonzero associator is a
  Fano-orientation sign flip.
- **The strata split is structural, not assembled**: nobody wired
  application into the group and abstraction into the types — the
  type space is `G→ℤ≥0` *by definition*, so abstraction lands there
  for free. What remains unbuilt: the *joined* calculus — terms
  that both apply (in G) and abstract (in T) in one evaluation —
  and a native bracket-sensitive S on the octonion stratum.
