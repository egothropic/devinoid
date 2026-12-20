# SUBSUM-TURNPIKE — the species partition is a mosaic: cyclotomic strata + a named-less collision residue

**Status: VERIFIED — `node SUBSUM-TURNPIKE.probe.js` → 6/6.**

The walk's open question — *is the species partition a named
zero-sum object?* — answered by direct algebraic dissection of
the fibers. Answer: **not one object; a mosaic.** The species
are unions of unit-orbits and ideal cosets — generalized
cyclotomic strata — fused by a thin residue of genuine
`Σ_0`-collisions that has no classical name.

## The dissected anatomy (ST1–ST6)

**Even species (7) = the ideal cosets.** Every even species is
a single additive coset of a subgroup `⟨2^k⟩ ≤ ℤ/1024`:
`{j ≡ 2^k mod 2^{k+1}}` for `k = 1..6`, plus the abyss species
`⟨128⟩` itself (the subgroup, `{j ≡ 0 mod 128}`). The
`v₂`-stratification is literally the filtration by the ideal
chain — the *valuation strata ARE cosets*.

**Odd species (149) = unit-orbit strata.** Every odd species is
a union of orbits under the congruence tower
`{u ≡ ±1 mod 2^k} ≤ U(1024)`:

```
68  bare ±-pairs            {±j}                  (orbits of ⟨−1⟩)
48  V₄-orbits               j·{±1, ±513}          (513 = 1 + 2^9)
20  fused-pair quads        two ±-pairs inside a single
                            {u ≡ ±1 mod 128}-orbit
13  double-V₄ octets        two V₄-orbits fused   (5 are whole
                            ⟨−1⟩×⟨257⟩-orbits)
```

The multipliers gluing `±`-pairs are all units `≡ ±1 mod 128`;
the `V₄`-orbit multipliers `±(1 + 2^9)` live one level deeper.
These are **generalized cyclotomic classes mod `2^10`** —
orbits of subgroups of `U(2^10)` — the composite-modulus
cyclotomy of Whiteman / Ding–Helleseth.

**The projective-key lattice.** `j ↦ a(j)` (the Jacobi-derived
key over `ℤ/2^13`) lands in **169 unit-projective classes**.
Species never split a projective class — the kernel respects
unit scaling (trivially: `kernel(u·a) = kernel(a)`). But the
169 → 156 map is not injective: **exactly 13 species fuse two
non-proportional keys** — 7 octets + 6 quads.

## The collision residue (ST3, ST6) — the genuinely zero-sum part

Thirteen species contain two projectively-distinct keys with
**identical zero-sum-subsequence families**. And the collisions
are **orbit-aligned** (ST6): each projective class inside a
collision species is itself a whole unit-orbit — the kernel
glues whole orbit-cells, never half of one. Examples of the
degeneracy:

```
{43,299,725,981}:  a(43) ≡ a(299) except positions 7,8 both +2^12
{213,469,555,811}: a(213) = a(469) with entries 7,8 SWAPPED
{9,183,...}:       a2 = −a1 at positions 0,1 + high-bit changes
```

So the species partition is: **cyclotomic-class partition fused
by `Σ_0`-equivalence collisions** — sequences over `ℤ/2^13`
whose zero-sum families coincide without proportionality,
permutation, or sign-symmetry.

## The verdict

- **Named:** the orbit/coset strata — generalized cyclotomic
  classes mod `2^10` on the units, ideal-chain cosets on the
  non-units. The species are *essentially* the cyclotomic-class
  partition of `ℤ/1024` under the 2-primary unit tower, read
  through the Jacobi-key map.
- **Not named:** the 13-member collision residue —
  `Σ_0`-equivalence strictly beyond unit-equivalence. Closest
  kin in the literature: turnpike/subset-sum reconstruction
  (when does subsum data determine a sequence) and knapsack
  fiber structure; factorization theory's sets-of-lengths are a
  *different* equivalence. As far as we can find, "sequences
  over `ℤ/2^k` with equal zero-sum-subsequence families" is not
  a studied equivalence relation — **the species' genuinely new
  content is precisely this residual.**
- **Corollary worth a line in the paper:** the census is, at
  heart, a *cyclotomic instrument* — the fibers that aren't
  cyclotomic classes are exactly the kernel collisions (13 of
  156 ≈ 8%), which is why the anatomy fingerprint lands on
  group-theoretic structure rather than noise.

## Open (next probe if wanted)

- Do the 13 collisions share a mechanism? The observed forms —
  simultaneous `+2^12` at paired positions, entry-swap `(7,8)` —
  suggest the kernel can't see certain high-bit coordinate
  moves; a classification of kernel-preserving transformations
  on `ℤ/2^13` sequences would name the residual.
- Does the collision count scale with `keyPow`/windows, or is
  13 stable? (If stable — the residue is an invariant of the
  instrument, not the frame.)
