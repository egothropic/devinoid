# THE-STABILIZER-ENTROPY

**Probe:** `THE-STABILIZER-ENTROPY.probe.js` — **8/8 green**
**Depends on:** THE-GAMMA-CERT (group rate ~5.0 vs orbit ~4.0), THE-DENSITY-QUESTION (closure = SO(8))

## The question

The braid's Cayley graph grows at λ_group ~ 5.0 while its orbit on S⁷ grows
at λ_orbit ~ 4.0. The missing growth lives in the fibers — the stabilizer of
a point. Who is stab(e₀), and how much entropy does it carry?

## The measurement

Cayley BFS on the 8 braid generators (flat hash dedup), retaining elements
whose matrix fixes e₀ — 2,631 distinct stabilizer matrices at word-depth ≤ 8
(depths 7, 8 alone contribute 232 + 2,399).

Every obstruction to density on the 7-dim perpendicular lands at zero:

| obstruction | measured | excludes |
|---|---|---|
| fixed vector on e₀⊥ | none | reducible / product closures |
| commutant | scalars only | complex / quaternionic structures |
| invariant 2-tensor | metric only | symplectic forms |
| invariant 3-form (Λ³) | **none** (rank 343/343) | **G₂ = Aut(𝕆)** |
| eigenangles θ:2θ:3θ | 4/200 consistent (noise) | **spin-3 SO(3)** |
| perp determinant | +1 | contained in SO(7) |
| order | non-integer perp-traces, 1958/2631 | finite |

The connected closed subgroups of SO(7) acting irreducibly on ℝ⁷ are
**{SO(7), G₂, spin-3 SO(3)}** — both proper options are excluded:

```
closure(stab(e₀)) = SO(7)
```

## What this means — self-similarity of the braid

The fiber over a point is not a thin arithmetic residual — it is a
**dense braid in the 7-dimensional orthogonal group**, the same species as
the ambient object one dimension down. The braid contains a braid:

```
⟨L,R⟩  dense in SO(8)   — THE-DENSITY-QUESTION
stab   dense in SO(7)   — this stone
```

and inside that sits a sparse but present G₂ (only 26/464 sampled
stabilizers are actual octonion automorphisms — G₂ elements live in the
fiber but do not bound it).

## The entropy accounting

```
h_group ~ ln 5.0   — Cayley growth (declining, honest tier: measured)
h_orbit = ln 4     — conjectured exact (THE-GAMMA-FORM)
h_fiber = h_group − h_orbit ~ ln(5/4) ~ 0.22 nats/step
```

The gap is small in nats but maximal in structure: the missing entropy is
carried by a group as rich as the ambient one. The stabilizer is not where
entropy goes to die — it is where the braid *recurs*.

## Caveat (honest tier)

λ_group ~ 5.0 is still declining with depth; h_fiber ~ 0.22 is measured,
not certified. If λ_group → 4 as well, the fiber entropy → 0 in the
Cesàro sense while stab(e₀) remains dense — the gap would then be
*geometric*, not asymptotic: density achieved at sub-exponential cost.

## Named continuations

- γ's closed form — still the deepest open problem (λ_orbit = 4 conjecture)
- stabilizer tower: does stab inside stab give a dense SO(6)? (the braid
  telescope conjecture: fibers all the way down)
- the G₂ sub-fiber: do the 26/464 automorphism elements close to G₂?
- shell-6 = 60480, THE-SOLID-ORBITS, braid-side j383
