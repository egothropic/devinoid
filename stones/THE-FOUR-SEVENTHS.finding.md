# THE FOUR-SEVENTHS — the Bell-density law, proven in closed form

**Status: THEOREM, certified (6/6 green — `THE-FOUR-SEVENTHS.probe.js`).**
The continuation named by THE-FANOBIT-ALGEBRA FA2: the ε-block census measured
**1792/3136 = 4/7** of ordered 2×2 blocks Bell-maximal. This stone proves it — and the
proof produced the cocycle's explicit closed form as a by-product.

## The closed form of the cocycle

```
ε(a,b) = (−1)^{α(a,b)},   α(a,b) = aᵀKb + Σ_{i∈ℤ₃} a_{i+2}·b_i·b_{i+1}
```

K = the lower-triangular all-ones matrix (the bilinear part — a triangular "below-diagonal"
inner product); the cubic is **cyclic**: a₂b₀b₁ + a₀b₁b₂ + a₁b₂b₀. Certified on all 64
pairs. The cubic is the associator's seed — the part of ε that makes octonions not-quaternions.

## The theorem

For the 2×2 block at rows {a,a'}, columns {b,b'}, write the pair-differences d = a⊕a',
e = b⊕b'. The block sign is

```
P = ε(a,b)ε(a,b')ε(a',b)ε(a',b') = (−1)^{φ(d,e) + (d×e)·b}
```

where `φ(d,e) = dᵀKe + Σ_cyc d_{i+2}e_i e_{i+1}` and `×` is the F₂³ cross product.
**The row coordinates cancel in the mixed difference** (each cubic monomial is linear in
its a_i) — concurrence is decided by a **linear functional of the column anchor b with
slope (d×e)**. Certified on all 3136 blocks.

Then:

- **The tetrad clause** — d = e (the block's elements form an XOR-zero tetrad): the slope
  vanishes and `φ(d,d) = 1` for all 7 nonzero d → **all 448 tetrad blocks are Bell-maximal**,
  no exceptions.
- **The balance lemma** — d ≠ e: the cross product is nonzero (distinct nonzero F₂³ elements
  are linearly independent) → `(d×e)·b` takes each value on exactly half the b's → **exactly
  32 of 64 blocks rank-2 in every (d,e)-class** → 42×32 = 1344.
- **The count closes**: `448 + 1344 = 1792 = (1/7)·1 + (6/7)·(1/2) = 4/7` of 3136. **∎**

## What it means

The entangling set is geometric: **{all XOR-zero tetrads} ∪ {the half of non-tetrad blocks
whose column anchor sits on the entangling side of the (d×e) hyperplane}**. The separable
states aren't scattered — they're exactly the non-tetrads on the wrong side of a
cross-product plane. The Fano structure *prices* entanglement: a block pays C=1 iff its
geometry says so, and the density is a rational constant of the multiplication table.

Also note the division of labor: **4/7 = 1/7 (geometry) + 3/7 (balance)** — the tetrads
(the affine planes, the quaternion subalgebras' cosets) all entangle; the balance lemma,
which is just linearity, buys exactly half of everything else.

## Named continuations

- **The cyclic cubic's meaning**: Σ_cyc a_{i+2}b_i b_{i+1} is the associator's seed — its
  mixed difference produces the cross product, i.e., **non-associativity IS what makes the
  entangling slope nonzero**. For a quaternion-like (associative) cocycle, is the Bell
  density different? A comparative question with a closed-form answer.
- **The signed-units version**: the census ran on axis-sector blocks; the sign qubits add
  a second 16×16 class — same question, denser table.
- **The hyperplane as a witness**: (d×e)·b is the corpus's own bicharacter geometry — does
  it coincide with the associator of (d,e,b)? (α's cubic is the associator's seed; the
  slope d×e may BE [d,e,·]-ish — worth one probe.)
