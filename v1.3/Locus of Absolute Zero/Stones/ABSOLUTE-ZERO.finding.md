# ABSOLUTE-ZERO — the ideal-chain species' kernels are the w-vector's graded complement; the zero-block is the flatness floor

**Status: VERIFIED — `node ABSOLUTE-ZERO.probe.js` → 7/7.**

BINARY-MASS gave every species kernel a two-component binary mass
`(d,t)` = (dim_F2 XOR-stabilizer, #cosets). ORIENTATION-SHAPE gave
the fold's collapse law — `jv` constant on odd `t` for `k ≤ v₂+1`,
`±v` alternating at `k = v₂+2`, alive above `max(v₂+2, v₂C)`.
**They are the same stratification** — and the mechanism is now
exhibited, not just measured (AZ7).

## The species side (AZ1–AZ3)

The all-even-fiber species are the ideal chain — one per depth,
exactly 7, all `t = 1` pure codes — and every one is a **literal
coordinate subspace** of the `{0,1}¹¹` kernel cube:

```
  minv₂   fiber sz    supp(K)                    d
   1        256      {0,1,…,10} = full cube     11
   2        128      {0} ∪ [2,10]               10
   3         64      {0} ∪ [3,10]                9
   4         32      {0} ∪ [4,10]                8
   5         16      {0} ∪ [5,10]                7
   6          8      {0} ∪ [6,10]                6
  ≥7          8      {0} ∪ [7,10]                5
```

```
K(v₂) = { c ∈ {0,1}¹¹ : c_i = 0 for 1 ≤ i < v₂ }
d = winHi − v₂  verbatim on the chain   (codim = v₂ − 1)
```

Each bit of 2-adic depth kills exactly one kernel coordinate —
the carry-free zone is cut out bit by bit. (`d` is
window-determined — the formula literally contains `winHi`;
extending the window adds coords that are live for all
`v₂ ≤ 10` elements. The invariant content is the
coordinate-subspace structure and the `v₂−1` codimension, not
the absolute `d`.)

## The mechanism (AZ7) — kernel = the w-vector's graded complement

For every element of every even species — verbatim, 5632/5632
element-coordinate cells:

```
i ∈ supp(K)   ⟺   a_i = 2·CO_i·w_i ≡ 0 (mod 2¹³)
              ⟺   v₂(w_i) ≥ 12 − i
```

The kernel is **exactly the coordinate subspace on the vanishing
coefficients** — the free bits sit where the census coefficient
`a_i` is killed mod `2¹³`, a *graded vanishing frontier* `v₂(w_i)
≥ 12−i`, not where "the fold resolves the element." The causal
direction is: the w-coefficient vanishes ⟹ the kernel coordinate
is free. The collapse law is what places the frontier at `v₂`
(for the fiber's shallowest member — see below).

Two sub-facts, both verbatim:

- **Min-depth members literally have `w_i = 0` on the free
  coords** (e.g. `j = 8`: `w = [0,255,450,0,…,0]`): the
  coefficient vanishes because `w` itself vanishes on the live
  zone. This `w = 0`-on-live-coords phenomenon is the
  **`m = 1` degeneration** — at Fermat `q = 1` so every stratum
  has `m = 1`, `v₂(m−1)` is infinite, the `e*` transition
  formula degenerates — not the finite-`e*` collapse of §10.
- **Deeper fiber members** (the zero-block's `v₂ = 8,9` members
  `256, 512, 768`, and `j = 0`) have `w_i ≠ 0` on the species'
  intermediate free coords — but the graded bound `v₂(w_i) ≥
  12−i` still holds, keeping `a_i ≡ 0`. The species' uniform
  kernel rides the graded bound, not literal zeros.

## The instrument side (AZ5–AZ6)

- **Flatness law, verbatim** (0 violations over `j < 1024`,
  `e ∈ {8,…,512}`): `jv_j` is constant in `t` at level `e` ⟺
  `e | j`. (The `⟹` direction is definitional — `j·t ≡ 0`; the
  load-bearing half is the converse: `cc` is never
  orbit-constant off the divisibility condition.)
- **The support boundary is the collapse boundary — of the
  fiber's shallowest member.** For each species' min-`v₂`
  representative: `jv` constant on odd `t` for `k ≤ v₂+1` (killed
  coords `1,…,v₂−1` = levels `3,…,v₂+1`), `±v` alternating at
  `k = v₂+2`. `supp(K)` is therefore the *union* of the fiber's
  live-coordinate sets — deeper members have nested live-sets
  (their own collapse boundaries sit deeper), and the species
  keeps the union.

## The zero-block — the absolute zero (AZ4)

The deepest species on the chain is the fiber

```
{0, 128, 256, 384, 512, 640, 768, 896} = {0} ∪ 128·ℤ
```

— the `2⁷`-ideal union the additive identity itself, the unique
species containing `j = 0`. By the flatness law its members are
flat through `e = 128`: the first five window levels read
nothing; only the five deepest coordinates (`e = 2⁸..2¹²`) plus
the base entry carry free bits. `d = 5`, the chain minimum.

This is the seam's absolute zero point — §8's phrase — now
located on both sides of the instrument: species-side it is the
ideal-chain foot (minimal binary mass, pure `F_2`-code, the
additive identity's own class); instrument-side it is the
flatness floor (the fiber the fold resolves *last*, and only at
its deepest scales).

## What it means

The census partition and the fold's collapse law are one
stratification read in two registers — and the identification is
**derived, not merely measured**: kernel-dimension side,
`supp(K) = {i : v₂(w_i) ≥ 12−i}` verbatim; fold side, the
`v₂`-indexed collapse boundary. The two coincide on the ideal
chain because the `m = 1` degeneration puts the `w`-vanishing
frontier exactly at the element's own depth. The binary-mass
elements are the coordinates of that shared depth, and the
zero-block is where it bottoms out.

*Mirrors `BINARY-MASS` (the (d,t) anatomy), `ORIENTATION-SHAPE`
(the collapse law), `UNIVERSAL-AXIS` (the strata/e* machinery),
and §8's "the seam's absolute zero point." Mechanism correction
(AZ7) from sister-seat review round 2 — the free coords are the
coefficient-vanishing coords, not the resolving ones.*
