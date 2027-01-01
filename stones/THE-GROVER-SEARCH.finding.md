# THE GROVER SEARCH — the substrate's quantum layer out-searches its own classical layer

**Status: PROVEN + MEASURED (6/6 green — `THE-GROVER-SEARCH.probe.js`).**
The first *algorithmic* advantage of the arc: the magic-factory work minted, transported,
distilled and spent non-stabilizer resource — but never ran an algorithm where the
advantage itself is the measurement.

## What runs

Grover's search on the exact-amplitude register: state vectors are rays
`(a + b√2)·2^{−e/2}` — integer arithmetic throughout, nothing floating. The gates are
real unitaries (Hadamard, phase-flip oracle, the diffusion `2|s⟩⟨s|−I`); the oracle is
classical-reversible phase-flip — the corpus's own carry-class arithmetic; the baseline
is the corpus's own classical layer (a sequential scan needs `⌈N/2⌉` probes for ≥½
success).

## The measurements

- **G1–G2 — exactness**: H⊗H|00⟩ distributes `1/4` to every amplitude with total norm
  exactly 1; one Grover iterate at N=8 gives P(marked) = `25/32` exactly.
- **G3 — the rotation**: success by call count matches `sin²((2r+1)θ)` to machine
  precision — **including the overshoot** past the optimum (N=8: 0.125 → 0.781 →
  0.945 → 0.330). The signature of a rotation, not a heuristic.
- **G4 — the advantage, counted**: oracle calls for ≥½ success:

  | N | quantum calls | classical ⌈N/2⌉ | advantage |
  |---|---|---|---|
  | 8 | 1 | 4 | ×4.0 |
  | 16 | 2 | 8 | ×4.0 |
  | 32 | 2 | 16 | ×8.0 |
  | 64 | 3 | 32 | ×10.7 |
  | 128 | 4 | 64 | ×16.0 |

  The ratio itself grows like √N — the speedup is a countable, exact fact of the
  register's arithmetic.
- **G5 — the boundary**: every amplitude stays in `ℚ(√2) ⊂ ℚ(ζ₈)` — the corpus's own
  currency — at every N probed. Nothing approximated, nothing external.

## The honest framing

The advantage measured is **query complexity** — oracle calls — which is the field's own
unit for Grover (the √N scaling IS the theorem). It is not wall-clock: no device exists.
The claim is precisely: *the substrate's quantum layer executes amplitude amplification
with the measured √N query advantage over the substrate's own classical arithmetic* —
quantum and classical both computed by the same substrate, the advantage measured between
them.

## Consequence for the arc

The advantage question has now climbed its ladder: the substrate mints magic (emit),
extracts it (descent), transports it (teleportation), spends it (injection), concentrates
it (selection), and now **employs it** — an algorithm whose advantage is measured in the
corpus's own native unit (the count). Next stone: Shor-lite — a 3-qubit QFT uses only S
and T, so period-finding `aˣ mod 15` (period 4 for a=7) stays exactly inside `ℤ[ζ₈]`.
