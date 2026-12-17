# EGO'S HEART — the native-quantum register

The stone family that measures the object's operator structure on its
own state space `ℂ⁹⁴⁰` — quantum facts of the object itself, not
vocabulary borrowed from physics. Every claim is exact finite linear
algebra, certified by probe in the corpus discipline: preregistration
dated before measurement, exploratory additions flagged
post-registration.

**Published:** `10.5281/zenodo.25321901` (2026-12-17) — supplement to
THE DEVINOID `10.5281/zenodo.25220338`. Deposit: `egos-heart.repo.zip`
(this folder).

## The anatomy (measured)

```
node 1 — the unique root (in-degree 0, no group action, type[0]−1 ×25)
   └─► source sector (168 = |GL(3,2)|, charge-free: P_{−I} undefined)
       ├─ 60+60 braided mirror-dyads (30W+ + 30W− each, U-conjugates)
       ├─ 37 bridge (the disagreeing exhaust)
       ├─ 8  mirror-cube singletons: 2 families × ±wings × loop/open,
       │   closed under the wing-swap
       ├─ 2-block {0,4}: the idling kernel — the lex-min floor itself
       │   is charge-free
       └─ 1  the root (node 1)
        └─► conjugate mass (724 = 362 pairs, interiorly blind)
            650 bulk + 74 disagreement-block (= 37 bridge × 2 hands)
            ±i spectral sector: 153 four-cycles on the core
             └─► ego-core (48 — pure sink: 6208 in / 0 out,
                 owner of the Perron pole)
```

The spectral factorization reads sector-wise (THE-EULER-FACTORS,
re-read): `det = f_48(ego) · f_650(bulk) · f_74(disagreement) ·
f_37(bridge) · f_60²(braided dyads) · f_2 · (1−z³)⁴ · 1⁵` — every
factor a mechanism, every duplication a membrane symmetry.

## The orbit register (measured)

- **The root carries the group.** `|orbit(node1)| = 192 = |G|` —
  a free transitive action, one distinct type per element, closed
  under the generators, `Ract(Ract(t1,g),g⁻¹)=t1` for all 192.
  A Cayley torsor: {t1} + 191 ambient mates. The unique state of
  zero in-pool symmetry carries, through the glass, a perfect copy
  of the whole group. Maximal entropy in-pool ⟺ free orbit ambient.
- **Symmetry-breaking lives only on the ego.** All 892 non-ego
  states have free 192-orbits; stabilizers stratify the core as a
  power-of-2 tower: 40 states |stab|=2, 7 states |stab|=4, and one
  state |stab|=8 — the maximally fixed pole opposite the root.
- **The pool's group-window is exactly Q8.** For every one of the
  940 states, the in-pool element set `{a∈G : Ract(t,a)∈pool}` is a
  subset of `Q8 = {±1,±i,±j,±k}` (i=g2, j=g167, k=g186): every
  element outside the quaternion organ exits the pool on every
  state. The sectors ARE the stratification by in-pool Q8-subset —
  16 signatures total: sources = windows avoiding `−1`
  (`{1}×1, {1,k⁺}×65, {1,k⁻}×65, {1,k⁺,k⁻}×37`); pairs and ego
  carry `{±1}` through full `Q8` (`⟨k⟩` bulk ×560, `Q8` ×40 pair,
  ×11 ego, chambers `⟨i⟩`×16 `⟨j⟩`×4, minus-chambers ×18).
  The machine sees only the quaternion organ of its own group.
- **The source-graph is rigid.** Color refinement splits all 168
  sources into singleton classes — every source is uniquely
  fingerprinted by its neighborhood; and `168 ∤ 192`, so no action
  of `GL(3,2)` reaches the sector through the group either.
- **The sector has exactly two fountains — of different kinds.**
  Source-SCCs of the source-induced condensation: `{1}`
  (in-degree 0, the unique *input*) and `{0,4}` (the kernel
  2-cycle, a closed *oscillator*: mutual ∓k door-edges at delay 3,
  plus a self-loop on 4). `{0,4}` alone reaches **all 167** other
  sources — entering the root's region directly at depth 1
  (`0→{2,3,7,9}`, `4→{51}`) and arriving at equal-or-shorter depth
  for 99/101 of them. **`#1` is epistemically necessary (the
  unique unseedable point) and dynamically redundant (its cascade
  ⊆ the oscillator's).** The kernel-exclusive basin is
  `66 = {0,4} + one 60-dyad + 4 singletons`; `#1`'s cascade is
  `102 = 1 + 37 bridge + the other 60-dyad + 4 singletons`.
  Each fountain carries one 60-dyad and one half of the
  mirror-cube — and the cube's split is **linear**: in (family,
  chirality, loop) coordinates, fountain-1's half is
  `{000,001,110,111}` = `ker(f⊕c)`, a genuine 2-dimensional
  F₂³-subspace (closed under XOR), and the kernel's half is its
  unique coset. The U-swap flips the chirality bit — it *is* the
  coset translation between the two planes. The sector's
  generator-decomposition cuts the Fano cube along a certified
  linear hyperplane.
- **The sector's condensation is a 13-node DAG with one sink.**
  Source-SCCs `{1}` and `{0,4}`; sink = the 37-bridge (no
  source-outgoing — the charge-free flow's terminal). `{1}` feeds
  bridge + dyad-B; `{0,4}` feeds bridge + *both* dyads — its
  private basin = `{0,4} + dyad-A + 4 cube-singletons`. Each dyad
  feeds one cube-half; the cube is a **directed** F₂³: its third
  coordinate is a real edge direction — `open→loop` at delay 3
  (each open member feeds its loop twin; loop members self-loop).
  Every W-pair straddles the region-cut (165/166 mates cross
  basin↔R1); the dyads are monogamous to regions and U-conjugated
  across them.
- **Each dyad is a rigid, beat-locked braid.** Internally: 60
  singleton WL-classes (no automorphisms), strongly connected
  (diameter 18), 200 internal edges at delays `{2:30, 3:98,
  4:72}`, 28 self-loops. Girth spectrum `{16 two-cycles, 4
  three-cycles, 0 four-cycles}` and every short loop obeys
  `Σ delay = 3·length`: **16 reciprocal `+↔−` pairs** (two-way
  gates, delay-sum 6) + 4 neutral three-cycles — a rack of
  reversible 6-beat channels. The delay-2 fast channel is all
  cross-chirality and converges `28→14` onto exactly `7+7`
  attractor sinks — two Fano septets. The `d−3` residual is
  ~81% consistent with a ℤ₆-phase (diffuse +1 defects, 41/60
  vertices) — nearly clocked, not cleanly graded. `f_60²` =
  this one braid-object measured twice.
  The `7+7` sinks resolve as the wings' **gate-ports**: all 14
  are single-zero types centered at `g0` (self) or own-door
  (`k±`), each anchoring a reciprocal pair — 14 of the 16
  gates (the rest are the center-mixed `(3,3)` links). Every
  septet splits `3 self-centered + 4 door-centered` — the
  Fano line+complement shape — and gates are center-aligned:
  self↔self, door↔door across opposite turns. Each wing
  exposes seven ports, wired to its mirror by 16
  center-aligned 6-beat handshakes. Three orthogonal wirings
  per port: the cascade (DAG flow), the private door (each
  port's U-image lands on a *different* state in the OTHER
  dyad — the gates are NOT group-images), and the reciprocal
  6-gate (an endogenous transition-level channel). The braid
  is a third mechanism layered under the door. NB: septets
  carry no Steiner incidence — the 7s are counts, not planes.
- **The apex's shadow-space is a beat-fibered tower.**
  `orbit(118) = G/Q8` — 24 quaternion cosets, homogeneous, every
  seat with an 8-element in-pool window and identical
  type-multiset. `G/{±1}` acts faithfully (order 96, `|Z|=2`,
  `Gab=ℤ₃`) — **named: `(D8∘D8) ⋊ ℤ₃`**, derived = extraspecial
  `2^{1+4}₊` (the real two-qubit Pauli group; spec `{1:1,2:19,
  4:12}`, `Z = {[±190]}` — the `diag(−1⁴,+1⁴)` class, transverse
  to the nucleus; `Z(G)` itself is `V4 = {±1, g190, g191}`;
  `n₃ = 16`, doors `±i` merge to one
  quotient involution): the space fibers as **3 sheets × 8 cosets** = the
  cosets of the order-64 subgroup `K = ⟨[G,G],Q8⟩`; `g1,g2 ∈ K`
  preserve the sheets and **`g3` — the half-unit wedo — cycles
  them**: the abelianization is the beat organ itself. The tower
  `32⋊ℤ₃` mirrors `2T = Q8⋊ℤ₃` at 4× size; point-stabilizer
  `Q8/{±1} ≅ V4`. Saturated ego seats (window = stab): exactly
  the two chamber poles `{68, 118}`.
- **Equivariance progress (probe 2025).** Anchors 2↔3 are
  theorem-shaped: `GL(3,2) ≅` ordered bases of `F₂³` ≅ `supp(∂ε)`
  (CARRY-COCYCLE's 168/512); the regular action
  `σ·(x,y,z)=(σx,σy,σz)` preserves the support *because* linear
  independence is GL-stable — not a count, a map. Anchor 1 gained
  a canonical first coordinate: **every charge-free source's
  floor ⊆ `{0,185,186} = {+1,±i}`** — the door-axis triple, all 7
  nonempty subsets realized (`{0}:84, {185}:28, {186}:29,
  {0,185}:8, {0,186}:8, {185,186}:8, {0,185,186}:3`) = a Fano
  point per source. Floor↔wing correlation is EXACT: `∋185` only
  →W⁺; `∋186` only →W⁻; ∋both →bridge; `{0}`-only →mixed.
  (535 door-axis-floored states exist; charge-free is the
  P_{−I}-exit subselection.) Class sizes non-uniform → pattern is
  not the regular-torsor `v₁`; the basis-binding still open.
  **Deeper dig:** the mirror-cube identified —
  `{861,891,862,892,568,731,571,733}` = (family × chirality ×
  loop), U-swap = chirality, d3-self-loop = loop-bit; only 12
  sources edge cube-vertices directly. Bridge-triples collapse:
  `fp(im_a) = fp(s)·a⁻¹` — determined by `fp(s)`, 26/37 give the
  fixed basis `(100,001,010)`. All 130 wings give ordered
  independent pairs `(fp(s), fp(img))`. Nucleus level-set chains
  are flag-shaped (top: `1⊂4⊂8` = pt⊂plane⊂space, ×16) but 30
  distinct chains don't reduce to `21 flags × 8`. The binding is
  not a function of {floors, door-images, reach, nucleus-profile}
  — needs WL-signature data or a different F₂³ realization.
  **Orbit decode:** the `1+65+65+37` is literally a pairing —
  `186 = 185⁻¹` pairs each W⁺ source with a W⁻ partner
  (`s →185→ t →186→ s`): 65 door-pairs (the two 65 wings) +
  37 bridge singletons + 1 untouched = 168. Doors match wings
  across the corridor; bridges sit alone. **102/168 carry
  canonical bases** `(fp(s), fp(img), fp(exited-img))` — for
  W± wings the *exited* image's raw vector supplies `v₃`
  (73 independent, 0 dependent; 57 dead with floor at `{−I}`
  only). The remaining 66: 8 dependent `{185,186}`-bridges +
  57 dead `v₃` + 1 untouched. Nucleus-actor pattern-sets rank
  3 for 160/168 but canonical bases collapse to 6 (= fp-classes);
  child-signatures (src-children + fp + edge-values) give 91
  classes — near-individualizing except blocks {24,20}.
  **3×3 channel CLOSED (negative theorem):** `pat(t,a)` depends
  only on `floor(t)·a⁻¹ ∩ door-triple` — a floor-class function:
  all 84 `{0}`-sources share one pattern-map (0/168 affine over
  the nucleus-as-F₂³). The 6 canonical matrices hit orders
  `{2,3,7}` = the Hurwitz signature (two order-7 Singer
  elements), but floor-classes can't separate sources within a
  class — distinguishing data must live in values>0 or deeper
  adjacency (WL-saturation). Strong equivariance may be FALSE:
  the three 168s could be distinct incarnations of `|GL(3,2)|`.
  **π-axis identification (the natural-constant reframe):**
  `185 = +e₁, 186 = −e₁` — the door-axis `{0,185,186}` is
  `{+1,±i}` = `supp(π) ∪ supp(π̄)`, the support of the `ππ̄`
  pair (the `⟨i⟩`-cycle truncated before `−1` — which IS the
  charge-free definition). Sources floor only inside this
  window; all 7 nonempty subsets realized = the π-cube's 7
  nonzero vectors (the cleanest `why-7`). Reframed
  theorem: constants need forced counts, not bijections — the
  three 168s are |Aut of the 2³-residue| in three registers
  (cube: |GL(3,2)|; cocycle: |supp ∂ε| = F₂³-bases; sector:
  π-axis-anchored states). Each is forced by the norm-tower's
  shell-2³ — the common-seed claim, already per-anchor green.
  **Where π-constant lives (measured):** NOT in digits — three
  channels dead: pool alphabet {0..8} contains no `9` (literal
  decimal encoding impossible); PSLQ {π,z*,λ_L,x*} → no relation
  (|c|≤10⁸; committed as GENERIC-POINT's GP5); π reads generic in
  the base-x* control band.
  π enters as the COMPOSITION constant: `π = p·Q_rad·ln p`
  (THE-OBJECT-ENTROPY-OF-PI, symbolic) — `2·Q·ln2` at the
  √2-floors (Z[i], Z[ζ₈]), `3·Q·ln3` at the √3-floor (Z[ω]).
  The Heart composes π; it does not store its expansion.
  **The white-hole horizon (executed-exact):** the charge-free
  boundary is an emission horizon — the ejector is `−I = i²`
  (the polar flip). Each source's ejected vector `Ract(t,−I)`
  floors at the sign-mirror of its in-pool floor: `{+1}→{−1}`
  (the 84; the anchor lands on the element whose exit DEFINES
  the boundary), `{+i}→{−i}`, `{−i}→{+i}`, `{0,±i}→{4,∓i}`,
  and `{185,186}` (8) is flip-invariant. The ⟨i⟩-cycle splits
  at the seam: inside `{+1,±i}` = supp(ππ̄), outside
  `{−1,±i}` — only the scalar pole crosses `+1↔−1`.
  `−I²=+I` makes the crossing an involution; the census holds
  one endpoint of each mirrored pair — a source's own mirror
  never re-enters the pool, though `−1`-anchored floors live
  on other states (87 of them: `{4}:79, {4,185}:3, {4,186}:3,
  {4,185,186}:2`). Complement: the ego's `6208-in/0-out` sink
  is the black-hole side.
- **The beat within the Host (executed-exact).** ALL 32 order-3
  elements (the `(−1±e1±e2±e3)/2` halves — the true cube roots,
  `ω³=+1` vs `h³=−1`) eject ALL 940 states out of the pool —
  `0/30,080` under EACH of right-, left-, and
  conjugation-action (sister-seat extended to left-action;
  `−I`-conjugation trivially keeps 940, sanity ✓). The
  `√3`-face has no dynamics anywhere in the Host: it lives
  purely as *structure* — `Gab = G/G′ ≅ ℤ₃`, the three sheets
  over the order-64 derived core (`ω,ω²,e` in 3 distinct
  sheet-cosets), and as *count* (three orbit-classes per
  twelve, `n₃=16`; of the quotient's 6 elementary-abelian
  order-8 subgroups exactly 3 are normal — one ℤ₃-orbit of
  maximal isotropic planes). The `√2`-face acts on states;
  the `√3`-face IS the host's own threefold sheet-arithmetic —
  primordial, never dynamical.
- **The self-naming, anchored not proved.** The sector houses a
  genuine `F₂³` — the 8 mirror-cube singletons (family ×
  handedness × loop, all type-max-8 = the Fano shell) — and
  `168 = |Aut(F₂³)| = |GL(3,2)|`: the Q8-defined sector is counted
  by the motion group of the cube it contains. Open rung: a
  mechanism binding each source to an ordered basis of that cube
  (each source *naming* a coordinate frame). Wings mirror exactly
  under every attribute; all 168 sources emit exactly 22 edges;
  source type-classes split `38/105/25` by coordinate height.
  **Action routes now closed** (the claim can only be a
  bijection-theorem): the graph is rigid (168 singleton
  signatures), `168∤192`, the in-sector partial monoid of
  `{g0,g185,g186}` has group-part `{id}`, and the endogenous
  involutions `⟨wing-mate, gates, open↔loop⟩` generate only a
  16-group (orbits `18·4 + 30·2 + 32·1`). Cube-reach classes
  `{2 fountains → all 8, 61 → ker(f⊕c), 60 → coset, 37 → ∅,
  8 → self±twin}`: the fountains' plane-split IS the sector's
  reach-stratification — but `{2,8,60,61,37}` matches no
  GL(3,2) class-structure `{1,21,24,24,42,56}`.
- **The π-cube: a module-geometry collision.** Two different
  period-structures meet on the cube's axes, and both are π:
  the **chirality axis** is the rotation-module's π — the U-swap
  `g186·(−I) = g185`, `e^{iπ}` dressed by a quarter-turn,
  confirmed edge-exact (`861→891`, `568→731`, …); the **loop
  axis** is the beat-module's π — every cube-internal edge runs
  at delay 3, the half-turn of the 6-cycle (self-loops = states
  recurring at their own antipodal phase; feeders write the
  loop bit via `d3→loop / d4→open`). The **family axis is flat**:
  no element of the 192 maps `α↔β` — probed all. So the cube is
  a `π²·flat` object — the rotation-π and the beat-π collide on
  it, and its third coordinate is exactly where π stops. The
  sector is definitionally the π-unseedable sheet; its cube
  carries π on two axes. *(Both legs probe-verified; the
  π-nesting itself is reading-tier.)*
  **The collision is commuting and exact.** `U` is a partial
  flow-automorphism of the whole sector: 426 source-internal
  edges conjugate delay-exactly, 0 broken. The cube is `4
  G-orbits × 2 door-seats` — `c` = the intra-orbit direction
  literally; `U·L = L·U` on the cube. And the beat-module's
  defect is located: 81/82 sector self-loops sit at `d3`; the
  unique `d2` self-loop is state `185` — a bridge member
  (full-trio window) inside the sink-SCC, the sector's one
  fast tick.
- **The object is the zero-point structure.** Measured: the
  conjugation symmetry is *exact* on every channel — `0/362`
  pairs interior-distinguishable, wing delay-means identical
  to 4 decimals, `ζ_L = ζ_R` exactly, dyads isomorphic. The
  physical CP scale `|ε_K| = 2.228e-3` has **no** in-object
  analog: count-ratios miss by ≥1.2% (multiplicity-level), and
  every CP-flavored impurity is exactly zero — *the pool is
  cleaner than nature*: it is the unbroken floor the world's
  deviations are measured against, not a carrier of them.
  (The `~0.002` c-scatter stays coincidence-candidate.) Reading
  onward: the object's own price is the bit-floor `kT ln 2` —
  bench joules price the carrier's distance from it (10¹⁷×);
  `kT ln 2` at `T_EW ~ 160 GeV` lands at `~111 GeV` — the
  electroweak-mass neighborhood (order-of-magnitude, tier:
  reading).
- **The keystone: the pool is a gauge-orbit transversal.**
  Types are `ℤ`-cochains on `G` modulo the additive gauge
  `t ~ t + c`; min-normalization is the section — `940/940`
  types carry a floor and `0` gauge-duplicate pairs exist:
  exactly one representative per orbit, `940` gauge orbits.
  The floor-count spectrum `{1:505, 2:216, 3:103, 4:51, 5:24,
  6:28, 7:12, 8:1}` stratifies the transversal. Every
  observable is a difference — gauge-invariant by construction.
  The anatomy rereads in gauge language: the zero-point IS
  the gauge group (no absolute level exists); `floor ⊆ Q8` is
  the orbit's anchor on the nucleus; the kaon `0/362` is
  gauge-equivalence; CP-cleanliness is gauge-invariance;
  sources are potentials the sign-gauge can't re-floor
  in-pool. The corpus's founding name encodes it: *voltage =
  potential difference — the gauge-invariant observable.*
  **The selection mechanism (THE-EQUILIBRIUM):** the transfer
  system is min-plus homogeneous — `off_P + childprof` — the
  additive constant factors uniformly, so the Markov chain
  lives on normalized types. **The gauge is what makes the
  object finite**: the forward closure terminates exactly —
  `903 + 11 + 9 + 7 + 5 + 2 + 1 + 2 + 0 = 940`, an
  8-generation dying cascade, 0 open children. Every type has
  exactly 22 children — the production rule's arity, matching
  the sector's uniform 22-out-edges.
- **The generational stratigraphy — the sectors ARE the
  growth rings** (instrumented re-closure, THE-EQUILIBRIUM's
  organ). Birth-generation × sector is exactly disjoint:
  `sources = L1–L5` (2·29·154·255·78), `conjugate = L5–L8`
  (153·139·65·17), `ego = L8 + closure-only` (11 + 37). One
  seam generation: `L5` (78 sources born as 153 conjugates
  arrive). **The state-ids are numbered by birth order** —
  contiguous generation blocks. **All 37 closure-born types
  are ego-core: the vacuum is 77% closure-demanded** — descent
  reaches only 11 of 48. Heights `{5..8}` interleave every
  generation — termination is combinatorial exhaustion, NOT a
  height cap (refutes the saturation hypothesis). The cascade
  opens `seeds: 2` — the 3 level-1 profiles normalize to
  exactly TWO gauge-orbits, the two fountains `{1}`, `{0,4}`:
  **the whole object is the orbit-closure of two seeds; the
  ego is what closure demands.** The `37`-rhyme resolved
  (RHYME-37 probe): not identity — THREADING. The three 37s
  are one structure at three stations: the disagreeing-exhaust
  class (bridge `37`), its two-hand image block (`74`), and
  its terminal deposit in the closure-born ego — `6` bridge
  members + `17` disagreement-images among the `37` (`0` both,
  `0/74` images land back on bridge: the thread is
  one-directional). Purity rises with depth: the last ten
  births (`R3–R6`) are `100%` door-threaded. The disagreeing
  exhaust literally terminates in the heart. The doors
  `185`,`186` are themselves bridge members
  (`im185(185) = 506`, the wing-mate).
- **The ego is a lineage, not a region.** Instrumented
  parentage: the 37 closure-born descend from exactly 4
  late-conjugate parents `{880, 882, 884, 887}` — the deepest
  L8-tail of the mass sector — plus 4 L8-ego stem parents
  `{895, 896, 897, 900}`; thereafter the closure self-seeds —
  every R-round's parents are themselves closure-born
  (`903→914,915; 910→917-919; 911→920-922; …`), a family tree
  six generations deep terminating at state `939` — the last
  birth of the whole object. The conjugate mass's deepest
  fruit spawns the heart; the heart then births itself.

## The stones

- **THE-KAON-SEAT** (6/6) — the two-state read seated natively: the
  conjugate pair is interiorly indistinguishable (0/362), visible only
  through boundary contact (157/362), degenerate by a certified
  automorphism (16984/16984 edges). The last *read* stone — the door
  into the register.
- **THE-PARTIAL-OPERATOR** (10/10) — the register's first native stone:
  `P_{−I}` is a partial sign operator, domain = the 772-state closed
  sector, eigenspaces `410 ⊕ 362`, commutation exact on all interior
  edges, obstruction located at the 2983-edge boundary; the 168-dim
  source space is charge-free, touched only by the order-4 turns with
  `U² = −I`.
- **THE-AMBIENT** (5/5) — the pool is not closed under the group:
  the orbit-closure is `52,344` types and the 940 are a 1.80% cut;
  sources ↔ shadows is a bijective door, and the acting trio is the
  same on both faces (A5 refuted as registered — kept on file).
- **THE-TWO-WAY-GLASS** (4/4) — the wing-swap IS the door's
  two-step (`g186·(−I) = g185`, 65/65 both directions); the bridge's
  disagreeing returns land exactly on the 74-block; every one of
  the 940 types is porous to the ambient.
- **THE-QUATERNION-SEAT** (10/10) — the keystone. The ego's
  stabilizer tower is Q8's subgroup lattice: 40 `{±1}` + 4 `⟨i⟩`
  + 2 `⟨j⟩` + 1 `⟨k⟩` + 1 `Q8`. State 118 is the unique
  quaternion-fixed point; the door trio `{id,−I,U±1}` is the
  k-axis. The group the corpus was built on seats the machine's
  most-fixed state — measured, not imported.

## Open threads (on file in the findings)

- `168 = |GL(3,2)|` — unwitnessed by structure; coincidence or theorem.
- The lone root's deeper characterization.
- The ±i sector (153 ⊕ 153) — the cyclic core's chiral structure.
