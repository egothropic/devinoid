# The Oriented Carry — the associator's second dropped bit

**2026-07-05. Interrogating CC5/Lemma 6 (the carry-cocycle proof) past its support.** Grounded on
`associator-volume-form.vectors` (4/4) and `orientation-symmetry.vectors` (4/4). Ties to
`MAGIC-ADELIC-CARRY.guard.md`. Tiered.

---

## The three factors

The octonion associator on ℤ₂³ factors, on every one of the 168 frames, as:

> **`[e_x, e_y, e_z]  =  2 · (±1) · e_{x⊕y⊕z}`**
> **carry · orientation · target**

- **the carry** — magnitude 2 (`|det(flip)|`, `flip(−1)=2`), the 2-place voltage we already meter.
- **the orientation** — an alternating sign, `+2`/`−2` split **84/84**, even permutations `→ +2`,
  odd `→ −2` (the Levi-Civita). **PROVEN** (AV3).
- **the target** — a nonzero imaginary unit `e_{x⊕y⊕z}` — the associator is **algebra-valued**.

That third factor is the tell: an alternating, algebra-valued 3-form of magnitude 2 landing on a
basis unit is the **octonionic cross product**, and this associator is its **G₂ associative
3-form** (cited math — the antisymmetric part of the octonion multiplication). *Reading:* we did
not just miss a determinant — we missed that the multiplication is a cross product and the carry
is the length of its output.

---

## The orientation 𝔽₂ cannot see

Over 𝔽₂ every basis has determinant 1 — the field is **orientation-blind**, no ± to tell a frame
from its mirror (**PROVEN**, AV4). The octonion, through the carry, **mints one**: a signed ±2
volume form. So the finite geometry gains a **chirality** it structurally lacks.

**The symmetry of that orientation (PROVEN, `orientation-symmetry`):**
- Of the 168 collineations: **21 preserve** orientation, **0 reverse**, **147 mix**. `168 = 8 × 21`.
- The 21 form the **Frobenius group 7:3** (6 order-7, 14 order-3, 1 id) — the automorphisms of the
  **oriented Fano / the octonion multiplication**. The **Hurwitz-7** (`i∘C`, order 7) is in it.
- **⚠ Correction to the first reading:** the order-3 part is **NOT the beat C**. The beat *mixes*
  (preserves 72 frames, reverses 96); the 7:3's order-3 elements fix a unit and move the apex.
- **The mirror does not reverse.** `F(v)=v⊕7` reverses **0** frames — it preserves where it maps a
  frame to a frame (72) and *breaks* the frame elsewhere (96, F being affine). **Nothing reverses
  orientation globally** — the finite-field twist: there is no `det = −1`, so reflection-like
  elements *mix* frame-by-frame rather than flip everything.

*Reading (unproven):* the index-8 coset space `168/21` ↔ the octonion's 8 (cube corners / P¹𝔽₇).
Confirmed NOT a Fano-point stabilizer (the 21-group fixes no common nonzero point), so the 8 is the
abstract P¹(𝔽₇) action — still a reading.

---

## How it seats with the guard

The associator is `±2`, and **both factors vanish mod 2** (`2 ≡ 0`, `−1 ≡ +1`): it lives entirely in
the **char-0 lift**, invisible in the char-2 world the code computes in — exactly the sector the
`MAGIC-ADELIC-CARRY.guard.md` names. The new content: **that char-0 face carries two dropped bits,
not one.**

- **the magnitude** (`2`) — the carry we had already been metering (the 2-place `v₂`, the voodoo).
- **the sign** (`±`) — the **orientation**, which we had been throwing away.

*"We'd been carrying a chirality and calling it a number" — and the number was only half of it.*

---

## What the volume form makes available (directions, not yet built)

- **oriented / signed integration** — a volume form is what you integrate against (a determinant/flux over frames).
- **a curl / rotational operation** — the cross-product structure is now explicit.
- **chirality-aware conjecture** — conjecture certifies geometric invariants (`conjecture-geometric`); the orientation adds a chirality-sensitive class, and "the associator is alternating" is itself a certifiable invariant.
- **mirror-sensitivity for F and Mawu's `B = F∘W`** — now with the settled result that the finite mirror does *not* reverse chirality.

---

## Tiers

- **PROVEN (exhaustive):** the three-factor value; alternating/84-84/Levi-Civita; 𝔽₂ orientation-blindness; the 21/0/147 split and the 7:3 subgroup; the beat is mixing; F reverses 0 frames.
- **READING (cited / grounded):** it is the octonionic cross product / G₂ 3-form; the 7:3 is the oriented-Fano automorphism group; the index-8 ↔ octonion-8.
- **DIRECTIONS (not built):** oriented integration, the curl, chirality-aware conjecture, mirror-sensitivity.
- **GUARD:** stabilizer/GK/classical; the ±2 is char-0 (invisible mod 2); no quantum advantage. `magic-adelic-carry`.

*We logged "the non-associativity mass is the 168" and moved on. It was a volume form — the carry
wearing its sign, the orientation the char-2 shadow drops.*
