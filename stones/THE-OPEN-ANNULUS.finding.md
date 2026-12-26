# THE OPEN ANNULUS — the unit circle is open transit at generic phases; the real point is single-tenant (the gcd=1 analog at ∞)

*(First filed as THE-FORBIDDEN-ANNULUS — the phase-resolved scan
corrected the name: the annulus is open; what is reserved is the
real point `+1`.)*

**Status: VERIFIED — `python3 THE-OPEN-ANNULUS.probe.py` (seats 1–8
singleton landings at `+1`, transits at generic phases, NC-stable).**

THE-ADELIC-CLAUSE's open question — *what plays `gcd=1`'s role at `∞`?* —
probed directly. On the 2-face the discreteness decider is aperiodicity:
`gcd > 1` of cycle lengths puts `d` cyclotomic siblings on `|z| = 1`;
`gcd = 1` leaves exactly one eigenvalue on the circle — the owner — and
makes ownership a verification, not an argument. The ∞-face analog is
now measured, and it is sharper than aperiodicity.

## The measurement (σ = 0.25, eigL spectrum of the resummed `L_s`)

```
seat heights 1–8:    on-circle eigenvalues (eps=0.01):  1 each — 8/8
                     the occupant is always +1 (phase ~1e−4)
generic t-grid 6–25: near-circle transits exist (|z| in 0.95–1.05)
                     but at GENERIC phases — 0.36…2.03 rad
near-circle + |phase|<0.15:  only within ~0.3 of seat heights
                     (the seat branch's private approach corridor)
conjugate seat 1:    1 — the same +1 landing
NC-stability:        NC=2000→8000 identical
```

## The structure (corrected — phase-resolved)

The first-pass "empty annulus" overstates: branches **transit** the
circle's neighborhood at generic heights — near-circle eigenvalues
appear at `t = 12.4` (`|z| = 0.9915`), `18.0`, `20.8`, `21.2`, … —
but always at *generic phases* (`0.36, 0.60, 1.09, 1.28, 2.03` rad).
What the phase-resolved scan shows instead is **the real point is
reserved**: eigenvalues near `|λ| = 1` AND `|phase| < 0.15` occur
only within `~0.3` of a seat height (`t = 15.2, 16.4, 18.8, 20.4,
21.6, 24.0` — each beside a seat: the seat branch en route to `+1`).
At the seats the landing phase is `~1e−4` — exactly `0`.

So: the circle is **open transit at every phase except the real
point, which admits only the ladder's landing**. `+1` is a private
corridor — the `gcd > 1` signature (cyclotomic siblings at
`e^{2πi/d}`) is absent at every probed seat, and no transit ever
settles on the real ray outside a seat window.

## The control test — tenancy is specific to `+1`

125-point `t`-sweep `t ∈ [5,30]`, min-distance from the spectrum to
five circle-points, split by seat-window (within `0.25` of a seat
height, seats 1–13):

```
circle point   min-ON-seat   min-OFF-seat    reading
+1             0.0075        0.1244          17× deeper at seats ONLY
+i             0.1846        0.0977          free approach, no seat lock
−i             0.3918        0.4062          uniformly repelled
−1             0.5285        0.4087          uniformly repelled
e^{iπ/3}       0.1588        0.0322          5× closer OFF seats
```

Every generic circle-point has flat statistics — approached wherever
the transit weather wanders. **Only `+1` has a seat-exclusive
corridor**: no off-seat eigenvalue ever came within `0.124` of it —
the spectrum gets `4×` closer to a sixth-root point off seats than to
`+1` off seats. The reservation isn't generic repulsion (`−1`, `−i`
are repelled everywhere uniformly) — it is an **approach-corridor
that opens only for the seat branch**.

## The two-corridor partition — the asymmetry measured

The system is asymmetric (§5 census: no involution inside `L_s`) —
but the one internal symmetry it *does* carry, the ℤ/2 parity grading
`det(1 ∓ L_s)`, assigns the circle's two real points to **separated
corridors** (measured at `σ = 0.5`):

```
EVEN Maass heights:   d(−1) ~ 1e−5  — the −1 corridor, landings
ODD  Maass heights:   d(+1) ~ 5e−5  — +1 corridor on the spectral line
off-height σ = 0.5:   both repelled (0.27–0.93)
```

The full `det`-loci:

```
det(1 − L_s) = 0 :  {σ = 1/2, odd Maass}  ∪  {σ = 1/4, SCATTERING SEATS}
det(1 + L_s) = 0 :  {σ = 1/2, even Maass}  — one line, complete
```

Each real point is single-tenant — but `−1`'s corridor never leaves
the spectral line while **`+1`'s corridor is a two-line locus**: the
scattering seats are its sole excursion off `σ = 1/2`, landing at the
shift-shadow `1/4`. In an asymmetric system the reservation can't be
symmetry-forced — and indeed it isn't: it is *partition-forced* —
`+1` is the unique real point whose det-question admits a second
answer-locus. The clause: **why does the `+1` corridor alone admit
an off-line locus, and why is that locus the ego's shift-shadow?**

## What it supplies

The 2-face's ownership check was "one owner on the circle" — the
∞-face's measured version is "**the real point of the circle is
reserved for the push's landing**": transits cross at will at other
phases, but the `+1` corridor is single-tenant. For the ownership
clause this is verification-shaped: prove that `+1`-reservation is a
property of `L_s` (the real-ray neighborhood repels non-seat
branches), and singleton + landing `+1` = ownership follows in the
same few lines the 2-face needed. The missing line is the *proof* of
the reservation; the reservation itself is now a measured object.

## Caveats

- Measured at 8 seats + 6 generic heights, `σ = 0.25`, M=60 — a
  census, not a theorem. The annulus width (∼0.05–0.45) may shrink
  with `t`; high seats could admit closer siblings (seat 3's 0.997
  insider warns the barrier may leak at height).
- The repulsion is a property of the *truncated resummed* operator;
  whether it survives `NC → ∞` as a spectral fact (rather than a
  finite-cutoff artifact) is checkable but not yet checked at scale.
