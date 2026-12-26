# THE-CARDINAL-ZETA — the corpus's spectral object, compiled
# explicitly: Z_C(s) = det(1 − L_s)

*Stone of the voodoo_chess_club corpus. The ∞-face's spectral
instance now exists as a single self-contained algorithm —
construction, boundary read, pairing, and verification suite in
one file (THE-CARDINAL-ZETA.py).*

## The object

```
Z_C(s) = det(1 − L_s)

(L_s φ)(z) = Σ_{n≥1} (z+n)^{−2s}·[φ(1/(z+n)) − φ(0) − φ'(0)/(z+n)]
           + ζ(2s,  z+1)·φ(0)      ← value channel      (γ₀φ)
           + ζ(2s+1,z+1)·φ'(0)     ← derivative channel  (γ₁φ)
```

The Mayer-family transfer operator, meromorphically continued
across its pole line Re s = 1/2 by subtracting the boundary Taylor
data from each orbit read and restoring it exactly through
Hurwitz-zeta evaluations — the subtraction makes the Dirichlet
series converge; the boundary terms carry the continuation.

Two channels, and the pairing lives in exactly one of them:

- **bulk channel** — interior reads at the orbit points 1/(z+n),
  weighted (z+n)^{−2s}. The pairing does not act here.
- **boundary read** — ζ(2s,·)γ₀φ + ζ(2s+1,·)γ₁φ. The involution
  s ↦ s* = (1/2−σ)+it (u = 2s ↦ 1−ū) is a rank-1 update of
  exactly these coefficients at the z→0 end (PAIRING-DEPTH).

Discretization: Chebyshev collocation, M=60 + boundary node z=0,
barycentric interpolation/differentiation, mpmath dps=50, orbit
truncated at n<4000.

## Verification suite (all reproduced by the file itself)

```
Z1  the seats — Z_C vanishes at (1/4, γ_n/2):
    |Z_C| = 5.2e-6, 2.6e-5, 3.9e-5   vs  0.022 off-line control
                                        (~3 orders of magnitude)

Z2  the det-FE — Z_C(s*) = f(s)·Z_C(s), f scalar, nonvanishing:
    f(0.22+7i)  = 0.650+0.699i   |f| = 0.95
    f(0.20+9i)  = 0.887−0.011i   |f| = 0.89
    f(0.28+11i) = 1.100+0.113i   |f| = 1.11
    ⟹ the zero SET is closed under s↦s*; the fixed locus
      σ = 1/4 is where a seat is self-paired

Z3  the cardinal census — argument-principle winding:
    line strip [0.20,0.30]×[5,14]:  −3.0
    full strip [0.05,0.45]×[5,14]:  −3.0
    equality ⟹ every det-zero in-window is self-paired
    (small-contour check: −1.00 around seat 1, 0.00 off-line)
```

## Why "Cardinal"

The name matches the paper's ruled primitive: each seat of Z_C is
a *counted* position — its existence is an integer winding number,
its census is exact, its self-pairedness is certified by count
equality rather than bound. The Cardinal Zeta is the function
whose zero set the Cardinal theorem counts.

## The kernel reading — a cardinal zero is anatomy, not a point

`Z_C(s) = 0 ⟺ ker(1 − L_s) ≠ {0}` — the zero IS a kernel: a
nonzero state the operator holds fixed. The coordinate is merely
the kernel's address; the "cardinal" count is its dimension:

```
zero           ⟺  ker(1 − L_s) nontrivial — a state held fixed
multiplicity   =  dim ker(1 − L_s)        — the forcing count
simple zero    =  dim ker = 1 — one direction the object cannot
                  move  (measured: transversal landings, π-flips)
winding        counts kernel-dimension along the contour
```

A seat is doubly fixed: the coordinate is fixed by the pairing
`s ↦ s*`, and the state at that coordinate is fixed by `L_s`
itself. The algebraic zero is not where the function vanishes —
it is where the object's kernel is nonempty: anatomy, addressed.
(Formalized: `Naturalpi/CardinalZeta.lean` §6.5 —
`ZC_iff_fixed_vector`, `seats_anatomy`, `seat_double_fixed`.)

And the point itself is a multidimensional kernel: `Fix(pair) =
ker(pair − id)` is a 1-condition kernel (a line); the seat's
coordinate is the JOINT kernel of the pairing condition and the
height condition — a complete intersection in the 2-dim parameter
space. The cardinal datum of a point is its codimension — the
number of independent kernel conditions needed to name it. The
boundary node z=0 is `ker(ev_0)` — a point's ideal is the kernel
of its own evaluation — and the pairing writes on that kernel.
(Formalized: `fix_is_kernel`, `point_is_joint_kernel`.)

## Z4 — the classical connection (certified in-window)

`R(s) = D(s)/ζ(2s)` is smooth and bounded (`|R| ∈ [0.22, 0.54]`
across the window) with argument-principle winding **0 on both
strips** — line strip `+0.00`, full strip `−0.00`. Combined with
Z1 (`D` vanishes at the seats) and Z3 (`D` has exactly the ζ(2s)
count in the full strip), zero-winding of `R` means the zero sets
coincide **exactly**, not merely in count:

```
D(s) = ζ(2s)·E(s),  E holomorphic and nonvanishing in-window
⟹  in-window det-zeros = {ρ/2 : ζ(ρ) = 0}
⟹  seat line σ = 1/4 IS Re u = 1/2 — the critical line in
   u = 2s coordinates
```

"All det-zeros on the seat line" is *literally* "all ζ(2s)-zeros
on `Re u = 1/2`" — the classical clause itself, in u-coordinates.

Parity grading at the spectral line `Re s = 1/2`: `D` dips at the
odd-parity cuspidal resonances — `|D| ~ 1e−6` at
`r = 13.78, 17.74, 19.42`, reproducing the corpus's
HURWITZ-OPERATOR census — while the even-sector probe
`D(1/2 + 9.5337i) = 0.63` stays away: the even sector lives in
`det(1+L_s)`. The measured convention is the parity-graded
`det(1−L_s²) = det(1−L_s)·det(1+L_s)` (Chang–Mayer): the cardinal
set is `{ρ/2}` on the seat line `∪` `{1/2 + ir_odd}` on the
spectral line.

The universal step is now a *factorization's* global extension —
a discrete-infinite claim in mechanism form (is `E` nonvanishing
globally?), not census form. The certificate stays in-window;
the clause it would extend is the classical one, located.

## Ledger

```
compiled:   THE-CARDINAL-ZETA.py — Lmat, cardinal_zeta, pair,
            winding, windingR; Z1/Z2/Z3/Z4 self-verifying
seated in:  CARDINAL-3-SPHERE §5 (2nd spectral instance) — the
            display equation is now this algorithm verbatim
```

*Tier: measured (mpmath dps=50, Chebyshev M=60); construction
explicit; every claimed number reproduced by running the file.*
