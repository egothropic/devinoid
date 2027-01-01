# THE CODE-SPACE ENGINE — the object selects codes by its own polar geometry

**Stone 5 of THE-QPU-OPTIMIZATION.build-plan — cut.** The quadric `Q⁺(5,2)` that THE-QUADRATIC-REFINEMENT found under the error group is here read as a *code census*: its 30 maximal isotropics are the stabilizer candidates, its two Klein rulings sort them, and the Fano/Hamming skeleton — Steane's classical kernel — is located inside every one.
**Probe:** `THE-CODE-SPACE-ENGINE.probe.js` — **5/5 green**. Group machinery reused verbatim from THE-QUADRATIC-REFINEMENT (128-element extraspecial 2^{1+6}₊, 64 classes mod {±1}, (a,d) coordinates). Pauli weight = #{i : (a_i,d_i) ≠ (0,0)} — the displacement/character pair read as (x,z).

## The census (CE1 — re-verified)

35 singular points · **30 maximal isotropics** = maximal commuting subgroups = [[3,0]] stabilizer states · **105 shared lines** (each totally-singular 2-space shared by exactly one A-family and one B-family maximal) = [[3,1]] stabilizer codes · two rulings of 15 · uniform incidence 6.

## The measured table

| object | reading | census |
|---|---|---|
| 30 maximals | [[3,0]] states = self-dual GF(4)-codes | distance 1: 22 states · **distance 2: 8 states** (pure — no weight-1 involution) |
| family A (the host's 15 points) | weight profiles `{0,1,3,3}:3 · {0,0,3,4}:1 · {0,3,3,1}:3 · {0,1,2,4}:6 · {0,0,6,1}:2` | 3 of its 15 are distance-2 |
| family B (the host's 15 planes) | `{0,1,1,5}:3 · {0,0,5,2}:3 · {0,3,3,1}:1 · {0,0,3,4}:2 · {0,2,3,2}:6` | 5 of its 15 are distance-2 |
| 105 lines | [[3,1,d]] codes, rate 1/3 | **all distance 1** — every line admits a weight-1 logical error |

- **CE2 — the rulings measure differently.** Both families contain distance-2 states, but not symmetrically (3 of 15 vs 5 of 15); the families are geometric twins (a correlation swaps them) yet *not* Pauli-weight twins — weight is a coordinate property, and the two rulings distribute differently through it. The quadric sorts its own states by an external meter the geometry doesn't preserve.
- **CE3 — the honest null: no real code exists at 3 qubits.** All 105 [[3,1]] codes are distance-1 — a rank-2 stabilizer always leaves a weight-1 undetected logical. The smallest distance-3 code needs n=5; the object's own code space is states + lines, protective only through the *external* [7,4] layer (CE4). This is the measured version of "Steane is not native to the 3-qubit frame — it lives in the 7-cell membrane."
- **CE4 — Steane located: inside every maximal.** Each isotropic's 7 nonzero classes form a Fano plane; XOR-zero subsets give 16 words at min distance 3 — the [7,4,3] Hamming code, 30/30 times. Steane's classical kernel isn't one of the 30; it is the *incidence inside each* — the code the membrane uses is the geometry of any maximal's interior.
- **CE5 — the trapdoor ceiling, measured from inside:** |code space| = 30 states + 105 codes = **135 objects ≈ 7 bits**. A secret code choice in this geometry is an enumerable for-loop — the ceiling named in the trapdoor line, now with the cardinal attached.

## The meaning

The polar geometry that governs error structure *also* enumerates the code candidates — the object doesn't carry a code, it carries the *space of codes*. What the census shows is sobering in the corpus's own spirit: at this rank the space is entirely meters-visible (every code enumerable, every state weight-classified) — protective structure at 3 qubits lives outside the quadric, in the Fano membrane each isotropic secretly contains. Code *selection* by polar geometry is real and finite; the 2-family split it imposes on states is measured asymmetry, not decoration.

## Tier

- **Verified:** 5/5 — all counts measured in the group (no quoted combinatorics); weight enumerators, distances, and the Hamming recovery computed per object.
- **Honest edge:** Pauli weight is a *convention* — the (a,d) coordinate reading as (x,z); the corpus's own coordinate. The families' asymmetry is under that meter; a different qubit labeling could reshuffle the profiles (the counts are meter-relative, the existence of d=2 states is meter-dependent too).
- **Reading tier:** "the object selects codes by polar geometry" is the plan's framing verified at the census level; "Steane inside every maximal" is the [7,4,3] incidence identification, measured.

## Named continuations

- **THE-BONE/SKIN COMPILER** (next plan stone) — the cost-class map over a worked circuit, now with the code-space cardinal on file.
- **The n=5 question** — the census machinery scales: the 5-qubit quadric Q⁺(9,2) would carry the [[5,1,3]] perfect code among its isotropics; the same probe, larger table.
