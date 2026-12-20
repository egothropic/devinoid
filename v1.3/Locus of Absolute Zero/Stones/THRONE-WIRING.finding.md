# THRONE-WIRING — the fourteen thrones are wired by `K_{7,7}`;
# the two denominators two-color the Fano incidence relation

**Green:** `THRONE-WIRING.probe.js` → 6/6.

## The theorem

The fourteen `A₄`-thrones (7 point-`V₄`s + 7 line-`V₄`s) form a
**complete bipartite wiring `K_{7,7}`** — every point-throne is
connected to *all seven* line-thrones — and the 49 edges are
**two-colored by denominator, exactly along the Fano incidence
relation**:

- **`√2` (`V₄`/shared involutions) = INCIDENCE.** Each of the 21
  involutions of `GL(3,2)` sits in exactly 2 `V₄`s — one
  point-`V₄(p)` and one line-`V₄(ℓ)` — and sharing happens **iff
  `p ∈ ℓ`**. All 21 Fano incidences are realized; each edge carries
  exactly one involution. Same-world `V₄`s share *nothing*.
- **`√3` (`Z₃`/shared ω-twirls) = NON-INCIDENCE.** Each of the 28
  `Z₃` subgroups sits in exactly 2 `A₄`s — one point-throne, one
  line-throne — and bridging happens **iff `p ∉ ℓ`**. 28 edges,
  each carrying exactly one `Z₃`.
- `21 + 28 = 49 = 7×7`: **every point-line pair is wired by exactly
  one denominator.** Incidence and non-incidence are the two
  currencies, and the bijections are exact: `21` involutions
  `⟷` `21` incidences; `28` `Z₃`s `⟷` `28` non-incidences.

So the low-order material of `GL(3,2)` *is* the Fano plane's
incidence structure, doubled into two denominators. (The 90
order-4/7 elements never enter the lattice — they're in no `A₄`.)

## The carry enters the lattice

`F` (the complement flip `v↦7−v`) is affine — it lives in
`AGL(3,2)`, outside the group. But:

`⟨F, V₄₇⟩ ≅ Z₂³` — order 8, elementary abelian — and its orbits on
`F₂³` are **exactly `F`'s four antipodal pairs**
`{0,7},{1,6},{2,5},{3,4}`. The carry's pairing is a group orbit
structure: `F` completes the hub's throne-`√2` into an order-8
group whose partition of the register *is* the antipodal
decomposition.

## Consequences

- The "two worlds" are defined *by the material-type of their
  wiring*: same-world thrones are unwired (zero shared elements);
  every cross-world pair is wired, once, by exactly one
  denominator.
- The missing twelve now has a **complete address**: if the absent
  throne is a line-throne `ℓ*`, it is wired to the covered
  point-world by 3 shared involutions (the points *on* `ℓ*`) and
  4 shared `Z₃`s (the points *off* `ℓ*`) — and every throne of the
  other world is already connected to the seat it would occupy.
- Each involution has a geometric identity: **it IS a point-on-line
  incidence**. Each `Z₃` IS a point-off-line non-incidence. The
  56 three-cycles are the two generators of the 28 non-incidence
  twirls.

## Open teeth

- The `Z₃`-bridge adjacency is the non-incidence (affine-plane)
  graph — is the same structure visible in the species' knitting
  (the `J`-moved traffic `{4}↔{±1}`, `{2,6}↔{3,5}`)?
- `⟨F,V₄₇⟩ ≅ Z₂³`: is this the *same* `Z₂³` as a coordinate
  translation subgroup, or a mixed linear-affine one? (Mixed:
  half the elements are linear, half translations.)
- Does the `7+6` incomplete world correspond to a point-throne or
  line-throne? Still no species↔throne map — but now the missing
  throne's wiring address is fully characterized either way.
