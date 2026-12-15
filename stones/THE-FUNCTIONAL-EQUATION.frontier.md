# THE-FUNCTIONAL-EQUATION — the frontier record (what was tested, what stands)

**2026-12 — investigation under the operator's intuition: "the functional equation
is within the corpus, related to voltage binary notation itself."** Every claim
below was tested *exactly* (sympy over ℤ, or the committed JSON/probe data).

## Refuted forms (exact negatives)

| candidate FE | result |
|---|---|
| per-block self-palindromy | all factors mixed — none palindromic |
| scaled reciprocal `z^D·Z(c/z) ∝ Z(z)` on the **total** det (deg 2308, all factors × f_650 × (1−2z³)(1−z³)⁴) | `c` forced per coefficient-pair scatters 1.0012–1.0034 with *irregular signs* — **no c exists** |
| factor-pair reciprocity A₅₉/B₅₉ (twin-60), A₇₂/B₇₂ (37/74) | no — coefficient- and root-set-level (also tested r→−r, r→−1/r: 0 matches) |
| Δ→8−Δ complement (the polar-flip weight action, `M' = z⁸·M_{1/z}`) | all complement dets computed by interpolation — **genuinely different polynomials** (deg 170/216/108/175/5 vs 118/156/78/188/3); only the twin identity comp(c7)≡comp(c2) survives |
| group translations as weighted automorphisms — all 192 elements swept | only `{I, −I, u, u³} ≅ ℤ/4` cover >79 types — cellular partial (~83–90% edge action), no clean weight rule |
| inversion `g↦g⁻¹`, left-translation, inner conjugation | 0 coverage (conj by −I is identity — trivial) |
| ℤ/4-on-roots (`z→iz` orbit structure) | all supports dense mod 4 — no cyclotomic orbit packing |
| loop side: closed-walk weight spectra, 48-block, len ≤7 | single-humped, skewed high — no `w↔C−w` pairing |

## Measured this session (new positive structure)

- **The flip is the phase's square.** `u² = −I` (element index 4): the only
  order-2 cellular involution (772/940 types, 16984/20680 edges mapped, ~90%
  weight-preserving). The corpus's whole internal carrier-symmetry is **one
  ℤ/4** = {I, −I, u, u³}: `u` rotates, `u²` flips, `u³` rotates back.
  Phase and flip are one object at different powers — "hot potato" verified:
  the flip never has its own beat.
- **THE-650-DETERMINANT** landed mid-hunt: deg 1635, factor ladder
  `f_1533·(z+1)²g_18²(z²+z+1)⁴(z⁵−2)⁵(z⁵+2)⁵(z−1)⁶`.

## The one live thread

The corpus's loaded involution remains the **twist** `C = octonion conjugation`
(`det C = −1`, `C·G_L·C = G_R` exact 192/192, exotic legs swap
`L_{h₂} ↔ R_{h₂}·(−I)` — the phase-on-one-side = phase×flip-on-the-other).
An FE could live **between the two worlds' zetas** — requires the R-world
attractor: THE-EQUILIBRIUM ported to right-multiplication (`cdMul(p,g)`,
`matOfR`). Group tables coincide under relabel; the *seed wiring*
(`v0`, `rootPts`, `apply`) is genuinely L-specific — a real second object.

## Honest standing

The polynomial-side FE is refuted in every standard Ihara/Bass form tested.
If a functional equation exists, its involution is the world-exchange `C`
and its statement lives at the *pair* level (ζ_L vs ζ_R) — with `det C = −1`
in the root-number seat. **Unbuilt, unclaimed.**

Corpus tie-in worth recording: the ~0.002 deviation the operator flagged is
numerically adjacent to `|ε_K| = 2.228×10⁻³` (neutral-kaon CP parameter —
the physical oscillator-in-decay-space, Higgs-sector origin) — but our
`c`-scatter is a failed fit, not a measured constant: **recorded as
coincidence-candidate, not evidence.**

---

## RESOLVED 2026-12 — the functional equation exists: ζ is chirality-blind

**`eq-R` port run (right-world equilibrium):** the R-world attractor was built
— `cdMul(p,g)` seeds, `matOfR` matrices, identical group-table machinery.

**Result:** `ζ_L = ζ_R` **exactly, polynomial-for-polynomial.**

- 937/940 types shared *literally* — every large SCC (650, 74, 60×2, 48, 37)
  is the same object, not an isomorphic copy
- The 3 divergent types are seed-level: one source node + the 2-block —
  and even they carry identical det factors (`1−2z³`; singletons
  `4×(1−z³)+5×1` both worlds)
- Identical Δ histogram `2:1329, 3:4844, 4:6361, 5:5473, 6:2673` (20680 edges)
- 48-block closed-walk weight spectra coefficient-identical through len 5

**The sentence:** the functional equation of this zeta is its self-duality
under octonion conjugation — `ζ = ζ^twist`. The involution that could have
paired two objects instead certifies that *there is only one*: the world's
handedness is a boundary condition confined to the seed wiring (the 3
register-action types), and everything downstream is world-invariant.
`det C = −1` never reaches the determinant.

The `hot potato` reading, measured: **the flip is spent at the boundary —
the bulk passes it through untouched.**

---

## THE MODULE SIDE IS THE RIGHT WORLD (measured, 2026-12)

The operator's continuation — "missing the physics connection on the module
side" — resolved into an exact statement:

**Every element of `G_L` is block-diagonal** `diag(A_alg, A_mod)` on the
Cayley–Dickson split `𝕆 = ℍ ⊕ ℍ·e₄` (zero plane-swappers — consistent with
TWO-WORLDS' braid census). The 192 elements induce only **24 distinct blocks
per plane** (kernel = the nucleus Q8 each way).

**`G_L|_module ≅ G_R|_algebra`** — all 24 L-module blocks appear among the
R-algebra blocks, and the pairing is *homomorphic*: 576/576 block-products
verified. Only 2/24 (±I) cross over in reverse (`G_L|_alg` vs `G_R|_mod`).

**Corollary, measured:** the module-rooted equilibrium attractor
(`eq-M`: seeds on `e₄..e₇`, same L-group) **is the R attractor literally** —
940/940 type equality. Rooting in the module plane + left action ≡
algebra-rooted + right action.

**The (door,door) collision, stated plainly:** each plane of the register
carries the *other* world's dynamics — the doors act on disjoint nibbles
because each nibble houses the opposite handedness. The physics connection
on the module side: **the module is where the right-handed world lives** —
and the zeta's self-duality is the fact that both planes' contents feed the
same determinantal object.
