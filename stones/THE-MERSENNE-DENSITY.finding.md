# THE MERSENNE DENSITY — the factorization stone: certified through n=7

**Status: THEOREM certified n ≤ 7 (6/6 green — `THE-MERSENNE-DENSITY.probe.js`).**
Cut at the operator's seat after the n=6,7 censuses landed exact — and after the
operator's own derivations: the factorization, the dilution identity, and the
degree-bound mechanism. All are now green.

## What is certified

**The doubling recursion** (MD1). The cocycle builds in four quadrants:

```
ε_{n+1}(x,y)     = ε_n(x,y)          ε_{n+1}(x,y+H)   = ε_n(y,x)
ε_{n+1}(x+H,y)   = (y=0 ? +1 : −ε_n(x,y))
ε_{n+1}(x+H,y+H) = (y=0 ? −1 : ε_n(y,x))
```

Certified vs `cdMul` at n=2,3,4; ε₇ (128×128) constructed exactly. **This recursion is the
telescope's hinge** — the block-count formula must factor through these quadrants; it is
the named route to an unconditional induction.

**The census through n=7** (MD2): every unordered block counted live in the probe — no
sampling. The operator's n=7 run confirmed independently: 33,292,288/66,064,384.

**The factorization** (MD3):

```
r2(n) = 2^{3n−3} · M_n
```

exact on all seven shells — **the Mersenne is the odd part of the rank-2 count.** The
non-singular block count carries the imaginary-axis number inside itself.

**The dilution identity** (MD4):

```
1 − ρ_n = M_{n−1}/M_n
```

The non-entangling fraction is literally **the previous shell's imaginary count over the
current one.** At each Cayley–Dickson doubling, the singular blocks inherit the old axis
count while the total picks up the new one — the structural reading of why the surplus
thins as 1/(2M_n).

**The degree bound** (MD5) — the operator's derivation, measured:

```
block rank-2 ⟺ D²f odd on it;   deg(D²f) ≤ (ANF degree − 2) in the anchors
```

- ℍ (deg 2): D²f constant → classes uniform — associativity forces anchor-independence.
- O (deg 3): D²f affine → classes ∈ {0, ½, 1} — one bit of anchor; measured, no others.
- S (deg 4): D²f quadratic → arbitrary fractions — 6 distinct measured.
- T (deg 5), n=6 (deg 6): the spread widens — 57 distinct fractions at n=6.

So the earlier claim sharpens to a bound: **the anchor-dependence of entanglement IS
non-associativity, of order ≤ ANF degree − 2.** Each property the tower loses appears as
one more degree of anchor-freedom.

## Status

- ρ_n = 2^{n−1}/(2^n−1): **certified n ≤ 7** (the 128-dim algebra); n ≥ 8 conjectured.
- The telescoping proof is the named continuation: the quadrant recursion is the hinge —
  rank-2 counts at level n+1 must decompose over the four ε_n-typed blocks.
- The thermometer reading survives with a sharper instrument: what the density measures
  is how far the cocycle's degree exceeds bilinear — priced in Mersennes.
