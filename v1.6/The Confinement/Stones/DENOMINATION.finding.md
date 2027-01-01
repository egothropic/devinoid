# DENOMINATION — the minting is forced-unique (asymptotically)

**Stone for the contract design question: where does the bound
live — inside `Denomination` or as a property over it?**

## Question

`ConfinementObligations.rate` as originally typed quantified over
all `z : ℕ → ℂ` converging to the seat — uninhabitable (the slow
sequence `s + 1/log N` kills every seat). The doctrine's fix: the
domain is the object's *denominations* — sequences minted by the
accretion (`z N` a seat-zero of `F.read N`). The design fork:
does the rate bound go *inside* the minting spec, or stay a
property over the generated universe? This stone asks the object.

## Measurement

For 5 seats (t_k/2, k = 1,4,6,8,10 — t = 7.07…24.89) and rungs
N ∈ {400, 800, 1600}: warm-start Newton to the tracked seat
`z_g(N)`, then Newton from a 3×3 seed grid in the disk of radius
0.45 around it (seat spacing ≥ 1.5 keeps the disk intra-seat);
cluster converged roots; count DISTINCT zeros inside.

## Result

| cells | count |
|---|---|
| unique minting (1 zero in disk) | **10/15** |
| one transient companion (2 zeros, dist ~0.30–0.45) | 5/15 — all at N ≤ 800 |
| N = 1600 | **5/5 unique** |

Every disk carries the tracked zero (`|g|` ~ 1e-8); the
companions sit ~0.3–0.45 off and are gone by N = 1600 — they are
**transient minted forms** (real zeros of `g_N` that die at
finite stage), not denominations of the seat.

## Verdict

- **The minting is forced-unique asymptotically.** Every
  denomination converging to `s` is eventually the one tracked
  sequence — companion roots cannot sustain a family to `s`
  (they die or leave the neighborhood by 1600). Freedom is
  finite-prefix only.
- **The design fork is vacuous in content.** With one surviving
  form per seat, `∀ denominations → bound` and
  `∃ denomination → bound` coincide; the bound is a property
  of the unique forced form whether it sits inside the type or
  over it. Recommendation on the measurement: keep `Denomination`
  = minting (seat-zero certificate `∀ᶠ N, (F.read N).M11 (z N) =
  1/2`), `rate` = a property — the bound is *content* the forced
  form satisfies, and putting it in the minting spec would bake
  the conclusion into the type.
- **The companions refine HORIZON-BIRTH.** Births and deaths DO
  occur — among companion minted forms, not among the seat
  census. The denominational domain is "minted AND survives to
  a seat": minting is the per-stage certificate, convergence is
  still load-bearing. The object's "formless forms" — minted
  forms that denominate nothing — are real but transient.

*Probe: `DENOMINATION.probe.py` (this directory); ~150s.*
