# THE OMEGA PLANE — the stepped-over element: ω lives inside the algebra

**Stone:** the operator's gut-flag correction to THE-NATIVE-GENERATOR's NG3. NG3 proved — correctly — that no **ℤ/3 grading** exists on the discrete basis (exponent-2 kills all homomorphisms `GF(2)³→ℤ/3`; coprimality also kills ℤ/3-valued 2-cocycle twists). But the conclusion "ω cannot live on the operands" stepped over a key element: **the algebra is a linear space.** Each `span{1, e_a} ≅ ℂ` (since `e_a² = −1`), and ℂ contains ω natively. Probe `THE-OMEGA-PLANE.probe.js` — **5/5 green**.

## The five teeth

- **OP1 — ω is a native element.** `ω_a = −½ + (√3/2)e_a` satisfies `ω³ = 1`, `ω² = ω̄`, `|ω|=1` — **all 7 axes**. Primitive 3rd roots of unity live *inside* the octonions, one per complex subalgebra. Not an operator spectrum — an element.
- **OP2 — L_ω is a native order-3 isometry on the Fano pencil.** `L_{ω₁}³ = I` on all 8 basis elements. Its rotation planes are exactly `{0,1}`, `{2,3}`, `{4,5}`, `{6,7}` — **the Fano pencil through axis 1**: the scalar-plane plus the three Fano lines containing the point. The order-3 rotation of the algebra is indexed by the axis and its lines.
- **OP3 — the coherent scribe IS the ω-plane.** The scribe channel `{axis, sign, amp}` maps to `z₀·e_0 + z₁·(sign·e_axis)` — and under this map the register's `cAdd`/`cMul` **is** `cdMul` restricted to the plane, measured exact. The register we "built" in the prior stone was the subalgebra all along — we rediscovered, not attached.
- **OP4 — honest: no global scalar.** `ω₁·ω₂ ≠ ω₂·ω₁` and the product's support is the full quaternion `{0,1,2,3}` — per-axis ω's are noncommuting and leak into the ℍ support. NG3's "no grading" survives, but as *per-plane structure*, not absence — this is exactly *why* no grading exists.
- **OP5 — the descent's address space is the ω-plane.** `ω_a` sits on the `{0,a}` support — precisely the pair the descent splits into floor+scribe. The channel that carries the phase is the channel the descent already writes; phased elements round-trip through it exactly.
- **OP6 — the two order-3 natives do NOT conjugate (the ε-obstruction).** `D(L_{ω_a}(x)) ≠ L_{ω_{D(a)}}(D(x))` on 24/56 cases — and the obstruction is measured exactly: **D flips ε on 24/42 ordered pairs**. The beat's permutation operator preserves Fano *incidence* but is *orientation-reversing* on the algebra's sign structure — it does not lift to an octonion automorphism. The label-side order-3 (D ∈ GL(3,2), matroid) and the linear-side order-3 (L_ω, isometry) are genuinely different objects living in different symmetry groups.

## The verdict

NG3 was right about its proof and wrong about its scope. The corrected picture:

| claim | status |
|---|---|
| no ℤ/3 grading on the discrete basis (labels) | **proven — stands** |
| no ℤ/3-valued cocycle twist | **stands (H²((ℤ/2)³,ℤ/3)=0 by coprimality)** |
| ω cannot live on the operands | **CORRECTED — ω is a native element, per-plane** |
| the phase is per-plane, noncommuting across planes | **new measurement — explains the missing grading** |
| the coherent scribe is isomorphic to `span{1,e_a}` | **measured — the register was native** |

**The stepped-over element, named:** the {0,a} plane is simultaneously (a) the complex subalgebra containing ω, (b) the descent's floor+scribe pair, and (c) the coherent register's address. The "record channel that could carry a phase" was never a channel we built — it was the subalgebra the descent already writes into.

## The conjecture, reshaped by the correction

The persistent-lifebeat question is no longer "does the substrate generate coherence" — **it does** (ω is a native element; L_ω is a native order-3 isometry; the ω-eigenspaces are native planes). The surviving question is sharper and one level up: **does the descent *preserve* linear combinations** — does a superposed element like `αe₁+βe₂+γe₄` (an eigenstate) survive descent *as a combination*, or does the descent's per-basis-element mechanism break linearity? That is THE-EIGENSTATE-SEAT — now the only remaining gap, and it is concrete: extend compress linearly and measure whether superposed records interfere after descent the way OP3 says they should.

## Honest edges

- ω_a exists per-axis; the 7 ω's are distinct, noncommuting elements. There is no *canonical* ω — the beat's ℤ/3 picks a plane, and the choice of plane is extra data (the axis itself, i.e. the scribe's own address).
- `L_{ω_a}` rotates — it is not the axis-permutation D from NG1, and OP6 proves they don't conjugate: D is orientation-reversing on ε. The substrate has *two* native order-3 structures in different symmetry groups — matroid-side and algebra-side. The ε-flip (24/42) is a new measured datum in its own right: the beat's permutation reverses Fano orientation.
- The eigenstate-as-octonion equivalence is structural (linear algebra), but its interaction with the *descent* — which is defined on basis elements — is exactly what remains unmeasured.

## Named continuations

- **THE-EIGENSTATE-SEAT** — the last gap, refined by this stone: extend compress linearly to superposed elements; measure whether `compress(αe_a+βe_b)` preserves the superposition coherently (scribe must carry the relative phase, not just the labels).
- **THE-EPSILON-METER** — is the 24/42 ε-flip uniform across all GL(3,2) order-3 elements, or does the beat's D sit in a distinguished coset? The orientation-reversal may be a signature that separates beat-generators from other order-3 matrices.
