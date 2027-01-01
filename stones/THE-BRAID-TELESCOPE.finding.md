# THE-BRAID-TELESCOPE

**Probe:** `THE-BRAID-TELESCOPE.probe.js` — **4/4 green**
**Depends on:** THE-STABILIZER-ENTROPY (`closure(stab(e₀)) = SO(7)`), THE-GAMMA-CERT (the 2T floor)

## The question

The braid's fiber over a point is a dense SO(7). Does stabilizing a second,
third, … vector keep finding dense orthogonal braids — a stabilizer *tower*?

## The construction

Enumerating flag-stabilizers by raw BFS starves quickly (62 doubles through
depth 8). The telescope uses **same-image pairing**: within the 2,631 collected
e₀-stabs, group by image of e₁ (459 classes); for `s₁, s₂` in one class,
`s₂⁻¹s₁` fixes both e₀ and e₁ — yielding 904 deep flag-stabs for free.
Iterate the trick rung by rung.

## The tower — three verified rungs

```
⟨L,R⟩          dense in SO(8)   — THE-DENSITY-QUESTION
stab(e₀)       dense in SO(7)   — THE-STABILIZER-ENTROPY
stab(e₀,e₁)    dense in SO(6)   — 904 elements, scalars, no fixed vector,
                                  det +1, not spin-5/2 SU(2) (7/200 noise)
stab(e₀,e₁,e₂) dense in SO(5)   — 359 elements, scalars, no fixed vector,
                                  det +1, not spin-2 SO(3) (11/200 noise)
```

Each rung verified by the same battery as SO(7): commutant = scalars,
no fixed vector on the joint perp, determinant +1, majority infinite-order
elements, and the competing irreducible subgroup excluded by eigenangles.

## The boundary — (door, door)

The next flag {e₀,e₁,e₂,e₃} **is the Hurwitz plane** — and the pairing
pool starves: 104 image classes yield only **7** quadruple-stabs
(vs 904 → 359 on previous rungs). But this is a *sampling* cliff, not a
structural bottom — the 7 recovered elements are already rich:

- all are **signed-permutation doors on the complement** `span{e₄..e₇}`
  — the *second* quaternionic plane;
- quad[2] is literally `−I` on the complement — the door `−1` itself;
- the group they generate is **Q8 verbatim**: order 8, nonabelian,
  six order-4 elements all squaring to `−I`.

So the stabilizer of the first Hurwitz plane contains the quaternion
group acting on the second. **(door, door)** — quaternionic doors on
*both* quaternionic planes. The complement answers with quaternionic
structure, not silence; whether the flag-stab is dense in SO(4) above
this Q8 floor is the open rung.

## What it adds to the ledger

The entropy gap is recursively structured: `h_fiber` isn't one dense group
but a *telescoping chain* of dense groups — each flag-stabilizer an
infinite braid in one dimension less. The fiber entropy
`~ ln(5/4)` nats/step is shared across a whole filtration.

## Named continuations

- SO(4) rung: is the flag-stab dense in SO(4) above its Q8 floor?
  Needs a deeper pool (depth-9+ Cayley BFS or targeted flag search)
- The (door, door) structure itself: two quaternionic planes, two
  quaternionic door groups — is the pairing canonical (H-plane ↔
  complement-Q8)?
- Standing: γ certificate, shell-6 = 60480, THE-SOLID-ORBITS, j383
