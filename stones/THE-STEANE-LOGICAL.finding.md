# THE-STEANE-LOGICAL — the Steane code run at amplitude level

**Status: green — `node THE-STEANE-LOGICAL.probe.js` → 8/8.**

`steane-fano` proved the skeleton at F₂/symplectic level. This probe runs the code as a
living thing: **actual state vectors in the exact √2 ring, projective syndrome measurement,
Pauli correction by the skin's own organ, and the transversal gate set** — fault-tolerance
on the geometry the substrate was born with.

## What ran

| stage | measurement |
|---|---|
| **encode** | `\|0_L⟩` = uniform over C⊥'s 8 words (0 + the 7 Fano line-complements — weights 0,4) at exact ray `2^{−3/2}`; +1 eigenstate of all 6 stabilizers |
| **logicals** | `X̄` = the foot line `{1,2,3}` carries `\|0_L⟩` to the orthogonal coset `\|1_L⟩`; `Z̄` eigenvalues exactly ±1 |
| **transversal H** | `H^⊗7\|0_L⟩ = \|+_L⟩ = (\|0_L⟩+\|1_L⟩)/√2` *exactly* — uniform over all 16 codewords of C; the self-dual CSS structure (same H both sides) is what makes transversality native |
| **syndrome = measurement** | inject `X₅`: the three Z-stabilizers measure `{−1,+1,−1}` deterministically (P ∈ {0,1} exactly) → bits `101` = **the broken qubit's own Fano index**. `octonion-skin.syndrome` decodes identically — the same organ, lifted to amplitudes |
| **correction** | **all 21 single-qubit Pauli errors** restored to the original ray *exactly* (inner product = 1): X via Z-syndrome, Z via X-syndrome (the self-dual organ reads both channels), Y as XZ — its `i` is the ray's scalar, projectively invisible |
| **transversal CNOT** | 7 pairwise flips between two Fano blocks implement the full logical truth table on the cosets, at exact amplitude |
| **honest boundary** | two errors `X@3, X@5` → syndrome reads `3⊕5 = 6` — the code corrects the *wrong* qubit, leaves the state corrupted. **d=3 is real, not assumed.** |

## Why this stone is heavier than the rest

This is the first probe where **three organs already in the corpus did the work**: the Fano
plane (the qubits *and* the checks — the geometry is the Tanner graph), `octonion-skin`
(the Hamming(7,4) decode = the syndrome→point map, unchanged from the classical layer),
and the exact-amplitude register (the mechanics). Nothing was imported but the ring itself.

And it lands the fault-tolerance claim the magic arc kept circling: the corpus doesn't
just *mint* and *spend* magic — it can now **protect** a logical qubit and *compute on it
protected* (transversal H, CNOT). The full loop — encode → inject → measure → decode →
correct → compute — ran at exact amplitude.

## The honest residuals

- **Noise-free by construction**: the environment injects only what we inject. The probe
  measures fault-tolerance's *structure* — that the mechanism runs exactly — not device physics.
- **d=3**: one error corrected, two fool it — measured, not assumed.
- The decode was exercised on the bit-channel the skin already owns; the novelty is that
  the *same function* is the amplitude layer's decoder — the skin's `correct` is literally
  the quantum correction with the amplitudes factored out.

## The arc

mint → extract → transport → spend → concentrate → employ (√N, period-4) → **protect**.
The unit is quantum (fanobit, 4 coherent qubits); the algorithms run in its own currency
(fanobit-Grover); and now the register's information survives error by the corpus's own
error-correction organ, on the geometry its matroid is built from.
