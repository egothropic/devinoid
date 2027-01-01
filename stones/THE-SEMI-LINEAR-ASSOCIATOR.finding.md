# THE SEMI-LINEAR ASSOCIATOR — the two classes split on trilinearity itself

**Probe:** `THE-SEMI-LINEAR-ASSOCIATOR.probe.js` — 5/5 green.
**Tier:** derived + measured (exact factorization, all 512 triples).
**Answers:** the open thread from THE-RIVAL-CLASS — is the rival's
associator a form-with-a-kernel? Yes, in a sharper sense than
conjectured: it is **linear in exactly one slot**.

## What was measured

**SA1–SA2 — the slot census.**

```
associator linearity, defects / 2058 per slot:
              slot 1   slot 2   slot 3
octonion        0        0        0      — the determinant: fully trilinear
rival         864        0      864      — EXACTLY ONE linear slot
```

The octonion's `P` is the unique nonzero alternating trilinear form
on `F₂³` (the determinant, `Λ³ = F₂`). The rival's `P` is linear in
the **middle argument only** — a semi-linear cubic.

**SA3 — the exact factorization.**

```
P(a,b,c) = parity(b & J(a,c))     on all 512/512 triples
```

where `J : Sym²(F₂³) → F₂³` is symmetric and **nonlinear**
(296/512 additive pairs). The associator is a linear functional
in `b` evaluated at a quadratic map of the outer pair — not a
form, but a form-valued pairing.

**SA4 — the kernel lives in the pairing.** `J(a,c) ≠ 0` iff `a,c`
lie in the **same coset** of the hyperplane `ℓ(x)=x&1` — both odd
`{1,3,5,7}` or both in `{2,4,6}` — and `J(a,a)=0`. No element is
individually radical (every nonzero `a` fails somewhere), but the
**pairing** has a kernel: the associator never fires across the
`L/(L+1)` boundary. The support count is then exact:

```
nonzero-J outer pairs:  12 (odd) + 6 (even) = 18
valid b per pair:       4 of 7 (a linear functional's off-kernel)
total failures:         18 × 4 = 72   ✓ the census explained
```

**SA5 — the surviving symmetry is the flexible law.** The octonion's
`P` is invariant under all swaps (fully alternating). The rival's
keeps **exactly `swap13`** — `P(a,b,c)=P(c,b,a)` on 343/343 — the
outer-pair symmetry of the flexible identity `x(yx)=(xy)x`; the
swap12/swap23 symmetries die (247/343) with the lost linearity.

## The verdict

The family's two isomorphism classes split on **exactly one
property — how many of the associator's slots are linear**:

```
octonion:  3 linear slots — P ∈ Λ³(F₂³) = {det}   (a FORM)
rival:     1 linear slot  — P = ⟨b, J(a,c)⟩       (a form-valued pairing)
```

And the consequences cascade in order: full trilinearity ⟹ the
symplectic-cubic-space axioms ⟹ code loop ⟹ Moufang ⟹ class-2
extraspecial Mlt ⟹ polar geometry ⟹ the fault-tolerance seat.
One linear slot breaks the chain at the first link — no form, no
code loop, no Moufang, a class-≥3 Mlt, no polar space.

The earlier conjecture is confirmed with a correction: the rival's
associator doesn't have a radical **element** — it has a radical
**relation**. The kernel is the coset-boundary: `P` is blind to
pairs that cross `ℓ=0 / ℓ=1`. In that precise sense, the rival's
associator *is* a form-with-a-kernel — the kernel being half of
`Sym²(F₂³)`.

## The deep reading

Alternativity survived the rival (`x(xy)=(xx)y` held for all 112
signings) — but trilinearity did not. So within the signature
family, **the alternative law alone doesn't imply a code loop**:
the gap between alternative and Moufang is exactly the gap between
"the associator exists" and "the associator is a form." The
octonion is the member where the noise organ became fully
linear — and everything downstream (the group shrinking to
class-2, the polar space descending, the stabilizers appearing)
follows from that linearity.
