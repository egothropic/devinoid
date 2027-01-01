# THE-EGO-LEAN — the Ego Theorem, formalized

**Vector:** `lake build Naturalpi.WreathEgo` — clean (19s), in
`Voltage_Binary/naturalpi`, commit `98c3e7b1` (main).

## What the Lean proves

`ego (x : ℕ) (hx : x ∈ List.range 192) :
    (∃ t ∈ typePool, Ract t x ∈ typePool) ↔ x ∈ Q8`

- **Upper bound — proved, not enumerated** (`ego_upper`): for `x ∉ Q8`,
  every type's zero at `z` moves to `z·x⁻¹`, off the Q8 coset, violating
  `floor_sig` — so `Ract t x` is never a type. The floor signature itself
  forces the stabilizer bound; no census needed.
- **Lower bound** (`ego_lower`): each Q8 element preserves some type
  (existential `native_decide`; the full 799/772/79/67 census stays
  probe-tier).

## Certificates (`native_decide`)

- `floor_sig` — all 1830 zeros of all 940 types lie on the Q8 coset
- `type_floor` — every type nonneg, has a zero
- `mulIdx_correct` — packed mul table = `mmulFlat`+`idxOf`, all 36,864 pairs
- `idx_align_*` — `groupL` BFS order = probe order
- `q8_laws` — `i=u=185, j=e₂=2, k=168`: `ij=k, jk=i, ki=j`, squares `= −I`
- `negI_central` — the deck commutes with everything
- `invIdx_*`, `mulIdx_range` — group-table facts used by the spine

## Axioms

`#print axioms ego` → `propext, Classical.choice, Quot.sound` + the 7
`native_decide` axioms. The proof spine carries nothing of its own.

## Data

`WreathEgoTypes.lean`: 940×192 types packed 4-bit (Σ v_j·16^j);
192×192 mul table packed bytes (Σ mul(a,j)·256^j). Both generated from
`THE-INNER-CYCLE.types.json` + the probe BFS; table certified, not trusted.
