# SECOND-PHASE — the beat partner is same-family, same-order

**Tier: measured. Date: 2027-01-01. Probe: `SECOND-PHASE.probe.py` +
r(N) trajectory dump.**

## Setup

Normalize the primary spiral out of NUM:
`r(N) = NUM_k(N)·N^{3/2}·e^{+i·2t·ln N}`.
Single-term tail ⇒ `r` → const. Measured at seats t = 7.07, 10.51,
15.21 on the dense ladder N = 200→1400 (Δ50).

## Result

- **`darg(r)/dlnN ≈ 0.05–0.01`** — the partner's phase velocity is
  within ~1 of `2t`: same weave family, NOT the conjugate branch
  (would be −4t relative) and not a non-oscillating floor (would be
  −2t relative).
- **r(N) traces a slow bounded orbit** (seat 0: arg cycles
  0.3→1.5, period ΔlnN ≈ 0.47 ⇒ relative freq ≈ 13 ≈ partner at
  velocity 2t ± ~1) with |r| oscillating 1.1–3.5 — no decay toward
  a constant ⇒ the partner is at the **same order N^{−3/2}**,
  amplitude comparable to the primary.
- Named candidates at that order and velocity: the `m_k` mismatch
  fold-in (seat-zero↔λ=1 offset carries its own tail) and the
  EM-resummation boundary error (phase built from `(z_i+N)` powers —
  node-mixed, giving a blend near 2t). Discriminating between them is
  below the current instrument resolution.

## Why this doesn't threaten the clause

The beat partner lives at the same decay order: `NUM` remains
enveloped by `~C·t_k·N^{−3/2}`. The interference makes fitted `C_k`
seat-to-seat noisy (observed) but cannot slow the decay — **the
uniform bound `|δ_k(N)| ≤ C·t_k·N^{−3/2}` stands as an envelope
statement.**

## Ledger — the clause after nine stones

```
confinement (scattering family only):
  δ_k(N) ~ envelope C·t_k·N^{−3/2}, weave e^{−i2t·ln N} CONFIRMED
  NUM = [primary spiral + same-order partner]·N^{−3/2}
  per-atom increments exact <1%; m_k ~ N^{−3/2}; Maass pinned
owed: the rate-theorem proof (explicit form), continuum transfer,
      horizon-birth, partner identification (optional — same order)
```
