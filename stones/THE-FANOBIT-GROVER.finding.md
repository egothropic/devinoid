# THE-FANOBIT-GROVER — Grover in the corpus's own currency

**Status: green — `node THE-FANOBIT-GROVER.probe.js` → 6/6.**

THE-FANOBIT proved the unit is a 4-qubit object; THE-GROVER-SEARCH ran the √N search on
imported basis states. This probe closes the loop: **the same algorithm, run on the corpus's
own cells, with both primitives in the corpus's own gate class.**

## The sector — one fanobit, fully

The search space is the 16 signed units `{s·e_v}` — 3 axis-qubits (the F₂³ address the
whole finite-geometry line acts on) + 1 sign-qubit (written by ε, flipped by conjugation —
FN2). The uniform ray `|Σ⟩ = |+⟩^⊗4` is prepared exactly: every cell at the ray `1/4`,
norm exactly 1 (FG1).

## Both Grover primitives are the corpus's own gate class

- **The oracle** is a denomination-selective diagonal ±1 reflection — *the single-cell
  case of the voltage-cocycle gate* `U_ε = diag(ε(·,·))` that FN3 proved native and
  entangling. Exact phase-flip on the marked fanobit `{−,e₅}`, norm preserved, every
  other cell untouched (FG2).
- **The diffusion is the door in disguise.** `2|Σ⟩⟨Σ|−I = −H^⊗4·O_{door}·H^⊗4` — mean
  -inversion computed directly (`S/8 − Aᵢ`) and as a phase-flip on the **door cell
  `{+,e_0}`** conjugated by the exact basis-change agree **exactly on all 16 amplitudes**
  (FG3). The search's inversion step anchors on the corpus's own `−1 = i²` seat.

## The √N advantage, spent in fanobit currency

One marked cell on the 16-cell sector, θ = asin(1/4):

```
r=0       r=1       r=2       r=3       r=4
0.0625    0.4727    0.9084    0.9613    0.5817
```

— the exact rotation `sin²((2r+1)θ)`, overshoot included. **r\* = 3 oracle queries →
P = 0.9613, vs 8 expected classical queries on the same cells** (FG4).

## The denominations are queryable

The oracle doesn't need a bitstring — it reads *denominations*. Mark-predicate
`{sign=+, axis-parity odd}` selects the 4-cell class `{+,1,2,4,7}` (v=7 counts: weight 3
is odd — the apex is in the class). The iterate adapts to M=N/4 exactly: θ = π/6, r\* = 1,
**P = sin²(π/2) = 1 exactly** — the class lands with certainty after one query (FG5).

## What this adds to the arc

Grover was already measured (√N, exact); the fanobit was already measured (4 coherent
qubits, native gates, denomination split). The new content is the *merge*: the algorithm
runs **in the corpus's own units** — cells as search space, the voltage-class reflection
as oracle, the door cell as the diffusion anchor. Nothing is imported but the √2
basis-change itself (the amplitude ring's native currency).

The two-algorithm pair is now complete at the corpus's own scale:
- **Grover**: √N query advantage — run generically (N=8..128) AND natively (the 16-cell fanobit).
- **Shor**: period-4 of `7ˣ mod 15` in one coherent query — oracle carry-class, QFT all in-ring, ζ₁₆ boundary priced.
