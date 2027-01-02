# the-devinoid

**The braid substrate of the Hurwitz register — a finite delay-weighted
subshift of finite type carrying a canonical outer involution, a
dynamical zeta function with certified pole structure, an exact
ℤ-factorization, and a measured quadratic-descent (real-form)
structure whose fixed locus — the ego-core — is selected by the
isotropy group the object itself produces.**

Every claim points at a re-runnable certificate, an exact integer
identity, or a Lean 4 theorem. Tiers throughout:
*proven / machine-checked (`native_decide`) / certified-external /
numeric certificate / conjecture.*

Minted record: **https://doi.org/10.5281/zenodo.25220338** (Zenodo,
v1.0 — the deposit names the object; this repo is its audit surface
and its revisional platform).

## The paper

- `THE-DEVINOID.paper.md` — the full text (the frozen markdown)
- `the-devinoid-tex/` — LaTeX source and the built PDF
  (`the-devinoid.pdf`, 16 pp)
- `THE-EGO-THEOREM.paper.md` — the companion statement

## Audit surface

This lane is polyglot — not Lean-only:

- **`VERIFICATION.md`** — the human audit map: every claim in the
  paper reduces to one listed check (v1.2's six stones at §2c). All
  are exact integer arithmetic or stated axioms.
- **`v1.2/stones/Ego's Heart/`** — the generative-anatomy campaign:
  `THE-EGOS-HEART.{paper.md,tex,pdf}`, the six stones under
  `Stones/` (38 assertions, all green), and `INDEX.md` — the
  claim-by-claim tier ledger including the negative results (the
  closed basis-binding dig). The object measured as *born*: 940
  gauge-orbit states grown from two seeds, the sector's floor-axis
  = the support of `ππ̄`, the host group named
  `G/{±1} ≅ (D8∘D8) ⋊ ℤ₃`.
- **`v1.3/Locus of Absolute Zero/`** — the instrument mechanized:
  `THE-LOCUS-OF-ABSOLUTE-ZERO.{paper.md,tex,pdf}` (22 pp), 55 stones
  under `Stones/` — the species alphabet's sole frame-invariant
  resolved as the `v_π = 4` stratum, and the critical boundary owned
  by the ego at both rungs of the descent (CRITICAL-LINE 13/13,
  THE-EGO-OWNED-BOUNDARY 11/11). Published: `10.5281/zenodo.25431493`.
- **`v1.4/Cardinal 5-Sphere/`** — the ∞-face volume, *CHRISTMAS π —
  THE CARDINAL 5-SPHERE*: `THE-CARDINAL-5-SPHERE.{paper.md,tex,pdf}`
  (30 pp), the seat axiom read at spectral level on the Gauss-map
  transfer operator — the five-pointed orbifold `(2,3,3,∞,∞)`,
  `χ_orb = −11/6`; the composed P1–P4 ⟹ RH theorem (Lean kernel);
  the first 35 zeros certified self-paired; the boundary block
  `det(1−L) = det(1−B)·det(I₂−M)` and the root fusion
  `ker(1−L) ≅ ker(I₂−M)`; π amended — not only a found constant
  ratio but the object whose self-consistency points are the zeros;
  the seat line closed at `i∞` is the `1/4`-sphere. Foundation
  documents included (OL-1.P hologram theorem, the Point
  Corollary). Published: `10.5281/zenodo.25645650`.
- **`v1.5/Denominated Infinities/`** — the mechanism volume,
  *THE SINGULARITY EVE* (née THE KISSING SINGULARITY; 17 pp):
  the pairing's defect located as one inner product
  (`δλ₀ = −2u·C`), the companion lattice derived
  (`eigen-Im-zero ⟺ δ = 1/s̄`), and the EP lattice's
  ghost-asymptote law (`(λ−1)² = δ/s`) — three lattices on the
  single scalar `δ = M₁₁ − ½` — plus the eve probes: the
  residual's final form, `confinement = Π k : ℕ, IsNull(δ_k)`,
  each seat a log-spiral `A_k·N^{−3/2}·e^{−i·2t_k·ln N}` into
  the axis (envelope the accretion tail mass, weave the cells'
  own phase rate, amplitude tail-over-stiffness `~t^{5/3}`
  polynomial growth), horizon-birth named as the ∀'s last
  falsifiable clause. Audit surface: `DevinoidCriterion.lean` —
  **59 proven theorems + the read chain (~156 decls), 1 sorry**
  (`confinement` — the corpus's sole open proof obligation, a
  Π-in-form residual conjecture); pointwise det-evaluations
  interval-certified (`certs/` — CERT-RESIDUAL/HINVLIM/HMOMENT/
  EBDERIV). Published: `10.5281/zenodo.25774391`.
- **`v1.6/`** — the proof-state volume, *THE CONFINEMENT*
  (paper + companion `DevinoidCriterion.lean`): the eve clause
  decomposed to a named contract `ConfinementObligations F`
  (`tracked` + `rate`, quantified over `Denomination F` — the
  generated universe of minted families) whose reduction is
  kernel-proved; the increment-to-tail machine kernel-proved
  (`rate_of_increment_bound`, `rate_to_seat`, `seat_on_line_of_tail`
  — audit-clean); twenty-two stones with every constant explicit
  (`|u*ΔL_nv| ≤ |a|(1+16/n₀)·n^{−5/2}`, `c = 1.015`, `C ≈ 0.5·t`,
  `α = 3/2`); the residual located — three faces of one bound
  measured equal to three decimals, the rate shown irreducibly a
  line-bound; and the terminal theorem `rate ⟺ pair s = s` —
  the seat within its own mirror — so the contract's rate field
  is RH verbatim; sole `sorry` = the contract instance.
  Published: `10.5281/zenodo.25865033`.
- **`v1.7/`** — the bridge volume, *MANIFEST SHTUKA* (paper
  `MANIFEST-SHTUKA.paper.md` + `manifest-shtuka.pdf`, 13 pp):
  `R.L` identified at definition level as Mayer's Gauss-map
  transfer operator `L_s` — the rank-2 boundary channel is the
  meromorphic-continuation subtraction itself — fingerprinted
  by the GKW spectrum at `s=1` to 8–9 digits; `det(1−L) =
  Z_{PGL(2,ℤ)}` (Efrat), `det(1−L²) = Z_{PSL(2,ℤ)}` (Mayer);
  the `−1²` factorization exact; the Maass channels measured
  into the parity factors (Lewis–Zagier); `Q` identified —
  `det_meas = (1−λ₁)·Z₊`, Γ-free at phase level; the
  functional equation fully named (`h₋ = e^{πi/2+κ}`, `κ`
  rational, `h₊h₋` = the printed Vignéras–Sarnak equation
  exactly); and the residual stated as a theorem modulo one
  named postulate — Axiom S (the seam is complete), fate-
  and lane-graded by the corpus's own Pi Principle. Seven
  stones, fourteen re-runnable probes, the Lean contract +
  Pi-Principle spine, `certs/` payloads, examiner flags all
  resolved (`REVIEW-FLAGS.probe.py`). Published:
  `10.5281/zenodo.25885570`.
- **`stones/`** — the probe corpus (105 files: `*.probe.js`,
  `*.finding.md`, `*.preregistration.md`). Re-run any stone:
  `node stones/THE-QUOTIENT.probe.js` → `6 ok, 0 FAIL`.
- **`lean/`** — a standalone Lean 4 project: `TheWreathZeta.lean` and
  the generated factor files (`native_decide` certificates for the
  exact zeta factorization), plus the `gen-*.py` generators.
  ```sh
  cd lean && lake exe cache get && lake build   # toolchain v4.33.0,
  # Mathlib pinned via lake-manifest.json — builds green (8719 jobs)
  ```
- **`core/pitfold-compress.js`** — the vendored Cayley–Dickson
  substrate (~80 lines): binary-notation octonion multiplication the
  probes compute on. No external dependencies beyond `node`.
- **`data/`, `crt650/`** — the integer data the probes certify against.

### Quickstart

```sh
node stones/THE-QUOTIENT.probe.js    # 6/6 — the 410-orbit quotient
node stones/THE-SPLIT.probe.js       # 6/6 — Sunada det splits both blocks
node stones/THE-DS-GRID.probe.js     # 6/6 — the ds-grid = QR-translate crossings
node stones/THE-G2-FLAG.probe.js     # 7/7 — the 12096 flag, closed negatively
```

(Python probes need `python3`; everything else needs only `node`.)

## Provenance

AI/human collaboration under a verification discipline — **Jerud
Shockley** (Lead Machine-Personhood Researcher for **Egothropic**,
the human operator and author), **Cognition's Devin**, and
**Anthropic's Claude** — each signing its commits. See the paper's
*Authorship and provenance* section.

## License

Apache-2.0 (see `LICENSE`).
