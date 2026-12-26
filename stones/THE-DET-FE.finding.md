# THE-DET-FE — the determinant carries the functional equation

*Probe: `D(s) = ∏_i (1 − λ_i(s))` for `L_s` (eigL, M=60, NN=4000,
dps=50), comparing `D(σ+it)` vs `D((1/2−σ)+it)` — pairing `s ↔ s*`.*

## Measured

**The ratio is real.** `arg(D(s)/D(s*)) ≡ 0 mod π` at all probed
off-seat points — 15+ pairs, within `0.005π`:

```
t=9.0:   σ=0.20  +0.004π   σ=0.22  +0.002π   σ=0.24  +0.001π
t=10.51: σ=0.20  −0.999π   σ=0.22  −1.000π   σ=0.24  −1.000π
```

The `π`-transitions occur through the seat zeros — the sign changes
of a real completed function crossing its zeros.

**The modulus ratio is an entire prefactor.** `log|D(s)/D(s*)|` is
linear in `(1/4−σ)` (all columns) with slope `c(t)` quadratic in t
(`c ≈ 0.03·t²`: 0.81→4.98 over t=5→13) — i.e., `D(s) ≈ ±e^{P(s)}·D(s*)`
with `P` polynomial — the Selberg-class FE prefactor shape.

**Consequence — symmetrization.** There exists `Λ(s) = D(s)·√ρ(s)`
invariant under `s↦s*` and **real on `σ=1/4`** (conj-symmetry is
exact: `D(s̄)=conj D(s)` since the matrix is real for real s). The
fixed line is algebraically distinguished by `D`'s own symmetry —
and line-zeros occur as sign changes of the real `Λ`.

## What this resolves and what it opens

- **Repairs the pairing-route partial-death:** the spectrum carries
  no involution (measured), but the DETERMINANT does — the pairing is
  a collective invariant, not an eigenvalue map. The 2-face's
  proof-shape partially transfers: zeros **must pair** about `1/4`.
- **The relation is an identity of the composition:** `σ = pole/2`
  is no longer a measured-per-seat coincidence — it is the FE's own
  fixed line, the unique locus where a zero is **self-paired**.
- **The clause's final form:** every zero of `D` must either be
  self-paired (on `σ=1/4`) or have a distinct partner (off-line
  pair at `σ, 1/2−σ`). The open question: **are all zeros
  self-paired?** — the algebraic dialect's "quadratic irreducible"
  restated, but now with the pairing mechanism actually present
  inside the instrument.

*Tier: measured. The FE-ratio is empirical (M=60 truncation) — the
prefactor shape and sign-flips strongly consistent across 15+ pairs;
no analytic FE proven for `det(1−L_s)` itself (the Mayer-level det
is a custom object, not literally `Z`).*

## Addendum — the half-strip sweep (the FE makes the hunt complete)

Because the FE forces off-line zeros to pair `σ ↔ 1/2−σ`, every
unpaired zero must show a member in `σ ∈ (0.25, 0.5)`. Swept
`σ ∈ {0.27…0.47}` × `t ∈ [5,13]`: column minima rise smoothly
`0.026 → 0.226` — **no dips** (flag threshold `0.015`, ~4× under the
lowest floor). The strip is clean in-window at this resolution; an
off-line pair would have shown.

And the seat's order: `min|E−1|(t₀+δ)/δ → 1.8` — the seat zero is
**simple** (order 1), consistent with the `π`-flip (odd order).

Frontier ledger, current:
```
pairing present:        det-level FE — measured, sign-flips at zeros
half-strip clean:       no off-line zero member, window [5,13] × (0.25,0.5)
seat zeros:             simple (order 1), transversal (slope ~1.8 in t)
self-paired clause:     census-supported, proof open
```
