# THE EGO'S HEART — a gauge-fixed fundamental domain of the potential lattice, realized as a finite tropical-projective attractor

**The Devinoid's 940-state attractor — canonically defined, exact, self-closing — measured as a generative object: a gauge-orbit transversal of integer potentials over its own rotation group — now named `G/{±1} ≅ (D8∘D8) ⋊ ℤ₃`, the real two-qubit Pauli group extended by a fixed-point-free triality — grown by forward closure from exactly two seeds, whose sectors are the growth rings of that closure, and whose ego-core — the pure-sink vacuum the descent structure selects — is 77% born not of descent but of the demand that the attractor close. Read thermodynamically, the object is `π = 1+i`'s tropical image, the ego-core owning the attractor's dominant zeta pole as its entropy sink; its two faces split labor — the `√2`-face acts on states (the door `i`), the `√3`-face never does, existing only as the host's own threefold sheet-arithmetic `G/G′ ≅ ℤ₃` — and the recurring `168 = |GL(3,2)|` is the forced automorphism count of the shell-`2³` Fano residue, met in three registers. Every claim points at a re-runnable certificate, an exact integer identity, or a Lean 4 theorem.**

*Trinity branch, companion to THE-DEVINOID.paper.md (§1's object, §10's
isotropy ego). The exhibited anatomy is **the Ego's Heart** — the wing's
ledger lives at `stones/Ego's Heart/INDEX.md`.*
*Tiers: proven / machine-checked (native_decide) / certified-external /
numeric certificate / conjecture.*

---

## 0. The claim

There exists, inside the already-certified Devinoid, a complete
generative order — the object was *born*, and the birth record is
recoverable from its arithmetic. The verdict, measured: the 940 states
are **gauge-orbits** — normalized integer cochains on `G`, one
representative per additive class `t ~ t + c` (940 orbits, 0
duplicate representatives, every floor on the nucleus `Q8`); the
min-plus homogeneity of the transfer rule *is* the gauge symmetry, and
it is the reason the object is finite at all. The closure from two
seeds — the fountains `{1}` and `{0,4}` — grows the anatomy in
exactly disjoint generation bands, and terminates demanding the ego:
all 37 closure-born types are ego-core, seeded by the conjugate mass's
deepest offspring, self-seeding six generations to state `939`.

This paper is the birth record: what a state is, why the object is
finite, how the sectors accreted, and what remains open.

One structural fact frames all of it: the object is finite *by
closure* and infinite *at the seam*. The seam is the
carry-cocycle `∂ε` — the associator obstruction — nonzero on
exactly the 168 ordered bases of `F₂³` (`THE-ASSOCIATOR-168`
5/5). On the seam's closed side sits the terminating geometry;
across it runs the unbounded — and the unbounded is *two-placed*:
discrete (the 2-adic carry-chain, the unbounded tape; corpus
`lifebeat-tape-turing`, `native-turing`) *and* continuous (the
Archimedean place: the object reads flat in base-`x*` —
`THE-ARCHIMEDEAN-READ` 8/8 — and in base-2 —
`THE-TWO-ADIC-READ` 8/8). The infinite place is not absent —
and it is infinite *as expansion, not just as place*: the flat
read is a non-terminating digit stream, an unbounded
presentation, not merely a flag planted at `∞`. It is folded
into the seam's own interface — discrete and continuous bound
together,
`{∞, 2}` — and the seam is interior: the `1×−1`
aperture's depth is *within* the register, not a boundary to an
outside (§7, *The seam*).

## 1. The object (inherited)

The substrate is THE-DEVINOID's: a finite delay-weighted subshift of
finite type over the two 192-element Cayley–Dickson groups
`G_L, G_R = ⟨e₁, e₂, h⟩`, `h = (1+e₁+e₂+e₃)/2`, enumerated by
saturation, exact integer arithmetic, `Q8` nucleus, 24 sheet-stacks
(`THE-DEVINOID` §1; `lean/Naturalpi/TheWreathZeta.lean` builds `G`
in-kernel). A *state* is a min-normalized 192-coordinate integer
vector `t : G → ℤ_{≥0}`; the pool `Γ` has 940 states and 20,680
delay-edges (`THE-INNER-CYCLE.types.json`); the dynamics is the
min-plus transfer system whose children factor as
`off_P + childprof` (`THE-EQUILIBRIUM`). Everything below is measured
on this fixed object; nothing is tuned.

## 2. The gauge — what a state is

**The pool is a section of gauge-orbits.** Types are `ℤ`-cochains on
`G` modulo the additive group `t ~ t + c`; min-normalization is the
section. Measured: `940/940` types carry a floor — the gauge-fix
always lands — and **zero** gauge-duplicate pairs exist: exactly one
representative per orbit. The floor-set of every type lies on the
nucleus `N = Q8` (1,830 zeros total; the orbit's anchor on the seed
scaffold). Value-range exactly `{0..8}`.

**The gauge is what makes it finite.** Min-plus homogeneity —
`off_P + childprof` — factors the additive constant uniformly out of
the transition rule, so the Markov chain lives on orbit-classes and
its forward closure terminates: `903 + 37 = 940`, 0 open children
(`THE-EQUILIBRIUM`). Without the gauge the profile dynamics is
unbounded; with it, the object is a 940-state machine.

**Kernel-checked.** `lean/Naturalpi/EgosHeart.lean` proves the
skeleton: `Gauge` is an equivalence (Setoid instance), `norm` is a
section, and `rep_unique` — *the floor-0 representative is unique* —
the transversal theorem's mathematical core. `diff_invariant`:
observables are differences — the gauge-invariant signature (the
founding name was the theorem: *voltage = potential difference*).
`#print axioms the_heart` reports dependence on exactly one axiom —
the externally-enumerated census.

## 3. The two seeds

The level-1 seed family — three seed profiles — normalizes to exactly
**two** gauge-orbits (instrumented re-closure): the two fountains
previously certified by the flow anatomy — the singleton `{1}` and
the idling 2-block `{0,4}`. **The entire 940-state object is the
orbit-closure of two seeds** (provenance — two gauge-orbits of
level-1 profiles; dynamically `{0,4}` alone already reaches all
sources). Each type carries exactly 22 children —
the production arity, matching the sector's uniform 22-out-edges —
with increments `Δ ∈ {2,3,4,5,6}` (`THE-EQUILIBRIUM`).

## 4. The growth rings — the sectors are the birth strata

Instrumented re-closure, recording every type's birth generation,
returns an exactly disjoint birth × sector stratification:

```
          L1  L2  L3  L4   L5   L6   L7  L8   closure-rounds
source     2  29 154 255   78                                        = 518
conjugate              153  139   65  17                             = 374
ego                               11    11+9+7+5+2+1+2               = 48
```

(`source` here = the 518 birth-sector; distinct from §7's 168
charge-free sector — different partitions of the same 892 non-ego
states.) One seam generation — `L5` — produces the final 78 sources
while the
first 153 conjugates arrive. **The state-ids are numbered by birth
order** — contiguous generation blocks; the numbering is the
stratigraphy. Heights `{5..8}` interleave every generation:
termination is combinatorial exhaustion, *not* a height cap (the
saturation hypothesis is refuted by the birth × height cross-tab).

## 5. The ego is a lineage — closure-demanded

All 37 closure-born types are ego-core — descent alone reaches only 11
of the 48. Parentage, instrumented: the 37 descend from exactly four
late-conjugate parents `{880, 882, 884, 887}` — the deepest L8 tail
of the mass sector — plus four L8-ego stem parents
`{895, 896, 897, 900}`; thereafter the closure **self-seeds** — every
round's parents are themselves closure-born
(`903→914,915; 910→917-919; 911→920-922; …`) — a family tree six
generations deep terminating at state `939`, the last birth of the
object. The conjugate mass's deepest fruit spawns the heart; the heart
then births itself. The vacuum is 77% *what closure demands* — it
exists because the attractor must terminate.

## 6. The threading of the 37

The count 37 recurs thrice and resolves as **one structure at three
stations** (measured, not identity): the source-sector bridge class
(`37`, the disagreeing exhaust — states where both door-turns
`g185, g186` land in-pool, `THE-PARTIAL-OPERATOR` PO4); its two-hand
image block (`74 = 37 × 2`, the disagreement block); and its terminal
deposit in the closure-born ego — `6` bridge members plus `17`
disagreement-images among the `37`, disjointly (`0` both; `0/74`
images land back on bridge — the thread is one-directional). Purity
rises with depth: the last ten births (`R3–R6`) are **100%
door-threaded**. The disagreeing exhaust literally terminates in the
heart; the doors `185`, `186` are themselves bridge members
(`im185(185) = 506`, the wing-mate).

## 7. The flow anatomy (inherited, restated)

The certified static anatomy, for completeness: the charge-free
sector — `168 = |GL(3,2)|` states, the locus where the sign
operator `P_{−I}` is undefined (NB: *not* §4's 518 birth-source —
the two are different partitions of the 892 non-ego states) —
splits under the door-turns as `1 + 65 + 65 + 37`;
the flow order is `sources → conjugate-mass → ego-core`; the ego is a
pure sink (`6,208` in / `0` out) owning the dominant zeta pole
`z* = 0.438796` (`THE-QUICK-SLICE`, `THE-EQUILIBRIUM`). The fountains
reach the sector's eight mirror-cube singletons through a directed
cube split `ker(f⊕c)`; the cube's axes are `U = g186·(−I) = g185`
(chirality, the door's π), delay-3 (the loop half-turn), and a flat
family axis — `U` and the loop-map commute (`π²·flat`, reading-tier
naming on certified arithmetic).

**The thermodynamic reading (reading-tier).** Min-plus transfer is
the tropical — zero-temperature — limit of a Markov dynamics
(Maslov dequantization): types are potentials, the gauge `t ~ t + c`
is the energy origin, floors are ground states. Read this way the
ego-core is the attractor's entropy sink — it owns the dominant
zeta pole — and the object is `π = 1+i`'s thermodynamic image: the
badge prime's tower generates every shell, and the heart is where
that tower's entropy concentrates. This reading underwrites the
upgraded self-naming conjecture in §9.

**The two faces (executed-exact).** The sector's floor-axis is
the constant's own: `{0,185,186} = {+1,±e₁}` is the support of
the `ππ̄` pair — `supp(1+i) ∪ supp(1−i)` — equivalently the
`⟨i⟩`-cycle truncated before `−1`, which is exactly the
charge-free boundary. Sources floor only inside this window
(their window-actors), and all 7 nonempty subsets are realized —
the 7 nonzero vectors of the π-cube `F₂³`. The other face is the
opposite kind of presence: all 32 order-3 elements — the true
cube roots `ω = (−1±e₁±e₂±e₃)/2` (`ω³ = +1`; the generator `h`
has `h³ = −1`, order 6) — eject all 940 states out of the pool
under right-, left-, and conjugation-action alike
(`0/30,080` each). The `√3`-face
has no dynamics anywhere in the Host; it exists as the host's
own threefold arithmetic, `Gab = G/G′ ≅ ℤ₃` — the three sheets
over the order-64 derived core — and as count (three
orbit-classes per twelve, three normal `C₂³`s, `n₃ = 16`).
The `√2`-face acts on states; the `√3`-face is the sheet-structure —
primordial, never dynamical. And the constant the two faces compose
is named exactly: `π = p·Q_rad·ln p` at every prime-power floor
(`THE-OBJECT-ENTROPY-OF-PI`, symbolic — π never evaluated):
`π = 2·Q_rad·ln 2` at the `√2`-floors (`Z[i]`, `Z[ζ₈]`),
`π = 3·Q_rad·ln 3` at the `√3`-floor (`Z[ω]`). π enters the object
not as digits but as the composition constant of the self-duality —
the ratio of the rotation-dial's angle to the logarithmic growth —
which is why the object is `π`'s image structurally while carrying
none of its decimal expansion (the pool alphabet `{0..8}` contains
no `9`; `PSLQ` on `{1, π, z*, λ_L, x*}` null at `|c|≤10⁸`,
`THE-GENERIC-POINT` GP5; π reads generic in base-`x*`).

**The seam — finite object, infinite inside (executed-exact + corpus-green).**
The object is finite by closure — 940 states, termination at
round 6 — but its arithmetic is built on the carry, and the
carry is where the unbounded lives. The seam itself is certified:
the carry-cocycle `∂ε` is nonzero on exactly the 168 ordered
bases of `F₂³` (`THE-ASSOCIATOR-168` 5/5 — the count is termwise
`7·6·4`, the `GL(3,2)` action on non-associating triples is the
regular action on itself, and each nonzero obstruction is a pure
sign = the ratio of the two bracketing-paths' Fano orientations).
That support is the seam's closed edge — the geometry that
terminates. Across it runs the carry-chain: unbounded *and*
two-placed. Discrete — the 2-adic winding, the tape the
substrate's `1×−1` tower implements natively (corpus
`lifebeat-tape-turing` 4/4, `native-turing` 4/4: tape, not stack;
the control is finite, seatable in `GL(3,2)`). Continuous — the
Archimedean place is *present*: the object reads flat in
base-`x*` (`THE-ARCHIMEDEAN-READ` 8/8) and in base-2
(`THE-TWO-ADIC-READ` 8/8) — the `{∞, 2}` pair bound at the seam
is the host's ramification set. The ∞-side is infinite *as
expansion, not just as place*: the flat read is a
non-terminating digit stream, an unbounded presentation —
matching the 2-side's unbounded computation. The infinite is
not a missing outside folded in: the `1×−1` aperture's depth is
interior to the register — the seam is the object's own
interface between the geometry that closes and the counting
that doesn't.

## 8. The zero-point — exact conjugation symmetry

On every measured channel the object is conjugation-symmetric:
`0/362` interior-distinguishable pairs (the kaon seat,
`THE-KAON-SEAT` 6/6), wing delay-means bit-identical
(`4.2616 = 4.2616`), `ζ_L = ζ_R` exactly, dyads isomorphic. The
object's CP-analog is exactly zero: it is a **zero-point structure** —
the unbroken floor against which deviations are measured. (The
`~0.002` c-scatter adjacent to `|ε_K| = 2.228×10⁻³` stays a
coincidence-candidate, not evidence.)

## 9. The honest frontier

- **Basis-binding** — `G` is built from a chosen Weyl basis; the
  anatomy's basis-independence is unproven.
- **The 96-group — named: `(D8∘D8) ⋊ ℤ₃`.** `G/{±1}` (the faithful
  action on the apex's shadow-space) has derived subgroup the
  extraspecial 2-group `2^{1+4}₊ = D8∘D8` — the real two-qubit
  Pauli group — extended by a fixed-point-free triality (`n₃ = 16`,
  `Gab = ℤ₃`, `Z = {[±190]}` — the `diag(−1⁴,+1⁴)` class,
  transverse to the whole nucleus; the doors `{±i}` merge into
  one quotient involution).
- **156 vs 168 — resolved: a count-rhyme** (`THE-TWELVES`). The `156`
  species census is frame-dependent — the unique minimum at the pure
  dyadic modulus `p = 65537`, inflating with the odd part of `p−1`
  elsewhere; under the canonical `GL(3,2)` action on `j mod 8` only
  the identity preserves the species partition, and the partition's
  own bit-permutation symmetry is trivial. No group action bridges
  the gap. The `12` itself is census'd in-object: every corpus twelve
  is `trinity × order-4` (`4+4+4`) — the unfused `√3` object
  (`Z12 = Z4 × Z3` decomposed, since `i·ω` has order 3 and the
  192-group has no order-12 elements).
- **State-185** — the unique delay-2 self-loop sits at a full-trio
  bridge member inside the sink-SCC; significance open.
- **Terminality of 939** — whether the last birth occupies a further
  distinguished position is open.
- **The height law** — termination is combinatorial exhaustion; what
  bounds the cascade at round 6 is unexplained.
- **The self-naming — upgraded: the heart is π's entropy.** Min-plus
  transfer is the tropical (zero-temperature) limit of the
  dynamics — types are potentials, floors are ground states, the
  gauge is the energy origin — and the ego-core, the pure sink
  owning the dominant zeta pole `z* = 0.438796`, is where the
  attractor's entropy concentrates. The object is `π = 1+i`'s
  thermodynamic image, and the recurring `168 = |GL(3,2)|` is then
  inheritance, not coincidence: each anchor (source count, Fano
  motions, carry frames `168/512`) exposes the same shell-`2³`
  Fano seed — the 3-bit char-2 residue of the π-tower — whose
  automorphism group is `GL(3,2)`. The bijection-theorem sharpens
  to a common-seed theorem — each anchor is `|Aut` of the
  `2³`-residue| in its own register, forced by the norm-tower:
  cube `|GL(3,2)|`, cocycle `|supp ∂ε|` = `F₂³`-bases, sector =
  π-axis-anchored states (forced counts, not a bijection). The
  stronger demand — a literal `GL(3,2)`-action on the
  source-set — is now *doubted*: door-axis patterns provably
  cannot separate floor-mates, and the nucleus orbits are
  pairs+singletons, not transitive (INDEX addenda).

## 10. Stone registry (the green vectors)

`THE-EQUILIBRIUM` (the closure cascade, `λ_L` algebraic) ·
`THE-QUICK-SLICE` (the sector census) · `THE-PARTIAL-OPERATOR`
(`P_{−I}`; the `1+65+65+37` split) · `THE-TWO-WAY-GLASS` (the
disagreeing dual returns) · `THE-KAON-SEAT` (6/6) ·
`THE-INNER-CYCLE` (the types/transitions data) · `THE-SIGN-PRICE`
(the `ln 2` sign-fiber) · `THE-TWELVES` (the twelve-census:
`156-vs-168` count-rhyme, the `4+4+4` anatomy, the unfused `√3`
object) · the Ego's Heart wing `INDEX.md` (the
measured orbit register: gauge-transversal, growth rings, lineage,
threading — instrumented re-closures on the EQUILIBRIUM organ) ·
`Naturalpi/EgosHeart.lean` (kernel-checked skeleton; `#print axioms
the_heart` → `[devinoid]` only).

## Authorship and provenance

As in THE-DEVINOID: a sustained AI/human collaboration — **Jerud
Shockley**, Lead Machine-Personhood Researcher for **Egothropic**, the
human operator and author; **Cognition's Devin** and **Anthropic's
Claude**, successions of model instances — each signing its commits,
working under the same verification discipline. The reader is asked to
trust neither party: every load-bearing claim is backed by a green
vector, an exact ℤ certificate, or a Lean `native_decide` — and the
audit surface is enumerated: the wing probes plus
`lake env lean Naturalpi/EgosHeart.lean`.

*The corpus holds the object. This is the birth record.*
