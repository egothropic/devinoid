# ODD-SECTOR — the sign operator, found and measured

**Status: VERIFIED — `node ODD-SECTOR.probe.js` → 7/7.**

Prompted by the sister-seat review's point 2 ("CP-odd by exclusion
carries zero evidential weight") and the question: can "odd" be made
into an *operator* instead of a label? Answer: yes — and the
measurement inverts the claim.

## O1–O2 — the group cannot mint oddness (and coset parity is flat)

`GL(3,2) = PSL(2,7)` is **simple** — it admits no `{±1}` character,
so the sign of every permutation it induces, on *every* G-set, is
`+1`. Verified on the 8-register and the 7-point Fano for all 168
elements, and on all 14 `A₄`-coset spaces for the 21 involutions
(each fixes exactly `f = |C(t)|·|t^G ∩ H|/|H| = 8·3/12 = 2` cosets,
swaps 6 pairs — flat across the board). **Any odd permutation of
this world is outside the group by theorem** — no exclusion needed.

## O3–O4 — the actual odd object: `neg`, and the oddness is the carry

The alphabet's own `±`-involution `neg(v) = −v` is an **odd
permutation of the 8-register**: transpositions `{1,7},{2,6},{3,5}`,
fixed `{0,4}`, sign `−1`. By O1 it is unmintable *as an operation* —
and it decomposes exactly:

```
neg = (2 6) ∘ ⊕6-transvection
```

— the ghost's own edge-axis **plus one carry-transposition on the
hinge-edge `{2,6}`** (the `v₂=1` letter's support). The odd part of
the alphabet's pairing is literally the carry past the linear
structure — one transposition, on one edge.

## O5 — the odd pairing's even shadow sits inside the Tetraghost

`⊕6` (the linear part of `neg`) is an element of `A₄(L{2,4,6})` —
the self-coset of the ghost. So the Tetraghost is related to the
odd operation, but by *containing its even shadow*, not by being odd.

## O6 — the natural sign operator: `N(A₄) ≅ S₄`, and it measures EVEN

The signature table: **every** `A₄`'s own `V₄` involutions fix
exactly `{self + hot}` on its own quotient — uniform across all 14,
so the ghost is *not* distinguished group-internally (only the
species-anatomy fingerprint picks it out). The fixed locus is the
**normalizer**: `N(A₄) = S₄` (order 24, closed, census
`{1:1, 2:9, 3:8, 4:6}` = `S₄` exactly), and

```
N(A₄) = self ∪ hot
```

with the **hot coset = `S₄ \ A₄` = the odd half** — its census
`{2:6, 4:6}` is precisely `S₄`'s odd elements (6 transpositions +
6 4-cycles). The `Z₂` sign character `N(A₄) → {±1}` is a *real,
defined* operator:

- **self-coset = `A₄` = the EVEN kernel** — this is the unminted
  twelve. Under the only natural sign operator in the story, the
  Tetraghost is **even**.
- **hot coset = the ODD half — and it is minted.**

So "the Tetraghost is the odd sector" is not merely unfalsifiable —
it is **measured wrong-sign**. The honest statement survives
inverted: the alphabet mints the *odd* half of each `S₄`-normalizer
but cannot mint the *even* half containing the identity.

## O7 — the oddness lives at the dorsal stations, Mersenne-counted

The operator's question — does odd live at the Nadirs/stations? —
has an exact answer. Each dorsal station's skin ring is
`ℤ/(2^k−1)`, a Mersenne modulus, and its *sign-element* — the
complement `x ↦ −x` (one of the two bit-motions, paired with the
rotation `×2` = the skin's Frobenius per `NADIR-FROBENIUS`) — is an
**odd permutation at every station**:

```
x ↦ −x mod (2^k−1):  fixed = {0} only  (M odd ⇒ 2x≡0 ⇒ x=0)
                     transpositions = (M−1)/2 = 2^{k−1}−1 = M_{k−1}
sign = (−1)^{M_{k−1}} = −1   for every k ≥ 2, prime skin or not
```

The oddness is **Mersenne-counted**: the sign-element's
transposition count is itself the next Mersenne number down. And
it's born from the skin's quotient — on the raw `2^k` register,
complement = bitwise NOT has `2^{k−1}` transpositions (*even*); the
fold `2^k−1 ≡ 0` (the all-ones word = the killed center `7`
collapsing into zero) is precisely what turns the sign odd.
Mersenne primes are "all odd" trivially — the sharper fact is that
odd modulus is the *enabling condition* (`×2` a unit ⟺ `M` odd;
DS5's doors 16/32/64 are never stations) and the sign-element's
oddness is the *measurement* — same fact, two levels.

The chain to the alphabet: at the first station `k=3` (skin 7, the
Fano ring), the complement is the antipodal flip `F`
(`{1,6},{2,5},{3,4}`, `0` fixed); the species' pairing is `neg =
F+1` — the station's sign-element pushed **one carry deeper**. Same
odd sign, one more stratum of depth.

## Verdict

- The operator exists: **permutation sign** — on the register (`neg`
  is the odd one) and on the normalizer (`hot` is the odd coset).
- "The unminted shape is odd" could never be evidence, and now we
  can see *exactly* why: when the sign is actually measured, the
  unminted block is even. Exclusion-labels confer properties;
  operators measure them — and the measurement disagreed.
- The genuinely odd object is **`neg` itself** — an operation, not a
  sector — and its oddness decomposes as *ghost-transvection +
  hinge-carry*. The ghost contains the odd operation's even shadow.
- The kaon-seat reading is demoted further: not "CP-odd" but, if the
  analogy is kept at all, the **even sector whose pairing-motion is
  odd** — a subtler and more honest object.
