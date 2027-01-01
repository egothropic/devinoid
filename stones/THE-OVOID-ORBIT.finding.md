# THE-OVOID-ORBIT — 960 ovoids, one orbit, stabilizer A9 on an affine simplex

**Status: verified (5/5).** `node THE-OVOID-ORBIT.probe.js`

Named thread after THE-QUADRIC-POINTS: the 9-ovoid found there —
is it one G-orbit, and what fixes it?

## Measured

- **O1** — exactly **960 ovoids** exist in the quadric (of 435,688
  maximal pairwise-B=1 sets, only these reach the bound 9 = 2³+1).
- **O2** — **every ovoid is an affine simplex**: 9 vectors, rank 8,
  coordinate-sum 0 mod 2. Each is a 9-point affine frame of F₂⁸.
- **O3** — the substrate's mod-2 generators sweep **all 960 in a single
  orbit** → stabilizer `|Ω⁺₈(2)|/960 = 181440 = 9!/2 = |A9|`.
- **O4** — the A9 identification is *rigorous*: the 9 points span F₂⁸,
  so any element fixing them pointwise is the identity → the stabilizer
  injects into S9 with order 181440 → `stab ≅ A9`, the unique index-2
  subgroup.
- **O5** — uniform incidence: exactly **64 ovoids through each of the
  135 points** (`960·9 = 8640 = 135·64`).

## Why A9 and not S9 — the simplex mechanism

An ovoid is an affine simplex, so *any* permutation of its 9 points is
realizable by a unique linear map (the affine relation Σ=0 makes all
9! permutations consistent). The orthogonal group's parity filter is
exactly the alternating condition: the permutations that can be
realized *while preserving Q* are the even ones. The mod-2 image
`Ω⁺₈(2)` carries no odd permutations of the simplex — and under the
full group G (with its {±I} kernel acting trivially), the stabilizer
preimage has order 362880 = |S9|.

So the ovoid is the quadric's "9-object": an affine basis whose even
relabelings are exactly its internal symmetries — **the alternating
group on 9 letters living inside the Weyl group's mod-2 shadow**.

## The mod-2 world, updated ledger

```
singular points        135            (the shell's classes)
polar graph            SRG(135,70,37,35)
max TS solids          270 = 135+135  (parity-split families)
ovoids                 960 = one G-orbit
ovoid stabilizer       A9 (faithful on its simplex; preimage in G: |S9|)
incidence              64 ovoids/point
```

The tower of structures now reads: shell(2160) → quadric(135) →
solids(2×135) → ovoids(960) → **A9**. The substrate's binary shadow
contains the full finite-geometry stack.

Named continuations: **THE-DENSITY-QUESTION** (⟨L,R⟩ dense in SO(8)?),
**THE-SOLID-ORBITS** (are the two solid families two G-orbits or one? —
the parity split suggests they must be two, since G ⊂ Ω⁺ preserves
family), braid-side **j383**.
