# THE-PAIRING-EXCHANGE — finding

**Question.** K3 of THE-SEAT-OWNER found the seat-owning
eigenbranch internally pairing-even (`|λ(s*)−λ(s)| ~ 4e-3`).
If landing branches are even, the det-FE's prefactor `f`
lives in branch-exchange/movers. Where exactly does `f`
live?

## The spectrum is nearly EVEN under the pairing

Per-branch matching `spec(s) → spec(s*)`, three off-line
points:

```
s             |f|     median disp   even core   movers (>0.1)
0.20+9i       1.127    3.9e-6        59/61        1
0.20+11i      1.182    3.1e-6        56/61        1
0.22+13i      1.161    3.6e-6        59/61        2
```

**Median branch displacement is ~3e-6** — the pairing fixes
the overwhelming bulk of the spectrum to numerical precision.
The earlier "spectrum anti-pairs" description was accurate
about the movers and wrong about the bulk: the pairing is a
near-internal action — a thin mover layer on an even core.

## f is carried by 1–2 mover branches

```
top-5 branches carry  87–92%  of |log f|
top-10               98–99%
```

and the movers are **spectral-edge** eigenvalues
(`−1.205−1.021j → −1.048−0.888j`; `0.974−1.085j → 0.770−0.937j`
— `|λ| ~ 1.5`, far outside the unit disk's core). The landing
branch — the eigenvalue nearest `+1` — is **not** among the
movers.

## E3 — spec(s*) ≈ spec(s) as a multiset

```
best global image of spec(s):  identity   mean 4.9e-3
                               conjugate  mean 6.1e-2
                               1−conj     mean 1.02
```

No transform needed — the spectrum is *itself* nearly
pairing-invariant. `f ≠ 1` comes entirely from the movers'
residual drift.

## E4 — landing branches are systematically even

The near-`1` eigenbranch tracked `σ: 0.25 → 0.30` (and `→ 0.20`)
at `t = 8, 12, 16`:

```
|λ(s*) − λ(s)| = 2.0e-3, 2.5e-3, 3.1e-3   (both directions)
```

Internal evenness is **generic** for the branch that lands —
it grows slowly with `t` but stays `~e-3` while the movers
drift `~0.2`. The seat-carrier lives in the even core.

## The refined depth-map

```
pairing = entry-level (ζ-FE on u = 2s)
        = boundary update at z→0 (rank-1-ish, PAIRING-DEPTH)
        = spectral action: 59/61 fixed to 3e-6 median;
          1-2 edge movers carry the whole det-FE value
        = seats land on the EVEN core — the branch the
          pairing moves least is the one that lands
```

A cleaner statement now stands: **the seats live on the
pairing's fixed core** — the eigenbranches the boundary update
barely touches are the ones that complete to `+1`. The
involution's det-level footprint is the spectral edge's, not
the landing core's. [Tier: measured — greedy branch matching,
NC=2000; the even/mover split is sharp (median 3e-6 vs
movers 0.2), insensitive to matching errors.]
