# THE-QUADRIC-POINTS — the 135 as a full polar space: SRG(135,70,37,35), two 135-solid families, a 9-ovoid

**Status: verified (5/5).** `node THE-QUADRIC-POINTS.probe.js`

Named thread after THE-TRIALITY-MAP. THE-2160-CODE showed the shell
reduces to 135 singular classes; this stone enumerates the *whole*
quadric directly from `Λ/2Λ` (`Q(v) = (v,v)/2 mod 2` on 256 coefficient
patterns) and measures its internal geometry.

## Measured structure

- **QP1** — exactly 135 nonzero singular vectors exist in the whole
  F₂⁸ space: the orbit's mod-2 classes *exhaust* the plus-type quadric,
  not a subset of it.
- **QP2** — `B(x,y) = Q(x+y)+Q(x)+Q(y)` holds on all 256² pairs;
  `rank(B) = 8`, nondegenerate.
- **QP3** — the polar graph (adjacent ⟺ `B=0`) is **strongly regular
  (135, 70, 37, 35)**: every point perpendicular to 70, adjacent pairs
  share 37 neighbors, non-adjacent share 35 — the classical `Q⁺(7,2)`
  parameters.
- **QP4** — **270 totally-singular 4-spaces** (enumerated via all
  200,787 RREF 4×8 matrices), split by intersection parity into
  **two families of exactly 135 each**: same-family solids meet in
  even-dimensional subspaces, cross-family in odd. Incidence is
  15↔15↔15: each solid carries 15 points; each point lies on 15 solids
  of *each* family.
- **QP5** — **an ovoid exists**: 9 pairwise non-perpendicular points
  (`{251, 249, 245, 244, 241, 160, 114, 50, 18}` in coefficient bytes),
  saturating the bound `2³+1 = 9`.

## The triality coincidence lands in the discriminant

The count `135 = 135 = 135` — points = solids of family 1 = solids of
family 2 — is the numerical shadow of Spin(8) triality *inside the very
quotient* that THE-TRIALITY-MAP showed carries only Z₂ of it. The
abstract triality permutes {points, solids⁺, solids⁻}; at the lattice
level only the parity split survives — but the three sets are equinumerous
here as they are in the representation ring. The obstruction (norm-1
vectors in v) lives one floor down; the symmetry shows up one floor up
as a bare count.

## The ledger

```
singular points        135  = the shell's classes, exhaustive
polar graph            SRG(135, 70, 37, 35)
max TS solids          270 = 135 + 135, parity-split families
incidence              15 pts/solid · 15 solids/pt/family
ovoid                  9 = 2³+1, verified
```

Full arc on the mod-2 world: the 2160-shell is a 16-fold cover of the
135-quadric; the quadric is the complete `Q⁺(7,2)` polar space with its
two 135-families of generators; G acts on it as `2·Ω⁺₈(2)`; the
discriminant V4 {0,v,s,c} frames the three lattice legs; and the only
coset motion available to the substrate is conjugation's `(s c)`.

Named continuations: **THE-DENSITY-QUESTION** (is ⟨L,R⟩ dense in
SO(8)?), **THE-OVOID-ORBIT** (is the 9-ovoid a single G-orbit? its
stabilizer?), braid-side **j383**.
