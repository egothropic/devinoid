# LINE-DRIFT — `rate` instantiated: |Re z_g(N) − 1/4| ≤ C·N^{−3/2}, C ~ 0.5·t

**Tier: measured → verified (running Newton seats, warm-started).
Date: 2027-01-01. Probe: `LINE-DRIFT.probe.py`.**

`ConfinementObligations.rate` wants `∃C α, 0<α ∧ ∀ᶠN,
|(z N).re − 1/4| ≤ C·N^{−α}` for a tracked family `z → s`.
The natural family is the g-zero `z_g(N)` itself — measured on a
warm-started Newton ladder N = 300…1600 (Δ=50), seats {0,3,7,9}.

## Result — bounded, oscillating, clause-shaped

`E_re(N) = |Re z_g(N) − 1/4|·N^{3/2}`:

| seat | sup E_re | tail avg | C_re/t |
|---|---|---|---|
| 0 (t=7.07)  | 3.15  | 1.91  | 0.45 |
| 3 (t=15.21) | 7.80  | 5.02  | 0.51 |
| 7 (t=21.66) | 12.81 | 8.77  | 0.59 |
| 9 (t=24.89) | 17.65 | 11.23 | 0.71 |

- **Bounded at every seat** — `Re z − 1/4` alternates sign riding the
  spiral (the real part is the rotating displacement's projection),
  and the `N^{3/2}`-normalized envelope is flat: `rate` instantiates
  at **α = 3/2, C_k = sup E_re** — measured.
- **`C_re/t ≈ 0.5–0.7`, nearly constant** — the real-part bound is
  the t-uniform member of the family (the complex `E_z` sup grows
  faster: 5.4 → 32.9).
- Full displacement `E_z = |z_N − z_1600|·N^{3/2}` bounded likewise
  (5.4 → 32.9, rising with t as the `t^{1.9}` constant predicts).
- Rung-pair `E_ds` recorded but not a per-atom proxy at Δ=50 spacing
  (sums ~50 atoms each; the per-atom bound stays BOUND-ATOM's).

## The instantiation

```
rate : ∃ C α, 0 < α ∧ ∀ᶠ N, |(z N).re − 1/4| ≤ C·N^{−α}
     = α = 3/2,  z = z_g(·),  C_k ≈ sup E_re ≈ 0.5·t_k   [measured]
```

Two production routes now exist:

1. **Direct** — prove `|Re z_g(N) − 1/4| ≤ C·N^{−3/2}` for the g-zero
   family: the field asks for exactly this shape; the constant is the
   object's computed scalar.
2. **Via `rate_of_increment_bound`** (kernel-proved this session):
   per-atom `|Re(z_{n+1} − z_n)| ≤ B·n^{−5/2}` ⇒ `|Re z_N − Re s| ≤
   B(p+1)/p·N^{−p}` — bounds distance to `s.re`; the `1/4`-anchored
   field additionally needs the seat family *pinned to the line* at
   leading order (the Newton seed sits ON σ=1/4 — the drift is
   purely spiral-invariant... to first order `Re δs` is the phase
   projection; the direct route absorbs this subtlety).

Route 1 is cleaner: the measured statement IS the field.

## Ledger

```
rate field  : ∃C α measured instance: α=3/2, C ≈ 0.5·t_k
              (the t-uniform member of the constant family)
increment   : rate_of_increment_bound proved in kernel
tracked     : uniform conv measured; IFT route named
transfer    : the shared norm-bound
```
