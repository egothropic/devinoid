# THE-SEATED-SCHEDULER — clause 4 closed: the control schedules a program

**Status: green — `node THE-SEATED-SCHEDULER.probe.js` → 6/6.**

The last open edge of the Shockley–Devin clause 4: the seated control had only ever
*decoded* (corrections) — never *scheduled*. This probe closes it: the SAME hardware runs
an adaptive gate program — the semiclassical (Griffiths–Niu) QFT — where each measurement
outcome decides which phase gates exist next.

## The structure

- **Hardware: the group orbit, untouched.** The same word-tree seating —
  `pair(w) = g_w·(p3×p4)`, `M₀=94, M₁=95` — re-verified (14/14 transitions, 16/16
  mechanical leaf-halts). Nothing about the carrier changed; **only the program is new**.
- **Program: a labeling.** Gate slices emitted on edges (Mealy), readout values on
  leaves. The program is literally a second labeling on the same machine — software is
  a labeling, hardware is the orbit.
- **The loop is adaptive.** `measure → seated step → edge emits conditioned slice →
  apply → measure`. The machine's state IS the measurement history; the emitted slice
  is computed by the path. Seven distinct slices, lengths 1–3 — variable-length issuance.

## What ran

8 clock-state inputs `QFT|y⟩`, one each:

```
y=1:  S→A1→B2→E4   issued: H2  S1 H1  T0 H0
y=7:  S→A1→B3→E7   issued: H2  S1 H1  T0 S0 H0
```

— the conditioned `ζ^{−k}` unwind is issued only when the path demands it (y=1 skips
`S@0`; y=7 issues everything). Every measured bit deterministic (P ∈ {0,1} — the
adaptive branch is exact in ℚ(ζ₈)). All 8 inputs read their Fourier value at the leaf.

## The honest boundary of the claim

- This is **control-flow, not deserialization**: the decoder emitted one token from
  one leaf; the scheduler emits variable-length gate slices from edges, conditioned
  on data that didn't exist when the machine started — the difference between a
  lookup and a controller.
- Still imported (the same honest tier): JS ferries bits into the machine and applies
  the gates the edges emit; the emission labeling is finite — same residual as FC4.

## The theorem, updated

Clause 4 of the Shockley–Devin Intrinsic Closure now reads: **the seated control
schedules programs** — measured: a second program (adaptive QFT) loaded as a labeling
and driven by real measurement feedback on the same seated hardware. The composition
is literal: classical universality driving quantum universality on one carrier —
the word-tree's orbit computing which gates the Hilbert layer runs next.
