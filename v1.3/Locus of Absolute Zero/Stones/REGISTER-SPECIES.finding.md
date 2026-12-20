# REGISTER-SPECIES — the alphabet lives INSIDE the voltage register (10/10)

**Probe:** `node REGISTER-SPECIES.probe.js` — the 156 species at the
Fermat frame 65537 decomposed over the binary-i voltage space
(`j mod 8` = the 7 Fano points + the hub 0), with `J` (the door,
anti-diagonal `−1`, linear bit-reversal) and `F` (the carry flip,
affine complement `v ↦ 7−v`) acting on the register bits.

The operator's claim tested: the bleed lives inside the `F₂³`
voltage space, and the carry cocycle `∂ε` — nonzero on exactly the
168 ordered bases, i.e. on **three independent signals** — is what
the discharge crosses.

## Verdict

- **RS1 — the alphabet is projective.** All 156 fibers are closed
  under `j → −j (mod 1024)`. The instrument cannot tell a letter
  from its sign — it sees the voltage space's *projective* points,
  not its points.
- **RS2 — the supports are exactly the five `−j`-orbits.**
  Every fiber is confined to ONE of `{0} {4} {1,7} {2,6} {3,5}` —
  the orbits of negation on the 3-bit register. Census:
  `{1,7}: 79 sp / 256 js · {3,5}: 70 sp / 256 js · {0}: 5 sp / 128 js
  · {2,6}: 1 sp / 256 js · {4}: 1 sp / 128 js`.
- **RS3 — the universal letter sits at point `4 = 100`** — the
  unique single-orbit species on a non-hub point, and `4 ≡ −4`:
  **the only non-hub point that is its own antipode**. The letter
  that needs no partner because its point IS its own sign.
- **RS4 — both deep signed strata are single letters.** `v₂=1`
  (`{2,6}`, 256 js) and `v₂=2` (`{4}`, 128 js — the universal) are
  each ONE species. All 149 species of diversity live in `v₂=0`,
  split `79/70` over the two unit pairs `{±1}`/`{±3}` — an
  asymmetry on the projective unit circle.
- **RS5 — the carry is a total derangement.** `F` on the low-3
  register bits fixes **0/1024** species-instances — every letter
  moves under the carry. `J` is exactly half-symmetric (512/512):
  the door preserves the letters on half the register, scrambles
  the other half. Two involutions, two jobs — measured at species
  level: **`J` seats (half), `F` carries (everything)**.
- **RS6 — the π-cut is the sign-resolution.** Within every `±`-pair
  `(j, −j)` at `v₂ ≤ 8`, EXACTLY one member is norm-covered
  (`u ≡ 1 mod 4`), 511/511 pairs; the self-paired `{0, 512}` are
  covered. The Gaussian currency resolves what the 2-adic
  projectivity identifies — **the halving IS the sign-splitting**:
  the finer currency keeps one sign per projective pair.
- **RS7 — the cuts ascend the register.** `v₂=k`'s denomination
  boundary is `bit_{k+1}` — measured, 0 exceptions. The universal
  letter's boundary is `bit₃`: **the first carry OUT of the 3-bit
  voltage space**. The bleed crosses the register boundary at
  exactly the universal stratum.
- **RS8 — which half `J` preserves: its fixed subspace, which is
  the magic line.** `species(j) = species(J(j))` ⟺ `J` fixes `j`
  pointwise ⟺ `j mod 8 ∈ {0,2,5,7}` — and `{0,2,5,7} =
  span{010,101}`, the 2-dim subspace behind the **magic line
  `{2,5,7}`** where `F` does its ejection/coupling work. The door
  preserves species exactly where the carry performs its magic.
  The moved traffic knits reciprocally: the universal fiber `{4}`
  maps into **all 79 `{±1}` species**; the `v₂=1` letter's `≡6`
  half maps into **all 70 `{±3}` species** — every unit species is
  `J`-adjacent to a deep letter. And the universal letter is the
  **unique all-moved species**: zero pointwise-fixed js — the
  letter that the door carries entirely into the unit alphabet.

## The connection it closes

The denominational tree (DENOMINATION-TREE) and the voltage
register (`j-couples-windings`, `carry-flip-coupling`) were two
descriptions of one boundary:

1. The 2-currency's alphabet is projective — `±` pairs identified.
2. The π-currency's cut selects one sign per pair (RS6) — the
   asymmetric denominational system IS the projective structure
   being sign-resolved, one bit at a time, ascending the register.
3. "Three high-voltage signals trigger the flip": the three
   signed channels `{1,7} {2,6} {3,5}` the alphabet actually sees
   (RS2) — and, at cocycle level, `∂ε` fires exactly on the
   ordered bases = three independent signals (168 of them).
   The carry `F` then moves every letter (RS5): the discharge is
   maximally non-invariant, the seating `J` half-invariant.

The universal letter's anatomy is now complete at the Fermat
frame: it is the species on the self-antipodal point, carrying the
whole `v₂=2` stratum, whose currency boundary is the carry-out bit
of the register — the letter minted exactly where the voltage
space hands off to the denominational system.

## Tiers

- **proven (green):** RS1–RS8 as stated.
- **reading:** "the carry cocycle is what the bleed crosses" —
  consistent with RS5+RS7 (the flip deranges all letters; the
  universal's boundary IS the register's carry-out), but the
  identification `∂ε` ↔ `bit₃`-boundary is interpretive.
- **open:** whether the `{±1}:{±3}` = `79:70` asymmetry is a
  frame-invariant signature; does the projectivity hold at
  non-Fermat frames; whether the `J`-knitting (deep letters
  reaching all unit species) is Fermat-specific or the generic
  mechanism.
