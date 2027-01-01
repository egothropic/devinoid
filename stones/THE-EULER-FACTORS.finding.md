# THE-EULER-FACTORS — the zeta's determinant factors itself

**`THE-EULER-FACTORS.probe.js` → 6/6.** In condensation order the transfer
matrix is block-upper-triangular — so `det(I−M(z))` is literally a **product of
local determinants**. The wreath zeta doesn't just have a clean critical circle
(THE-CRITICAL-CIRCLE); its determinant already carries a factor decomposition:

```
det(I−M(z)) = f_48 · f_650 · f_74 · f_37 · f_60² · f_2 · (1−z³)⁴ · 1⁵
```

## The six checks

| check | result |
|---|---|
| F1 condensation | 16 SCCs `[650,74,60,60,48,37,2,1×9]`; 9301 cross-edges, **0 backward** → exact factorization by permutation similarity |
| F2 Perron owner | the pole `z* = 0.4387957933` belongs to the **48-block** — the smallest nontrivial factor owns the growth |
| F3 pole ladder | `0.4388 < 0.4884 < 0.5676(×2) < 0.6918(×2) < 0.7937 < 1.0(×4)` — all non-Perron poles strictly outside |
| F4 multiplicities | the two 60-blocks: identical edge/Δ-multiset **and** ρ-curve (<1e-16); the 74- and 37-blocks share one Perron curve — **internal factor duplication** |
| F5 exact subfactors | four singleton Δ=3 self-loops → `(1−z³)` each; five loopless → `1` — symbolic, not numerical |
| F6 second pole | `z₂ = 0.48837327`, `\|z₂\|/z* = 1.1130` — ~~the annulus `z* < \|z\| < z₂` is pole-free~~ **SUPERSEDED — see erratum** |

## What the factorization reveals

- **Growth lives in a small rigid factor.** The 650-node bulk carries
  ρ = 0.7030 at z* — it is *subdominant*. The Perron eigenvalue is owned by a
  48-type core: the attractor's leading dynamics is a small closed class
  feeding everything else.
- **The attractor has internal multiplicities.** `f_60` appears twice — two
  disjoint SCCs with *identical* weighted-edge multisets and identical spectral
  curves. The 74- and 37-blocks share a Perron curve (one factor plausibly
  divides the other — reading, flagged). This is the signature of a hidden
  symmetry acting on types — likely the conjugation mirror seen at the attractor
  level, or a phase doubling. **Where the factorization points next.**
- **The second pole is close.** `z₂` sits only 11.3% outside the critical
  circle — the sub-Perron spectrum measured in THE-CRITICAL-CIRCLE
  (|μ₂| = 0.8578 at z*) materializes geometrically one factor out.

## Honest notes

- The factorization is **exact** (block-triangular by permutation — no
  approximation); the per-factor pole locations are *measured* by bisection
  (1e-8), the duplicate-factor identity is measured at machine precision over
  sampled ρ-curves, not proven isomorphic.
- `f_60²` multiplicity-2 and the 74/37 shared curve are strong evidence for an
  internal involution on types; whether it is THE-TWIST's conjugation acting on
  the attractor requires the type contents (not stored in the JSON) — the next
  stone's question.


## ERRATUM (recorded, not erased)

F6's "pole-free annulus" claim is **wrong as stated**. It considered only
block-level poles; f₄₈'s own factorization `−(z−1)·f₅·f₈₆·f₉₆` hides a
second intra-block pole: `z'' = 0.4605015289` (the f₈₆ root), which sits
inside the claimed annulus. Caught by the independent residual-rate check
in `THE-EFFECTIVE-BOUND` (E3, exact BigInt sign change). Correct ladder:
`z* = 0.4387957933 < z'' = 0.4605015289 < z₂ = 0.48837327`; the true
continuation disk is `|z| < z''`, and the effective rate is `0.952865`,
not `0.8984`. F3's ladder remains the correct *block-level* ordering.
