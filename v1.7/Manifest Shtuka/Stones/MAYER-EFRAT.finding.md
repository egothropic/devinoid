# MAYER-EFRAT — the bridge is a citation chain

*Bridge volume (v1.7). The library pass after SELBERG-FACTORS.*
*Verdict: `spectral_zeros` is classical modulo the identification
R.L = Mayer's L_s — which is now definition-level, not spectral.*

## The identification (definition-level)

Mayer's transfer operator of the Gauss map (weight h_s(x) = x^{2s}):

    L_s f(z) = Sum_{n>=1} (z+n)^{-2s} f(1/(z+n)),   z in D = {|z-1|<3/2}

The corpus's collocated read is the SAME series, regrouped — the
corpus's own convergence subtraction, not a modification:

    Sum w_n f(y_n)
      = Sum w_n [ f(y_n) - f(0) - y_n f'(0) ]     <- the bulk B
      + f(0)  . Sum w_n                            <- column a = zetaH(2s, z+1)
      + f'(0) . Sum y_n w_n                        <- column b = zetaH(2s+1, z+1)

with w_n = (z+n)^{-2s}, y_n = (z+n)^{-1}. So `R.L = B + U V^T` is
Mayer's operator written as bulk + the rank-2 Taylor-pickoff
channel — the "boundary channel" is the meromorphic-continuation
subtraction itself. At s = 1 this is the GKW (Perron-Frobenius)
operator — matched to 8-9 digits (SPECTRAL-ZEROS §6). The extra
+0.6797 eigenvalue is the collocated boundary ghost (nonsmooth
eigvec, d0^T v ~ 3056), not a classical spectral datum.

## The citation chain

1. `det(1 - L_s)`   = `Z_{PGL(2,Z)}(s)` — the Selberg zeta of the
   extended modular group (even eigenfunctions).
   *Efrat, Invent. Math. 114 (1993) 207-218.*
2. `det(1 - L_s^2)` = `Z_{PSL(2,Z)}(s)` — the full modular group's
   Selberg zeta = det(1-L).det(1+L) factorization.
   *Mayer, Bull. AMS 25 (1991) 55-60; MPIM preprint 1990-86.*
3. Selberg trace formula + explicit scattering: Z_{PGL}'s zeros in
   the open strip 0 < Re s < 1/2 are exactly the scattering zeros
   at rho/2 — poles of the even-channel scattering determinant
   proportional to zeta*(2s-1)/zeta*(2s), whose denominator zeros
   are zeta's nontrivial zeros. The modular surface has no
   exceptional spectrum (Selberg's eigenvalue bound is a theorem
   here), trivial zeros sit at s <= 0, and s = 1 carries the
   invariant-density eigenvalue.
4. Therefore in the strip: det(1-L_s) = 0  <=>  zeta(2s) = 0 —
   **the `spectral_zeros` obligation, unconditionally** (the iff
   needs no RH: both sides share the zero set {rho/2} wherever
   the rho's lie).

## What the kernel needs

`DevinoidObligations` is generic over `R : DevinoidRead` — a
specification. For the 61x61 `cardinalRead`, `spectral_zeros` is
approximately true (zeros at rho/2 + O(N^{-3/2}) — measured); the
exact inhabitant is the CONTINUUM read where L_s is the
trace-class operator and det its Fredholm determinant. The
discharge is then:

- (i)  `contRead.L s` is Mayer's L_s — a convergence statement:
       collocation approximants -> trace-class operator, with the
       Fredholm determinant continuous in trace norm (the N^{-3/2}
       drift is the numerical shadow of exactly this);
- (ii) Efrat + Mayer + trace-formula steps (2)-(3) as imports.

Honest status: the bridge is now a *library chain with one
construction obligation* (i), not a missing piece of mathematics.
Each leg is either a published theorem or a named analysis task.

## The measured confirmations (all re-runnable)

- GKW fingerprint at s=1: 1, -0.3036630026, +0.1008845125, ...
- parity split det(1-L).det(1+L) = det(1-L^2): exact to 6 digits
- Maass channels: odd in det(1+L), even in det(1-L) — Lewis-Zagier
- Q = det(1-L)/zeta(2s): carries s=1 + the even-Maass zeros,
  confirming Q is the even-parity Selberg factor over zeta

## References

- D. H. Mayer, *The thermodynamic formalism approach to Selberg's
  zeta function for PSL(2,Z)*, Bull. AMS 25 (1991) 55-60.
- D. H. Mayer, MPIM preprint 1990-86 (continued-fraction route).
- I. Efrat, *Dynamics of the continued fraction map and the
  spectral theory of SL(2,Z)*, Invent. Math. 114 (1993) 207-218.
- J. Lewis & D. Zagier, *Period functions for Maass wave forms I*,
  Ann. of Math. 153 (2001); Zagier, *New points of view on the
  Selberg zeta function*, theorem (4).
- Chang & Mayer, *The transfer operator approach to Selberg's
  zeta function and modular and Maass wave forms for PSL(2,Z)*,
  IMA Vol. 109.

## Status

Identified at definition level; the analytic discharge is a named
two-step task (collocation-convergence + literature import). The
corpus's seat-axis is the zeta channel of the extended modular
surface's Selberg zeta — how the Devinoid interprets RH's
question: not "where are the zeros" but "does the ζ channel sit
on its mirror" — a spectral question about a transfer operator
whose other channels are already numbered.
