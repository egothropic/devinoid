# BINARY-MASS — the species' zero-sum family is a union of t cosets of a binary code; mass = (dim, multiplicity)

**Status: VERIFIED — `node BINARY-MASS.probe.js` → 6/6.**

Continues `KERNEL-LATTICE` (block-locked annihilator moves) and
closes the loop opened by `SUBSUM-TURNPIKE`: the species'
zero-sum family `K(a)` now has a complete structural theorem.

**Every species kernel decomposes canonically as**

```
K = ⊔_{i=1..t} (rep_i ⊕ S)
```

a disjoint union of `t` cosets of its **XOR-stabilizer**
`S = {s ∈ K : s ⊕ K ⊆ K}` — always an `F_2`-subspace (verified:
all 156 species decompose exactly, `t·|S| = |K|`). This gives the
species a **two-component binary mass**

```
mass(K) = (d, t),   |K| = t · 2^d
   d = dim_F2(S)   — the code dimension (the 2-adic depth)
   t = #cosets      — the carry-deformation multiplicity
```

## The mass spectrum (AM4)

```
t-distribution:  {1:83, 3:13, 4:27, 5:2, 6:1, 7:1, 8:14, 10:3, 12:4, 16:8}
d-distribution:  {2:34, 3:38, 4:34, 5:33, 6:12, 7..11:1 each}
```

- **t = 1 — the carry-free stratum (83/156).** The kernel is a
  *pure binary linear code*: XOR-closed, affine through the
  origin. Includes **all 7 even species** (d = 5..11, rising
  with fiber size — the ideal-chain cosets are literally the
  deepest codes) and **all 13 collision species** (AM6).
- **t > 1 — the carry-deformed stratum (73/156).** Concentrated
  in the light species: `pair` species run t up to 16 at d = 2;
  `V4-orbit` species carry t ∈ {3..10} mostly at d = 3. The
  stabilizer is shallow (d = 2–3) and the coset count is high —
  the carry has shattered the code into affine fragments.
- **No t > 1 species has d ≥ 4 except pairs/V4 at d = 3** —
  deep stabilizers only occur in the carry-free zone. The two
  mass-components anti-correlate: **deep code ⟺ few cosets**.

## Reading t: the carry is the mass-deformation (the Gray echo)

The kernel equation `Σ c_i·a_i ≡ 0 mod 2^13` is `F_2`-linear
only modulo carries — `c₁ ⊕ c₂ ≠ c₁ + c₂` where the supports
overlap. `t = 1` ⟺ the zero-sum family is closed under the
cube's own addition — i.e., **carry-free**. `t > 1` measures
exactly how far the carry has broken linearity. This is the
kernel-side shadow of the Gray/Higgs thread: the Gray walk is
the carry-free path *through the register*; `t` is the
carry-free measure *of the species*.

## The collision theorem, refined (AM6)

All 13 collision species are `t = 1` pure codes (dims 3–6).
KERNEL-LATTICE's mechanism — block-locked annihilator moves —
now sits in cleaner language: for a pure code, the locked
blocks are the code's **parallel classes** (columns of the
member-matrix that coincide), `Ann(K) = K^⊥` is literally the
**dual code**, and a collision is two keys differing by a
dual-code element. `Σ_0`-equivalence = "same binary code."
The collisions live exactly in the carry-free stratum — no
t>1 species collides.

## The mass direction is gauge — the mass *spectrum* is not (AM5)

Under the two mass gauges (g₀ = 3 vs 5 — `MASS-GAUGE`'s `U(8)`):

```
       species {±1}:{±3}   Σd           Σ|K|
g0=3      79 : 70         230 : 314    2584 : 2384
g0=5      70 : 79         314 : 230    2384 : 2584
```

- The gauge **exactly interchanges the whole mass-triple**
  between the two unit-classes — which side is "heavy" is pure
  convention. Confirms `MASS-GAUGE`: the mass *direction* is
  the ghost's `V₄` gauge.
- **The two observables disagree on the heavy side.** The
  `{±3}` minority (70 species) carries *deeper* codes
  (Σd = 314, avg d ≈ 4.5) while the `{±1}` majority is
  numerous but shallow (avg d ≈ 2.9). Σ|K| follows the count
  (t-dominated); Σd anti-follows it.
- The invariant content: **a count↔depth tradeoff** — the
  rarer class carries proportionally heavier particles.
  "Lighter species are more abundant" is a mass-spectrum
  statement that survives every gauge.

## The honest tiering

- **Proven-grade (6/6):** the coset decomposition is universal
  (all 156); mass = (d,t) is canonical (stabilizer is unique);
  collisions ⊆ carry-free stratum; the gauge swaps the
  mass-triple exactly; count↔depth anti-alignment.
- **Instrument scope:** (d,t) values are at `keyPow = 13`,
  `jMod = 1024`, Fermat frame `p = 65537` — the *existence* of
  the decomposition is structural; the spectrum values are
  instrument data (cf. KERNEL-LATTICE's 6/13/16 collisions).
- **Reading-tier:** "mass" vocabulary (Higgs Lantern thread)
  — the gauge↔direction and spectrum↔invariant split is the
  strongest discrete-mass signature yet; the electroweak
  reading stays reading-tier by house discipline.

## Open edges

- Is `t` computable from the `w_i` valuations directly — i.e.,
  is the carry-deformation readable off the key without
  enumerating K?
- The `t ∈ {1,3,4,5,6,7,8,10,12,16}` set — why these
  multiplicities? (Divisor structure of the orbit sizes?)
- Does the count↔depth tradeoff persist at other frames /
  `keyPow` — i.e., is "rarer class, deeper codes" a frame
  invariant or a Fermat-frame datum?
- The `313` seat: the flattest collision `(d=3, t=1, |K|=8)`
  — minimum mass among collisions; its flanking primes `311`
  (fused-quad) and `317` (collision octet) straddle the two
  mass-classes `{±1}:{±3}`.

`BINARY-MASS.probe.js` — censusFull with `G0` gauge
parameter; `stabDecomp` computes the canonical coset
decomposition; AM1–AM6 as above.
