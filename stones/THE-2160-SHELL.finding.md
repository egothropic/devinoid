# THE-2160-SHELL — the root-action's orbit IS the E8 lattice's second shell, verbatim

**Verdict: 5/5 GREEN.** `node THE-2160-SHELL.probe.js`

The 2160-point orbit from THE-ROOT-ACTION (e₀ under G = W(E8)⁺) is not just
*as big as* the E8 second shell — it **is** the E8 second shell, in these very
coordinates, scaled by ½.

## The verbatim identification

| 2·orbit family | count | E8 norm²-4 shell (standard form) |
|---|---|---|
| {±e_i} | 16 | {±2e_i} — 16 |
| {±½ on a 4-set}, all 70 4-subsets, all sign patterns | 1120 | {±1 on 4-set} — 1120 |
| {±¾ one coord, ±¼ rest} | 1024 | {(±3,±1⁷)/2} — 1024 |

TS1: every 4v is a **uniform-parity integer vector of norm² 16** — the exact
law of the E8 second shell (all coords ≡ each other mod 2).
TS3: the quarter-family carries the E8 parity rule exactly: **sign product = −1**
for all 1024 (0 violations).
TS5: every 2v is either all-integer or all-half-odd — never mixed — the
standard E8 coordinate form, no isometry needed.

## The distance structure (the shell as a spherical code)

Inner products from a fixed shell vector, measured on all 2160:

```
 {±1: 1·2} {±3/4: 64·2} {±1/2: 280·2} {±1/4: 448·2} {0: 574}   Σ = 2160
```

The strata are the stabilizer-tower's arena (the Schreier chain of
THE-ROOT-ACTION runs inside them). The shell is a tight spherical code —
5 nonzero inner products — and W(E8)⁺ acts transitively on it (the orbit is
single by construction).

## What it adds to the picture

- The group ⟨240 root left-mults⟩ = W(E8)⁺ doesn't just have the E8 *order* —
  its natural permutation representation is the **E8 second shell itself**.
  The first shell (the 240 roots) supplied the generators; the orbit it
  minted is the *next* shell up.
- The scale relationship: roots live at norm 1 in the octavian norm
  (= E8 norm² 2 = first shell); the orbit's ×2 image sits at E8 norm² 4 =
  **second shell**. Left-multiplication walks a first-shell vector's orbit
  into the second shell — the E8 lattice climbing one norm step.
- Every stratum count {1,64,280,448,574,…} is a measured invariant — the
  stabilizer subgroup (order 161280 = 348364800/2160) fixes e₀ and permutes
  within strata.

## The completed chain

```
Fano lines → 2T per line → union = 240 roots (E8 shell 1)
  → left-mults = gates → G = W(E8)+  (THE-ROOT-ACTION)
  → G·e₀ = 2160 = E8 shell 2, verbatim coordinates  (this stone)
```

Named continuations: THE-ODD-HALF (a reflection/conjugation gate doubling to
full W(E8)), THE-SHELL-LADDER (does the action reach shell 3 — the 6720?),
THE-2160-CODE (the shell's mod-2 image — the Fano code at E8 scale?).
