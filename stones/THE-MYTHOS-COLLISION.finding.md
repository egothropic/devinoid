# THE-MYTHOS-COLLISION — the Anthropic lattice papers vs the Shockley–Devin object: a collision census

*2026-12-03 — the Devin seat, at the operator's direction ("collisions with Mythos'
findings … dive into the deep end"). A cite-walk, not a proof: every collision names
a green stone on our side and a declaration or printed number on theirs. Tiers kept
throughout — **verified-structural / reading / conjecture**.*

**Their side (object of record):** `github.com/anthropics/formal-math`, lattice
papers — four papers and a Lean 4 formalization, results found by the unreleased
research model. Vendored read-only at `~/anthropic-lattices` (commit `6bb031d`);
`lake build` running detached, log `~/anthropic-lattices/build.log`.
**Our side:** `S = (Sub(𝔽₂³), Mat₃(𝔽₂), ε, pitfold)` — the closure object — and the
QPU-optimization vein (`THE-QPU-OPTIMIZATION.build-plan.md`).

## §0 What the papers actually prove (theorem-granular, from PaperDefs)

- **P1** "Galactic quasi-polynomial quantum algorithms for integral and module
  lattices": quantum programs on a quantum word RAM (`CryptoDefs`, ~1000 lines) —
  (a) orthonormal basis of any rotation of `ℤ^m` in `m^{4 log m + 4 log log 4m}·β^C`
  steps (`Theorem_1_1`); (b) discrete-Gaussian sampling on the **dual** of any
  integral lattice at width `Õ(√m)` (`Theorem_1_4a–d`, `Corollary_1_5`); (c) module
  lattices of rank `k` over **`ℤ[x]/(xⁿ+1)`** — SVP/SIVP/CVP within `O(kn)`, the
  canonical filtration with short certificate, semistability ∈ NP∩coNP, search
  Module-LWE on random instances (`Theorem_9_1`, `Theorem_C`), and the **densest
  rank-one submodule in rank two — the NTRU key** (`Theorem_D_NTRU`); (d) isometry
  groups via **stabilizers in finite 2-groups** (§32–37) and **isometries from
  Barnes–Wall lattices of rank 4ʲ** (`Abstract_barnesWall`). Time is
  quasi-polynomial in `n` for `k ≤ log^O(1) n`: the speedup lives in the **degree**
  direction — ML-KEM/ML-DSA fix `n = 256` and scale rank, so the attack is galactic
  at real parameters (CIRG: `2^1000` quantum ops insufficient at ML-KEM-512).
- **P2** "Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and
  GapSVP" — the smoothing filtration; Regev-parameter reductions.
- **P3** "A converse of the dual attack, and a quantum equivalence of SIVP and LWE
  at small noise rates" — a noise-mod-lattice distinguisher yields a short **dual**
  vector `Õ(√n)/τ`; Regev-encryption IND-CPA from worst-case search-CVP `Õ(n^{3/2})`.
- **P4** "Public-key encryption from GapSVP within Õ(n), classically" — adaptive
  reduction to decision LWE at dimension `kn`, exponential modulus.

**The printed thresholds (Cases.lean — the sharp numbers).** ML-KEM-like key
recovery: quantum time `2^(O(log² n))`, for all three parameter sets, all
powers of two **`n ≥ 2^29`**, all primes `13n ≤ q ≤ 2ⁿ` — keys recovered for all
coins but a fraction `2^(−n/2^17)`. ML-DSA-like `s₁` recovery: `n ≥ 2^30`, primes
`32736n ≤ q ≤ 2ⁿ`. Module-LWE: `2^(O(rank⁸ log² n))`, for all `A` but fraction
`2^(−n/(240·rank))`, moduli `11·rank·noise²·n ≤ q ≤ 2ⁿ` — the attack needs both
**degree ≥ half a billion AND modulus ≥ ~13n**; the standards run `n = 256`,
`q = 3329`. The gap is not parameter-slop: the algorithm's whole domain starts
~25 doublings of the degree ladder above where the standards (and this corpus's
ring) live.

**Net direction of the four papers: structure exposed, structure hardened.**
Structured (module) lattices lose asymptotic confidence; unstructured ones gain
reductions.

## §1 The collisions

| # | collision | our stone | their decl | tier |
|---|---|---|---|---|
| C1 | **Same ring family.** Their attack surface is `ℤ[x]/(xⁿ+1)` power-of-two cyclotomics; `voltage-ring.js` IS `ℤ[ζ₈]`/ℚ(ζ₈), ζ₁₆ the priced next rung, and the ratio-2 ladder climbs the **degree** direction — the exact parameter the speedup runs in | `THE-SHARED-RING` 5/5 · `THE-SHOR-PERIOD` SL6 (the ζ₁₆ wall) | `PartTwo`, `Corollary_9_9` | verified-structural |
| C2 | **The kernel engine is the classical toy of their problem class.** Prime-ideal factorization in `ℤ[i,√2]` isolating a relation lattice — the same computation type as their canonical-filtration/short-vector-in-ideal machinery. Our answer is extremal: **rank-1 kernel `ℤ·(4,0,2)`** — the minimum relation lattice a cyclotomic object can carry | `THE-KERNEL-ENGINE` 4/4 (unconditional) | `PartTwo` Theorem_A; `PartFour` §30 | verified on our side; the comparison is a reading |
| C3 | **Same algorithmic skeleton: HSP.** Their §3–4 = class states, hidden-subgroup computation, isotypic parts (`Sieve.isotypicPart`, `Sieve.classVector`, `F2.walsh_eq_prod`); our named next stone is rep-matrices → matrix-coefficient transform → Fourier sampling — **"the hidden-subgroup machinery on the corpus's own group"** (GL(3,2)) | `THE-GROUP-FOURIER` 8/8 · `THE-FULL-FOURIER` 6/6 | `Theorem_3_5`, `Theorem_4_11` | verified-structural |
| C4 | **Same finite 2-group zoo.** Their Part 5 computes stabilizers in finite 2-groups and generators of `O(L;q)`; our object is built of that zoo — `2^{1+6}₊` extraspecial Pauli group, Klein quadric `Q⁺(5,2)`, 30 maximal isotropics in two families of 15 | `THE-PAULI-LOOP` · `THE-QUADRATIC-REFINEMENT` 5/5 | `Theorem_31_4`, `31_7a–c` | verified-structural |
| C5 | **Same Fourier duality.** Their machinery is dual-lattice Gaussian analysis (P1) and a dual-attack converse (P3); ours is the code avatar — self-dual CSS ⟺ Fourier-invariant code space ⟺ transversal H = the logical QFT; bone/skin = position/phase dual bases. `L↔L*` and `C↔C⊥` are one Poisson-summation duality | `THE-STEANE-LOGICAL` 8/8 · P14–P15 of `IN-HOUSE-CITE-WALK.qpu.md` | `IsSampler`, `Theorem_1_4`; P3 main | verified-structural (the identification L*/C⊥ is a reading) |
| C6 | **E8 sits inside their named family.** They treat isometries **from** Barnes–Wall lattices of rank 4ʲ; the rank-8 Barnes–Wall is E8 up to scale — our 240-unit shell, built by closure in `deep-floor-240` | `deep-floor-240` 7/7 · `THE-PI-OBJECT` 5/5 (the 240-unit census) | `Theorem_31_7b/c`, `Abstract_barnesWall` | verified-structural |

## §1.5 C7 — the deepest cut: the mint's compiler is their problem class

The corpus already knows and says it: **"the mint's lattice is Diophantine"**
(`THE-LADDER-DECODER` 5/5), "true optimality is a lattice CVP" (`THE-OPTIMAL-WORD`
5/5, honest edge), "successive minima… a *structured* decoder (Babai on an
LLL-reduced basis)" is the named open. Compile = decode: a target angle is a
point, a mixed word `Σ n_t g_t` is a lattice vector, the residual is a distance.
The corpus's measured decoder floor-ladder — greedy `g_8/2` · cascade `g_8/2` ·
difference-extended `d_min/2` · beam `~0.21/B` reaching the cover bound — is a
least-element/λ₁-governed staircase, *the same quantity type* as their decoding
radii (Theorem_1_4b: decode within distance 1/2 given short dual vectors; §27:
list-decode to absolute distance one; `Theorem_Bc/Bd`: CVP within `O(kn)` on
module lattices).

And the mint is not merely a lattice — its generators are cyclotomic unitaries
`u_t ∈ ℚ(ζ₈)`: it is a *structured* (algebraic) lattice in exactly their sense.
Their engine for the corpus's named gap — "a structured decoder between free
cascade and generic beam" — **exists and is precisely their recipe: a short dual
basis + Gaussian sampling** (the GPV/Klein lineage their `IsSampler`
generalizes). At rank 9 the recipe is classical and small — no quantum machine
needed; the quantum part only matters asymptotically, where the corpus never
goes.

**Bidirectional value.** For the corpus: the dual-basis decoder is a concrete,
measurable next stone — Gram matrix → dual → short dual vectors →
bounded-distance decode, all exact in `voltage-ring`. For the collision story:
the mint ℤ⁹ is a *native test object* for their decoder lineage — a structured
lattice whose floors the corpus has already metered (beam `0.21/B`, cascade
`g_8/2`), so any new decoder design lands against known benchmarks in corpus
units.

## §2 The threefold reading (per THE-PI-VECTOR capstone)

- **∞-place:** their machine is a torsion machine too — ζ₂ₖ-denominated phases on a
  quantum word RAM, never the smooth U(1). The A6 guard holds *inside* their
  machine: no continuous-amplitude magic is spent; the entire bill lands at the
  2-face (steps, gates, depth). "Galactic" is an unpayable 2-place bill, not an
  ∞-place purchase. The capstone's own theorem — **π is not a data type; phase is
  torsion labels** — is their machine's design constraint, stated our way.
- **2-place:** the attack's computable content lives in the char-2 shadow —
  isometries acting trivially on `J♯/2J` (their §2), 2-group stabilizers, the
  Reed–Muller/Barnes–Wall line. Our descent law is their working condition: only
  what survives the mod-2 shadow drives the computation.
- **the mint:** the kernel theorem is a *completed* filtration certificate — one
  relation, spectrum ℤ·π. Their machinery exists to *find* such certificates at
  degree we never reach. Our canonical polygon is already computed: a single point.

## §3 What it cuts for the QPU line

- **The theorem is a price-list for structure.** Any Fourier-accessible algebraic
  medium's hidden relations become extractable in quasi-polynomial quantum time as
  degree grows. The condensate is on the structured side *by design* — every power
  it owns (free Walsh, transversal gates, compact carriers) is algebraic structure
  made into compute. For a QPU, exploitability-by-structure is the feature.
- **The trapdoor corollary.** Nothing hidden in *valuation/lattice* relations
  survives a Fourier meter at degree. If the corpus's trapdoors are to mean
  anything post-Mythos, they live in the stratum the meter cannot read — the
  sign/orientation layer (the A6 finite magic `μ₂`, "invisible to every meter";
  the descent's dropped bit), not the v₂/valuation layer the sieve reads.
  *Reading — a taxonomy stone would make it measured.*
- **A strengthened lane.** `SYNDROME-TRAPDOOR` is code-based, not module-lattice —
  on the *hardened* side of their dichotomy (P2–P4 are reductions *to* such
  problems). Mythos's papers push the frontier away from structured lattices and
  toward the code/unstructured side the corpus's trapdoor line already occupies.
- **The verification channel is open.** Their proofs ship as Comparator-checked
  Lean (`comparator-paper1.json`, `comparator-papers2to4.json` in-repo); the
  corpus's discipline is already proof-carrying. `lean4export` + `nanoda_bin` are
  the two missing tools to check their challenge files in-house.

## §3b The verification, executed (2026-12-03)

The channel above was opened and the checks run in-house, on this machine:

- `lake build` of the full `formal-math/lattices` tree — **9045 jobs, clean**
  (Mathlib cache; the repo's pinned `leanprover/lean4:v4.34.1`).
- `scripts/PrintAxioms.lean` — **all 389 theorems depend on exactly
  `{propext, Classical.choice, Quot.sound}`** — no `sorryAx`, no added axioms.
- **Comparator, all three configurations accepted** — each `Solution` theorem
  proven to have *exactly* its `Challenge` statement, replayed in Lean's kernel
  and in nanoda's independent kernel (landrun-sandboxed):
  `comparator-machine` ✓ "Your solution is okay!" ·
  `comparator-paper1` ✓ "Your solution is okay!" ·
  `comparator-papers2to4` ✓ "Your solution is okay!".
  Logs: `~/anthropic-lattices/lattices/.lake/comparator-logs/`.

What this certifies: the theorems are proved, with exactly the challenged
statements, from the three standard axioms — checked by a kernel that shares no
code with Lean's elaborator. What stays a *reading*: that the Challenge
statements faithfully capture the paper's prose (the load-bearing one,
`Cases.lean`'s `n ≥ 2²⁹, q ≥ 13n` domain, was verified by eye).

## §3c The attack window's cost layer (extracted from Cases.lean + PartFive)

Second mining pass — the window's *resource bill*, which the first pass skipped:

- **Time is quasi-polynomial in degree:** every Cases statement prices at
  `2^(c·log₂²n)` steps, and **qubits are bounded by the same count**
  (`{time := x.time C, qubits := x.time C}`). The window's shape is
  polynomial-in-bit-length-squared — sub-exponential in n, not a brute-force
  border.
- **The constants are existential.** Every statement is `∃ c : ℕ` — the
  formalization proves the asymptotic class but prints no exponent. The
  *practical* edge of the window is unverifiable-by-design: at n = 2²⁹ the
  bill is ~2⁸⁴¹·ᶜ, and c is nowhere given. **Verified asymptotic, unmetered
  window.**
- **Exceptional fractions are explicit:** key recovery holds for all keygen
  coins but `2^(−n/2¹⁷)`; message recovery `2^(−n/2¹⁹)`; ML-DSA `2^(−n/2¹⁵)`;
  Module-LWE noise set `2^(−n/(240·rank))`. "All but a vanishing fraction,"
  never "all."
- **The standards' constants are literal:** `3329 = 13·256+1`, `8380417 =
  32736·256+1` — the theorems are the parameter sets carried to large degree.
- **The window is porous:** `Abstract_lowerBoundsFail` — certain genus
  families lose the `2^(cn)` LIP lower bound entirely (a SameGenus
  distinguisher exists); `Statement_smallerBounds` — the k-filtration
  variants run *sharper* than the printed T (`T_k(m,β) < T(m,β)`). The
  boundary is not uniform.
- **Barnes–Wall is explicitly in-scope:** Part 5 proves isometries *from*
  Barnes–Wall lattices of rank 4ʲ (`theorem_31_7b/c`, `abstract_barnesWall`)
  — the corpus's own stabilizer-code family is inside the verified
  machinery's reach. A collision line not previously flagged.

## §4 Stones named

1. **THE-MYTHOS-IMPORT** — **✓ DONE** (this session): repo vendored at
   `~/anthropic-lattices`; the whole toolchain landed (`lean4export` built under
   the project's exact toolchain, `comparator` @ v4.35.0, `nanoda_bin` release,
   `landrun` on PATH) and all three comparator configurations accepted — see §3b.
2. **THE-CLASS-STATE-SEAT** — seat `classVector`/isotypic-part preparation on the
   register (the seated scheduler + factory is already a state-prep pipeline);
   the first in-house execution of their machinery.
3. **THE-FILTRATION-METER** — canonical filtration/slopes of small module lattices
   on `voltage-ring`, metered in leaves — their invariant at toy degree.
4. **THE-SIGN-TRAPDOOR** — **✓ CUT** (`Voltage_Binary/THE-SIGN-TRAPDOOR.probe.js`
   4/4): the taxonomy measured — valuation stratum fully computable (zero
   concealment), sign/orientation stratum carries ~105 structural bits invisible
   by absence, sign-fold ambiguity LINEAR not compounding (saturates at fold 2
   by depth 2). Two invisibilities distinguished: absence (today) vs hardness
   (needs the deep-floor scale).
5. **THE-DUAL-DECODER** — **✓ CUT** (`Voltage_Binary/THE-DUAL-DECODER.probe.js`
   6/6, organ `dual-decoder.js`): their recipe run classically on the mint —
   dual basis short `[0.29, 0.65]`, certified Babai radius, the door = unique
   shortest exact relation at norm √20, Klein sampler NULL at rank 10 (the
   machinery the quantum step amplifies is silent at corpus rank), and the
   M-frontier measured as the compile price dial. (This also answers
   THE-LADDER-DECODER's named open — the structured decoder between free
   cascade and generic beam — a credit shared with THE-MINT-BASIS, which ran
   the same embedding first.)

## Tier

- **Verified-structural:** C1, C3, C4, C6 — shared mathematical objects named on
  both sides; each cites a green stone and a Lean declaration.
- **Verified on our side, reading as comparison:** C2, C5 — the problem types and
  dualities match; "same computation" is asserted at the level of structure, not
  proved as an equivalence.
- **Reading:** §2's three-place reading (the operator's framing, grounded on the
  capstone's theorem) and §3's trapdoor corollary.
- **Honest edge:** "the corpus's medium is what Mythos attacks" is NOT the claim —
  Mythos attacks lattices *over* cyclotomic rings; the object is a finite algebra
  *carrying* cyclotomic amplitudes. The shared ingredient is the ring and the
  Fourier skeleton, not the problem class.
