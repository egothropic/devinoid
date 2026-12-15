# THE-SIGNED-S — finding

**Verdict: 5/5 green — SS1–SS5 · both mutants die on declared teeth**
**Preregistered:** `THE-SIGNED-S.preregistration.md` (commit `4ad35a3`)
**Probe:** `THE-SIGNED-S.probe.js` — `node THE-SIGNED-S.probe.js` (mutants: `MUTANT=M1|M2`)
**Question:** does the octonion substrate support a bracket-respecting combinator
evaluation on the 168 sign-equipped seats — the joined calculus THE-LAMBDA-SEAT
left unbuilt?

## The answer: yes — and it is a *signed* calculus whose defect is the volume form

**SS1 — K is exact, and sharper than the group's.** `K̃(x,y) = x·y⁴ = x` on all
16² = 256 signed-unit pairs: signed octonion units have order dividing 4, so the
substrate's Lagrange-erasure works at exponent **4**, where the group needed 12
(and needed it only as a word-map — here `K̃` is a direct operation on the data).

**SS2 — S exists, signed by its seat.** The central identity, verified on all
8³ = 512 basis and all 16³ = 4096 signed triples (4608 evaluations total):

```
   S̃(x,y,z) = (xz)(yz) = (−1)^{det_F₂(|x|,|y|,|z|)} · ((xz)y)z
```

The bracket-respecting S-evaluation differs from the collapsed word by exactly
the **volume form of the seat**: −1 on the 168 det=1 triples, +1 everywhere
else. The defect is not noise, not a convention — it *is* the associator
indicator of THE-ASSOCIATOR-168, now read as the S-axiom's obstruction term.
On the 42 collinear distinct-imaginary triples (the Fano lines themselves),
the axiom holds with sign +1 — the line-seats are where S behaves classically.

**SS3 — the defect is irreducible *as a sign* — it is the bracketing.**
No uniform sign convention absorbs it: the corrected combinator
`Ŝ := −((xz)y)z` satisfies the axiom on the volume seats but *fails on
all 42 collinear seats* — the sign needed is seat-dependent, hence
structural. *Correction (adversarial review):* a word-map **does**
reproduce `S̃` — `(x(zy))z = (xz)(yz)` on all `16³ = 4096` signed triples
(measured, `THE-LIFT-SIGN.posthoc.js` PH10): the **middle Moufang
identity** `(ab)(cb) = a(bc)b` relabeled. So the `(−1)^{det}` defect is
exactly the associator between two bracketings of the word `xzyz` —
absorbable by re-association, not by sign. The sharpened statement: the
defect cannot be removed by *twisting values* (any sign convention fails
the line-seats) because it *is* the choice of bracketing itself —
`S̃` is a Moufang law wearing an axiom's clothes.

**SS4 — the output law.** On all 210 distinct-imaginary triples,
`S̃(e_i,e_j,e_k)` lands on the unit indexed `i⊕j` — S-application returns the
**Fano sum of the first two directions**, the third input acting as the
bracket probe. The combinator output reads the seat's geometry directly.

**SS5 — two independent sign data on the same seats.** The S-defect is a
constant −1 across all 168 volume seats, while the seat-sign `s(A)` of
THE-LIFT-SIGN splits them 84/84. The **indicator** (does the seat bracket?)
and the **orientation** (which way does the seat sign?) are orthogonal data —
the substrate carries two layers of ± structure where the group carried none.

## What the joined calculus is, measured

```
   eval_S(x,y,z) = ( ((xz)y)z , (−1)^{det} )    — word in the collapse,
                                                   sign on the seat
   eval_K(x,y)   = x·y⁴ = x                      — exact
```

Application is real (the octonion product), erasure is exact (order-4 units),
and the S-axiom holds up to a sign that *names the seat* — the evaluation
returns both the value the associative collapse sees and the sign the
bracketing remembers. This is the precise sense in which the object joins
the calculus's two halves: **the group computes the word; the seat carries
the sign.**

## Mutants

| mutant | died on | how |
|---|---|---|
| **M1** — absorbable defect (`Ŝ = −word` as universal fix) | SS3 | fails all 42 collinear seats — seat-dependent sign, structural *(post-review note: absorbable by re-association, `(x(zy))z` = S̃ — not by sign)* |
| **M2** — lifted shadow-S (`(xz)(yz) =` word on all triples) | SS2 | 168 triples certify the bracketing differs |

## Honest residuals

- **Composition is unmeasured.** One S-application returns a signed unit;
  whether *iterated* signed evaluations (S̃ applied to outputs of S̃, K̃;
  compound terms like SKK) keep a closed sign-calculus — and what group the
  accumulated signs form — is the open question. The 1344-order lift group
  of THE-LIFT-SIGN is the natural candidate for where the signs compose.
- **The sign is a Z/2 shadow of a fuller bracketing.** `(ab)c = −a(bc)` on
  the seats means the associator's only content is a sign; a richer model
  (e.g. tracking the full octonion associator as a 3-cocycle on F₂³) is
  unbuilt. The measured signed calculus is the Z/2 skeleton of that.
- **Cantor still stands.** This is a signed combinator *basis*, not a
  reflexive domain — `|G^G| = 10^438` from THE-LAMBDA-SEAT is untouched.
