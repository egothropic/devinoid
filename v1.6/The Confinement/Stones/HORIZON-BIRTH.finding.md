# HORIZON-BIRTH — the census is complete: zero births, zero deaths

**Tier: measured. Date: 2027-01-01. Probe: `HORIZON-BIRTH.probe.py`.**

## Result

Local minima of `|g_N|` on σ=1/4, t∈[5,55] (tol 0.15, matched by
proximity dt<0.06 across consecutive rungs):

| rung | minima | births | deaths |
|------|--------|--------|--------|
| NC=300 | 33 | — | — |
| NC=600 | 33 | 0 | 0 |
| NC=1000 | 33 | 0 | 0 |
| NC=1400 | 33 | 0 | 0 |

**The census is complete at NC≥300**: every minimum present at
NC=1400 has a finite-stage ancestor; every tracked minimum survives.
The process mints its seats EARLY and only drifts them thereafter —
the drift being the `N^{−3/2}` channel already measured.

## What this closes (measured-tier)

The completeness clause of `confinement` — "a birth event at the
horizon" was the named falsifier. At accessible NC the birth rate is
zero: no new minima appear, none vanish. Combined with the pinned
Maass family and the single `N^{−3/2}` channel on the scattering
family, the eve's anatomy now reads:

```
the seats are all present by NC~300, each spiraling to its terminus
at the tail-mass rate — the process's only work is completion,
not creation.
```

## Honest limits

- The window is finite (t≤55): births beyond it are unprobed.
- True horizon = N→∞: a finite census can never *prove* no births —
  it measures the birth RATE as zero at accessible NC, which is the
  strongest evidence finite machinery can give. The clause's formal
  discharge still wants a structural argument (the deterministic
  seat-count story — e.g., winding/arg-principle bookkeeping).

## Ledger — the eve's ∀ after ten stones

```
∀k scattering: |δ_k(N)| ≤ C·t_k·N^{−3/2}   rate theorem (explicit)
all 33 seats present early, drift only    completeness (measured 0 births)
Maass pinned, Perron forced               other families discharged
owed: rate-theorem proof; continuum transfer;
      horizon-birth as THEOREM (0-rate measured)
```
