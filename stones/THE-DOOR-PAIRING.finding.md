# THE-DOOR-PAIRING

*verified — 5/5 green (`node THE-DOOR-PAIRING.probe.js`)*

The last anonymous map of the wreath gets its name: the lateral involution
σ is **right-multiplication by the module world's door**.

## Every element is a named pair

All 192 elements of `G` decompose as `(a|b)` = `L_a` on the algebra world
`{e₀..e₃}`, `R_b` on the module world `{e₄..e₇}`, with `a,b ∈ 2T` and
`a⁻¹b ∈ Q8`. The knit law in names: `(a,b)·(c,d) = (ac, db)` — left
products run forward on world 1, *right* products backward on world 2.

## σ = right-translation by n₀

Let `n₀ = (+I₄ | −I₄)` — the element `(1, −1)`: identity on the algebra
world, the **door `−1`** on the module world. Then:

- `n₀` has order 2 and is **central** in G (though not itself in N)
- The lateral pairing is exactly **`σ(Np) = N·p·n₀`** — right-translation
  of the coset, verified elementwise on all 22 child-cosets
- It swaps the two special classes: `0 ↔ 1` (parent ↔ sideways)
- Elementwise: the sibling of `(a,b)` is `(a,−b)` — the **antipodal
  sibling**, module coordinate negated; consistently, each coset's
  `a·b`-invariant orbit negates across the pairing (`{ab=−e₁} ↔ {ab=+e₁}`,
  half-orbits `A ↔ −A`, `B ↔ −B`)

So the quotient's non-tree structure is a single central involution of the
coset space: the 11 lateral pairs are the orbits of `⟨n₀⟩ ≅ Z₂` on the 22
child-cosets, and the same translation exchanges the parent and sideways
slots.

## The wreath, fully named

```
cluster      = Cay(G),   G = {(a|b) : a,b ∈ 2T, a⁻¹b ∈ Q8},  |G| = 192
ports        = N\G,      N = G∩h₂⁻¹Gh₂ = knit-Q8 (the nucleus)
Weyl walk    = left-mult on G's Cayley table
h₂ hop       = (n,p) ↦ φ(n) into cluster T_{Np};  φ = e₁ polar flip
class roles  = 0→parent, 1→sideways, 2..23→children (uniform)
lateral σ    = right-mult by n₀ = (1,−1), the module door  (Z₂, central)
```

## Open

- Assemble the Green-function/transfer system → exact algebraic λ_L.
- The coset `ab`-orbits: `{±1}→2 cosets, {−e1}→1, {+e1}→1, {±e2}→2,
  {±e3}→2`, half-orbits `±A, ±B → 4 each` — the orbit-counting may
  refine the port bookkeeping in the transfer matrix.
- Right-side (`R_{h₂}`) symmetric wreath → full braid blocks.
- Standing: shell-6 = 60480, THE-SOLID-ORBITS, j383.
