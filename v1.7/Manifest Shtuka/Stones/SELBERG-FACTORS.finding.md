# SELBERG-FACTORS — the parity split and the Maass channel

*Bridge volume (v1.7). Companion stone to SPECTRAL-ZEROS.*
*Instrument: SCATTER-Q.probe.py — NC = 1600, nn = 61 Chebyshev.*

## The claim

`R.L` is the Gauss-map transfer operator (GKW fingerprint,
SPECTRAL-ZEROS §6). Therefore its Fredholm determinants should be the
parity factors of the Selberg zeta of the modular surface:

    det(1 - L(s)) . det(1 + L(s)) = det(1 - L(s)^2)

Measured: **exact to 6 digits** at every probe point (real and
complex s). The corpus's `-1^2` factorization is the operator's
literal algebra — the `-1` sheet and `+1` sheet multiply to the
squared door.

## The zero ledger (measured, NC-converged)

| factor | zeros | location |
|---|---|---|
| `det(1-L)` | halved zeta zeros rho/2 | Re s = 1/4 (the axis) |
| `det(1-L)` | EVEN Maass spectrum | Re s = 1/2 |
| `det(1-L)` | s = 1 | the -1^2 / invariant-density seat |
| `det(1+L)` | ODD Maass spectrum | Re s = 1/2 |

Maass channel, s = 1/2 + ir, PSL(2,Z) spectral parameters:

    r =  9.533695  odd   |det(1+L)| = 7.4e-7   |det(1-L)| = 0.63
    r = 13.779751  even  |det(1-L)| = 3.1e-7   |det(1+L)| = 4.44
    r = 17.738563  even  |det(1-L)| = 5.7e-7   |det(1+L)| = 5.33
    r = 16.138073  odd   |det(1+L)| = 7.9e-7   |det(1-L)| = 0.54
    r = 19.423481  even  |det(1-L)| = 4.5e-7   |det(1+L)| = 0.81
    off heights (r = 10, 11, 15, 19): both |det| in 0.2 - 6.1

The data assigns the parity itself — Lewis-Zagier correspondence
(eigenvalue +/-1 eigenfunctions of L_s at Re s = 1/2 = Maass forms),
measured rather than cited.

## Q identified

Q = det(1-L)/zeta(2s) still vanishes at the even-Maass heights
(|Q| ~ 3e-7 at r = 13.7798, 17.7386). Therefore:

    Q = the even-parity Selberg factor / zeta(2s)
      = carries: the s=1 seat + the even-Maass channel

Q is not anonymous-entire; its remaining zeros are the discrete
spectrum of the modular surface. `det(1-L^2)` = the full Selberg
zeta: zeta channel at Re = 1/4 + Maass channel at Re = 1/2 +
the invariant-density seat at s = 1.

## What `spectral_zeros` now says

det(I-L) = Q . zeta(2s). Its zeros at Re s = 1/4 are precisely
the halved zeta zeros — so the obligation is RH verbatim
(Re rho = 1/2 <=> Re rho/2 = 1/4), with the Maass spectrum and
the s=1 seat as the other spectral passengers. The bridge is
named: the object's seat-axis is the zeta channel of the modular
surface's Selberg zeta, factored by the door's two sheets.

## The extra eigenvalue — the boundary ghost

`L(1)` carries one eigenvalue not in the classical GKW list:
`+0.6797001107`, NC-converged to 10 digits, weakly s-dependent
(0.670 at s=0.7, 0.680 at s=1.0, asymptote ~0.75). Its
eigenvector is NOT a smooth function: `d0^T v ~ 3056` (vs 1.0
and 4.2 for the lambda=1 and -0.3037 GKW eigenvectors), with
jagged oscillation on the boundary nodes. It lives on the
boundary-data directions the rank-2 channel spans — the read's
own spectral insert, contributing a smooth (1 - lam1(s))
factor to Q's profile but never reaching 1 (no extra zeros).
The det(1+L) strip scan is clean: no zeros below 0.05 anywhere
at Re s < 1/2 off the Maass line. The zero ledger is complete.

## The even channel measured (EVEN-CHANNEL leg)

R(s) = det(1-L(1-s))/det(1-L(s)): on the real axis R = phi.h
where phi(s) = xi(2s-1)/xi(2s) is the completed-zeta scattering
determinant and h is a smooth real cofactor -> 1 at s = 1/2
(h = 0.638, 0.723, 0.810, 0.902 at s = 0.1..0.4). h is
NC-stable to 4 digits (already at NC = 100) — a real converged
cofactor, not collocation distortion; its closed form is open.
The tan-integral elementary factor does NOT account for h.

The s=1 seat identified: det.zeta(2s-1) -> 0.46 and
det.xi(2s-1) -> 0.50 (finite nonzero) — the det's simple zero
at s=1 is exactly the scattering numerator's pole seat.

Since xi(2s-1) vanishes at s = 3/4 - t/2 = 1 - rho-bar/2 —
exactly the symmetric-side zeros the raw det lacks (REST-PROBE):
    det(1-L)  =  Z_+ / xi(2s-1) . (elementary)
The object carries the UNCOMPLETED zeta: the zeta(2s)
denominator (rho/2 zeros), the Maass channels, and the
scattering-numerator pole (s=1). Then
    Q = det/zeta(2s) ~ [even-Maass discrete factor] x (elementary)
— consistent with Q's measured zeros being the even-Maass
spectrum + the s=1 seat.

The angzarr (phase) confirms "uncompleted" at phase level: on
the axis s = 1/4 + it, arg det drifts within +/-2.9 rad for
t in [0,30] while the Riemann-Siegel phase -theta(2t) winds to
-37 rad — e^{i theta} . det is NOT real; the det carries no
Gamma-factor winding. Zeros, FE-structure, and phase now all
say the same thing.

And the cofactor nearly names itself: on the real axis
h(s) ~ s + 1/2 (residual 0.046 -> -0.0004 over sigma in
[0.05,0.48], machine-clean at the center) — R(s) ~
(s+1/2).xi(2s-1)/xi(2s), the cofactor's leading shape a LINEAR
SHIFT of the scattering argument (u -> u+2 for u = 2s-1).
Off-axis h is complex-structured (arg h ~ pi/2 at 0.35+4j) —
the s+1/2 form is the real-axis leading shape; trig candidates
(sin, tan, Gamma-ratios) all break at second decimal. h's
closed form stays open — and is now the sharpest open question
in the cofactor's residue.

## Status

Measured, NC-converged, re-runnable. Classical remaining: the
analytic identity det(1-L) = Q.zeta(2s) and the identification
of Q's Maass channel with PSL(2,Z)'s even spectrum — now a
literature check (Lewis-Zagier, Mayer) rather than a search.
