# THE-2160-CODE — the shell mod 2 is the 135-point singular quadric; G = 2·Ω⁺₈(2) verified

**Verdict: 5/5 GREEN.** `node THE-2160-CODE.probe.js` (~4 min)

The mod-2 question asked by the binary-notation reading: what does the
2160-shell look like in `Λ/2Λ ≅ F₂⁸`? Answer — it **is the singular quadric**,
and the group identification is now rigorous.

## The lattice, verified

The E8-standard basis `B` in our very coordinates: det = −1, Gram matrix =
the E8 Dynkin diagram. All 240 root left-mults preserve `Λ = Z·B`
(TC1: 1920/1920 basis images integral) — the group IS a lattice group after
all (the earlier "mults don't preserve the lattice" was measured against the
*octavian-integer* criterion — a different lattice).

## The code

- **2160 → 135 classes, exactly 16-to-1, all singular** (TC2). The mod-2
  image of the E8 second shell is the **nonzero singular quadric** of the
  plus-type quadratic space — the 135 points where `Q(x) = |x|²/2 ≡ 0 mod 2`.
- **Transitive** (TC5): the group acts on the whole 135-quadric as one orbit.

## The isomorphy — verified, not order-matched

The mod-2 action of the 240 generators, computed as permutations on the 135
classes, generates a group of order **174,182,400** (Schreier tower
`135·70·36·8·8·4·2`) — **the simple group Ω⁺₈(2)**. The kernel is exactly
`{±I}` (TC4): `−I` fixes every class because `−1 ≡ 1 mod 2` — the
characteristic-2 sign collapse.

```
G (348364800) --mod 2--> Ω⁺₈(2) (174182400) --faithful on--> 135 quadric
      |G| = |W(E8)+| · kernel {±I} · image = the simple group
   => G ≅ 2·Ω⁺₈(2) = W(E8)+ — VERIFIED STRUCTURALLY
```

This upgrades THE-ROOT-ACTION's order-match to a certified identification:
the group is a double cover of the mod-2 orthogonal simple group — exactly
the even Weyl group of E8.

## The binary-notation payoff

The user's reading — "2+2 and 2·2 differ in binary; multiplication is the
magnitude axis" — is now a measured group-theoretic fact:

- The mod-2 quotient kills exactly `{±I}` — **the sign is what binary
  can't see** (the char-2 residue drops it, per the atlas).
- The orbit stratifications (shell-4's `240 ⊕ 17280` split on `2×`-descended
  vs primitive) are the *integral* shadow of this same mod-2 grading — the
  multiplication-by-2 magnitude axis is literally `Λ ⊃ 2Λ ⊃ 4Λ ⊃ …`, and the
  orbits read which rung a vector first appears on.
- The second shell is a **16-fold uniform cover** of the singular quadric —
  the Fano's incidence code, at E8 scale: 135 quadric points ↔ the simplex
  structure that the sign-gates already minted in THE-FOUR-LINE-GAP.

Named continuations: THE-CLASS-16 (structure inside a 16-fold fiber — why 16?),
THE-QUADRIC-POINTS (what the 135 classes are geometrically — ovoids/spreads?),
THE-RIGHT-MULT-GROUP (is ⟨R_s⟩ a second W(E8)⁺?).
