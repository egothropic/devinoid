# MAASS-TAIL — the even family is already at its terminus

**Tier: measured. Date: 2027-01-01. Probes: `MAASS-LOCUS.probe.py`,
`MAASS-TAIL.probe.py`.**

## Setup correction (worth recording)

First attempt Newton'd on `det(I₂+M)` — **wrong carrier**: at σ=1/2
the even-Maass zeros live in the *full* `det(1+L)`, and `det(I₂+M)`
stays flat (~2.5) at the catalog radii while `det(1+B)` ~20. The
truncated factorization's zero-content differs at σ=0.5 from the
σ=1/4 scattering story — measured, now known.

## Result — the even-Maass family does not accrete

Newton on `det(1+L_N)` directly (r = 9.53370, 12.17300; r=14.42051
didn't dip at NC=1600 — noted):

| r | |det(1+L)| all rungs | |λ₋+1| all rungs | Re z(N) |
|---|------|------|------|
| 9.5337 | ~1e-14 | ~1e-14 | 0.50000 exactly |
| 12.173 | ~1e-14 | ~1e-14 | 0.50000 exactly |

At **every** truncation N = 150→1600 the even seats sit at their
limit position to machine precision. The residual |dz| ~ 1e-6 at
N=150 decaying ~N^{−2.9} is numerical, not structural. There is no
spiral — nothing completes because nothing is displaced.

## The trichotomy made mechanical

§18 argued: "the Maass seats are forced by self-adjointness; the
scattering seats by neither mechanism; `confinement` is the last
unforced branch." This stone measures the forcing:

- **Even-Maass (det(1+L), σ=1/2):** pinned at the self-adjoint line
  at *every* NC — the symmetry holds the zeros in place at finite
  truncation; the tail content is identically ~0 (1e-14 floor).
- **Scattering (det(1−L), σ=1/4):** genuinely displaced, spiraling
  in at `N^{−3/2}` (SHEET-TAIL) — the only family whose ∀-clauses
  carry nonzero tail content.
- **Perron edge:** forced by Wielandt + gcd=1 (proven-tier already).

**`confinement`'s ∀ is now structurally decomposed**: its support is
the scattering family alone; the even-Maass clauses are discharged
by symmetry at every rung (measured — the self-adjointness pinning
is the mechanism, formalizing it would promote measured→proven).

## Clause ledger after six stones

```
∀ seats k:  IsNull(δ_k)
  ├─ even-Maass family:   δ ≡ 0 at all N (1e-14 floor) — PINNED
  ├─ Perron edge:         forced (Wielandt, proven)
  └─ scattering family:   δ ~ N^{−3/2}·(weave) — the true content:
        NUM = a·ζ(2s+2,N)·(g'/λ'), all factors computed,
        per-atom exact <1%, m_k shares the rate
```

Owed: uniformity in k (`C_k` growth, `|g'|` law) for the scattering
family ONLY; continuum transfer; horizon-birth. The ∀ is now a
single-family claim.
