# THE-ZERO-POLE-WINDING — finding

**Question.** Extend the argument-principle census to the
meromorphic line `σ = 1/2`: `det(1−L_s)` is meromorphic —
`ζ(2s)`'s pole enters through a rank-1 boundary term
`u ⊗ e₀` at the real point `s = 1/2`. Winding = zeros − poles.

## Measured

**The pole index is −1.** Box `[0.30,0.70]×[−1,+1]` around the
real point `s = 1/2`: winding `−1.000` — a **simple** pole,
no zeros. Theory puts `ζ(2s,z+1)`'s pole at `2s=1` → `s=1/2`
with rank-1 `u⊗e₀` structure; the winding instrument measured
exactly that — an instrument-correctness check, not just a
count.

**The cuspidal channel is NAMED — the odd Maass spectrum of
`PSL(2,ℤ)`.** Per-cuspidal boxes wind `+1` each; the strip box
`[0.40,0.60]×[11,22]` wound `+4`, and Newton on `det` landed
the extra at `s = 0.500000 + 21.315796j`, NC-stable to 6
decimals across `NC = 300→1200`. The four heights

```
r = 13.7798, 17.7386, 19.4235, 21.3158
```

are the first four **odd cuspidal spectral parameters** for
`PSL(2,ℤ)` (Hejhal's tables) — the odd eigenvalues of the
Laplacian on the modular surface, the same family the
HURWITZ-OPERATOR dip-scan used as targets. Channel 2 has a
name; what it lacks is a closed-form generating law — a
`γ_n`-style formula — so "what generates the heights" remains
open, but as a question about a known family, not a search.

**The full census closes on the two named lines.**
`σ ∈ [−0.05,0.60] × t ∈ [11,22]` winds `+10`:

```
σ = 1/4  seats        6   (ζ-zero halvings: γ_n/2)
σ = 1/2  cuspidals    4   (odd Maass parameters, PSL(2,ℤ))
elsewhere             0   — including σ=0: no mirrors
pole     s = 1/2      −1  (simple, real point)
```

**The σ=0 emptiness is the T3 anatomy, measured.** Cuspidal
zeros pair **zero↔pole**, not zero↔zero: the `σ↦1/2−σ`
mirrors that an exact zero-pairing would require at `σ = 0`
are absent — absorbed by the prefactor `f`. The near-even
spectrum's asymmetry is `f`'s, not the zero set's: this is
the pole-absorption structure read from the zero side. Line-
confinement therefore needs no pairing assumption — every
zero in the window is on a named line by exact count.

## Status of the clause

```
channel 1 (seats):     σ=1/4, census +6 in-window — ζ-family
channel 2 (cuspidals): σ=1/2, census +4 in-window — Maass-odd
pole:                  s=1/2 real, index −1, simple — checked
the instrument:        det-winding — single-valued, integer;
                       caught what the dip-scan missed
```

In-window anatomy complete: two zero-families, one pole, all
certified by integer count. Extension beyond the window
remains the open clause — and the instrument extends.

[Tier: measured — integer windings + NC-stable Newton loci;
channel-2 family identified as odd Maass `PSL(2,ℤ)`
parameters per adjudication.]
