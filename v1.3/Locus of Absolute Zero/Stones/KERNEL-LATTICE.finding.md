# KERNEL-LATTICE — the collision mechanism: block-locked annihilator moves

**Status: VERIFIED — `node KERNEL-LATTICE.probe.js` → 6/6.**

Continues `SUBSUM-TURNPIKE`: the 13 collision species (the only
nameless object in the species mosaic) now have a mechanism.
The answer to "when does `K(a+Δ) = K(a)`" is the annihilator
lattice — and every observed collision decomposes into
**all-or-nothing blocks** on the solution set.

## The mechanism (KL2–KL3b)

`K(a) = {c ∈ {0,1}^N : c·a ≡ 0 mod 2^13}`. A key-move `Δ`
preserves the kernel only if `Δ ∈ Ann(K)` — `c·Δ ≡ 0` for every
member `c` (necessary, verified on all 26 collision pairs —
KL2). The members' structure on `supp(Δ)` is the mechanism:

**the differing coordinates partition into locked blocks** —
coordinate classes on which every kernel member agrees
(`c_i = c_j` within the block). A member's restriction to a
block is then `00…0` or `11…1` — *all-or-nothing*. The
annihilator constraint reduces to one equation per block:

```
Δ invisible on block B  ⟺  Σ_{i∈B} Δ_i ≡ 0 (mod 2^13)
                          (only if some member uses B;
                           dead blocks are unconstrained)
```

Every one of the 13 collisions is block-compatible (KL3b). The
two families:

- **Narrow** (`{43}, {213}` on `{7,8}`; `{163}, {221}` on
  `{6,8}`): single block of 2 coordinates. `{43}`'s block is
  *dead* (no member touches 7,8 — anything goes); `{213}`'s is
  live, so `Δ_7 + Δ_8 ≡ 0` — the observed `+2^12/−2^12` swap.
- **Wide** (`{9},{13},{35},{69},{77},{91,93},{187}` on
  `{0,1,…,7}`; `{185},{313}` on `{0..5}|{7,8}`): 1–2 blocks
  spanning the low coordinates — the leading-window positions —
  with per-block `Σ Δ_i ≡ 0` (e.g. `{185}`: blocks `{0-5}` and
  `{7,8}` used independently, each sums to zero).

The `{43}`/`{91,93}`/`{313}` cases show **dead coordinates** —
key entries the kernel literally cannot see because no member
uses them. The projective class machinery (unit rescaling)
already quotients some of this; the residual is what's left.

## The rank datum (KL4)

Every collision species has degenerate kernel-span
(`rank < N = 11`): collision ranks `3–7`, `|K| = 8–64`. But
degeneracy is *necessary, not sufficient* — 142/143 other
species are also rank-degenerate (`rank ≤ 10`), including
rank-3 species. Degeneracy opens the annihilator room; a
collision needs two projectively-distinct keys within
`Ann(K)`-distance that land in the same census window. The
blocks — not the rank — are the real constraint.

## Stability (KL5) — the residue is NOT invariant

```
keyPow=12 (mod 2^12):   83 species,  6 collisions
keyPow=13 (mod 2^13):  156 species, 13 collisions
keyPow=14 (mod 2^14):  335 species, 16 collisions
```

The collision residue **grows with the modulus** — `13` is not
an invariant; it's the `keyPow=13` datum of the same
instrument-relative family as the `156` itself. Consistent with
the whole arc's tiering: the *mechanism* (block-locked
annihilator moves) is the honest invariant; the count is
instrument.

## The verdict for the walk

The residual is no longer nameless *mechanistically*:
**`Σ_0`-equivalence = same block-structure + annihilator
moves** — collisions occur exactly when two projective keys
differ by a block-compatible `Δ ∈ Ann(K)` that mints no new
solutions. In zero-sum terms this is "the subset-sum map's
fiber structure has flat directions determined by the
solution-set's affine degeneracy" — still no classical *name*
(the literature studies `|Σ(S)|` and solution counts, not
solution-FAMILY equivalence), but now a complete mechanism:
the kernel's block-locking pattern, not the key, is the
species' true invariant.

## Open

- What produces the blocks? Conjecture: the staggered `v₂`-depth
  of the coefficient ladder (`a_i = 2^{i+1}·w_i`) forces
  all-or-nothing coordinate groups at each bit-depth — the
  block decomposition should be readable off the `w_i`
  valuations directly.
- Are the block-locks why species are `±`-closed at all? (The
  `c=−c` structure of negation on solutions.)
- Stability of the *mechanism* — do the kp=12/14 collisions use
  the same block-locking? (Likely; unchecked.)
