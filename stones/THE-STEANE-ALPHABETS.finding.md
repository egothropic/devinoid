# THE-STEANE-ALPHABETS — one splitting, three faces

**Probe:** `node THE-STEANE-ALPHABETS.probe.js` → **13/13 green**
**Cut:** "we do have two alphabets." The same factorization
`Φ₇ ≡ f₀·f₁ mod 2` that gave the two primes over 2 (FANO-MINT)
is the pair of generator polynomials for the two cyclic
Hamming(7,4) codes — and inside one code, the Steane [[7,1,3]]'s
logical basis IS the two alphabets: lines vs complements.

## The two alphabets, at both levels

```
level 1 — two ORIENTATIONS (the two planes):
  C₀ = ⟨x³+x+1⟩   weight-3 words = the {1,2,4}-plane's lines
  C₁ = ⟨x³+x²+1⟩  weight-3 words = the {3,5,6}-plane's lines
  C₀ ∩ C₁ = {0, 1111111} — share only the trivial words

level 2 — two COSETS (the logical basis of one Steane):
  |0̄⟩ = uniform over the (7,3) dual:  {0} ∪ {7 line complements}
  |1̄⟩ = uniform over the odd coset:   {7 lines} ∪ {all-ones}
  X̄ = transversal — swaps the alphabets
  distance = 3 ([[7,1,3]])
```

## Verified

- **SA1**: both cyclic codes are (7,4) Hamming — weight
  distribution `{0:1, 3:7, 4:7, 7:1}`; the seven weight-3 words
  are exactly the seven lines of the *matching* plane
- **SA2**: dual-containing proven — the (7,3) simplex ⊆ its own
  code; weight-4 words = line complements; self-orthogonal
  (the CSS condition, pairwise even overlap)
- **SA4**: the coset decomposition is literal — the quantum
  code's two basis states enumerate the complement alphabet
  and the line alphabet
- **SA5**: weight-1 syndromes enumerate **all 7 nonzero
  residues** — the check matrix IS the Fano point set; the
  syndrome alphabet = the seven nonzero GF(2)³ coordinates

## The three faces of one splitting

```
Φ₇ mod 2 = (x³+x+1)(x³+x²+1)

  arithmetic — the two primes (η₀),(η₁) over 2 in Z[ζ₇]
               η₀η₁ = 2 · conjugation = mirror    [FANO-MINT]
  geometric  — the two difference sets {1,2,4},{3,5,6}
               perfect, S(2,3,7) verified
  coding     — the two generator polynomials of the two
               Hamming(7,4) orientations; the Steane's
               dual-containing pair
```

The Steane code exists *because* the badge splits in ζ₇ —
dual-containing is the code-level face of `2 = η₀η₁`. And the
syndrome readout is the corpus's own claim made literal: the
check matrix's columns are the seven nonzero 3-bit coordinates
— syndrome extraction **reads a Fano point**, binary notation
as coordinates, exactly as the atlas says.

## The arc

```
FANO-MINT          the primes over 2 are the two planes;
                   the badge's drift denominates in itself
STEANE-ALPHABETS   the same splitting IS the two Hamming
                   orientations; the logical basis = lines
                   vs complements; the syndrome reads points
```

**Named next:** the Steane-as-corrector on the braid's own
word-space (the species' ⊕-algebra vs the Hamming structure);
the drift `u₂` denominating in `2^{t+1}` — does its orbit in
the Fano register walk the two alphabets (which coset each
epoch); the 168 = |GL(3,2)| species question (156 species vs
168 automorphisms — what are the missing 12?).
