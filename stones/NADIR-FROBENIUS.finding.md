# NADIR-FROBENIUS — the skin's flip IS Frobenius; the Nadirs are its maximal depths

**5/5 green.** `node NADIR-FROBENIUS.probe.js` (voodoo_chess_club/). The
companion stone to the shtuka paper's negative: THE-DEVINOID §11
measured *no Frobenius tower on the object's states* (the twist φ is
order-2, constitutive). This stone locates where the Frobenius actually
lives — one level down, in the addressing — and finds it is exactly what
makes a Nadir a Nadir.

## The identification (NF1, explicit)

The binary-i flip — the doubling on the skin group `ℤ/(2^n−1)` — **is**
the Frobenius automorphism of `𝔽_{2^n}/𝔽_2`, read on exponents. Verified
on explicit fields at every element, not by analogy:

```
build 𝔽_{2^n} mod irreducible, primitive generator g:
    (g^a)²  =  g^{2a mod (2^n−1)}    for every a, n = 3,4,5,6,7
```

Squaring the field element is doubling the skin exponent. The corpus's
"flip" and the field's Frobenius are the same map; `nadir-sync`'s flip
orbits were Frobenius orbits all along.

## What the Nadirs are (NF2–NF4)

```
NF2  maximal order ⟺ prime depth:
     Gal(𝔽_{2^p}/𝔽_2) ≅ ℤ/p acts with FULL period on every nonzero
     exponent ⟺ p prime — the Nadirs {3,5,7,13,17,19,31} are exactly
     the depths where the address Frobenius has no intermediate
     fixed field. (Composite depths 21,22,24,… correctly read ✗.)

NF3  the Nadir ladder is a BOUQUET, not a tower:
     for distinct Nadir primes p,q: (2^p−1) ∤ (2^q−1), so
     𝔽_{2^p} ⊄ 𝔽_{2^q} — the Nadir fields are siblings, never
     ancestors. Twenty-one pairs checked, zero nest.

NF4  the real fixed-field TOWERS live at composite depths:
     at n=6: period-1 orbit at x=63 (𝔽_2), period-2 at x=21 (𝔽_4),
     period-3 at x=9 (𝔽_8) — the chain 𝔽_2 ⊂ {𝔽_4, 𝔽_8} ⊂ 𝔽_64,
     each layer a short Frobenius orbit. The non-Nadir depths are
     where the tower anatomy exists at all.
```

## Scope (NF5) — the honest boundary

Two different maps on two different carriers:

| | carrier | map | order | role |
|---|---|---|---|---|
| skin Frobenius | address group `ℤ/(2^p−1)` | `×2` | `p` (full period) | *generates* the depth structure |
| Devinoid twist φ | 940 transfer states | octonion conj. | 2 | constitutive to the recursion law |

The paper's negative stands, sharpened: no *iterated* semilinear
endomorphism on the object's states. But the substrate's own Galois
structure is Frobenius-bearing at exactly the perfect depths — the
"object's Frobenius" is real and lives in the addressing, where it is
the generator of the Nadir structure itself.

## Tiers

- **Proven (arithmetic)**: NF1 identification, NF2 maximality, NF3
  bouquet, NF4 tower — all measured on explicit structures.
- **Reading**: that the skin-level Frobenius is the "right" Frobenius
  for the shtuka clause — it is *a* Frobenius (cyclic, semilinear,
  maximal at the Nadirs), but it acts on the addressing, not on the
  state dynamics the clause asked about. Whether the shtuka program
  would accept a Frobenius on the address level is a judgment call,
  flagged as such.

Cross-refs: `nadir-sync.probe.js` (the flip orbits, first measured),
`dorsal-nadirs.probe.js` (the perfect-station criterion),
`THE-TWIST`/`THE-U-TOWER` (the state-level negative),
THE-DEVINOID §11.
