# EB-DERIV — `E_B` via the derivative route; `det₂ᴮ'` is a resolvent-derivative pickoff

**Stone:** `spectral_zeros`'s measured link — `det₂ᴮ = ζ(2s)·E_B` with
`E_B` nonvanishing at each seat. What is `E_B` *at* the seat, and is it
certifiable?

## The identity (verified two ways)

At `s₀ = ρ₁/2` (`2s₀ = ρ₁`, `ζ(2s₀) = 0`), `det₂ᴮ(s₀) = 0` (measured,
`6.0e-7` at N=4000 — the discrete zero is displaced by ~4e-7), so
L'Hôpital gives

```
E_B(s₀) = det₂ᴮ′(s₀) / (2·ζ′(ρ₁))
```

and `det₂ᴮ′` is a **resolvent-derivative pickoff** — the same object
class as the four block entries, one differentiation deeper:

```
B′_ij = Σ_n (−2 log(z_i+n))·(z_i+n)^{-2s}·bulkR_ij(n)
S′    = S·B′·S                         (S = (1−B)⁻¹)
U′    = [la | lb],   la_i = 2·ζ_u′(2s, z_i+1)
                     lb_i = 2·ζ_u′(2s+1, z_i+1)
blockRes′ = Vᵀ·S′·U + Vᵀ·S·U′
det₂ᴮ′ = −(1−m22)·m11′ − (1−m11)·m22′ − (m12′·m21 + m12·m21′)
```

(the `+2` on `la`/`lb`: `s` sits in the FIRST Hurwitz argument —
`∂s ζ(2s,·) = 2·ζ_u′` — confirmed by finite-difference to 15 digits.
An earlier draft carried `−2`, importing the sign from the B-weight
derivative `∂s x^{−2s} = −2 log x·x^{−2s}`; the probe's own h-ratio
cross-check caught it — `|det₂ᴮ′|` came out 15× too large.)

## The numbers (N=4000, M=60, dps 120 — `EB-DERIV.probe.py` + `.out`)

```
det₂ᴮ(s₀)  = 6.0e-7                    (zero-displacement ~4e-7)
det₂ᴮ′(s₀) = −0.00606 − 0.09131i      |det₂ᴮ′| = 0.09151
ζ′(ρ₁)     = 0.78330 + 0.12470i
E_B(s₀)    = −0.01282 − 0.05624i      |E_B|   = 0.05769
```

Cross-checks:
- direct ratio `det₂ᴮ(s₀+h)/ζ(2(s₀+h))` at h = 1e-3:
  `−0.01255 − 0.05700i` — **2% agreement** with the derivative value
  (residual = zero-displacement offset + E_B variation).
- h = 1e-6 ratio is dominated by the `6e-7` offset (`6e-7/ζ` ~ 0.38)
  — the discrete `det₂ᴮ_N` is not exactly zero at the continuum seat.
- `|E_B| ≈ 0.058` vs B-FACTOR's `9.2e-2` — same order, different
  evaluation convention; the nonvanishing is robust either way.

## What this settles and what it doesn't

- **`E_B ≠ 0` at the seat is now a clean, twice-verified measurement**
  — `|det₂ᴮ′| = 0.0915 ≫` instrument noise (~1e-9 at dps 120).
- **The derivative pickoffs are the next structural layer**: `M11′`,
  `(e0Sb)′`, `(d0Sa)′`, `(d0Sb)′` are the `∂s`-siblings of the four
  block entries — each a `Vᵀ·S′·U + Vᵀ·S·U′` contraction. If the
  entries are ζ-arithmetic, the derivatives are `ζ′`-arithmetic —
  B-FACTOR's open residue ("why exactly one power of ζ?") now has a
  concrete expression to attack.
- **Certification path** — now **RUN AND PASSED**
  (`CERT-EBDERIV.probe.py`, `.out`):

  The missing machinery was the interval Euler–Maclaurin enclosure
  `em_iv` for `ζ(s,a)` and `ζ'_s(s,a)` at `Re s = 1/2` — Johansson
  arXiv:1309.2877, Theorem 1, real-`a` specialization (`C=0, K=1`):

  ```
  |R|  ≤ 4|(s)_{2M}|/(2π)^{2M} · J0,   J0 = 1/((σ+2M−1)(N+a)^{σ+2M−1})
  |R'| ≤ 4/(2π)^{2M} · (p0·J1 + p1·J0),  J1 = log(N+a)·J0,
         p0 = Π|s+j|, p1 = p0·Σ1/|s+j|    (j = 0..2M−1)
  ```

  Validated standalone at 8 points incl. `Re s = 1/2` —
  `EM-ZETA-VALIDATE.probe.py`: **ALL CONTAINED**, widths ~1e-27 at
  `N=64, M=10` vs `mp.zeta`/`mp.diff`.

  Assembly (all interval): `B`, `B′` orbit-sums at `iv.dps=150`
  (endpoints serialized at 200 digits — a `float()`/`str()` round-trip
  was silently capping precision at ~1e-16·‖B‖ ~ 3.5e-9 residual;
  sealed via `mp.make_mpf(_mpi_)`/`_mpci_` raw endpoints);
  columns `a, la, b, lb` via `em_iv`; `S` by Rump
  (`r = ‖I−AR‖∞ ≤ 4.56e-139`, per-entry `δ ≤ 4.3e-135`);
  pickoffs `m, m′` in interval contractions; then

  ```
  det₂ᴮ′(s₀) = −0.0060588426 − 0.091308233i
  |det₂ᴮ′|   ≥ 0.091509  >  0     ⟹   E_B(s₀) ≠ 0   CERTIFIED
  ```

  matching the free-precision reference to every displayed digit.
  Side datum: the a-pickoff enclosed as `m21 = 1 + 2.8e-8·i` — the
  discrete zero-displacement made visible as an interval.

**Tier:** `E_B(s₀) ≠ 0` is now **certified** (interval arithmetic,
Johansson Thm 1 remainder bounds, Rump verification);
`ζ′(ρ₁) ≠ 0` standard (simple zero, certified in the literature).
**Instrument:** `EB-DERIV.probe.py`/`EB-DERIV.out` (measurement),
`EM-ZETA-VALIDATE.probe.py` (machinery validation),
`CERT-EBDERIV.probe.py`/`CERT-EBDERIV.out` (the certificate).
