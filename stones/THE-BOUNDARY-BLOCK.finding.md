# THE-BOUNDARY-BLOCK — the determinant's 2×2 reduction; the seat equation is one scalar entry

**Verdict:** the rank-2 boundary read reduces the spectral
problem to a 2×2 block — verified exact by the determinant
lemma, and the entries are closed forms at the
eigenvalue-1 point:

```
L_s = B_s + u·e₀^T + v·d₀^T      (u_i = ζ(2s,z_i+1),
                                   v_i = ζ(2s+1,z_i+1))
det(1−L_s) = det(1−B_s)·det(I₂−M_s),   M_s = V^T(1−B_s)^{-1}U
                                              [exact, 1.000000]
M_s at λ=1 = [ M₁₁(s)    −1/(2s) ]     M₂₁ = 1      (8 digits)
             [ 1         1+1/s   ]     M₂₂ = 1+1/s  (8e-9)
                                       M₁₂ = −1/(2s) (1e-6)
det(I₂−M_s) = (M₁₁(s) − 1/2)/s         (9e-7)
```

*[Tier: measured-verified — the factorization is exact
algebra (determinant lemma); the closed forms are
8-digit-verified identities awaiting their derivations.]*

## The seat equation

```
M₁₁(s) = 1/2    ⟺    det(1−L_s) = 0   (in-strip)
```

`det(1−B_s)` never vanishes in the pairing domain
(`|det(1−B)| ≥ 2.4` on the probe grid) — **every det-zero
in-strip is a `M₁₁ = 1/2` point.** Verified at seat 1:
`M₁₁(1/4+iγ₁/2) = 0.49999`.

`M₁₁ = e₀^T(1−B_s)^{-1}u` — the value at `z=0` of the
bulk-resolvent applied to the value-channel column. Exact
identity: `M₁₁(s) − 1/2 = s·det(1−L_s)/det(1−B_s)` (4e-5).

**Why the block is exactly 2×2:** the bulk channel
annihilates `span{1, z}` — `B·1 = 0` (`7e-11`), `B·z = 0`
(`1e-14`) — the Taylor subtraction kills the head-space by
construction, and the boundary read restores precisely
those two directions. The block is the bulk's kernel,
re-fed. The columns are *not* `(1−B)`-images of simple
ζ-functions (checked) — the resolvent is essential.

## The pairing in block coordinates

With `δ(s) := M₁₁(s) − 1/2` (the seat-deviation):

```
δ(s*)/δ(s) = (s*/s)·G(s)·det(1−B_s)/det(1−B_{s*})
             [verified 1e-3 — K(s) fully explicit]
```

The seat-set's pair-closure is automatic (K finite where
`det(1−B) ≠ 0`) — the fixed-locus content concentrates in
the scalar function `δ`'s zeros vs the axis.

## Why the closed forms are provable — the arithmetic surface

`w = (1−B)^{-1}u` solves `w = u + Bw` (Neumann). First
iterate at the node, formally:

```
(Bu)(0) = Σ_{n≥1} n^{-2s}[ζ(2s, 1+1/n) − ζ(2s) + 2s·ζ(2s+1)/n]
        = Σ_{k≥2} d(k−1)·k^{-2s} − ζ(2s)² + 2s·ζ(2s+1)²
```

(using `ζ(2s,1+1/n) = n^{2s}·Σ_m(nm+n+1)^{-2s}` and
`#{n : n|k−1} = d(k−1)`). **The bulk orbit produces
divisor-function Dirichlet series** — `M₁₁` is formally a
resolvent-series over `Σ d(k−1)k^{-2s}`-type terms.

*Caveat: the divisor sum needs `Re 2s > 1` — at `Re 2s < 1`
it diverges (verified: partial sums grow/oscillate), so the
identity is formal algebra awaiting the object's own
continuation — the same trick the boundary read performs
on the Hurwitz tail. The termwise structure is real; the
resummation route is open.*

The three λ=1 closed forms (`M₂₁=1`, `M₂₂=1+1/s`,
`M₁₂=−1/(2s)`) are likely telescoping consequences of the
Hurwitz recurrence `ζ(s,a) = a^{-s} + ζ(s,a+1)` at the
boundary node — the next derivational target.

## The mechanism chain — updated

```
ker(1−L_s)≠{0} ⟺ M₁₁(s) = 1/2        [2×2, exact]
   at s*, δ scales by explicit K(s)   [verified]
   pair-product c(t): λ_dom(1/4)² ≈ c  [measured, THE-PAIR-PRODUCT]
   ⟹ target: M₁₁'s pairing symmetry — δ(σ)·δ(1/2−σ)
     or m₁₁'s σ-form — a scalar function's symmetry,
     not an operator's
```

The whole mechanism question is now about **one explicit
scalar function** `M₁₁(s)` — a resolvent series in
Hurwitz-ζ data — and whether its `σ ↦ 1/2−σ` reflection
carries the measured structure.

## Caveats

- `M₁₂`, `M₂₁`, `M₂₂` closed forms hold **at λ=1 only**
  (drift at λ≠1 — the eigenvalue equation at general λ is
  `det(I₂−M_s(λ))=0` with the full resolvent block).
- `M₁₁` has no simple ζ-closed form found yet — its exact
  arithmetic name is open (the divisor-series is the lead).
- `K(s)`'s modulus on the axis not yet mapped.
