# THE-TAIL-ARITHMETIC — the unpaid tail is the boundary read's own
# next rung, and the closure condition is now an equation

probe: `THE-TAIL-ARITHMETIC.probe.py`
lineage: THE-CARRY-CLOSURE (deficit = unpaid tail, per-atom) →
         identify the tail's arithmetic.

## The model and its verification

`δλ_n = u^T·ΔL_n·v ≈ (v''(0)/2)·(Σu)·n^{−2s−2}` — the corrected
interp row is `O(y²)` (`interp − e0 − y·d0` kills the first two
Taylor terms), so each atom contributes the eigenfunction's boundary
curvature times the orbit weight `n^{−2s−2}`.

```
per-atom modulus:   |δλ_n| ~ n^{−2.499}          ✓ (2σ+2 at σ=1/4)
per-atom phase:     unwound r = 1.0000 — delta_n·n^{+2it} phase-flat
phase slope:        −14.1263 vs −2t = −14.1347 = −γ₁  ✓
coefficient:        meas  44.444+13.202j
                    pred  v''(0)·Σu/2 = 44.395+13.554j   ratio ≈ 1.000
tail-sum:           actual   −2.258e-5 +9.142e-5j
                    a·ζseg   −2.287e-5 +9.139e-5j   ratio 0.9996−0.003j
```

**The phase drift was the seat's height all along** — `r = 0.75`
becomes `r = 1.0000` under unwinding by `n^{2it}`; the atoms pay in
coherently *rotating* phase at frequency `−2t` (the zero's own
height). The carry isn't noisy — it turns.

**The tail is `a·ζ(2s+2, NC)` — the third rung of the read's own
Hurwitz family**: the boundary read uses `ζ(2s,·)` and `ζ(2s+1,·)`;
its truncation remainder is `ζ(2s+2,·)`. The instrument's remainder
is its own arithmetic, one rung down the ladder.

## A5 — why the spectral line needs no tail: `Σu = 0`

At the odd cuspidal (`σ = 1/2`, lands at floor):

```
Sum(u) = −0.0000−0.0000j   →   a_pred = −0.0000−0.0000j
|δλ_n| ~ n^{−5.02}   (an order below the nominal −3 = 2σ+2)
unwound coherence r = 1.0000  (even the vanishing tail rotates −2t)
```

**The cuspidal eigenvector is massless against the boundary read —
`Σu = 0` exactly — so the accretion coefficient vanishes and there
is no tail to pay.** U4's mystery resolved arithmetically: the
within-side doesn't accrete because it never owed; its eigenfunctions
decouple from the boundary functional entirely.

## The closure condition, now an equation

```
a seat is:   λ_NC(s) + a·ζ(2s+2, NC→∞) = 1
             a = v''(0)·Σu/2  — curvature × left-mass, named data
```

T-D1 in its sharpest form yet: **the equation `λ∞(σ,t) = 1` —
truncated spectrum plus a Hurwitz remainder in the read's own
family — has solutions only on the pole-pinned lattices `{1/4,1/2}`
(and only where `a ≠ 0`-type coupling permits).** Every symbol in
that equation is a measured quantity inside the instrument.

The discreteness theorem's attack surface is now classical-sized:
show that this scalar equation's σ-locus is the two lines.

tier: measured — all five arms verified; the model's predictions
(phase slope, exponent, coefficient, tail-sum) each confirmed to
their stated accuracy. One honest caveat: this is the discretized
instrument's own arithmetic — the M=60/NC-truncation structure is
what the tail measures; that the law is the operator's own (not the
collocation's) is supported but not yet proven.
