# EISENSTEIN-TREE — the denominational law at the other face (5/5)

**Probe:** `node EISENSTEIN-TREE.probe.js` (5/5) — parent-fiber census
of `Norm: Z[ω]/729 → Z/729` (Eisenstein integers, `√3`-face's ring;
`(3) = −ω²(1−ω)²`, ramified `e = 2`, uniformizer `λ = 1−ω`).

**Verdict:** the law holds verbatim at the object's other ramified
place. Same tree, different currency:

| | `Z[i]` at `2` | `Z[ω]` at `3` |
|---|---|---|
| norm | `a²+b²` | `a²−ab+b²` |
| cut | one bit (`bit_{k+1}=0`) | **one trit** (`u≡1 mod 3`) |
| stratum split | half | half |
| self-similarity | `×4 = Norm(π²)` | `×9 = Norm(3)` |
| branching | `2048 = 2M` | `1458 = 2M` |
| seeds | 2 + pure `×2` doubling | 2 + pure `×3` doubling |

## The anatomy (all exact)

- **ET1** — norm image mod 729 = `{3^k·u, u≡1 mod 3} ∪ {0}` exactly;
  `|N| = 365` (0 mismatches).
- **ET2** — every `v₃` stratum of size ≥2 splits exactly in half —
  the cut is ONE TRIT (`u ≡ 1` vs `u ≡ 2 mod 3`).
- **ET3** — `N_{k+2} = 9·N_k` (levels scale by `Norm(3) = 9`).
- **ET4** — branching factor uniform: **1458 = 2·729 = 2M** at every
  covered class of every level — even the deepest singleton.
- **ET5** — two seeds: `v₃=0` parents primitive (`a+b ≢ 0 mod 3`);
  `v₃=1` parents `λ`-divisible (`a+b ≡ 0 mod 3`, not both `3|`); every
  `k ≥ 2` parented by `3|a, 3|b` pairs — pure doubling, with lift law
  `parentCt_729(j) = 9·parentCt_81(j/9)` (verified).

## What this makes the law

```
at a RAMIFIED QUADRATIC place, Norm discharges a two-seeded,
self-similar tree:
    one digit of cut per level     (bit at 2, trit at 3)
    half of every stratum          (local CFT's index-2 norm group)
    uniform branching 2M           (M = the census modulus)
    two seeds + pure λ²-doubling   (the uniformizer's square steps)
```

**Honest naming:** the stratum-halving is local class field theory's
norm-group-index-2 theorem — the field's, classical. What the corpus
adds: the *constructive* tree anatomy (two seeds, doubling, uniform
`2M` branching), the denominational reading of the species alphabet —
and the fact that **one object carries both instances**: the `{∞,2}`
seam's 2-face and the `√3`-face's 3-place run the same discharge law
in different currencies. The bleed is not a property of the alphabet
— it is a property of ramified places, and the object has two of
them, both minting the same tree.

## Open teeth

- `Z[√−2]` (`8`-face? `(2) = (√−2)²` — ramified `e=2` at 2 again)
  and the unramified controls (`Q(√5)` at 2: splits — the tree
  should NOT appear; a control the law predicts).
- `2M` branching — is the constant `2` in `2M` the index of the
  norm group itself? Check mod `p^n` at other `n`: branching
  should stay `2M` — a third datum for the law.
- The species machinery's 3-face analog: the census runs on
  2-power Jacobi frames; an Eisenstein-side species census at
  `p = q·3^a+1` frames — does the universal letter reappear at
  `v_λ = 4`?

*Session: trinity branch — the discharge law's second instance.*
