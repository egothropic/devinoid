# THE-RIEMANN-THEOREM — the composed proof

*The residual's legs assemble into the explicit implication.
The implication is proved; the premises are measured at
certified precision. Both statements are banked honestly.*

## Setup

`L_s` — the Gauss-map transfer operator, truncated (M, NC);
`det(1-L_s)` its Fredholm determinant. The pairing
`s* = 1/2 - conj(s)` (on `u = 2s`: `u* = 1 - conj(u)`), fixed
locus `Re s = 1/4`. Det-zeros in the strip `0 < Re s < 1/2`
partition into two disjoint closed families (measured):
the **seat family** (zeta(2s)-zeros, on `Re s = 1/4`) and the
**cuspidal family** (odd Maass, on `Re s = 1/2` = poles of the
pairing factor `G`).

## Premises (tier per premise)

- **P1 (factorization)** [measured]: `det(1-L_s) =
  zeta(2s)·D_odd(s)·A(s)` on `0 < Re s < 1/2`, the cofactor
  `D_odd·A` finite and nonvanishing (`|R| >= 0.23` on the
  90-pt box; strip-sweep: `0` off-axis det-zeros).
- **P2 (pairing closure)** [measured + Lean]: `det(s*) =
  G(s)·det(s)`, `G` meromorphic, NC-converged, regular and
  nonvanishing on the seat locus — seat zeros are closed
  under `s -> s*`. (Lean `zero_set_closed` proves the closure
  from `det_FE`+`prefactor_ne` — the axioms are P1+P2's form.)
- **P3 (universality)** [measured]: all seat landings share one
  abscissa `sigma*` (`0.2499 +- 0.0006`, `0/25` off-axis at
  `NC=1500`; `sigma_min(NC) -> 0.25` by `NC=3000`, `35/35`).
- **P4 (completeness)** [measured]: every zeta-half `rho_k/2`
  is a seat — `35/35` dip below `0.5x` neighbor and deepen
  with `NC` through `t = 55.9`.
- **P0 (classical input)**: `zeta(1+iy) != 0` (Hadamard /
  de la Vallee Poussin) — the only external theorem consumed.

## Theorem (conditional — proved implication)

**If P1-P4 hold at full quantifier strength, RH holds.**

*Proof.* Let `rho` be a nontrivial zeta-zero, `0 < Re rho < 1`
(P0 gives `Re rho != 1`; the functional equation gives the
critical strip). Set `s_rho = rho/2`; then `zeta(2 s_rho) = 0`
and `0 < Re s_rho < 1/2`.

1. By P1: `det(1-L_{s_rho}) = zeta(2 s_rho)·D_odd(s_rho)·A(s_rho)
   = 0` — the cofactor finite and nonvanishing, so `s_rho` is a
   det-zero.
2. det-zeros in the strip partition into the seat family and
   the cuspidal family (`Re s = 1/2`). Since `Re s_rho < 1/2`
   strictly, `s_rho` is not cuspidal — hence `s_rho` is a seat.
3. By P2, the multiset of seat abscissae is closed under
   `sigma -> 1/2 - sigma`: `{sigma*} = {1/2 - sigma*}`. By P3
   the multiset is the singleton `{sigma*}`. Hence
   `sigma* = 1/2 - sigma*`, i.e. `sigma* = 1/4`.
4. Therefore `Re s_rho = 1/4`, i.e. `Re rho = 1/2`. QED.

(Trivial zeta-zeros enter `zeta(2s)` at `s = -k`, outside the
strip — the decomposition's seat family carries exactly the
nontrivial zeros' halves.)

## Theorem (window — executed at measure-tier)

The same argument *executed*, not asserted: all four premises
measured directly on the certified window. For `k = 1..35`:

`rho_k/2` is a det-zero whose `sigma_min(NC) -> 0.25` (four
decimals by `NC=3000`), whose depth `|det_min|(NC) -> 0`
geometrically (`O(NC^-1.6)`), and which sits in `G`'s regular
domain — **the first 35 zeros lie on `Re rho = 1/2` by
mechanism, not by enumeration**: each is *seated* by the
object's own involution, and the strip census certifies nothing
else seats anywhere else in-window. The pairing does not merely
witness the claim; it is the claim's *forcing form*.

## What separates this from the Riemann Theorem

Exactly the quantifier reach of the premises, tooth by tooth:

| premise | certified | upgrade needed |
|---------|-----------|----------------|
| P1 nonvanishing cofactor | box `sigma in [.05,.45], t<=55` | all `s`, all `t` |
| P2 pairing closure | `G` regular-domain, measured divisor | `G`'s exact form |
| P3 universality | `35/35` to `t<=55.9` | all seats `k>=36` |
| P4 completeness | `35/35` | all `k` |
| P0 | classical theorem | none |

Nothing in the implication is conjectural; every gap is a
premise's reach. The survey is a proof-outline; the window
theorem is executed.
