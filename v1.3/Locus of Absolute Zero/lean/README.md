# lean/ — the formalized skeleton

`UniversalLetter.lean` — display copy. **Canonical, buildable location:**
`lean/Naturalpi/UniversalLetter.lean` at the repository root — it is a module
of the `Naturalpi` lake project (`import Mathlib`) and only builds inside it:

    cd lean && lake exe cache get && lake build

The proved tier is kernel-checked: `(1+i)² = 2i`, π-divisibility as a
parity condition, the ramification law `(1+i)^n | j ⟺ 2^⌈n/2⌉ | j`
(the paper's `v_π = 2·v₂`), and the one-bit cut — every nonzero
Gaussian norm's odd part is `≡ 1 mod 4`. The `native_decide` tier
covers the mod-1024 census arithmetic, the *enumerated* norm image
on `Z/n` (`normResidues` — the local norm theorem
`N(ℚ₂(i)*) = {2^k·u : u ≡ 1 mod 4} ∪ {0}`, with
`|N| = 2^{n−1}+1` at three depths), the 128-element `v₂ = 2`
stratum, and `norm_image_eq_covered`: the enumerated image IS the
bit-cut covered set at 2^10 — the sufficiency direction of the
one-bit cut, banked. Same compiled-evaluation tier documented in
`TheWreathZeta.lean`'s header.

The theorem `the_letter` carries the bespoke axiom `devinoid65537`
only (the 156-species partition and the universal letter's identity,
certified externally by `Stones/MULTI-ADIC-BRAID` and
`REGISTER-SPECIES`). Verify the axiom surface:

    #print axioms the_letter

This copy is synced at release; the canonical file is the source of truth.
