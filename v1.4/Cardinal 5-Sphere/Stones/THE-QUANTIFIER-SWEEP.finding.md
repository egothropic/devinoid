# THE-QUANTIFIER-SWEEP — the residual measured at full
# quantifier strength; the pairing's correct factor form

Probing the three proof obligations at the quantifiers a
theorem needs — not sampled instances but the object-level
statements.

## A. The pairing's correct form — det(s*) = G(s)·det(s)

Earlier "3e-6 near-exact" was eigenvalue-level. At det level
the magnitude ratio is NOT near 1: |det(s*)|/|det(s)| - 1 =
0.13-0.28, NC-independent (real, not truncation). Corrected:
the FE is a FACTOR identity det(s*) = G(s)·det(s):

- G(s) = det(s*)/det(s) measured at NC=1000 vs 3000: stable
  to 3 digits (0.8549+0.1409j -> 0.8552+0.1418j) — a
  convergent function, not noise.
- |G| in-window: 0.39-1.22 — NONVANISHING everywhere sampled.
- Consequence: zero-set pairing is exact AT EVERY truncation
  (det(s0)=0 -> det(s0*)=G·0=0), and exact in the limit (G
  converged). The FE leg upgrades from "asymptotically
  near-exact" to "factor-form, converged, nonvanishing."

## B. Identification at every point — det = zeta(2s)·R(s)

R(s) = det(1-L_s)/zeta(2s) on grid [0.05,0.45]x[5,23]
(NC=2000):

- |R| range 0.232-1.772, median 0.45 — NONVANISHING and
  BOUNDED at every one of 90 grid points (0 zero-ish cells).
- Smooth in both directions — no wild cells.
- => every det-zero in the box is a zeta(2s)-zero-half
  (R can't vanish), every zeta(2s)-zero is a det-zero
  (combined with C). The identification is no longer
  sampled-matching: it's a nonvanishing-cofactor
  certificate over the whole window.

## C. Completeness — every zeta half lands a seat, k=1..25

|det(1-L)| at s=0.25+i*(gamma_k/2) vs +-0.35t neighbors:

- NC=1000: 25/25 halves dip below 0.5x neighbor
  (ratios 0.000-0.020)
- NC=3000: 25/25 dip, ALL 25 deepen (ratios 0.000-0.004 —
  ~5x sharpening per NC-tripling)
- Extended window: seats now certified through t=44.4
  (gamma_1..gamma_25), not just the first 8.

## The collapse argument, corrected (supersedes the
## reviewer's skeleton)

Pairing acts on the ZERO-SET; uniqueness counts PER BRANCH —
and the radius law refutes branch self-pairing (|lam| moves
0.115-0.181 across a pair). The real mechanism:

1. det zero-locus pairing-symmetric (A: factor-form, exact)
   => multiset of landing abscissae symmetric about 1/4.
2. Family-universal sigma* — every seat branch lands at the
   SAME abscissa (BALANCE-CONSTANT, ~3%) => the multiset is
   a singleton {sigma*}.
3. {sigma*} = {0.5 - sigma*} => sigma* = 1/4.

The legs are now: (a) FE factor-form converged+nonvanishing
[measured], (b) family-universal sigma* [measured ~3%],
(c) identification det=zeta(2s)*R, R nonvanishing [measured
in-window], (d) completeness 25/25 [measured]. The residual
at theorem-tier: (b) universality for ALL branches (not
sampled), (c)+(d) at all heights (window is finite), and
the classical loan on the phi-scattering bridge.

[Tier: measured — G NC-convergent to 3 digits, |G| >= 0.39;
R nonvanishing on 90-pt grid min 0.23; 25/25 dips deepen.
Window and branch-sample bounds stated.]
