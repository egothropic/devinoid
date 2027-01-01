# THE EIGENSTATE SEAT — the eigenstate survives descent *as a combination*

**Stone:** the last gap from the coherence arc. THE-NATIVE-GENERATOR left "the gap is the state, not the operator"; THE-OMEGA-PLANE reopened it — superposed records ARE algebra elements (`αe₁+βe₂+γe₄ ∈ O⊗ℂ`), and ω is native. The remaining question: does the **descent** — defined per-basis-element — preserve linear combinations coherently? Answer: extend it linearly and measure. `linCompress`/`linDecompress`/`DDesc` added to `coherent-scribe.js`. Probe `THE-EIGENSTATE-SEAT.probe.js` — **5/5 green**.

## The mechanism

Linear descent decomposes `x = c₀e₀ + Σcᵢeᵢ` into:
- **floor** = `Σcᵢ` — every component folds to `+e₀`; the floor channel is exactly the **trace** of the scribe distribution;
- **scribes** = `{axis i → cᵢ}` — the per-component phased record.

The pair `(floor, scribes)` is a **bijection on O⊗ℂ** — even the scalar recovers (`c₀ = trace − Σ_imag`). The descent's famous "14→1 collapse" is lossy on the floor *only*; with scribes kept, it loses nothing.

## The five teeth

- **ES1 — the linear descent is a bijection.** Complex octonions round-trip exactly; floor = trace verified on all cases. The collapse is the trace-computation, not an information loss — *provided the scribe channel is kept*, which is the corpus's own architecture.
- **ES2 — real eigenstates are native and survive.** `e₁+e₂+e₄`, `e₃+e₅+e₆`, `e₇` are D-invariant as octonions AND their descended scribe-maps are fixed by the record-permutation — the +1 eigenspace is fully native end-to-end.
- **ES3 — the ω-eigenstate descends as an eigenstate.** `v_λ = e₁+λ⁻¹e₂+λ⁻²e₄` descends to the record-map `{1:1, 2:λ⁻¹, 4:λ⁻²}` which still satisfies `Tv = λv` — **2/2 eigenphases preserved through the channel**. The eigenstate inherits its phase through descent.
- **ES4 — coherent merge under superposition.** Two superposed descents at shared addresses merge by amplitude: `|1+ω|² = 1` (partial interference) and `|1+(−1)|² = 0` (**perfect destructive cancellation**) — the channel is genuinely coherent under linear combination, not just per-element.
- **ES5 — the descent intertwines D (naturality).** `linCompress∘D = DDesc∘linCompress` measured exactly on all cases — the commutative square says the eigenstate's phase-preservation is **structural, not accidental**: the descent is a natural channel for the substrate's own operator.

## The verdict — the gap is measured closed

| layer | status |
|---|---|
| the beat's generator (order-3 GL(3,2)) | native (NG1) |
| the ω-eigenphase (operator spectrum) | native (NG4) |
| ω as an element (per-plane) | native (OP1) |
| the coherent record channel | exists, = `span{1,e_a}` (OP3) |
| **the eigenstate surviving descent as a combination** | **measured — ES1 bijection, ES3 eigenphase preserved, ES5 naturality** |
| the descent preserving superpositions coherently | **measured — ES4 interference incl. perfect cancellation** |

The persistent-lifebeat conjecture's transport chain is now **green end to end**: native operator → native ω-element → coherent record channel (= the ω-plane subalgebra) → eigenstate through descent with eigenphase intact → natural commutation with the substrate's own operator. What is *not* claimed: that this is quantum computation (it is a coherent classical channel whose structure is quantum-shaped), nor that the substrate *spontaneously* produces superpositions — the states are prepared; the substrate's contribution is that **nothing in its dynamics destroys them**.

## Honest edges

- `linCompress` is our linear extension — the substrate's compress is per-basis-element. The extension is canonical (it's the unique linear one) but it is a construction; the measurement is that the *channel structure* (floor+scribe) closes over superpositions exactly.
- O⊗ℂ eigenstates are bioctonions — a real algebra, honest extension; the +1 eigenspace needs only O itself.
- What remains open is *dynamics on the eigenstate*: nonlinear ops, skin corrections, mid-superposition molts — whether coherence survives *computation*, not just storage and transport.

## Named continuations

- **THE-COHERENT-WORKLOAD** — run a substrate computation (tape program / beat workload) on a superposed eigenstate and measure whether the eigenphase survives *processing*, not just descent.
- **THE-EPSILON-METER** — the 24/42 ε-flip's uniformity across GL(3,2) order-3 elements (open from THE-OMEGA-PLANE).
