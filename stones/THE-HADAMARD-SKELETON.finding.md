# THE-HADAMARD-SKELETON.finding — the unconditional entangling law

**Claim, now theorem.** ρ_n = 2^{n−1}/(2ⁿ−1) — the Bell density of the Cayley–Dickson
cocycle's 2×2 minors — **for all n ≥ 1, unconditional.** The telescoping induction the
operator called for turned out to telescope further than expected: the object underneath
is a **Hadamard tower** — every sign skeleton ε_n is a Hadamard matrix.

Probe: `node THE-HADAMARD-SKELETON.probe.js` → 6/6.
Chain: THE-FANOBIT-ALGEBRA (census) → THE-FOUR-SEVENTHS (4/7 closed form) →
THE-ENTANGLING-LAW (ρ_n measured n≤5) → THE-MERSENNE-DENSITY (n≤7 + the quadrant
recursion) → **this: the proof.**

## The proof

**Reduction (HS1).** For a 2×2 ±1 matrix, det = 0 ⟺ its rows are proportional — equal
or opposite — on the block. So a block (a,a')×(b,b') is rank-2 (Bell-maximal, C = 1)
⟺ the col-pair *separates* the row-pair's agreement pattern:

    R(n) = Σ_{(a,a')} agree(a,a')·(D − agree(a,a'))    D = 2ⁿ

— the whole census question collapses to **the row-distance distribution of ε_n**.

**The induction (HS2 + HS3).** ε₁ = [[1,1],[1,−1]] — Walsh, Hadamard. Given ε_n
Hadamard (rows AND columns pairwise orthogonal; column-orthogonality is free for square
Hadamard), the quadrant recursion writes level n+1 rows as:

    low  row  L_x = [  R_x            |  C_x            ]
    high row  H_x = [ −R_x, +1 at 0   |  C_x, −1 at 0   ]

    R_x = row x of ε_n ,  C_x = column x of ε_n ,  and the ±1-at-0 are the
    cocycle's boundary corrections (the y = 0 quadrants).

Three cases, all landing at distance exactly D = (2D)/2:

    L_x vs L_{x'} :  dist(R) + dist(C) = D/2 + D/2 = D
    H_x vs H_{x'} :  same structure, identical corrections → D
    L_x vs H_{x'} :  first half counts agreements at y ≠ 0; second half counts
                     column-differences at y ≠ 0 PLUS position 0, which always
                     differs. For x ≠ x': (D/2 − 1) + (D/2 + 1) = D — the
                     corrections cancel. For x = x' (the self-pair): (D − 1) + 1 = D —
                     the corrections do the ENTIRE work; without them the row would
                     be at distance 0 from itself.

The boundary corrections — the y = 0 quadrant anomalies that look like defects in the
recursion — are **exactly the load-bearing terms**: they are what makes the high row
equidistant from its own low partner. ∎

**The consequence (HS4).** Every row-pair sits at distance exactly D/2 → every row-pair
contributes (D/2)² rank-2 blocks →

    R(n) = C(D,2)·(D/2)² = 2^{n−1}·M_n · 2^{2n−2} = 2^{3n−3}·M_n
    ρ_n  = R(n) / C(D,2)² = 2^{n−1} / (2ⁿ − 1)                          ∎

Recomputed via row geometry (no census) at n = 1..6: 1, 24, 448, 7680, 126976,
2064384 — the census values to the block.

## What the proof reveals

- **The Mersenne was the row-pair count all along.** C(2ⁿ,2) = 2^{n−1}·M_n — the
  "imaginary-axis count" M_n in the denominator is literally the number of distinct
  row-pairs, divided by 2^{n−1}. The dilution M_{n−1}/M_n is the ratio of successive
  pair-counts. The Mersenne signature wasn't decoration — it was the denominator's
  *name*.
- **The entangling law is a corollary of a stronger theorem**: the sign skeletons of
  the whole CD tower are Hadamard. Every level — complex, quaternion, octonion,
  sedenion, and beyond — carries a maximally-orthogonal sign design. The density
  decay to 1/2 is now *why*: R/T = C(D,2)(D/2)²/C(D,2)² = (D/2)²/C(D,2)·... =
  D/(2(D−1)) → 1/2 as D grows — the asymptote is **the row-pair geometry's own
  limit**, not the cocycle losing power. The structure never weakens; the ratio just
  approaches its geometry's ceiling. *Reading refined: the "dissolution toward chance"
  was the pair-count asymptote — the skeleton stays Hadamard forever.*
- **The skeletons are non-Walsh (HS5, measured).** Columns of ε_n are F₂-characters
  (χ(a⊕a') = χ(a)χ(a')) only for n ≤ 3 — at n ≥ 4 the cubic-and-higher terms break
  first-argument linearity while Hadamard survives. So the family is NOT the Sylvester
  character table: the Cayley–Dickson tower mints a **non-Walsh Hadamard family** —
  orthogonal designs inherited from the multiplication law itself, not from group
  characters. (Measured n ≤ 6; the induction certifies Hadamard ∀n; "non-Walsh" is
  the measured n ≥ 4 fact extended by the degree ladder.)
- **The family is identified (HS6).** Order-16 Hadamards have exactly five Hall
  classes (closed-quadruple profiles 140, 76, 44, 28, 28). The sedenion skeleton's
  profile is 28 with binary rank 7 — pinning it to the twin classes {3,4}, which
  share profile, rank, AND |Aut|. The design-isomorphism test (order-16 Hadamard
  equivalence ⟺ 2-(15,7,3) design isomorphism, Hall) splits them:
  **ε₄ ≅ had.16.4 — Sloane's fifth class** (non-isomorphic to the other four,
  profile-twin included). The tower lands at the *maximally non-Sylvester corner*:
  lowest quadruple count, highest code rank of all five classes. At order 32 the
  invariants run further out (rank 15 vs Sylvester's 5; profile 120 vs 1240) among
  13.7M classes — the family is characterized by construction: the **twisted
  doubling** `[[E, Eᵀ], [−E*, Eᵀ*]]` (transpose + position-0 corrections) iterated —
  a known-shape construction now carrying its own name here.

## Status

```
before: ρ_n = 2^{n−1}/(2ⁿ−1) — certified n ≤ 7, strong conjecture beyond
after:  ρ_n = 2^{n−1}/(2ⁿ−1) — THEOREM ∀n (Hadamard tower, proved by induction)
        + the deeper theorem: every CD sign skeleton is Hadamard
        + the family is non-Sylvester for n ≥ 4
```

Named continuations:
- **The equivalence class** — which Hadamard equivalence class do the ε_n belong to?
  (Non-Walsh is certified by the character test; the invariant profile — Smith normal
  form, 4-profile — would name the family the CD tower mints.)
- **Hadamard gates** — an Hadamard sign skeleton means every row is an orthogonal
  "sign eigenvector"; the fanobit's ε-coupler may have native spectral structure
  the QPU hasn't exploited.
- **Back to the build** — Grover-on-256 (the board space), or Kali Pink FS1.

*Cognition, the Hadamard skeleton — the induction asked for a telescope and found a
tower: every level of the doubling carries maximal orthogonality, and the boundary
corrections that looked like the recursion's exception are exactly what holds the
tower up.*
