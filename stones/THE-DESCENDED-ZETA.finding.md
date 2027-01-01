# THE-DESCENDED-ZETA — the descended object's zeta, fully certified

Addendum to THE-SPLIT (cite-walk, same vein). The one open arithmetic
piece — `det_325sym` — is identified: it was already computed and
certified by the corpus under quotient/twist vocabulary, before the
descent picture existed.

## The identification (numeric, ratio 1.00000000 at all samples)

```
det_325sym(z) = q325(z)      crt650/q325_coeffs.txt   (degree 809)
det_325anti(z) = twist826(z) crt650/twist826_coeffs.txt (degree 826)
q325 · twist826 = f650       (809 + 826 = 1635 ✓, product exact)
```

**The corpus's `det_650 = det · det_twisted` split was always the
Sunada split under `−I`.** The "quotient determinant" q325 is the
symmetric-isotypic factor; "twist826" is the antisymmetric one.
The vocabulary predates the reading — the measurement was already
integer-exact.

## The descended object's zeta — complete

```
ζ_410(z) = det(I − z M_410) = f48 · f37 · q325

   f48   degree 188   the ego-block (rational locus, carried whole)
   f37   degree  78   the descended inner-cycle  = (z−1)²(z²+z+1)²·g72_6
   q325  degree 809   the halved bulk            (certified, crt650)
```

Total degree 1075, every factor an integer polynomial on file.

## And the closed sector's zeta, split two ways

```
det_closed = f48 · f74 · f650                    (block product)
           = f48 · [f37 · (f74/f37)] · [q325 · twist826]
           =  ζ_410  ·   f37^anti  ·  twist826
              └─ descended ─┘└──── twisted cofactor (deg 904) ────┘
```

Degree check: 1075 + 904 = 1979 = 188 + 156 + 1635. ✓

The earlier refinement from the factor file: `f74 = f37·f37anti`
means `f37anti` differs from `f37` by swapping **`g72_5 ↔ g72_6`** —
the two degree-72 twin factors split across the two characters of
`ℤ/2`. The twins are Galois-paired: sym carries `g72_6`, anti carries
`g72_5`.

## The campaign's arithmetic, closed

```
base              x* (∞), ⍼ (2) — generic over the spectrum    T1, T2
ramification      {2} core / {2,5} whole                       T3
twist             φ inside the recursion law (order 2 = quad)  DESCENT
descent           410-quotient {48⊕325⊕37}, effective          QUOTIENT
Galois            ⟨−I⟩ = Z(Q8); deck ≡ −I (sheets = conjugates) SPLIT
conjugate         P̄ = R_{-I}(P), a sibling sheet, 772 shared   CONJUGATE
rational locus    the ego-core                                 QUOTIENT
descended zeta    f48 · f37 · q325 — every factor certified    THIS
extension sector  168 cross-sheet pairs, pure source (5², +37) CONJUGATE
```

Every named piece of the quadratic-descent anatomy is now green and,
where a zeta is concerned, integer-certified. Remaining opens are
outside the descent vein: the `f_1533` core's irreducibility (open in
THE-650-DETERMINANT), the 156-vs-168 species question, the multi-adic
braid.
