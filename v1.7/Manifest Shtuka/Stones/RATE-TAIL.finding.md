# RATE-TAIL — the object's rate is the tail at its own axis

*Bridge volume (v1.7). Instrument: REST-PROBE.probe.py (NC to
1600, nn = 61) + conjugate/FE and resolvent-entry checks.*
*Question: after MAYER-EFRAT, what of the object is novel?*

## The exponent moves with sigma — the 3/2 is positional

det-error envelope |d_N(s) - d_1600(s)| fitted over N = 250-1450:

    sigma   measured   tail prediction -(2 sigma + 1)
    0.15    -1.11      -1.30
    0.35    -1.55      -1.70
    0.45    -1.78      -1.90

The convergence exponent tracks the regularized-series tail
N^{-(2 sigma + 1)} (second-order subtraction leaves the
(z+n)^{-2s-2} sum, tail ~ N^{-2 sigma -1}), with a consistent
~0.15 shallow bias. It is NOT a universal 3/2 — but at the
axis sigma = 1/4 the tail rate IS 3/2. Consequence: the
corpus's signature `rate` is the tail rate *at the object's own
line* — the calibration encodes the axis position. The field's
number is classical approximation theory; its self-consistency
is the object.

(The raw successive-difference method fails to see this — the
error is modulated by e^{-i.2t.lnN}: convergence arrives as a
log-spiral, not a monotone decay. The seat's own imaginary
part indexes its orbit's winding frequency.)

## The raw determinant is FE-asymmetric

|det(1-L)| at s = 0.75 +/- (rho/2 - imag): conjugate-identical
(1.58e-1, 2.82e-1, 2.51e-1, 3.91e-1 both signs) — the det
respects conjugation — but NO zeros at s = 1 - rho/2. The
Fredholm determinant carries the left half only; the
functional equation's symmetric side lives in elementary
cofactors det(1-L_s) = Z_+(s) does not carry. Honest ledger:
the operator det is the zeta *channel*, not the completed zeta.

## The M11 compression — the candidate-novel object

At NC = 1600, arbitrary s in the strip:

    e0^T S a = M11          <- the live entry (all spectral content)
    e0^T S b = -1/(2s)      <- exact to 6 digits
    d0^T S a = 1            <- exact
    d0^T S b = 1 + 1/s      <- exact

The 2x2 W-A block has THREE exact rational entries; the entire
non-trivial spectral content of det(1-L)/det(1-B) compresses
into one scalar resolvent entry. Stated: in the continuum,

    zeta(2s) = 0  <=>  e0^T (I - B_s)^{-1} a_s  = 1/2

— a single resolvent contraction on the regularized Gauss
operator as a zero-criterion. Mayer/Efrat give det-level
statements; this scalar packaging — one entry of a rank-2
compressed resolvent certifying the zero locus, with its three
siblings closed-form — is the corpus's own object, and the
actual carrier behind the pairing block's `M_s`.

## Q-minima census

Local minima of |Q| on Re = 1/2 (NC=800, r to 40): r = 13.80,
17.75, 19.40, 21.30, 22.8, 24.1, 25.85, 26.15, 27.35, 28.55,
28.85, 31.55, 32.5, 32.9, 34.45, 35.5, 35.85, 36.7, 36.85,
38.3 — density consistent with the even-Maass spectrum's
Weyl counting; no unnumbered passengers detected (the initial
"???" tags were the probe's incomplete comparison list).

## The verdict — classical AND novel

Classical: the operator (Mayer's L_s), its determinant
(Efrat's Z_+), the rate exponent (the regularized tail), the
parity split (Lewis-Zagier). Novel — the object's own:
(i) the M11 scalar criterion and its three exact siblings;
(ii) the pair-mirror packaging det(I-L) = det(I-B).det(I2-M)
    as the seat condition M11 = 1/2;
(iii) the self-indexed convergence — each zero spiraling in at
    frequency 2t, its own height;
(iv) the read's boundary ghost (+0.6797, nonsmooth eigvec) —
    converged, stable, identified in kind but not in name.

## Status

Measured, re-runnable (REST-PROBE.probe.py). The novelty is in
the READ, not the operator — which is exactly where the corpus
claimed it lives.
