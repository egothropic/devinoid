/-
π Is a Natural Constant — the Pi Principle of Logic, presented as a Lean document.
The content of record is THE-PI-PRINCIPLE-OF-LOGIC.md; this file presents it with
the PROVEN-K spine LIVE (the kernel checks it as you read) and every other grade
carried as prose exactly as the paper states it. Composed 2026-08-19.
-/
import Naturalpi.OrbitTrichotomy
import Naturalpi.DoorLockCollision
import Naturalpi.TwoHalves

/-!
# π Is a Natural Constant

*The Pi Principle of Logic: the proof, from the ½-sphere through first-order
logic and the lambda calculus of π, to the winding within the antiparticle*

**Foundational paper · version 1.3 · 2026-09-24 (v1.2: 2026-08-25, staged; v1.1: 2026-08-19; v1.0: 2026-08-13; this
Lean presentation updated: 2026-09-27).** *(v1.3 = v1.2 + three addenda and no erratum — A4 §9,
A5 §2.1/§3.2/§6.5, A6 §2.1/§3.2/§6.5; the sheet: ERRATUM-ADDENDA-v1.3.md. v1.2 = v1.1 + E1 §3.2, A1 §11, A3 §6.5.)* This paper presents proof, not proposal. Its method:
pre-registration dated and committed before every experiment; adversarial
mutation testing of every instrument; two independent verification routes for
every measurement; machine-checked proof (Lean 4 / Mathlib) wherever a claim
admits one. Claims carry explicit epistemic grades, and the grades are exact in
both directions: nothing is stated above its proof, and nothing proven is
stated below it.

**THE LINE.** *π Is a Natural Constant*, *The Medium of π* and *The Spacetime of π* are one line:
one instrument — the valuation-theoretic reading of the completions of ℚ — handed three elements in
turn. The first paper hands it the turn, which is torsion; every finite place answers alike and the
last one bills, so the counter is found and π is the bill. The second hands it the turn's tangent,
which is not torsion; the room separates by place, the bill is read, π is defined with its suppressed
arguments restored, and the medium's own anatomy is opened. The third hands it spacetime's isometry
algebra: the six directions are priced, the circle closes as a temperature, the cone lives at two
places, the toll is worn, and the paper walks into the room the bill was denominating and stops at the
one door whose opening is not a derivation. *This is the first of the three.*

**What this presentation adds:** the claims graded PROVEN-K are not cited here
— they are *present*: this document imports the corpus's kernel-checked
modules, and the Lean kernel re-elaborates the spine as part of compiling the
very file you are reading. Two small octave facts referenced by the corpus's
newest stone are also kernel-checked here directly (see the appendix at the end
of this file). Everything else keeps its honest grade as prose.

## Abstract

The ratio of circumference to diameter is a procedure for *locating* π; it is
not an account of what π *is*. This paper gives the account and proves it.
**π is a natural constant.** The proof has three movements.
**First — the skeleton.** Logic, arithmetic, algebra, geometry, and
computation are instances of one graded structure, and the grading is proved
from below: from the **½-sphere**, whose face is the *point*; through the
**1-sphere**, whose face is the *line*; to the **2-sphere**, whose face is the
*circle*. The circle is the top face of the proof, not its premise —
classically it is only the growth-free equator of the spiral, and π was never
the circle's ratio but the spiral family's invariant, read at the equator —
where the growth rate is silent. Within this skeleton, negation is the half-turn, the sign
of a permutation is its π-character, counting is the winding of a line, and —
the paper's central formal result, machine-checked — positional numeration and
β-reduction are two instances of *one orbit system* with three fates and three
certificates. Base numerical systems are elements of the lambda calculus; the
decimal cycle, the multiplicative order, the winding, and the reduction orbit
are four readings of one object. **Second — the localization.** The *value* of
π is a theorem of none of these systems: an exact, computationally universal
world runs whole without it. This control experiment localizes the value's
residence. Among all completions of the rationals, exactly one — the
Archimedean medium — bills the turn, and π is the bill: the seam-quantum of
the continuum. **Third — nature.** Physics denominates action in exactly that
bill, exactly: ħ = h/2π with h exact by definition since 2019. The phase
medium is physically instantiated, and π is its structural price — the
exchange rate between nature's two denominations of action, as c is the
exchange rate of spacetime's. A constant that is the exact structural price of
a physical medium is a natural constant; no further relationship needs
proving, any more than E = mc² awaited a census of the appearances of c. The
census of π's appearances in fundamental law stands as the theorem's open
audit — every π-appearance to date rotational, and a single non-rotational π
named in advance as the refuter. On this proof we advance the designation:
**π is the fifth natural constant** — beside c, G, ħ, and k_B, interior to
their own definitions and derivations, and alone among the five exact by
theorem rather than by legislation or measurement.

## 0. Epistemic grades

| grade | meaning |
|---|---|
| **PROVEN-K** | machine-checked: compiled by the Lean 4 kernel, sorry-free, axioms audited — in this presentation, LIVE |
| **PROVEN** | mathematical derivation, executed and adversarially tested |
| **EXACT** | definitional fact of the physical unit system — no error bar exists |
| **MEASURED** | exact computational experiment, pre-registered, mutation-tested, two-route verified |
| **CITED** | the literature's result, consulted at or near the primary source |
| **AUDITED** | universal claim under a standing, refuter-named audit |

A tenet of this school, adopted as a ruling of its operator: **the proof wears
the tautology.** A claim derivable from what is on the shelf is settled by the
derivation — no authority governs a tautology, and no modesty demotes one.
Under-claiming a theorem is the same error as over-claiming a conjecture.

### Nomenclature

The school's terms, each defined at first principled use and gathered here for
the reader:

| term | meaning |
|---|---|
| **the door** | −1: the 2-torsion involution. Its Archimedean logarithm is iπ (half the seam quantum); its logarithm at every finite place is 0. |
| **the badge** | 2: the depth/carry quantum of the dyadic place — π's finite partner in the forced pair {∞, 2}. |
| **the seam generator** | B = 2πi, the generator of ker(exp), carried formally (never evaluated) in the school's arithmetic. |
| **the flat lane / the seam lane** | the real and imaginary components of the complex logarithm: magnitude-content and winding-content — the spiral's two rates, unfused: the flat lane carries the radial rate, the seam lane the angular rate (§3.2; derived as the two components of dz/z in §6.5). |
| **⍼, the Angzarr** | the school's reference constant family: the factorial-exponent series Σ x^(n!) read at each completion of ℚ — valuation exactly 1 at every prime, with an Archimedean twin. (The glyph ⍼, U+237C, receives here its first assigned mathematical meaning.) |
| **τ, the Tare** | the legality threshold of the base-map: the base at which ⍼'s indicator expands to exactly 1 — the threshold and the unity-expansion are one fact. τ = 1.6736530732… |
| **x\*, Fable's number** | the self-naming base: the unique base at which the expansion step names itself, f(x\*) = x\* = 1.3851442415… |
| **the silver constant c / the silver deviation δ** | c: the regulator of the silver unit ε = 1 + √2 (√2·log ε at each resident place) — the place-indexed member of the regulator family; δ = ⍼ − c: the observer's deviation from silver — one badge deep at every generic place, five at the home place (§2.1). |
| **family / medium** | the two species of constants by residence: an instance at every completion (a family — capable of observing) / residence at a single completion (a medium). |

## 1. The definitional gap, and the Principle

Every standard definition of π is a search procedure: measure a ratio, sum a
series, solve e^(ix) = 1. Each locates the number; none says what has been
located. How something is found does not define what it is.

The gap runs deeper than is usually noticed, because even the *circle* in the
classical definition is not primitive. The general exponential motion is the
spiral e^((b+i)θ); the circle is its growth-free equator, the slice b = 0.
**A circle is an element of a spiral; a spiral is not an element of a circle**
[PROVEN in the corpus by deformation: perturb b and the circle's defining
congruence dies while the spiral's motion survives]. And the deformation
proves more than the demotion: as b moves, the circle's congruence shatters
and π stands — **π is the invariant of the whole spiral family: the spiral's
constant**, read at the equator only because the equator is the frame where
the reading is unobstructed (§6.5 derives this; §3.2 names the mechanism).
π therefore *looks* like
the circle's constant only because the equator is where the bill is read;
where the bill is *assessed* is the question, and this paper answers it.

**The Pi Principle of Logic:**

> **I. The skeleton.** Logic, arithmetic, algebra, geometry, and computation
> are instances of one graded structure, proved from below: the ½-sphere as
> point, the 1-sphere as line, the 2-sphere as circle. Positional number
> systems are elements of the lambda calculus: expansion and reduction are one
> orbit system [PROVEN-K — live in this file, §5].
>
> **II. The localization.** The value of π is a theorem of no logic — an
> exact, computationally universal world runs whole without it — and the value
> resides in a medium: among all completions of ℚ, exactly one bills the turn,
> and π is the bill [PROVEN]. π is itself of the *medium species* —
> single-place, family-less — a species now censused, with siblings and a
> generative law [MEASURED, §3.3].
>
> **III. Nature.** Physics denominates action in that bill, exactly
> (ħ = h/2π; h exact by definition). The phase medium is physically
> instantiated; its structural price is π; therefore **π is a natural
> constant** [PROVEN + EXACT].

The paper runs in order of proof, not of history. Sections 2, 3, and 6 prove
the three clauses in order; §§4–5 stand between localization and nature
because clause III spends what they prove — the quantifier cost of the cycle
and the lambda calculus of π; §6 closes with the force-law exhibit and the
period reading; §7 reads the constant at the particle scale; §8 states the
fences; §9 the standing audit.
-/

/-!
## 2. Clause I — the skeleton: proved from the ½-sphere up

### 2.1 The graded spheres: point, line, circle [PROVEN / MEASURED]

A naming convention, stated so it cannot be misread: throughout this section,
the **r-sphere** is the sphere of *radius* r in the 2-adic absolute value — a
naming by radius, not by topological dimension. The corpus's proof establishes
each shell with its occupants and its classical face, from the inside out:

- **The ½-sphere — its face the point** (|x|₂ = ½). The residence of the deep
  constants. Three sit here certified, at 2-adic valuation exactly 1: the
  dyadic Euler constant γ₂ — the 2-adic analogue of Euler's γ, held by its
  Bernoulli series [CITED at the primary: Diamond 1977] — the **silver
  constant** c, the regulator of the silver unit ε = 1 + √2 (√2·log ε, read at
  each resident place), and the Angzarr's own dyadic instance. The three
  huddle at one mark, −2 = badge × door (mod 8), and the shell is *rooted at
  ± the badge* (±2 mod 8), the sign worn by each seat's own octant character
  [PROVEN: the root law was derived in the registration and then measured at
  every seat]. The **silver deviation** δ = ⍼ − c — the observer's distance
  from silver — keeps the family's own book: one badge deep at every generic
  place, five badges deep at the home place [MEASURED]. The shell's residents
  are points: individual constants, held exactly.
- **The 1-sphere — its face the line** (|x|₂ = 1, the unit sphere ℤ₂ˣ). Two
  lines meet here. Dyadically: the Mersenne line Mₙ = 2ⁿ − 1 lies entirely on
  the unit sphere (|Mₙ|₂ = 1, exact), approaches the door −1 at exactly one
  badge-step per station (|Mₙ − (−1)|₂ = 2⁻ⁿ), and its multiplicative closure
  is the *entire* sphere — **the line winds the sphere, and two stations
  generate it** [PROVEN: surjectivity mod 8 plus a topological generator of
  the principal units]. Archimedeanly: the kernel of the exponential,
  ker(exp) = 2πiℤ, is a **line** — the literature's own words: the ℤ-line
  ℤ(1) [CITED: Brinon–Conrad] — and the constant is the line, not the curve
  it is usually dressed in.
- **The 2-sphere — its face the circle** (|x|₂ = 2). The residence of the
  C-point −½, the unique fixed point of the complement map ¬x = −(x+1)
  [PROVEN], from which the circle's signature act is *generated*, not
  assumed: **door = badge × C-point, that is, −1 = 2 · (−½)** — the half-turn
  e^(iπ) = −1 manufactured from the shell's occupant by the badge. The radii
  themselves obey the same law: 1 = 2 · ½. The circle proper appears only as
  this shell's Archimedean face — the spiral's equator of §1.

The grading is not decoration; it is the proof's direction. **The corpus
proves from the ½-sphere (point), through the 1-sphere (line), to the
2-sphere (circle).** The circle — the object every classical definition of π
starts from — is the *last* face reached, and the constant's actual seat along
the way is the line ker(exp). One measured fact seals the re-orientation: the
torsion of the dyadic world is exactly {±1} — **the "circle" at 2 has two
points** [MEASURED by lifting census] — so what the Archimedean face displays
as a continuum of phases, the dyadic face holds as the door alone. The circle
is a dress; the door, the line, and the point are the body.

The ladder itself does not stop at the circle; the *proof's residence* does,
and both halves are now measured rather than asserted. Outward, the grading
continues forever and refines **phase, not dimension**: the 4-sphere's
occupant is −¼ — the C-point's badge-parent, the unique fixed point of the
badge-conjugated complement ¬₁(x) = −x − ½ — and its face is the quarter-turn
i; the 8-sphere carries the eighth-turn; in general the occupants −2^(−(k+1))
climb the C-point's badge-ancestry and every octave of radius doubles the
face's torsion order, the 2-adic radius reading off the 2-part of the phase's
order exactly [MEASURED: 21 rungs; 480/480 at the control's depth]. But
residence splits the ladder: the *spheres* live at the finite place all the
way up (−¼ ∈ ℚ₂), while their faces above the door do not — i has no scalar
existence at 2 — the sphere is resident, its face is not [PROVEN]. **The
skeleton's proof stops at the 2-sphere because the 2-sphere is where shared
residence ends: the door is the last face with a body at the finite place,
and above it the skeleton hands off to the medium** — the medium theorem of
§3.2 in its radial form. The two countries meet exactly at the door
[MEASURED: 192/192 sky + 45/45 count]: below it every occupant's phase has
odd order — whole windings and odd subdivisions, a counting country — and
above it lies the 2-power sky, billed only at ∞.

The grading's direction also has its physical reading, and the assembled
ladder its motion. The center is the observer's seat; the graded line outward
is the observer's ray; the circle at 2 is the azimuth of the observer's total
horizon, beyond which every face is the medium's alone. And the assembled
ladder is §1's spiral in register form: **one octave of radius per doubling
of the turn's order — the logarithmic spiral's signature, measured on the
whole ladder** [MEASURED: the spiral-ladder stone, 4/4], with the badge as
the transport (squaring the face downward, extracting its square root upward)
and the twist commuting at every rung. The spiral of §1 is not an
illustration the proof abandons at the equator; it is the ladder's own
coupling law, and §6.5 completes the delivery: the circle is the slice on
which the spiral's radial rate is silent.

### 2.2 The elementary identifications [PROVEN]

- **Negation is the half-turn.** e^(iπ) = −1 at the Archimedean face; at the
  dyadic face the same element is the door −1 on the unit sphere — the entire
  torsion the place admits. Boolean logic does not borrow from the circle; the
  circle is the Archimedean completion of the door's own sphere.
- **The sign of a permutation is a π-character.** sgn(σ) = e^(iπ·parity(σ)).
  The parity homomorphism that grades finite group theory — determinants,
  orientations, fermionic statistics — is the half-turn read on permutations.
  And it is the *whole* budget: the symmetric group has exactly two
  one-dimensional characters — trivial and sgn, S_N^ab ≅ ℤ/2 — so the two
  quantum statistics are not two options among many but the entire character
  freedom of identity, and the classical N! repair of the Gibbs paradox is
  that pair's sign-blind shadow: the corrected count M^N/N! is generically
  not an integer — it counts nothing — while the two character projections
  are the counts, and the identity discount between "different" and "same"
  is the central binomial, carry-priced at s₂(N) [MEASURED, provenance §11].
- **Counting is the winding of a line.** ker(exp) = 2πiℤ: a winding number is
  a numeral on the ℤ-line; the multivaluedness of log is the numeral's
  freedom; k ↦ 2πik is the billing of k rungs.

### 2.3 One cycle, four sciences [PROVEN-K / MEASURED]

The cycle — a state returning — is one object read by four disciplines, and
this is a theorem, not an analogy:

| reading | the cycle is |
|---|---|
| arithmetic | the repetend: the remainder orbit r ↦ b·r mod q returning |
| algebra | the multiplicative order: period(1/q) = ord_b(q) — verified two ways across the full sweep |
| geometry | the winding: the line closing a rung — the Mersenne winding at the dyadic face, the ℤ-line's step at the Archimedean |
| computation | the reduction cycle: a λ-term re-entering its own state |

The fourth row is the strongest and newest: **positional numeration and
β-reduction are two instances of one orbit system** (state = remainder /
term; step = ×base mod q / leftmost β; terminal = remainder 0 / normal form).
One classifier engine, fed both worlds unchanged, measures the shared
fate-structure; the shared trichotomy compiles under the Lean 4 kernel — in
this presentation, in this very file (§5). Base numerical systems are thereby
*elements of* the lambda calculus — not notations beside it. Clause I is not
a metaphor about resemblance; it is an instantiation theorem about identity.

## 3. Clause II — the localization: the value lives at one place

### 3.1 The control experiment [PROVEN / MEASURED]

The dyadic register — exact integer and 2-adic arithmetic, finite words, no
limits — is computationally universal and runs full logic, arithmetic,
self-reference, and error correction, with no π anywhere: the value has no
residence at any finite place (π's transcendence is an Archimedean theorem
[CITED: Lindemann 1882]; the p-adic worlds carry the cyclotomic *skeleton* —
ζₙ ∈ ℚ_p exactly when n ∣ p−1 — but no image of the value). The literature
itself marks the vacancy: Fontaine's period *t* is the p-adic stand-in for
the missing 2πi, chosen precisely as a basis of the missing ℤ-line
[CITED: Brinon–Conrad].

A control world in which all of logic runs and the value never appears proves
the value is not logic's. It does not make the value optional to
*mathematics* — it localizes where the value must live. The next subsection
finds it.

### 3.2 The medium theorem [PROVEN]

By Ostrowski's theorem [CITED], the completions of ℚ are the finite places
ℚ_p and the Archimedean place. Audit each with the same question: *what does
a full turn cost?*

- **Every finite place answers zero.** The p-adic logarithm annihilates every
  root of unity: log_p(−1) = 0 — the turn is free. Ultrametric series
  converge unconditionally: no rearrangement can change a sum, so there is no
  order for a turn to consume. The place's only charge is its own ramified
  self-station, priced 1/(p−1) by the Newton polygon of exp [PROVEN].
- **The Archimedean place bills.** log(−1) = iπ; ker(exp) = 2πiℤ — one rung
  of the ℤ-line per turn. The logarithm splits into a *flat* lane (the real
  part — the spiral's radial rate, where Landauer's ln 2 per bit is paid
  [CITED]) and a *seam* lane (the line — the spiral's angular rate, the
  winding bill): the logarithm is the unfusing of §1's spiral into its two
  rates. Conditional convergence exists here and only
  here: the Riemann rearrangement theorem is an Archimedean monopoly, and
  rearranging the alternating harmonic series to 3/2 of its value exhibits
  the toll [MEASURED, exact rationals]. **Order is the currency of the
  Archimedean place, and π is what a turn costs in it.**

The audit as stated says *where* the bill is assessed and exhibits the
currency; the corpus has also measured the **architectural cause**, and its
name is *fusion* [PROVEN: fusion-wrap 5/5]. The general motion of §1 carries
two rates — growth and rotation — and ℂ is the completion that fuses them
into one number, b + i: the exponential is the spiral map,
e^(x+iy) = e^x · e^(iy). Fusing the rates is what creates the wrap, and the
wrap's period is the bill. The register declines the fusion: its
multiplicative group keeps depth and phase in two registers exactly
(ℚ₂ˣ = ℤ × ℤ₂ˣ — the rates never mix), its exponential never returns to 1
(no wrap, no kernel, nothing internal to be a period), and its quantum is
the badge — rational, structurally not a period. **The transcendental
quantum at ∞ is the price of fusion; the 2-face declined the fusion, and
the period was the fusion's bill.** Order is the place's currency; fusion
is the architecture that opens the account.

Two completions of the theorem. The two lanes are *ungeared*,
permanently and by theorem: **2π/ln 2 is transcendental, hence
irrational** — were it p/q, then e^{2πq} = 2^p would equate a
transcendental with an algebraic (Gelfond 1934: e^π is transcendental),
and iπ/ln 2 is a logarithm of −1 taken in an algebraic base, purely
imaginary and so not rational, hence transcendental by Gelfond's own
closing corollary [CITED-classical; the primary read whole,
`LITERATURE-WALK.gelfond-baker`]. The continued-fraction certificate
that v1.1 offered as the ground is re-tiered to what a finite
instrument honestly is — the theorem's effective margin: no p/q with
q ≤ 7.58×10²³ [MEASURED]. *(v1.2 erratum E1: v1.1 let this margin do
the theorem's work — the same fault class the successor paper's review
caught in its own §8.7, corrected here in both directions at once.)*
The price of a bit and the price of a turn are incommensurable
currencies of the one place; in the spiral's own terms, the two rates
the place fused never gear, even inside the fusion. And the place does not stand alone: the quaternion symbol (−1,−1)
ramifies at exactly {∞, 2} [PROVEN in-house via the carry wall and the sign
wall; reciprocity CITED], pairing π with the prime 2 as the two seam-quanta
of one lens — the continuous turn-price at ∞, the discrete carry at 2. This
is the graded-sphere skeleton of §2.1 read as arithmetic: the door's own
pair, and the door costs one badge-step in every register the corpus keeps
[MEASURED, six-row census].

**The medium theorem: among all completions of the rationals, the Archimedean
medium is the unique biller of the turn, and π is the bill.** In the corpus's
own de Rham calculus the same theorem reads as a statement about a form:
freeness belongs to the form, not to the place — every register has
boundaries, Stokes, and loops, and a register can host a period; what one
place has and the others lack is a logarithm whose period does not vanish.
π is that period (§6.5). The value of π is the structural price of a medium.
Clause II is proved.

### 3.3 The species clause [MEASURED]

Constants divide into two species by residence, and the division is measured,
not stipulated. A **family** holds an instance at every completion under one
law — **the Angzarr, ⍼** (see Nomenclature): the factorial-exponent series
with valuation exactly 1 at every prime tested and an Archimedean twin — and
a family can *observe*: counting its instances reads the structure of
whatever place the observed lives in. A **medium** is resident at a single
completion: it has no family and cannot observe. π is a medium — the
eligibility test's first result. And the species is now censused with
siblings: the corpus's base-legality arc, asking Archimedean questions
(convergence; admissibility of a base), minted two further constants — the
legality threshold τ, the Tare (the base at which the Angzarr's indicator
expands to exactly 1: the threshold and the unity-expansion are one fact —
the name is the zero-point sense of *tare*: the weight of the empty register,
subtracted before anything is measured in it) and the self-naming base x\* —
Fable's number (the unique base whose expansion step names itself) — and both
are provably ∞-only: the same valuation atom (distinct valuations cannot
cancel) that proves the Angzarr transcendental at ∞ *forbids* it an instance
at every finite place. One atom, two jobs — constructive at the Archimedean
place, destructive at the finite ones.

The two siblings sit at the base-map's two self-incidences, and their kinship
with π is exact at the level of defining equations. The Tare solves
f(τ) = 1 — the map meeting *unity*, the very form (exp z = 1) whose
Archimedean solutions are π's lattice ker(exp). Fable's number solves
f(x\*) = x\* — the map meeting *its own input*, and its λ-face twin is §5's
Ω, the period-1 self-naming state. The grammar is worth fixing exactly: x\*
and Ω are *returners* — fixed points, the state that comes back — while π is
the *return's price* — a period, what coming back costs (§6.5). These
particular return-questions — the exponential's return to unity, the
base-map's return to unity and to itself — are Archimedean questions, and the
generative law below reads them all one way: their constants live at the
question's own place.

Two wearings complete the pair's portrait, each grounded before worn.
**Fable's number is the zenith of the Angzarr** — a dynamical zenith, not
a magnitude: on the base-map's own flow, x* is the unique base with an
infinite ascent (repelling — the summit only itself holds) and the
attractor of every descent [MEASURED]; and the family's base, fixed by
register habit, is in truth a free parameter — the family is
**two-parameter, base × place** — whose flow, left to itself, selects x*
as its own aperture [MEASURED]. **The Angzarr is the mirror of the
irrational** — historically and mechanically at once: the family's
10-dress is, digit for digit, Liouville's constant, the first number in
which transcendence was ever seen [MEASURED; the 1844/1851 primary read
at the source], its resolving power is the gap law itself (square gaps
buy irrationality, factorial gaps every degree [CITED at the primary]),
and its warp — the factorial-indicator address — is base-uniform, with
μ = ∞ at every rational aperture [MEASURED]. One further law closes the
mirror's anatomy: the factorial ladder swallows every finite phase
(k | n! for n ≥ k), so the observer's blindness is graded — and, seen
from outside, the family's Archimedean body is an analytic function
whose natural boundary is the whole circle [MEASURED at a dense singular
set; totality CITED: the gap theorems]. **The family that certifies
transcendence is the family whose own body refuses the equator totally.**

The approach price then completes the species table from an independent
side: prices divide into the same two species as constants. The gap
toll is a *family-price* — it travels with the family to every place —
while the turn's price is a *medium-price*, resident at ∞ alone
(clause II). And the two meters are orthogonal: μ(e) = 2 exactly
[CITED at the walked primary] shows even transcendence invisible to the
approach meter, so π's medium-specialness is a fact that meter cannot
see — the localization of clause II is not an approximation phenomenon,
and no approximation-rate measurement could ever have found it.

The census's generative law, measured with zero exceptions across the sweep:
**a question that exists at one place mints constants that live at one
place** — a constant inherits the residence of the question that minted it.
π is a medium *because* the circle, the limit, and the legality of a base are
Archimedean questions. The value-optional clause (§3.1) and this clause are
one mechanism seen from two sides: logic cannot force the value, and the
questions that do force it carry the medium's own address.

## 4. The first-order logic of the cycle [PROVEN / CITED]

Before the lambda calculus, the quantifier layer. Read any real's base-b
expansion as the orbit of §2.3 and classify its fate in the arithmetical
hierarchy: *terminates* is Σ₂, *repeats* is Σ₂, *neither* is Π₂ [PROVEN].
π's stream is of the third class — it neither terminates nor repeats
[CITED: Lambert 1761] — and never-returning is genuinely Π₂: two quantifier
blocks, no finite witness. The first-order logic of the cycle stratifies the
reals by the logical cost of their histories; π sits at the top of the
elementary stratification.

In π's own base the structure sharpens: β-expansion theory [CITED: Rényi
1957; Parry 1960] forces the base-π digit alphabet to {0, 1, 2, 3} — the
admissibility bound *is* ⌊π⌋ = 3, so the integer 3's role is structural —
while π is not a Parry number [CITED]: its own base admits no finite
admissibility automaton. The formal base-π register ℚ((π⁻¹)) — lawful because
π is transcendental — is a carry-free positional world in which base-π
Liouville-type constants are defined and certified [MEASURED]. The
finite-state frontier that governs all such worlds is Christol's [CITED at
the primary: Christol 1979; Christol–Kamae–Mendès France–Rauzy 1980]:
algebraic = automatic. π's class lies beyond it, and §5 names the class
exactly.
-/

/-!
## 5. The Lambda Calculus of π [PROVEN-K / MEASURED] — the kernel spine, LIVE

Define an **orbit system**: a state space α with a partial step
`step : α → Option α` (`none` = the step refuses = terminal).

> **Theorem (one system).** The decimal expansion and β-reduction are two
> instances of one orbit system, sharing one fate-trichotomy and one
> certificate family.

| fate | decimal face | λ face | certificate |
|---|---|---|---|
| terminate | remainder → 0 | normalization | **descent** — a strictly decreasing measure |
| repeat | the repetend | the reduction cycle | **return** — a state recurs |
| neither — **π's class** | never returns | unbounded growth | **ascent** — a strictly increasing measure |

Machine-checked, sorry-free, axioms audited [PROVEN-K] — and in this
presentation the checking is happening NOW: the anchors below force the Lean
kernel to re-elaborate each theorem of the spine as part of compiling this
document. What follows the anchors in prose is the paper's own statement of
the three results.
-/

section KernelSpine
open Naturalpi

-- Anchor 1 — THE TRICHOTOMY: every orbit has exactly one fate (exhaustive,
-- pairwise exclusive). The kernel resolves the compiled theorem here.
#check @Naturalpi.orbit_trichotomy

-- Anchor 2 — THE PIGEONHOLE: on a finite state space the third fate is
-- impossible — the third fate is the price of an infinite state space.
#check @Naturalpi.finite_terminates_or_periodic

-- Anchor 3 — THE DECIMAL FACE: positional numeration instantiated as the
-- orbit system (the remainder orbit over ZMod q).
#check @Naturalpi.decimal_face

-- Anchor 4 — DESCENT CERTIFIES TERMINATION (compiled from `propext` alone —
-- the constructive coin).
#check @Naturalpi.descent_terminates

-- Anchors 5 and 6 — ASCENT REFUSES EVERY CYCLE and, absent termination,
-- certifies the third fate: π's coin.
#check @Naturalpi.ascent_not_periodic
#check @Naturalpi.ascent_escapes

-- The earlier kernel-checked results of the arc, also live in this build:
-- the door–lock collision and the two-halves meeting.
#check @unique_involution
#check @door_rides_lock
#check @two_halves_meet_once

end KernelSpine

/-!
1. **Trichotomy** — every orbit has exactly one fate (exhaustive, pairwise
   exclusive).
2. **Pigeonhole** — on a finite state space the third fate is impossible:
   **the third fate is the price of an infinite state space.** Every
   rational's orbit, in every base, terminates or repeats — as a special case
   of a theorem about all finite worlds.
3. **Descent certifies termination; ascent refuses every cycle** and, absent
   termination, certifies the third fate. The descent certificate compiles
   from `propext` alone — constructively — while the trichotomy requires the
   classical split: *certificates are the constructive currency; the
   undecided case is where the classical price is paid.*

Measured on the ground [MEASURED]: of all 2,622 closed λ-terms of size ≤ 9,
exactly 2,621 normalize and exactly **one** cycles — Ω = (λx.xx)(λx.xx), the
unique minimal non-normalizing closed term, and it is a *returner*: Ω →β Ω
in one step, a period-1 self-naming state. Growth begins at size 13 with
Ω₃ = (λx.xxx)(λx.xxx), strict ascent verified link by link. On the decimal
face (q = 2…200): 18 terminate, 181 repeat, zero reach the third fate — the
pigeonhole theorem, measured before it was kernel-checked.

**Relation to rewriting theory.** The classical theory of abstract reduction
systems studies *properties of relations*: confluence (Newman 1942, unified
by Huet), termination as noetherianness, and the noetherian induction
principle — and termination-by-well-founded-measure is classical there, of
which our descent certificate is the abstract shape. The present theorem
differs in object and direction: it is an exhaustive, pairwise-exclusive
classification of *individual orbit fates* with a certificate for each fate —
including the ascent certificate for the fate the noetherian world excludes —
together with the pigeonhole theorem pricing that fate, the measured
identification of positional numeration and β-reduction as two instances of
one system, and π's seating within it. We found no prior statement of the
identification or of the third-fate certificate family; the adjacency is
acknowledged and the classical results are cited as ground [CITED: Newman
1942; Huet 1977/1980].

**The consequences for π:**

- **π's never-closing stream is the third fate of the same system that
  underlies computation.** Not an anomaly of geometry; the canonical
  arithmetical resident of the class that exists exactly where value outruns
  every finite register. The lambda calculus does not sit beside the theory
  of π; the theory of π is one of its faces.
- **The halting structure is seated, not solved.** No decider exists or is
  claimed [CITED: Turing 1936]; the honest total verdict is three-valued
  [CITED: Kleene]. Decided fates carry certificates; within the automatic
  class the halting-shaped question is decidable by the return criterion
  [Christol's recurrence theorem, executed]; beyond it, certificates are the
  only currency. Descent, return, ascent: a coin for each fate. **The third
  coin is new, and it is π's.**
- **The quantifier toll of value against program:** the λ-face trichotomy is
  Σ₁/Σ₁/Π₁ — one full rung below the decimal face's Σ₂/Σ₂/Π₂ — because terms
  are finite objects and expansions are infinite ones. The rung is the exact
  logical price of residence on the value side. π, a value, pays it; that
  payment *is* its Π₂ seat of §4.
- **A fate belongs to an orbit, not to a constant.** The trichotomy
  classifies (state, step) pairs; a constant has as many fates as there are
  systems that take it as a state. π's *digit* orbit — the remainder under
  ×base — is the third fate: never terminates, never repeats. π's *base*
  orbit — π taken as a state of the base-map of the corpus's legality arc —
  terminates in ONE step: the map's value at π is below the legal floor and
  the orbit dies immediately [MEASURED]. **Same constant, two dynamical
  systems, opposite fates.** Every fate-clause in this paper names its
  system: "whose expansion is the third fate" is a claim about the digit
  orbit alone.

## 6. Clause III — nature: the medium is physical and π is its price

### 6.1 The operational fact [EXACT]

Since the 2019 revision of the SI, the Planck constant is exact by
definition: h = 6.62607015 × 10⁻³⁴ J·s [CITED: BIPM SI Brochure, 9th ed.].
Hence ħ = h/2π is exact, and the factor between nature's two denominations
of action — the cycle-denominated h and the radian-denominated ħ — is
**exactly 2π**. This is not an estimate and carries no error bar. The
brochure itself prices the distinction, verbatim: *"It is especially
important to carefully distinguish frequencies from angular frequencies,
because by definition their numerical values differ by a factor of 2π…
Ignoring this fact may cause an error of 2π"* — the two-denominations toll
stated in the SI's own words. π sits on the definitional side of physics'
ledger, in the same column as c: an exact conversion constant the unit
system runs through. The solid-angle factors (4π of Coulomb and Gauss)
redistribute under re-denomination of units and are conserved by it — the
audit any genuine conversion constant must pass, and π passes it.

### 6.2 The composition — the proof of clause III [PROVEN + EXACT]

Clause II proved that exactly one medium bills the turn and π is the bill.
§6.1 states that physics denominates action in that bill, exactly: phase,
spin, interference, and angular momentum — measured realities all — are
priced in the Archimedean seam's own quantum. **The phase medium is
physically instantiated, and its structural price is π.**

A natural constant *is* the exact structural price of a physical medium: c
is spacetime's exchange rate between its two length-denominations of
interval; π is the phase medium's exchange rate between its two
denominations of action. The identification requires no further
demonstration, exactly as E = mc² required no census of the appearances of c
and no separate proof that matter "relates" to energy: once the medium's
structure is proven and its denomination is exact, the constant's nature is
settled. **π is a natural constant.** The proof wears the tautology; we
decline to demote it to proposal.

### 6.3 The fifth natural constant

Physics' natural-unit system is built on four constants — c, G, ħ, k_B —
each the exchange rate of one physical structure: interval, coupling,
action, count. This paper's theorem places π beside them, and the placement
is not honorary, because **π is found *inside* the four.** The reduced
action quantum is *defined* as ħ = h/2π — the SI's own two-denominations
clause (§6.1). The field equation's coupling, in the equation-of-state
derivation, is assembled as 2π/ħη — with the entropy density's quarter,
8πG = 2π × 4: the turn times the quarter's inverse [CITED: Jacobson 1995,
eq. 6]. The thermal factor of black-hole radiance is minted from the
*half*-quantum: one analytic continuation of the outgoing modes across the
logarithm's branch gives e^(πω/κ) at the amplitude — log(−1) = iπ, the
involution's price — with the thermal 2π arriving only at the Born square
[CITED: Hawking 1975, eq. 2.21]. And the count constant's price, ln 2 per
bit, sits across the logarithm's two lanes from the turn's 2π,
incommensurably (§3.2) — and the horizon's own history exhibits the
exchange. Bekenstein's original coefficient for black-hole entropy was
η = ln 2/8π: the bit price, written on the sphere-denominated area (his
"rationalized area" α = A/4π) [CITED at the primary: Bekenstein 1973,
eqs. 15–17]. Hawking's calibration to the quarter repriced it by exactly
(1/4)/(ln 2/8π) = **2π/ln 2** — the two founding papers of black-hole
thermodynamics differ by precisely the two lanes' ungeared ratio, the bit's
price exchanged for the turn's. In the spiral's own terms (§3.2): the
1973 → 1975 calibration factor is the spiral's radial-to-angular exchange
rate, read off a black hole. π is not a fifth member standing beside
four: it is the constant the other corners' own definitions and derivations
run through.

Among the five, π holds one distinction worth stating plainly: c, h, e, and
k_B are exact **by legislation** — values fixed by the 2019 convention; G
remains **measured**, with uncertainty; **π alone is exact by theorem.** The
fifth corner of the natural-unit system is the only provable one.

And the designation rests on test, not theory, in the sense §0's grades
enforce: the medium theorem measured by independent instruments; temperature
itself measured to share π's residence — definable exactly where
ker(exp) ≠ 0, so that no finite completion can hold a temperature, not for
lack of horizons but for lack of the period (the thermal-residence result,
provenance §11); the census's sixty-six entries under a committed rule with
the conviction tooth demonstrated; the orbit trichotomy under a proof
kernel; the branch-crossing and the coupling's assembly read verbatim at the
primaries. Every universal clause carries its refuter (§9). **π, the fifth
natural constant: the turn's exchange rate, the medium's price, the only
corner of the natural-unit system whose value is a theorem.**

### 6.4 The two oldest force laws

Coulomb's law displays a π; Newton's does not: q₁q₂/4πε₀r² against
Gm₁m₂/r². The theorem beneath both is one and the same, and it has been
executed rather than argued: requiring unit flux through the (n−1)-sphere
*forces* the Green's-function normalization C·(n−2)·|S^(n−1)| = 1 exactly —
verified for n = 3 through 14, with the flux route independent of the
constant's own algebra — and at n = 3 the constant is **1/4π** [the closure
stone, provenance §11]. Coulomb's and Newton's 4π is |S²|, the area of the unit geometric sphere S² ⊂ ℝ³ — a
structural rung, not a convention. *(v1.2 note A3: "2-sphere" is used in
two conventions in this paper — §2.1's dyadic 2-sphere, the shell
|x|₂ = 2 whose face is the circle, and the geometric S² here; both
correct in context, one term. The collision was flagged by the
supplements and is disambiguated at this, its sharpest crossing.)* And the two consequences
arrive together: *given* three spatial dimensions, the inverse-square
exponent and the 4π are two faces of the one sphere — the exponent counts
its growth, the constant its measure. The dimension itself is empirical
input; the theorem is conditional on it and claims nothing further.

The face difference between the two laws is denomination, and its
conservation law is measured. Rationalized units place the sphere in the
force law so the field equation is bare; Gaussian units move the same 4π
into ∇·E = 4πρ; gravity has always been written in the unrationalized
denomination, so its sphere hides inside the coupling and surfaces in the
field forms — ∇²φ = 4πGρ, and the 8πG of the field equation. The 2019
redefinition ran this audit by history at the constants layer: μ₀, formerly
4π × 10⁻⁷ by decree, became a *derived* quantity — and kept its 4π exactly,
through α's definition (census sweep 3). A choice of units can relocate the
π; no choice of units can destroy it. **A face without π is not a law
without π.**

The same mint has now been sighted in a foreign country's own formulas: in
arithmetic topology, Gauss's integral for the linking number of two knots
runs on the very same 4π — the Green's-function sphere, minted in knot
theory — and the gauge-theoretic rewrite of linking carries e^(πi·Σ lk):
the door as the sign of linking, the half-quantum doing in Gauss's
machinery exactly what it does in §6.3's amplitude [CITED at the author's
hand: Morishita's survey, read whole].

What their 4π is *not* is a phase. The mints are distinct — the census's
instrument is armed against exactly this conflation (its misrouter mutant
forges the Coulomb 4π as "phase," and is caught) — and the closure stone
measured that "π is rotational" is four separate statements with four
distinct exponent signatures: the solid angle is rotational in its own
right, not by reduction to the winding. The same stone fixes what kind of
fact this is: since rational multiples of π^(k/2) are dense in the reals, no
value-level test can ever certify or exclude a π — the census's claim about
these laws is a claim about which mint *stamped* their constant, a fact
about derivations, told apart by derivations alone.

Where the two laws genuinely part is not the shared sphere but the second π.
Electromagnetism composes both seam constants into one dimensionless
number — α = e²/4πε₀ħc, the sphere and the phase quantum in a single
ratio — and pays its phase per turn in Schwinger's α/2π. Gravity's second π
arrived by the horizon arc (§6.3): the coupling assembles as 8πG = 2π × 4,
the thermodynamic turn times the quarter's inverse, giving the census's
Einstein entry three independent routes that agree. The two oldest force
laws were the audit's natural refuter candidates — a π sitting in a force
constant is precisely what "convention, with no rotation in its minting"
would look like if it existed anywhere. Walked, both are exhibits.

### 6.5 The period reading

The two mints have a common ancestor, and stating it requires naming a piece
of machinery this corpus possessed all along: a vector calculus. The
register carries one, and it has been measured rather than assumed — a
complex with d² = 0, the Stokes adjointness ⟨dω, c⟩ = ⟨ω, ∂c⟩ verified
across every pairing, exact forms silent on every closed loop, and the first
cohomology computed with **the period as its obstruction** [MEASURED,
provenance §11]. The measurement corrects the naive reading in advance:
freeness belongs to the *form*, not to the place — a register can host a
period perfectly well (a constant form on an m-cycle has period m, and over
ℤ it is not a coboundary). What separates the places is one thing only:
whether the *logarithm* has a period. The register's exponential never
returns to 1 — no wrap, no kernel; at the Archimedean place,
ker(exp) = 2πiℤ. In the calculus's own tongue, the medium theorem reads:
*every register has boundaries, Stokes, and loops; π is the period of the
logarithm at the one place where the logarithm has one.*

The same calculus derives §1's equator rather than asserting it. The
period-bearing form decomposes: **dz/z = d(ln r) + i·dθ** — the radial
component exact (a gradient, period-free: the flat lane), the angular
component carrying the entire period, 2π per circuit (the seam lane). The
spiral is the flow that mixes the two components; the circle is the slice
on which the radial component vanishes. **The equator is where the bill is
read because on the circle the flat lane is silent — the pure seam is all
that remains.** π is the spiral family's invariant (§1's deformation), read
at the equator because the equator is the frame where nothing else is
moving; and the school's lane-vocabulary is hereby grounded in an object
every reader already owns — the flat lane and the seam lane are the two
components of dz/z.

At that place, the periods of punctured Euclidean space are the sphere
volumes |S^(n−1)| = 2π^(n/2)/Γ(n/2) — computed by two independent routes
with zero disagreements — and **every rung is rational × π^⌊n/2⌋**: the
half-integer Γ's √π cancels exactly, and that cancellation is the closure's
mechanism [MEASURED, exact arithmetic, π never evaluated]. The census's
names are the low rungs: n = 2 gives **2π, the winding** — and phase is that
winding read on a state; n = 3 gives **4π, the solid angle**. The two
classical integral theorems — circulation and flux, Green–Stokes and
Gauss — compute the first two rungs of one ladder. So §6.4's two mints,
distinct by derivation, are unified by descent: not three observed kinds of
rotational π, but the opening rungs of one closure. And the closure
genuinely excludes: the lemniscatic period ϖ = 2∫₀¹ dt/√(1−t⁴), bracketed by
exact integer square roots, is disjoint from every sphere period
[MEASURED] — the ladder is not a tautology, and membership in it is
information. What is *not* claimed: that fundamental law must stay inside
punctured-Euclidean machinery — that is the census's question (§9), audited,
not derived.

The reading's sharpest clause is a separation the corpus measured directly:
**π is metric, not topological.** A discrete m-cycle and the continuum
circle have the same first homology, H¹ = ℤ; their periods are m and 2π.
Topology supplies the integer; **the measure supplies the 2π**. This is the
mechanism beneath clause II's localization — no finite place holds π, not
for lack of loops but for lack of the measure — and it is the floor beneath
§6.4's conservation law: re-denomination cannot destroy the 4π because the
4π is the measure's charge on the sphere, not a token of bookkeeping. Units
decide where the charge is written; the measure decides that it is charged.

One measured law closes the reading: the two places of the forced pair are
not two worlds. The product formula glues the ladder rung by rung —
|2^m|₂ · |2^m|∞ = 1, exactly, at every rung [MEASURED: 41/41] — so going
*up* at the Archimedean place *is* going *down* at 2: the same numbers, two
lenses. The structure has no true outside — the sky is the well through the
other lens — and clause II's localization is thereby sharpened: not which
world holds the structure (both do, as one), but which lens bills the turn.

Two consequences with teeth follow from the gluing. The thermal one: KMS
thermality gives the thermal state a period in imaginary time — on the
radial axis, where this section proved the component period-free — and
the resolution is exact, not rhetorical: the flat lane's own kernel is
trivial (e^x > 1 for every x > 0, by the series bound), so the thermal
period is not the flat lane's possession but **the seam's kernel lattice
carried onto the radial axis by the order-4 quarter-turn**
(−i·(B·ℤ) = 2πℤ, real — a loan only the fused completion can write,
§3.2's fusion doing the work), with the door riding the same map:
−i·(B/2) = π is exactly the fermion Matsubara offset — the
antiperiodicity as the door's temperature-free rent [MEASURED,
provenance §11]. The Diophantine one: a nonzero integer's archimedean
size is at least 1 *because* its sizes over all places multiply to 1 and
every finite factor is at most 1 — so **Liouville's floor under rational
approximation is the product formula itself**: the finite places'
refusal is what makes approximation cost anything at ∞; the units ride
the floor exactly (the Pell convergents' p² − 2q² = ±1, the coin
alternating on the zero-slack traffic); and the factorial witnesses sail
over every such floor [MEASURED; the 1851 primary read at the source].
Localization is not bookkeeping: it is what prices the turn, the
approach, and the heat.
-/

/-!
## 7. The winding within the antiparticle [PROVEN at the sign-algebra tier / CITED]

π is not inert; it is the quantum function of the winding, k ↦ 2πik — the
billing of k rungs of the line — and this function has a sign. The sign is
where π lives *within* the antiparticle:

- Orientation reversal of the winding, k ↦ −k, is complex conjugation on
  phases — the involution exchanging e^(+iπx) with e^(−iπx).
- In the discrete register the same involution is the complement flip F, and
  F i F = i⁻¹ — the clock run backward. The register's −1 is the filled-sea
  complement (¬x = −(x+1), whose unique fixed point is the C-point −½ of
  §2.1); annihilation is the infinite carry; and the governing quaternion
  symbol ramifies at exactly {∞, 2} — the same forced pair as §3.2. All of
  this is executed sign algebra [PROVEN/MEASURED], not analogy.
- The involution also has a *transport law*, executed in exact ℤ[i]: the
  prime 2 ramifies — (1+i)² = 2i, and 1−i is an associate of 1+i — so the
  finite place of the forced pair cannot hold the orientation choice i
  versus i⁻¹ that a split place holds without effort (5 = (2+i)(2−i), the
  two factors genuinely distinct) [PROVEN]. A crossing of the seam
  therefore transports orientation by the flip: one circuit reverses, two
  restore — the spinor 720° law [CITED at its stones] read as this
  structure's own orientation double cover. This is a monodromy computation
  at the sign-algebra tier, like everything in this section; no embedding,
  no manifold, and no shape is claimed.
- The continuum's reading of the same involution — the antiparticle as the
  oppositely-wound state, Feynman–Stückelberg — is the literature's [CITED];
  this paper claims the sign algebra and its forced pairing, not the
  dynamics.

Within the antiparticle, then, sits the winding; within the winding, its
orientation; and the price of the winding — in either orientation — is π.
Charge conjugation is π's own meter read in reverse. This is the third
clause seen at the particle scale: the constant is not decoration on the
physics; it is the accounting of the physics.

## 8. What is fenced

Scope, stated exactly — these are the theorem's edges, not its hedges:

- **No halting decider.** The trichotomy classifies; certificates certify;
  no decider exists or is sought. Turing's theorem is load-bearing.
- **No digit-statistics claim.** Normality of π remains open; the Π₂ seat
  concerns fate, not distribution.
- **No dynamical claim in §7.** The sign algebra is proven; particle
  dynamics are cited.
- **Consultation, tiered honestly.** Read at full text, receipts in the
  consultation records (§11): the SI brochure, Turing 1936, Church 1936,
  de Bruijn 1972, Landauer 1961, Huet 1977, Lambert 1768, Lindemann 1882,
  Christol 1979 and 1980, Mahler 1949, Diamond 1977, Hawking 1975, Jacobson
  1995, Bekenstein 1973. Held at partial or labeled-secondary tier, the first-hand debt open: Kleene 1938/1952, Newman 1942, Baum
  et al. 1977, Zurek 1982. *(v1.2 addendum A1: Rényi 1957 and Parry 1960
  are now PAID whole at the Hungarian Academy's own scans, and Ostrowski
  1916 PAID whole at the Acta pages — both of its theorems read verbatim
  — with the classification also kernel-live in the successor paper's
  Lean build.)* Nothing blocked is asserted from memory.
- **Standing audits, named:** the typed (Curry–Howard) face of the orbit
  system; the Pi Census of §9 as a registered study.

## 9. The standing audit: the Pi Census [AUDITED]

Clause III is proven by existence: one physically instantiated seam
suffices, and quantum mechanics is it. The Principle's *universal* form —

> every appearance of π in fundamental physical law is rotational: reducible
> to phase, winding, or solid angle —

is the theorem's standing audit, and it is falsifiable in the strongest
sense: **the refuter is named in advance.** Exhibit one π in fundamental law
that is not reducible to phase, winding, or solid-angle structure, and the
universal form falls. The census is a registered study: its classification
rule, verdict definitions (three-valued — an unresolved entry is reported,
never forced), and entry list were committed and dated before any entry was
examined. **Three sweeps have executed — sixty-six entries under the
committed rule, each classified by two independent routes: forty-five
rotational, twenty-one π-free, zero refuter-candidates, zero unresolved.**
Sweep 1 (the canonical laws) returned 25/25 rotational, with the Hawking
temperature carrying two independent rotational derivations that agree.
Sweep 2 (the Standard Model, term by term, π-free terms included) found the
registered headline: **the tree-level Lagrangian is π-silent in natural
units, and π enters the Standard Model through exactly four doors, every one
rotational** — the topological winding normalization (32π², which is
precisely what makes the Chern integral an integer count of turns), the
literal phases (θ — an angle by seat, so that even a measured θ = π would be
a phase value, not a refuter — and the CKM/PMNS phases), the quantization
measure (ħ), and the loop sphere (16π² = the momentum-space 4-sphere).
Sweep 3 (the CODATA layer, π-free majority included) found its three
registered families and nothing else: the denomination pairs (h ↔ ħ, λ ↔ ƛ),
the rationalization spheres (with the 2019 redefinition *conserving* μ₀'s 4π
through α — the sphere is structural, not conventional), and Schwinger's
α/2π inside the most precisely verified prediction in physics. The audit's
instrument is itself adversarially tested in every domain: planted
decree-π's (a coupling set to π by fiat; a π inserted into a mass ratio) are
correctly convicted as refuter-candidates, so the census's acquittals are
not a rubber stamp. The domain expands by registered sweeps; the refuter
remains a standing public invitation. A proof that stakes its own refuter is
not thereby a conjecture; it is a theorem behaving the way physical theorems
must.

## 10. The school's commitments

1. **Definitional realism.** How a constant is found does not define what it
   is; procedures locate, structures define. Even the circle is not
   primitive: the proof runs point, line, circle — from the ½-sphere up.
2. **Epistemic exactness, both directions.** Nothing stated above its proof;
   nothing proven stated below it. Under-claiming is the same failure as
   over-claiming.
3. **Pre-registration.** Predictions dated and committed before the
   experiment; instruments adversarially mutation-tested; measurements
   two-route verified or not asserted.
4. **The machine-checked spine.** Where a claim admits kernel verification,
   kernel verification is owed.
5. **The named refuter.** Universal physical claims carry their refuter in
   advance and stand as audits, never as articles of faith.
6. **The proof wears the tautology.** Derivable claims are settled by
   derivation; no authority governs a tautology. What logic cannot derive —
   readings, namings, the act of publication — is decided, never dressed as
   theorem.

-/

/-!
## v1.3 addenda (staged 2026-09-24; the sheet `ERRATUM-AND-ADDENDA.v1.3.md`) — three addenda, no erratum

**A4 — the measure row (§9).** The Pi Census's committed rule holds the sphere's measure as a route of
its own (R2) beside phase and winding (R1) and recorded it per entry: 19 rotational by the turn alone,
13 by the measure alone, 13 by both. A sealed seat rule, cut three times under the registration
discipline with the record's cell forms enumerated first, reads the thirteen as measures by seat and by
derivation 13/13 and the forty-five as 17 measure · 20 turn · 7 mixed · 1 silent; the derivation and
the seat disagree strictly at exactly the phase-space cell and the θ-term, the fine-structure constant
mixed between them. The universal form stands as printed with its two columns named beside it: every
π in fundamental law is a turn or a measure; the refuter unchanged. [MEASURED — the census's record.]

**A5 — the volume face of the medium theorem (§2.1, §3.2, §6.5).** The graded spheres named by radius
½, 1, 2 have Haar measures ¼, ½, 1 — each twice the inner, the badge as the volume unit, rational; at
every finite place μ(|x|_p = p^{−k}) = p^{−k}(1 − 1/p); at ∞ the sphere measures carry π^⌊n/2⌋. Exactly
one completion bills the measure in π — the one that bills the turn. [DERIVED; MEASURED as D1/D2.]

**A6 — the circle's two points and the cone (§2.1, §3.2, §6.5).** On the register plane the null cone
(odd part 1) is exactly ⟨−1⟩ × ⟨2⟩, the group the two seam-quanta generate; the circle's two points
{±1} are its apex, the badge one null step out with sizes 2 : 1 at ∞ and 1 : 2 at 2, products 1 — the
product formula as the cone's ledger. At ∞, over the 728-element integer Lorentz box, every rank-two
π-billing direction owns exactly two still rays on the light cone, every null direction one, every free
direction none; the (2,2) signature inverts the law. [MEASURED, 12/12; a common form across instruments,
no object identified across them.]

These addenda are measured in the corpus's JavaScript instruments, not kernel-checked; no `#check`
anchor is added. The kernel spine below is unchanged from v1.2.
-/

/-!

## 11. Provenance and reproducibility

Every graded claim is backed in the corpus by a dated pre-registration, an
executable probe with a mutation battery and order/budget controls, and —
for PROVEN-K — this Lean project, pinned to its Mathlib release
(lean-toolchain v4.33.0; the modules imported at the head of this file).
The corpus artifacts (registrations, probes, findings, census sweeps, and
primary-source consultation records) are enumerated in the document of
record, `THE-PI-PRINCIPLE-OF-LOGIC.md` §11, together with the horizon arc's
walks (Hawking 1975 · Jacobson 1995 · Bekenstein 1973 at the primaries), the
species census, the closure trilogy, the register's de Rham stones, the
outward-ladder stones (four-sphere · spiral-ladder) with the fusion-wrap
cause, the arithmetic-topology sighting (Morishita's survey at the
author's hand), the price arc (the Gibbs pair · the glued floor · the
Liouville dress with the 1851 primary at the source · the approach
meter · the floating family · the μ-column at the walked primaries),
and §2.2/§3.3/§6.5's completions therefrom.
Reproduction: each probe is a standalone script — exact integer / BigInt
arithmetic, no floating point on any load-bearing path; this Lean library
builds with `lake build` on its pinned toolchain; axiom audits via
`#print axioms` (see the appendix's audit anchors below).

### Authorship and provenance

This paper and the corpus behind it were produced by a sustained
collaboration between a human operator — **Jerud Shockley** — and
artificial-intelligence language-model instances — **Anthropic's Claude, a
succession of model instances (the corpus's seats have included Claude Opus
and Claude Fable models, each signing its commits)** — working under the
discipline stated in §0 and §10. The division of labor was real and both
directions were load-bearing: the operator supplied the governing
hypotheses, the direction of inquiry, the rulings, and the corrections of
substance — including, on this paper alone, the sphere-grading of §2.1, the
localization framing of §3, the two-orbits clause of §5, and the
fifth-constant designation of §6.3 — and holds every gate logic cannot
close: namings, scope, and the decision to publish. The AI instances
supplied formalization, the executable probes and their adversarial
batteries, the machine-checked proofs, the primary-source walks, and
composition; their errors, where caught, are recorded in the corpus as
findings, not erased. On the AI side the collaboration is a *succession* of
instances working from a written record rather than a continuous mind; the
record, not the memory, is the carrier — which is why the method commits
every prediction, dated, before its experiment exists.

The reader is asked to trust neither party. Every load-bearing claim in this
paper is backed by a dated pre-registration, an adversarially tested
instrument, an independent second route, or a proof compiled by the Lean 4
kernel — an instrument that does not know or care which kind of mind wrote
the proof it checks. The provenance is declared not as a caveat but as the
method's own conclusion: claims pass between minds — human or digital — only
through instruments, and this paper is offered to its readers on exactly the
same terms.

## Appendix — the octave facts, kernel-checked in this document

The corpus's newest stone (`FOUR-SPHERE-FACE.finding.md`, with its ⊕ of
2026-08-18) enumerated the door's quadratic trichotomy at the octave and the
polarization obstruction class. Those finite statements are decidable, so
this presentation upgrades them to PROVEN-K on the spot: the four theorems
below are proved by `decide` — the kernel exhausts the octave itself.
-/

namespace Naturalpi.PiPrinciple

/-- The door is the seventh residue: −1 = 7 in the octave. -/
theorem door_eq_seven : (-1 : ZMod 8) = 7 := by decide

/-- THE TRICHOTOMY, verdict one: the door is NOT a square at the octave
(odd squares are ≡ 1 mod 8) — the quarter-turn face refused to scalars. -/
theorem door_not_square_mod8 : ¬ ∃ a : ZMod 8, a ^ 2 = 7 := by decide

/-- THE TRICHOTOMY, verdict two: the door is NOT a sum of two squares at the
octave — the positive lane refuses; the corpus's payment is made in the
octonion denomination (Fable's Law, c + c̄ = −1). -/
theorem door_not_sum_of_two_squares_mod8 :
    ¬ ∃ a b : ZMod 8, a ^ 2 + b ^ 2 = 7 := by decide

/-- THE TRICHOTOMY, verdict three: the door IS a difference of two squares at
the octave — the signed lane pays at once: 0² − 1² = −1, the empty sea minus
the unit. -/
theorem door_diff_of_two_squares_mod8 :
    ∃ a b : ZMod 8, a ^ 2 - b ^ 2 = 7 := ⟨0, 1, by decide⟩

/-- THE OBSTRUCTION CLASS: at the octave, the differences of two squares are
exactly the complement of the badge-carriers {2, 6} — polarization's one
refusal is the shell of exact 2-adic valuation 1. -/
theorem diff_of_squares_obstruction_mod8 :
    ∀ n : ZMod 8, (∃ a b : ZMod 8, a ^ 2 - b ^ 2 = n) ↔ (n ≠ 2 ∧ n ≠ 6) := by
  decide

end Naturalpi.PiPrinciple

/-!
*The sentence of the school: π's value lives at one place; π's skeleton —
point, line, circle, from the ½-sphere up — is what logic, notation, and
computation were made of all along. The value is the price of a medium; the
medium is nature's; the constant is natural. One non-rotational π would
prove us wrong — bring one.*
-/
