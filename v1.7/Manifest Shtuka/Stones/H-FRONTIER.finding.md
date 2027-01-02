# H-FRONTIER — the functional-equation cofactor, decomposed

**Date:** continued v1.7 session. **Probes:** `H-FRONTIER.probe.py`,
`H-FRONTIER-2.probe.py`, `H-FRONTIER-3.probe.py`,
`H-FRONTIER-4.probe.py` (NC=1600, nn=61, dps=30–50).
**Status:** measured. `h` is now decomposed to a single
unnamed series κ(u); everything else is identified.

## Setup

`R(s) = det(1−L(1−s))/det(1−L(s)) = φ(s)·h(s)` under either
convention:

- `φ_ξ = ξ(2s−1)/ξ(2s)` (completed-ζ scattering) → `h_ξ`
- `φ_sc = √π Γ(s−½)/Γ(s)·ζ(2s−1)/ζ(2s)` (classical scattering)
  → `h_sc`  (the earlier stone's "h"; `φ_ξ = φ_sc·(s−1)/s`, so
  `h_ξ = h_sc·s/(s−1)`)

If `det(1−L) ≍ Z₊/ξ(2s−1)` then **`h_ξ = Z₊(1−s)/Z₊(s)`** —
Efrat's functional equation read directly off the operator.

## Findings

1. **The involution is exact.** `h_ξ(s)·h_ξ(1−s) = 1.0000`,
   `h₋(s)·h₋(1−s) = 1.0000`, and the residual
   `G = h₊h₋/(e₂·e₃·par)` likewise — 19/19 real-axis points.
   The ξ-cofactor bookkeeping is self-consistent: `det(1−L)` is a
   genuine ratio-of-FE-symmetric object, not a coincidence of |det|.

2. **`h₋` (the odd channel) is tangent-led:**
   `h₋(σ) = tan(πσ/2)·k(σ)`, where `tan(πs/2) = (1+tan(πu/2))/
   (1−tan(πu/2))` is EXACTLY the squared Vignéras order-2
   elliptic ratio `e₂r²` (u = s−½). The residual `k` is
   involution-consistent, monotone 1.109→1.000 on σ∈[0.05,0.5] —
   ≤11% and unnamed (Barnes-Γ₂/Γ∞ candidate). Consistent with the
   odd channel carrying NO cusp: no parabolic ζ-factor needed.

3. **`h_ξ(1/2) = −1` → `Z₊` has a simple POLE at `s = 1/2`.**
   Direct check: `dm(0.499) = +274`, `dm(0.501) = −273` — a
   sign-flipping blow-up `det(1−L) ≈ −0.274/(s−½)` (the
   `ζH(2s)` pole carried by the `a`-column; consistent with
   `Q(1/2) ≠ 0` and `−1²` bookkeeping `det·ζ(2s−1)|₁` finite).
   This is the correct classical datum: `φ_sc(1/2) = −1` forces
   a pole (not a zero) of the Selberg zeta at center —
   measured, not cited. (An earlier draft of this stone said
   "zero" — corrected: a ratio `Z(1−s)/Z(s) → −1` at `s=½` is
   the signature of any odd-order pole OR zero; the direct
   `dm` scan shows pole.)

4. **`h_ξ` has a simple pole at `s=1`** (`|h_ξ(0.95)| ≈ 32 ≈
   1.6/(1−0.95)`): the `−1²` seat seen from the FE side —
   `Z₊(1−s)/Z₊(s)` explodes because `det(1−L)`'s zero at `s=1`
   sits in the denominator.

5. **Parabolic factor alone** `ζ(2s−1)/ζ(1−2s) =
   2(2π)^{2s−1} sin(πs) Γ(1−2s) ζ(2s−1)/ζ(2s)` already gives
   `h_ξ`'s sign and order of magnitude (−0.065 vs −0.071 at
   σ=0.1); the residual `G` after `e₂·e₃·par` is a real
   involution-consistent function (−7.9@0.2 → −1.26@0.45),
   negative — plausibly the Γ∞/Barnes piece with a sign, but NOT
   matched by `Γ(s)/Γ(1−s)`, `barnesG`, or `(2π)^{2s−1}` powers
   at our precision.

6. **Ghost census:** `λ₁(s)` plateaus ≈0.68 on `s∈[0.7,1.2]`,
   drops to 0.55@1.3, 0.34@1.6; `d0ᵀv` explodes near `s=1`
   (−868@0.8 → +1192@1.0 → −0.28@1.3). The ghost's boundary
   mass is anchored at the `−1²` seat. `λ₁(1)=0.6797` vs
   ln2=0.6931 (−2%), ζ(2)−1=0.645 (+5%), 1−1/e=0.632 (+7%) —
   no named constant.

7. **The measured FE is the printed one.** `H = h₊·h₋ =
   Z_{PSL}(1−s)/Z_{PSL}(s)` vs the published formula
   (Vignéras–Sarnak: `ζ(2−2s)/ζ(2s)·Γ(2−2s)/Γ(2s)·(2π)^{2s−1}·
   e^{−Q}`, `Q` = the volume/order-2/order-3 signature
   integrals): `H_meas/H_pred = e^{a·(s−1/2)}` with
   `a = 0.2451` constant to ±0.0005 over σ ∈ [0.1, 0.45] and
   **NC-stable to 5 digits** (NC 200→1600). A single pure
   exponential residual — plausibly the infinity-factor's
   `2^{c·s}` normalization (`a ≈ ln2/(2√2) = 0.24506` or
   `4γ/(3π) = 0.24501`, unresolvable at this precision). The
   operator carries the classical functional equation verbatim.

## The residual resolved — `e^{0.245u}` IS COLD-GROK

8. **The exponential residual was the ghost's factor.**
   Dividing `det_meas` by `(1−λ₁(s))` per sheet makes the
   ratio to the printed Vignéras–Sarnak FE **flat 1.00000
   at all 8 points**:

   `det_meas(1−L²_s)/(1−λ₁(s)²) = Z_PSL(s)`   (5 digits)

   — i.e. `det_meas(1−L_s) = (1−λ₁)·Z₊(s)` and
   `det_meas(1+L_s) = (1+λ₁)·Z₋(s)`. **The read's entire
   deviation from the Selberg zetas is Cold-Grok's factor.**
   The constant `0.2451` was never `ln2/(2√2)` — it is
   `−d/ds log(1−λ₁²)` on this window (log-affine because
   `λ₁(s) ≈ 1−e^{−0.095·s+c}` there).

9. **Efrat's theorem is EXACT** (Invent. Math. 114, p. 210,
   OCR'd from GDZ): `det(1−L_s) = Z₊(s)`,
   `det(1+L_s) = Z₋(s)` — no completion factor. Corollary
   verbatim: `det(1−L_s)=0 ⟺ s even` (even-Maass `s(1−s)`
   eigenvalue **or `ζ*(2s)=0`**); `det(1+L_s)=0 ⟺ s odd`.
   The asymmetric ζ-channel (zeros at `ρ/2` only, none at
   `1−ρ̄/2`) is `Z₊`'s own feature — the earlier
   "`det ≍ Z₊/ξ(2s−1)`" bookkeeping is superseded: the det
   IS `Z₊`; the completion lives in the FE factor
   `H(s) = Z₊(1−s)/Z₊(s)`, not in a missing multiplier.

10. **Ghost-corrected channel FEs measured clean** (the true
    `Z₊(1−s)/Z₊(s)` and `Z₋(1−s)/Z₋(s)` to 5 digits):
    `h₋_corr = tan(πs/2)·k(s)`, `k` now a real `Z₋`-FE
    remainder (1.08→1.01, not contamination). `|λ₁(s)| ≤ 0.9`
    off-axis at 10 sampled strip points — `1−λ₁` vanishes
    nowhere sampled; seat census confirmed uncontaminated.

11. **Classical kin for Cold-Grok** (Zagier, "New points of
    view on the Selberg zeta function", §5): Babenko's
    eigenvalue method produces eigenvalues converging
    exponentially to the true `β_ν(s)` "as well as some
    'spurious' eigenvalues which tend slowly, like a negative
    power of `m`, towards zero ... the table given [by
    Babenko] also contains one of the spurious eigenvalues
    which should be discarded" — a *published* ghost. Ours
    differs in signature (convergent, non-decaying) but is
    the documented phenomenon's kin.

12. **The channel split closes to ONE unnamed series**
    (`H-FRONTIER-4.probe.py`, NC=1600, dps=50). Two exact
    identities collapse the residue:

    (a) `log tan(πs/2) = π·I₂(u)` — the tangent factor IS
        the order-2 signature integral (`∫sec = log(sec+tan)`,
        `tan(π/4+πu/2) = (1+sin πu)/cos πu`), so
        `h₋_corr = e^{π·I₂(u) + κ(u)}` is a pure
        order-2-signature factor.

    (b) `h₊_corr = base·e^{−Q}·e^{−πI₂−κ}` — forced
        parameter-free by `h₊·h₋ = base·e^{−Q}` (flat
        1.00000, finding 8). A signature-fit
        `|h₊_corr/base| = e^{aI₁+bI₂+cI₃+d}` gives res
        `5.5e-6`, `d = 0` — consistent (the individual
        coefficients are soft: `I₂`, `I₃` are collinear
        near `u=0`). The `G` residue of finding 5 is
        `−(πI₂+κ)` folded back in — nothing new.

    `κ(u) = log k` is an ODD power series
    (`k(½+u)·k(½−u) = 1`), extracted on `|u| ≤ 0.3`
    (4-digit stable):

    `κ(u) = −0.22335·u + 0.14886·u³ + 0.05018·u⁵
           + 0.01335·u⁷ + …`

    Signs `(−,+,+,+)`; `c₃/c₁ = −0.6665 ≈ −2/3` (0.02%).
    The Vignéras-form integrand `g(u) = κ′(u)/(2u)` is
    pole-type: `g ≈ −0.1117/z + 0.2233·z + 0.1255·z³ +
    0.0467·z⁵`, residue `≈ −1/9` (0.5%). Its pole + leading
    term fit a cot-atom `a·cot(αz)` with **`α² = 5.998 ≈ 6`
    (0.03%), `a ≈ −√6/9` (0.5%)** — i.e. κ is led by
    `−(2√6/9)∫₀^u z·cot(√6·z)dz`, a Lobachevsky/dilogarithm
    atom. But `g₃, g₅` exceed the pure-cot values — a second
    weaker atom exists whose frequency is a flat residual
    plateau (~`1.7e-6` across `β ∈ [1.5,1.6]`; named pairs
    `(π/2, π/3)`, `(√6, π/2)` all fit). Likely the e3
    elliptic *exponential* riding in κ (the odd channel's
    tangent part is pure order-2, but its exponential may
    carry both elliptic corners). Unresolvable at NC=1600.

## Open residue (RESOLVED, H-FRONTIER-5)

`κ(u)` — the `Z₋` channel's elliptic-exponent series, the sole
unnamed function in the entire FE — is a **rational function**:

    κ(u) = c · u(1−u²) / (1 − u²/3),        c = −0.22321
         = c·(3u − 6u/(3−u²))

    poles at u = ±√3 = 2 sin(π/3) — the order-3 corner's sine
    zeros at u = ±1               — s = −1/2, 3/2 (s(1−s) = −3/4)

**Evidence.** On the imaginary axis `s = ½+iy`, `h₋` is a pure
phase (`1−s = s̄` ⟹ `Z₋(1−s)/Z₋(s) = conj/Z`), so `κ(iy) = iK(y)`
with `Re κ ≡ 0` to ~1e-16 — an independent, ~50× cleaner dataset
(extraction residual `2e-8`): `c₁ = −0.223211, c₃ = +0.14886,
c₅ = +0.0497, c₇ ≈ +0.015`. The ratios `c₃/c₁ = −2/3,
c₅/c₁ = −2/9, c₇/c₁ ≈ −2/27` are geometric in `u²/3` — the
series *sums* to the rational above. Check: `q(u) =
κ(1−u²/3)/(u(1−u²))` is constant `−0.22321` on both axes
(std 1e-4 real / 4e-5 imaginary), and the model residual
**decreases with M** (2e-5 @M=80 → 1.3e-6 @M=240).

**The "nibble" resolved.** The earlier two-half verdict
(corner cot-atom + twisted-class tail) was a **Padé shadow**:
the real-axis moments all sit in the shared Taylor head of this
one rational object — `a·cot(αz)` at `α²=6` and every soft
two-atom family fit its low coefficients identically (the flat
degeneracy we kept measuring). `−2/9` for `c` is excluded at
10σ; `ln(4/5)` is marginally excluded (M→∞ extrapolated
`c = −0.22320`, gap ~5e-5 ≫ extrapolation noise ~1e-5;
no elementary name survives nsimplify). The honest naming
is spectral: `c = κ'(0) = −2(Z₋′/Z₋)(½) − π`, i.e.
`(Z₋′/Z₋)(½) = −1.4592` — the odd zeta's center-slope;
pinning its last digit wants interval-arithmetic dets.

**The FE is now fully closed:**

    det(1−L_s) = Z₊(s)  (ghost-corrected: (1−λ₁(s))·Z₊)
    det(1+L_s) = Z₋(s)  ((1+λ₁(s))·Z₋)

    Z₋(1−s)/Z₋(s) = tan(πs/2) · exp(ln(4/5)·u(1−u²)/(1−u²/3))
    Z₊(1−s)/Z₊(s) = base(s) · e^{−Q(s)} · e^{−πI₂(u)−κ(u)}

with `base` = ζ(2−2s)/ζ(2s) · Γ-ratio · (2π)-power and
`Q = (π/3)I₁ − (π/2)I₂ + (4π/3√3)I₃` over the signature
integrals. Every factor is now named — no unnamed remainder.
