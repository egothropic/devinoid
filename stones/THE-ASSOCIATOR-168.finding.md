# THE-ASSOCIATOR-168.finding.md — the 168 is GL(3,2), by structure

*Preregistered 2026-12 (THE-ASSOCIATOR-168.preregistration.md).
Probe: `THE-ASSOCIATOR-168.probe.js` → **5/5 green, both mutants die
on their declared teeth.*** Closes the honest residual left in
THE-LAMBDA-SEAT: the `168/512` non-associating unit-triple count is
**not** a numerical coincidence — it is `|GL(3,2)|` by structure.

## The checks

| check | verdict | the measured fact |
|---|---|---|
| A1 | ✓ | **the exact iff** — all `8³ = 512` triples: `[e_i,e_j,e_k] ≠ 0` ⟺ `i,j,k ∈ {1..7}` pairwise distinct AND `i⊕j⊕k ≠ 0` (non-collinear). Triples with `e_0` or a repeated index all associate |
| A2 | ✓ | **the count is termwise** `#nonassoc = 168 = 7·6·4`: for each of the 42 distinct pairs `(i,j)`, exactly `4` valid `k` — the forbidden set `{i,j,i⊕j}` is the nonzero part of the 2-flat `{0,i,j,i⊕j}`, verified `⊕`-closed on all pairs |
| A3 | ✓ | **anti-associativity** — every nonzero associator is a pure sign flip: `(e_i e_j)e_k = −e_i(e_j e_k)` on all 168 — bracketing content is a *sign*, not a magnitude |
| A4 | ✓ | **the torsor** — `GL(3,2)` enumerated (168 binary matrices); `Φ(A)` = the columns of `A` is a bijection onto the non-associating triples; `Φ(AB) = A·Φ(B)` on **all 168²** — the GL action on triples IS the regular action on itself |
| A5 | ✓ | **the sign reads the plane** — with `e_i·e_j = σ_{ij}e_{i⊕j}` (the Fano orientation): `σ_{ij}·σ_{i⊕j,k} = −σ_{jk}·σ_{i,j⊕k}` on all 168 — the sign is the ratio of the two bracketing-paths' orientations |

## The battery

- **M1 the collinear claim** (`(1,2,3)` — a Fano line): dies on A1 —
  `i⊕j⊕k = 0` ⟹ associator `= 0`.
- **M2 the second orbit** (a triple asserted to need two matrices):
  dies on A4 — `Φ` bijective, every triple hit by exactly one.

## The finding

```
the 168 census, resolved:

non-associating triple (i,j,k)   i ∈ {1..7}          7 choices
                                 j ≠ i               6 choices
                                 k ∉ {i, j, i⊕j}     4 choices
                                 — the forbidden set is the nonzero
                                   part of the 2-flat {0,i,j,i⊕j}
                                 = ordered basis of F₂³           7·6·4 = 168
                                 = columns of A ∈ GL(3,2)

Φ : A ↦ (col₁, col₂, col₃)      bijection, and Φ(AB) = A·Φ(B)
                                 — the matroid's symmetry group acts
                                   regularly on the substrate's
                                   genuine-bracketing seats
```

So the statement is stronger than a count-match: **a `GL(3,2)`
element IS a non-associating unit triple** (its three columns are an
ordered basis — i.e., three directions that escape every
quaternionic subalgebra — i.e., a triple that bracketing can
distinguish), and the identification is equivariant — a torsor.
Where §12 met `GL(3,2)` as the matroid's automorphism group (the OUT
axis), here it is again *inside the substrate's multiplication
table*, as exactly the seats where non-associativity lives.

And the bracketing content on those seats is pure sign: octonion
units **anti-associate** when they don't associate — `(ab)c =
−a(bc)` — and the sign is the Fano plane's own orientation ratio
between the two paths `(ij)k` and `i(jk)`. The "real S-seat" the
LAMBDA-SEAT finding predicted exists and is measured: the substrate's
non-associative application distinguishes `xz(yz)` from `xzyz` —
and on the 168 seats the distinction is a sign the Fano structure
supplies.

## The honest residual

- The torsor is bare-set + action: `Φ` does not (yet) carry the
  associator's *sign* data to any structure on `GL(3,2)` — the
  orientation ratio is measured (A5) but its role on the group side
  (a cocycle? a section of a double cover?) is unclassified.
- Whether the 168 seats can carry an actual bracket-respecting
  combinator evaluation (a "signed S": `S(x,y,z)` returning a signed
  element) remains unbuilt — the seats are now *identified*; the
  calculus on them is not.
