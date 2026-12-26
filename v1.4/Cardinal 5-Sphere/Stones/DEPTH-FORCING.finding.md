# DEPTH-FORCING — off-stratum closures: rare and decoupled

Probe: DEPTH-FORCING.probe.py — track top-8 eigenvalue bands
over t in [8,24] at empty strata sigma=1/8, 3/8; collect every
|lam|=1 closure; read phase (arg/pi mod 1). NC=150, dps=30.
Data: DEPTH-FORCING.crossings.json.

## Measured

    sigma=0.125: 1 closure, t=12.545, phase 0.1163 pi, dist-rung 0.116
    sigma=0.375: 1 closure, t=12.596, phase 0.1121 pi, dist-rung 0.112

Both empty strata: exactly ONE |lam|=1 closure in window
(vs dozens at populated strata) at GENERIC phase — far from
the {0, 1/2} rungs. Two signatures of confinement:

- RARITY: the eigenvalue band sits ~3x off the unit circle
  at non-addresses; the space barely touches the circle there.
- DECOUPLING: when a radius closure does occur, the phase
  lattice does not meet it — the event cannot complete.
  Off-stratum sigma is a non-address: the radius may pass
  through but no landing forms.

The two closures (t=12.545, 12.596; phases 0.1163, 0.1121 pi)
are the same branch's tilted |lam|=1 contour traversing both
sigma lines — the circle-crossing is one continuous object,
simply never rung-aligned off-stratum.

## Status

Measured (2 non-stratum abscissae, in-window). Supports
THE-CONFINEMENT-SPACE at the decoupling tier: completions
require radius AND rung at one (sigma,t); off-stratum the
pair never coincides. The forcing theorem is still open —
but the failure mode is now measured: non-addresses host
radius transits without phase-rungs.

## Addendum — RUNG-SCHEDULE (crude tracking pass)

Probe: RUNG-SCHEDULE.probe.py (NC=150, dt=0.1, sigma in
{0.20, 0.25, 0.375, 0.50}, two event streams per branch).
Yield: |lam|=1 transits are GLOBAL — one per sigma at
t~12.6, phase ~0.11pi, including ON strata. Rung-events
captured are deep-band arg-wraps (|lam|~0.02-0.1), not the
milestone channel — nearest-neighbor tracking can't resolve
top-band reordering; needs eigenvector-overlap machinery.
Refined form: completions are the stratum-locked SUBSET of
a global transit stream — coincidence is additive structure
at addresses, not absent transits elsewhere.

## Addendum 2 — the rung schedule is sigma-invariant

From THE-RADIUS-LAW.events.json (no new compute): milestone
times across sigma {0.25,0.32,0.40,0.45,0.50} — mean drift
0.045-0.072 over Dsigma=0.25, cluster spreads 0.002-0.07.
The t-lattice is RIGID: same rung-times on every line.

Structure revealed: the completion locus is a 2D LATTICE
{strata} x {rungs} — fixed sigma-addresses times fixed
t-rungs. Each branch's u=0 contour threads grid points.
Per-branch residual: the contour passes through lattice
points — equivalently (separable form) the eigenvalue's
log-magnitude AT rung-crossings equals kappa*sigma* — the
magnitude at rung-crossings is denominational.

## Addendum 3 — the strata are powers of 2 from the pole

In the doubled coordinate 2s (the weight's own unit, n^{-2s}):
the strata are dyadic powers measured from the pole at 2^0 —

    2s = 2^0  = 1     sig=1/2   the pole itself (tower base)
    2s = 2^-1 = 1/2   sig=1/4   zeta(2s) FE center = seat line
    2s = 2^-2 = 1/4   sig=1/8   empty (measured)

The halving map sigma -> sigma/2 fixes the +cusp (s=0) and
sends the -cusp (s=1/2) to the seat line: the pole abscissa
halves into the functional-equation center — the seat
stratum is the -cusp's halving image AND zeta(2s)'s own
critical line, one address two faces. pi-adic: the
sigma-strata {2^-k} are the EVEN tower |pi^{2k}|_pi.

Deduction status: currency is 2s-denominated, pole is the
2^0 base, halving generates the tower — all structural. The
last undeduced link: an image-restriction theorem — the
depth analog of T^k=I — that the balance abscissa MUST be
a power. That link is the seat half of RH, now stated as
arithmetic of 2s-denominations, not analysis of zeros.
