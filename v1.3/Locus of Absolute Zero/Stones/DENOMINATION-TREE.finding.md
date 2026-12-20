# DENOMINATION-TREE — the 2/π denominational system is a binary tree (5/5)

**Probe:** `node DENOMINATION-TREE.probe.js` (5/5) — parent-fiber census
of `Norm: Z[i]/1024 → Z/1024`, following GAUSSIAN-DENOMINATION.

**Verdict:** the asymmetric denominational system is **exactly a binary
tree** — one-bit cuts, π²-self-similar, uniformly branched, two-seeded.

## The anatomy (all measured, exact)

### DT1 — the exchange window is one bit, always

```
norm-covered(j)  ⟺  bit_{v₂(j)+1}(j) = 0      — 0 exceptions in 1024 classes
```

Every stratum `j = 2^k·u` splits on **the next binary digit above its
own**: `u ≡ 1 mod 4` ⟺ covered. The cut between the two currencies is a
single bit of the address — the denominations are separated by *one
binary digit of depth*.

### DT2 — π²-self-similarity

`N_{k+2} = 4·N_k` for all `k` — the covered half at level `k+2` is the
exact `×4` image of level `k`'s (`Norm(4g) = 4·Norm(g)`; `4 = Norm(π²)`,
one full π²-step per two levels). The tree repeats *itself* at scale 4.

### DT3 — uniform global branching

Every covered class of every interior level has exactly **2¹¹ = 2048
Gaussian parents** — not a level constant, a *global* one. The boundary
classes `{512, 0}` are degenerate (`2¹⁰`). The denominational tree's
branching factor is flat: every denominated element has the same
parent-multiplicity.

### DT4 — two seed levels, then pure doubling

```
v₂=0:  mixed-parity parents only (a odd, b even or v.v.)  — SEED
v₂=1:  odd-odd parents only                                — SEED
v₂≥2:  even-even parents only = 2 × (parents of level k−2)
```

`4 | a²+b²` forces `a,b` both even — so every parent below level 1 is a
double of a shallower one. The tree has **two roots** — one per stratum
parity — and every deeper node is a lift, with the lift law

```
parentCt_1024(j) = 4 · parentCt_256(j/4)     (verified on all 4 | j)
```

## What the tree IS, then

```
Z[i]/1024 ──Norm──▶ Z/1024
   g  ↦  a²+b² mod 2¹⁰

  two trunks (even-stratum chain, odd-stratum chain),
  each self-similar under g ↦ 2g   (Norm ↦ ×4 = Norm(π²)),
  each rational class cut by ONE BIT (bit v₂+1) into
  covered / rational-only halves,
  uniform branching 2¹¹.
```

The denominations don't just double — they **telescope**: knowing the
norm image at level 0 (`u ≡ 1 mod 4`) and level 1 (`≡2 mod 8`) generates
the entire tree. The π-currency's exchange window is a single bit at
every level, and the whole structure is two seed classes iterated.

## Reading-tier note

The one-bit cut `bit_{k+1} = 0` is precisely "the next deeper bit is
quiet": a rational `j` has a Gaussian parent iff its 2-adic expansion
*pauses* one bit above its stratum. The denominations are literally
separated by carry space — `v₂+1` is the first bit the norm can't see.

## Open teeth

- The two seeds `0, 1` — is the level-1 (odd-odd) seed the π-twin of
  level 0's mixed seed? (`j ≡ 2 mod 8` = `π·(odd-odd)` vs `u ≡ 1 mod 4`
  = `(odd)² + (even)²` — conjugate structure `a+bi` vs `a−bi`?)
- Does the mod-`2^n` version hold at every `n` (tree depth = index
  precision), i.e. `parentCt_{2^{n+2}}(j) = 4·parentCt_{2^n}(j/4)`
  universally — a lift tower `… → Z/1024 → Z/256 → Z/64`?
- Species level: within the universal letter's 64-covered half, does
  the parent class (mod associates) have a canonical representative —
  and does *it* track the species' kernel shape?

*Session: trinity branch — braid → denomination → tree.*
