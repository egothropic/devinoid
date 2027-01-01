# THE-SHELL-LADDER — the W(E8)⁺ action climbs the shells; shell-4 splits on a doubled root system

**Verdict: 5/5 GREEN.** `node THE-SHELL-LADDER.probe.js`

Does the root-action (G = W(E8)⁺, order 348364800) reach the E8 lattice's
higher shells? Measured by direct orbit enumeration under all 240 root
left-mults:

| E8 shell (norm²) | count | G-orbit |
|---|---|---|
| 2 (roots) | 240 | the generators' own alphabet |
| 4 | 2160 | **one orbit** — THE-2160-SHELL |
| 6 | 6720 | **one orbit** — `{1⁶}/2` reaches all 6720, all E8-standard form |
| 8 | 17520 | **SPLITS: 240 + 17280**, disjoint, exhaustive |

## The split is the find

Shell-4 is not one orbit — it separates cleanly:

- **240 = a doubled E8 root system**: `{±2e_i ± e_j}` (112 = doubled D8 roots)
  + `{±1⁸}` (128 = doubled half-weights). A scaled copy of shell-1 embedded
  inside shell-4 — the root system *reappears at double scale*, and G keeps
  it segregated as its own orbit.
- **17280 = the generic vectors**: `{±2,±1⁴,0³}` + half-odd families —
  the rest of the shell.

240 + 17280 = 17520 exactly, zero overlap.

## Why it matters

- Transitivity is NOT automatic per shell — the ladder distinguishes
  "primitive" shell-vectors (the 17280) from vectors that are **2× a shorter
  lattice vector** (the 240 doubled roots). The group orbit structure *sees*
  the lattice's divisibility: `2·(E8 roots)` can't mix with vectors having no
  half-scale ancestor.
- This is the classical E8 phenomenon measured live: the norm²-8 shell is
  the first shell containing a sublattice copy of the root system itself —
  and the left-mult action detects it exactly.
- Orbit counts are now complete through norm² 8:

```
240 (generators) → 2160 → 6720 → [240 ⊕ 17280] → …
```

## Named continuations

- **THE-ODD-HALF** — add conjugation C (x ↦ x̄, det −1): does the group
  double to full W(E8) = 696729600, and do the shell-4 orbits merge?
- **THE-SHELL-6+** — do later shells split into more strata (2×shell-2
  inside shell-8? 3×roots?).
- **THE-2160-CODE** — the shell mod 2.
