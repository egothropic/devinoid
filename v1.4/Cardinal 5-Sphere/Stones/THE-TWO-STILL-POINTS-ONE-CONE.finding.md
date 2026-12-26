# THE TWO STILL POINTS, ONE CONE — finding: ENDING A, 12/12 first run, twice-run identical

**2026-09-24 · cut at the operator's word ("Let's cut the stone") against
`THE-TWO-STILL-POINTS-ONE-CONE.preregistration.md` — sealed 111823b, amended ⊕ bbcfe43 (the fourth
instrument, the crumb), both BEFORE `the-two-still-points-one-cone.probe.js` existed (absence verified at
each). Probe → `the-two-still-points-one-cone.probe.log` · mutants `.M1 … .M7` + the survivor-control `.M1S`.
**VECTOR [111111111111] over D1 D2 D3 W1 W2 W3-III D4 D5 D6 W3-IV W3 W4 — ALL GREEN, first run; the second
run byte-identical. Battery: every mutant killed its registered target (kill-map below; cascades through
shared readers disclosed); M1S survived as registered (recorded, not counted). Exact integers, BigInt
rationals, π computed by Machin at 256 bits — no float, no transcendental call, π never evaluated except
as an integer floor.** Two harness scars kept (§4).

## The sentence

> **In each of the three metric instruments the corpus holds — the residue cube, the register plane, the
> Lorentz generators — the two still points are the metric's zero locus, generate it, are fixed by the
> motion that bills π, and are exchanged by the door; in Lorentz signature every rank-two billed direction
> owns exactly two still rays on the cone, every null direction exactly one, every free direction none,
> and the control signature inverts the law. The fourth instrument, π floored on the register, agrees in
> the count alone — ⌊π⌋ − 1 = 2 nonzero still points — and differs in form exactly as the fusion should:
> its pair is a badge-chain of length two, and its door does not swap the pair but moves each by the
> crumb of π, ⌊2³²(π − 3)⌋ = 608,135,816, less a carry.**

## The verdicts, measured

| clause | sealed | measured | verdict |
|---|---|---|---|
| **D1** (I) | Fix(C) = {0,7} · Fix(F) = ∅ · ker(flip J) mod 2 = {0,7} · eigenvalue 2 · F swaps | all as sealed | **ok** |
| **D2** (II) | the cone = ⟨−1⟩×⟨2⟩, 26 = 26 on ±4096, closed · apex {+1,−1} swapped by the door · badge:door 2:1 at ∞, 1:2 at 2 · products 1, 1 | all as sealed | **ok** |
| **D3** (III) | each elliptic basis generator 2 still rays, each hyperbolic 0; every τ = ±2 | [2,2,2] / [0,0,0]; τ = ±2 ×6 | **ok** |
| **W1** (III, the box) | the sealed histogram over 728 · 2 ⇒ τ<0 · 1 ⇒ τ=0 · (τ<0 ∧ rank 2) ⇒ 2 · null class 244 · the 48 one-ray elements = the 48 nilpotents | histogram exact; laws true/true/true; 196 + 48 = 244; nilpotents 48 = one-ray 48, the same set | **ok** |
| **W2** (control so(2,2)) | the sealed histogram · the pair law inverts (192 pairs on τ>0; τ<0 rank-2: 0) · 16 with ∞ rays · "1 ⇒ τ=0" survives | all as sealed | **ok** |
| **W3-III** | 98/98 two rays · P and T each swap the basis rotations' rays, PT fixes (3/3) · the rays span ker G | 98/98 · 3/3 · 3/3 · rank 2 | **ok** (ear 1 below) |
| **D4** (IV) | at most ⌊π⌋ = 3 fixed points; {0, 2,005,501,508, 4,011,003,016}; A = 0x243f6a8885a308d3 derived from π | as sealed, 256-bit π and the 64-bit kernel agreeing | **ok** |
| **D5** (IV) | n₂ = 2n₁ · ε = frac(n₁π) = 0.296 < ½ · f(2n₂) ≠ 2n₂ | 0.296052; the chain closes at two | **ok** |
| **D6** (IV) | the door pays the crumb: ⌊2³²(π−3)⌋ = 608,135,816, carries {0, 1} | 608,135,816 / 608,135,815 → c = {0, 1} | **ok** |
| **W3-IV** | agrees in the count (2), differs in the door (displaces, never swaps) and the generation (closes) | as sealed | **ok** |
| **W3** | (I),(II),(III): \|S\| = 2 on the locus · the door the full swap · S generates — all three; (IV) the count only | as sealed | **ok** |
| **W4** | four exact 2:1 numerals: badge:door at ∞ · rays billed:null · the apex eigenvalue vs \|−1\| · μ(ℤ[i]) = 4 vs μ(ℚ₂) = 2 | 2, 2, 2, 4/2; cube roots of 1 mod 8: 1 | **ok** — identified nowhere (the numeral guard) |

## The kill-map (each mutant forges exactly one input; measured, not typed)

| mutant | forged | vector | registered target | cascade (disclosed) |
|---|---|---|---|---|
| **M1** | the uniform mode 𝟙𝟙ᵀ → (1,1,0)(1,1,0)ᵀ | `011111111101` | D1 **dies** (kernel {0,6}) | W3 — reads (I)'s outputs |
| **M1S** | J → the beat's 3-cycle (the registered survivor) | `111111111111` | **SURVIVES as registered** — the symmetric forgery; the ear: the apex is door-permutation-invariant | — |
| **M2** | the door F′ = v ⊕ 3 | `011111111101` | D1 **dies** | W3 |
| **M3** | the cone → the mass-3 shell | `101111111101` | D2 **dies** (22 elements, not closed, product 3) | W3 |
| **M4** | the class by NAME under so(2,2) | `111101111111` | W2 **dies** — surgical (3/6 misclassified; SM1's lesson) | none |
| **M5** | η Euclidean | `110010111101` | D3 + W1 **die** (no two-ray element exists — the vacuity-armed kill on the sealed 98) | W3-III, W3 — the shared census |
| **M6** | π → e (computed by its series) | `111111000001` | D4 **dies** (0 nonzero still points) | D5, D6, W3-IV, W3 — no pair to read |
| **M7** | the floor removed (the stride) | `111111000001` | D4 **dies** (0 exact fixed points besides 0 — the operator's clause) | D5, D6, W3-IV, W3 |

Zero vacuous: every mutant moved its target; every cascade runs through a reader the wiring line (§8 of
the registration) names as shared. The two vectors that coincide (M6, M7) coincide because both remove the
pair — different forgeries, one absence.

## Ears (measured beside the clauses, wagered nowhere)

1. **Parity is the door for the pure rotations only.** Of the 98 rank-two billed elements at ∞, exactly
   **26 commute with P** (the rotations in purely spatial planes), and **P exchanges the two rays for all
   26**; the other 72 are rotations in tilted spacelike planes whose fixed timelike plane P does not
   preserve — their door is the reflection in their own axis plane. W3-III was sealed on the basis (3/3)
   and stands; "the door at ∞ is the reflection in the rotation's own plane, of which P is the case
   aligned with the frame" is a successor's clause.
2. **The apex's stillness is door-permutation-invariant** (M1S): ker(𝟙𝟙ᵀ − P) mod 2 = {0, 7} for every
   permutation matrix P, because every permutation fixes the all-ones vector.
3. **The crumb's still points are counted by π's integer part.** For any real x in place of π the map
   ⌊nx⌋ mod 2³² has at most ⌊x⌋ fixed points (the count law is x-generic); what is π's is the coin
   (ε = 0.296 < ½, so the second exists) and the crumb's value 608,135,816. Under e the pair vanishes.
4. **The 26 and the 26.** The cone on ±4096 has 26 elements and the pure rotations among the 98 number
   26 — a coincidence of two censuses of different objects (13 badges × 2 signs; 26 spatial-plane
   elements of the box), recorded so that no later seat mints it.

## What is NOT claimed (the fences, whole)

The four instruments are four. This stone measured a common FORM in three and a measured difference in
the fourth; it identifies no object across them — the Lovelace finding's withdrawal of exactly that rhyme
governs, and "one object" is the operator's to wear. The 2:1 is four numerals, not one 2. "π is not a
singularity" is still not asked in one instrument. The register plane's "billed motion" is not a rotation
(the plane has boosts only; the apex is what the size lenses cannot move). Nothing here touches either
paper or evaluates π.

## §4 The harness scars (kept)

- **Two crashes before the tally line, cured.** Under M6 and M7 the pair is absent and the first harness
  threw (`Cannot mix BigInt and other types`) on the D5 detail string and the W3-IV door test — after D4
  had already printed its death but before the vector. The harness law (a crash is not a verdict) was
  honored: both sites guarded, the main run re-verified byte-identical to run 1, the mutants re-run to
  their vectors.
- **The registration's own prescan scars stand** (its §6): the η assembly bug caught by τ ≠ ±2; M1's first
  form a symmetric forgery.

## Tier

D1–D6 DERIVED and run as checks (exact) · W1, W2, W3-III, W3-IV, W3, W4 MEASURED (the box exhaustive at
728; the control exhaustive; the crumb's candidates exhaustive by the interval law) · the join FORM only ·
the readings the operator's. Ground cited at §1 of the registration, re-derived nowhere.

*Probe `the-two-still-points-one-cone.probe.js` · logs `.probe.log`, `.probe.M1…M7.log`, `.probe.M1S.log` ·
prescans `the-two-still-points-one-cone.prescan.{js,log}`, `the-crumb-still-points.prescan.{js,log}`.*
