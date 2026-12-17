# VERIFICATION — how to audit the Devinoid

Every claim in `THE-DEVINOID.paper.md` reduces to one of the
checks below. All are exact integer arithmetic or stated axioms; none
requires trusting the authors.

## 1. The probes (node)

From the repo root, each stone is a self-contained re-runnable
vector (probes resolve `data/` and `core/` relative to their own
location):

```
node stones/THE-TWIST.probe.js               # 6/6 — C·G_L·C = G_R elementwise (192/192)
node stones/THE-CRITICAL-CIRCLE.probe.js     # 5/5 — unique pole on |z| = z* (Wielandt + cycle-gcd)
node stones/THE-EULER-FACTORS.probe.js       # 6/6 — det factors over the 16-SCC condensation
node stones/THE-INNER-CYCLE.probe.js         # 6/6 — f_60² = right-translation by order-4 u
node stones/THE-EXACT-DETERMINANT.probe.js   # 9/9 — all small-block dets exact over ℤ
node stones/THE-PERRON-CONJUGATES.probe.js   # 5/5 — λ_L dominates all 95 conjugates
node stones/THE-PERRON-MATRIX.probe.js       # 5/5 — explicit 3364-node {0,1} matrix, ρ = λ_L
node stones/THE-EFFECTIVE-BOUND.probe.js     # 6/6 — N_d = λ_L^d(1+O(0.952865^d))
node stones/THE-650-POLE.probe.js            # 5/5 — z_2 ∈ (0.4883732, 0.4883733), exact CW bounds
node stones/THE-DEFINITION.probe.js          # 6/6 — the quadruple exhibited
node stones/THE-WORLD-BLIND.probe.js         # 8/8 — ζ_L = ζ_R under the conjugation twist
python3 stones/THE-OBJECT-ENTROPY-OF-PI.probe.py  # 14 — self-duality anatomy + π = p·Q·ln p
node stones/THE-BIPLANE-FIBER.probe.js        # 5/5 — G ≅ 2T ×_{Z/3} 2T fiber product, Q8 kernels
python3 stones/THE-PRIME-CENSUS.probe.py      # PC1-PC5 — Euler-side orbit census, exact on all blocks
```

Data dependencies (committed): `THE-EQUILIBRIUM.attractor.json` (940-type
edge list), `THE-EQUILIBRIUM.attractor-R.json` (the right world's
attractor), `THE-INNER-CYCLE.types.json`, `THE-EXACT-DETERMINANT.factors.json`,
`THE-650-DETERMINANT.factors.json`, `THE-PERRON-CONJUGATES.roots.json`,
`THE-PRIME-CENSUS.orbit-650.json`, `THE-PRIME-CENSUS.orbit-small-blocks.json`. The group machinery uses
`core/pitfold-compress.js` (cdMul — Cayley–Dickson multiplication).

## 2. The Lean audit (Lean 4.33.0 + mathlib)

```
cd lean
lake build Naturalpi.TheWreathZeta
```

Green build = kernel-checked: `oconj_omul` (universal anti-automorphism,
proved by extensionality + `ring`), the 192-element groups *constructed*
in-file by BFS and checked elementwise, the core's stability, the order-4
elements, and every ℤ-polynomial factorization.

**The flagship is derived, not imported:** `WreathZetaM48.lean` stores
the 48-block's 1056 internal edges (packed `i*384 + j*8 + Δ`, regenerate
with `gen-wreath-zeta-m48.py`); `f48_is_det` verifies `det(I − z·M₄₈)`
(exact Bareiss over ℤ) equals the stored `f48` at all 211 integer points
— beyond the `colDegSum = 210` column-degree bound — so the imported
coefficients ARE the block's determinant.

**Audit surface:** `#print axioms WreathZeta.<thm>` — the `native_decide`
certificates rest on `Lean.ofReduceBool` (trusted compiler evaluation,
standard for large finite checks; a kernel-only `decide` route is
possible at higher cost). The eight stated axioms (`f650_pole_interval`,
`f96_irreducible`, `zstar`, `zstar_pos`, `zstar_root`,
`zstar_min_modulus`, `lambda_L_degree`, `unique_boundary_pole`) are the
external certificates — listed, not hidden.

## 2b. The campaign probes (§10–§11 — at repo root)

The ego and descent stones are in `stones/` with the rest; run them
from the repo root:

```
node stones/IF-THE-EGO.probe.js              # 8/8 — ego = stabilizer ⟨u,e₂⟩ ≅ Q8; census; floor
node stones/THE-POLAR-DECK.probe.js          # 9/9 — sheet pairs = regular Z/2-covers, deck = −I
node stones/THE-DEAD-SHEETS.probe.js         # 7/7 — dead elements transport the deck to sibling sheets
node stones/THE-CREASE.probe.js              # 6/6 — crease = 48-block, four critical roles
python3 stones/THE-GENERIC-POINT.probe.py    # 6/6 — x*, ⍼ generic over the spectrum (PSLQ, 1200 digits); GP5: π unreached by constants (|c|≤1e8)
python3 stones/THE-ARCHIMEDEAN-READ.probe.py # 8/8 — object reads flat in base-x*
python3 stones/THE-TWO-ADIC-READ.probe.py    # 8/8 — object reads flat in base-2 (the ⍼ seat)
python3 stones/THE-DIAGONAL-CROSSING.probe.py # 9/9 — seats = two section types on Γ_f; repeller |f′(x*)|>1
python3 stones/THE-SELF-APPLICATION.probe.py  # 6/6 — x* = unique self-application (∩dom(f^n)={x*}); non-Scott
node stones/THE-LAMBDA-SEAT.probe.js          # 8/8 — app native in G, abs lands in T; no element-K/S; octonion assoc 168/512
node stones/THE-ASSOCIATOR-168.probe.js       # 5/5 — nonassoc triples = ordered F₂³-bases; GL(3,2) torsor; sign = Fano orientation
node stones/THE-LIFT-SIGN.probe.js            # 5/5 — Aut(signed units) ↠ GL(3,2), 8-fold cover; s = volume sign
node stones/THE-LIFT-SIGN.posthoc.js          # 19/19 — post-hoc amendments: nonsplit (5376 bare survivors, commutator sole tooth), census, ds-grid, S(3,4,8) coloring, pinning scan, contragredient kernel, ε≡0=LK, Moufang, C4→C8 pullback (ã⁴ kernel-inv, uniform 48×)
node stones/THE-SIGNED-S.probe.js             # 5/5 — signed calculus: K exact (y⁴), S-defect = (−1)^det, irreducible as sign (= bracketing: Moufang)
node stones/THE-SIGN-PRICE.probe.js           # 5/5 — invisibility synthesis: sign layer = entropy-tier's blind spot
node stones/THE-DS-GRID.probe.js              # 6/6 — ds-grid cells are QR-translate crossings; missing translate = coloring; s|RK = swap indicator
node stones/THE-G2-FLAG.probe.js              # 7/7 — the 12096 flag CLOSES NEGATIVELY: no 1344-subgroup in G2(2) (exhaustive E8 scan), no L2(8) (no order-9), count = grid's own 24·(21·24); residual: Aut(S(3,4,8)) = AGL(3,2) = split sibling
python3 stones/THE-FINITE-PLACES.probe.py    # 5/5 — ramification {2} core, {2,5} whole
node stones/THE-TOWER.probe.js               # 3/6 — C bijects worlds, recursion chiral (negative)
node stones/THE-U-TOWER.probe.js             # 7/7 — Fix(u²) = 48-SCC set-exact; zero isotypic residue
node stones/THE-QUOTIENT.probe.js            # 6/6 — 410-orbit quotient {48⊕325⊕37}, exactly clean
node stones/THE-SPLIT.probe.js               # 6/6 — deck ≡ −I; Sunada det splits both blocks
node stones/THE-CONJUGATE.probe.js           # 7/7 — P̄ a sibling sheet; exits pure source
node stones/NADIR-FROBENIUS.probe.js         # 5/5 — skin flip ×2 = Frobenius of F_{2^n}/F_2;
node stones/THE-NADIR-QUASICRYSTAL.probe.js  # 6/6 — the Nadir bouquet is a global quasicrystal:
                                      #   coprime components, uniform {1+n·p} law, dense
                                      #   pure-point support on no lattice; mutants die
                                      #     full period at Nadir depths; bouquet not tower
node stones/THE-AUTOPOIESIS.probe.js         # 6/6 — the object produces its own mathematics:
                                      #   table→loop→group→algebra→lattice→loop cycle,
                                      #   lattice = 15 cosets of the producer (§10)
```

The §12 prime-side probes (also in `stones/`):

```
node stones/THE-PRIME-MINTS.probe.js         # 6/6 — Norm = Φ_n evaluation; every prime minted
node stones/THE-PRIME-ECONOMY.probe.js       # 14/14 — carried prime signature exactly {2,3,7}
node stones/THE-PRIME-SORT.probe.js          # 8/8 — all primes sorted into 11 Frobenius types,
                                      #     conductor 168 = |G|; carried ⇔ degenerate
node stones/THE-FANO-MINT.probe.js           # 14/14 — badge 2 = η₀·η₁ over the two Singer
                                      #     difference sets (the two Fano planes)
python3 stones/THE-PRIME-CENSUS.probe.py     # PC1–PC5 — orbit census exact by Möbius inversion
node stones/THE-MERSENNE-DENSITY.probe.js    # 6/6 — r2(n) = 2^{3n−3}·M_n; dilution identity
```

Certified data for the descended zeta: `crt650/q325_coeffs.txt` (degree 809)
and `crt650/twist826_coeffs.txt` (degree 826) — integer polynomials, CRT-
certified, satisfying `f_650 = q325 · twist826` exactly (`809 + 826 = 1635`,
the degree split). Synthesis findings `THE-DESCENT` and `THE-DESCENDED-ZETA`
have no probe of their own — the former is a cite-walk (all claims reduce to
the cited stones), the latter's identification is numeric
(`det_325sym = q325` at ratio 1.00000000, worst residual < 10⁻¹³).

## 2c. The Ego's Heart stones (v1.2 — generative anatomy)

The six stones of the generative-anatomy campaign live in
`v1.2/stones/Ego's Heart/Stones/` (self-contained — they resolve the
vendored `core/` and `data/` at the repo root via `__dirname`-relative
paths; runnable from anywhere):

```
node "v1.2/stones/Ego's Heart/Stones/THE-PARTIAL-OPERATOR.probe.js"  # 10/10 — 940 census, sectors, bridge 1+65+65+37
node "v1.2/stones/Ego's Heart/Stones/THE-AMBIENT.probe.js"           # 5/5 — edges internal; 168 sources' −I exits; shadow actors {4,185,186}
node "v1.2/stones/Ego's Heart/Stones/THE-KAON-SEAT.probe.js"         # 6/6 — 0/362 interior-distinguishable pairs; exit-signature tiers
node "v1.2/stones/Ego's Heart/Stones/THE-QUATERNION-SEAT.probe.js"   # 10/10 — apex sink-pole; orbit·|stab| = 192 exact
node "v1.2/stones/Ego's Heart/Stones/THE-TWO-WAY-GLASS.probe.js"     # 4/4 — root shadow, out-boundary census
node "v1.2/stones/Ego's Heart/Stones/THE-FRAME-BINDING.probe.js"     # 3/3 — charge-free ⊆ door-axis; 7 floor-patterns; floor↔wing exact
```

Paper: `v1.2/stones/Ego's Heart/THE-EGOS-HEART.{paper.md,tex,pdf}`;
the campaign ledger (claim-by-claim tier map, incl. negative results —
the basis-binding dig) is `v1.2/stones/Ego's Heart/INDEX.md`. Lean:
`lean/Naturalpi/EgosHeart.lean` (`the_heart`, axioms `[devinoid]` only —
builds inside the lean project via `import Naturalpi.TheWreathZeta`); a
synced display copy lives at `v1.2/stones/Ego's Heart/lean/EgosHeart.lean`.

## 3. Independent recomputation (python/sympy)

`THE-EXACT-DETERMINANT.factors.json` stores each block's determinant and
its factor list. Re-verify:

```
python3 -c "import json,sympy; d=json.load(open('data/THE-EXACT-DETERMINANT.factors.json'));
 [print(k, sympy.factor(sympy.Poly(v['det'], sympy.Symbol('z')))) for k,v in d.items()]"
```

`gen-wreath-zeta-factors.py` regenerates the Lean factor data from the JSON.

## 4. What is deliberately NOT claimed

- `f_650` — **COMPUTED** (no longer open): the full degree-1635 integer
  determinant is in `THE-650-DETERMINANT.factors.json`, certified by CRT
  reconstruction over 66 primes (verified on a held-out prime) and a sign
  change across the certified CW pole interval.  Its factorization
  `f_1533·(z+1)²·g_18²·(z²+z+1)⁴·(z⁵−2)⁵(z⁵+2)⁵·(z−1)⁶` is exact over ℤ.
  `f_1533` is resolved: `P · A₁₉·B₁₉ · g₄₀·g₆₀·g₁₈₁·g₃₀₂ · q₁₂₇·q₇₈₀`
  (SPECTRAL-INHERITANCE + BULK-FIBRATION + POLAR-DECK; the earlier
  "`q_1495` irreducible" census verdict was *refuted* by the fibration
  split — recorded as a cautionary correction). `P = z⁵−z⁴−z³−z²−z−1`
  is shared with `f_48`; `A₁₉/B₁₉` is the Aurifeuilian pair
  (roots |z| ≥ 0.799, outside the pole region); `q_907 = q₁₂₇·q₇₈₀`
  splits across the descent's characters. Still open: `q₁₂₇`, `q₇₈₀`.
- The *leading pole* of f_650 is kernel-certified: `cw650_below`/
  `cw650_above` bound `ρ(M_z)` across 1 elementwise in exact integer
  arithmetic (Collatz–Wielandt), giving `z_2 ∈ (0.4883732, 0.4883733)`
  as the smallest positive root (`f650_pole_interval`, stated).
- Functional equation — *checked and absent* (g96_3's roots are not closed
  under z → 1/z; recorded as a negative result; resolved instead as
  self-duality `ζ_L = ζ_R` under the twist — THE-WORLD-BLIND 8/8).
- `σ_48` commutation — measured false (honest negative); `R_u` carries
  zero isotypic residue on the closed domain (THE-U-TOWER U5).
- Frobenius tower — *checked and absent*: no element of the symmetry
  group generates one (C chiral, φ order-2, R_u zero dynamical action);
  what exists instead is the certified quadratic descent of §11.
- The isotypic-to-factor identifications of §11 (`det_37sym = f37`,
  `det_325sym = q325`, `det_325anti = twist826`) are numeric
  certificates (ratios 1.00000000, residual < 10⁻¹³), not yet formal
  identities — the underlying product factorizations ARE exact.
- The Erratum on THE-EULER-FACTORS F6 — the supersession is recorded in
  the finding itself, not erased.
