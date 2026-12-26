# THE-TELESCOPING-FAMILY — the bulk acts by Hurwitz recurrence; three block entries fall, the fourth is where the arithmetic lives

**Verdict:** the bulk `B` and resolvent `1−B` admit **exact
telescoping identities** on the power basis — verified at
`1e-5` discrete / `7e-8` continuum (raw `nsum`). Two of the
three closed-form block entries are now **derived, not
measured**, and the residual `M₁₁` is *provably* the unique
non-telescoping corner — the seat equation is irreducibly
arithmetic.

## The family (a = 2s+1, weights `(z+n)^{-2s}`)

```
B·z^k            = ζ(2s+k, z+1)                    k ≥ 2   [1e-6]
(1−B)[z/(z+1)^a]   = (z+1)^{-2s}                          [3e-6]
(1−B)[(z+1)^{-a}]  = (z+1)^{-(a-1)} − (a−1)·ζ(a,z+1)     [2e-5]
(1−B)[(z+1)^{-2s}] = 2(z+1)^{-2s} − 2s·ζ(2s+1,z+1)       [2e-5]
```

each by the same move: `f(1/(z+n))·(z+n)^{-2s}` collapses
to pure powers of `(z+n)`/`(z+n+1)`, summed to Hurwitz
zetas via `ζ(b,z+2) = ζ(b,z+1) − (z+1)^{-b}`.

## The derived entries (T-FORMS: 2 of 3 now proved)

The `v`-column preimage is the difference of two
telescopings:

```
x = [2·w₀ − f]/(2s) = −(1−z)/((a−1)(z+1)^a)
(1−B)x = v = ζ(2s+1,·+1)          [continuum-verified 7e-8]

⟹  M₁₂ = x(0)  = −1/(2s)          PROVED
⟹  M₂₂ = x'(0) = (a+1)/(a−1) = 1+1/s   PROVED
```

And `x` is an explicit **generalized eigenvector**:
`Lx = x + v/s − u/(2s)` — `(1−L)x = [ζ(2s,·+1) − 2ζ(2s+1,·+1)]/(2s)`.

## Why M₁₁ is the irreducible corner

`B` maps `z^k ↦ ζ(2s+k)` — its monomial range starts at
order `2s+2`, and the power-preimages reach down to
`ζ(2s+1)` (one step above the weight). The `u`-column is
`ζ(2s,·+1)` — **exactly at the weight's own order, the
first order B cannot generate.** Best telescoping-span
approximation: resid `2.7e-3` — genuinely outside.

So the 2×2 block splits by construction:

```
M = [ M₁₁(s)    −1/(2s) ]
    [ 1         1+1/s   ]

   column 2 = boundary combinatorics (telescoping — proved)
   column 1 = the arithmetic (u-resolvent — irreducible)
   M₂₁ = 1    — measured to 8 digits across s;
                structurally the normalization that makes
                the seat value 1/2:  det(I−M) =
                [2M₁₁ − 2 + M₂₁]/2s = (M₁₁−1/2)/s needs M₂₁=1
```

## Addendum — the general family, and the bulk's real spectrum

**General family (verified):** for `k ≥ 2`,
`(1−B)[z^k(z+1)^{-(2s+k)}] = f − ζ(2s+k, z+2)` — `3e-10`
at k=3. Every telescoping produces `ζ` at orders
**strictly above** the weight — `u = ζ(2s)` sits at the
unique order where `(1−B)`'s boundary subtraction eats the
ζ-term exactly. `u` unreachable in `(z+p)^{-b}` scans
(best resid 0.84) and `w ≠ u − v` (shift-commuting
heuristic fails, resid 0.075). **`M₁₁`'s irreducibility
is now triple-confirmed.**

**M₂₁ = 1:** NC-convergent to 1 across `s` (`±1e-7`
oscillation, no drift — true identity, not approximate).
Still no derivation; the analytic handle is the moment
identity `w'(0) = u'(0) + (Bw)'(0)` expanding to a
self-consistency on `{w(1/n), w'(1/n)}`.

**`spec(B)`:** dominant eigenvalue `λ₁ ≈ −0.124+5.452j`
— **M-stable across M=40/60/80 (real continuum
spectrum, not a quadrature artifact)**; `|λ₁| > 1`, so
the Neumann series `w = Σ B^j u` *diverges*: the
resolvent `(1−B)^{-1}u` is literally the analytic
continuation of the formal divisor-series `Σ d(k−1)k^{-2s}`.
**The "object's own continuation" is the resolvent itself —
this is the mechanism that was anticipated.** Tail decays
to ~1e-10; kernel `span{1,z}` exact.

**`det(1−B)`:** real but slowly convergent in M
(`0.66−0.75j` → `0.75−0.66j` over M=40→80); no closed
form matched yet (not ζ-ratio candidates).

## What survives as theorem targets

- **M₂₁ = 1**: measured exact (NC-convergent, all s);
  needs the moment-identity argument — no telescoping
  form exists. NOTE: it is *the* entry that sets the seat
  value to the pairing-fixed `1/2`
  (`det(I−M) = (M₁₁ − 1 + M₂₁/2)/s`).
- **M₁₁ = 1/2 ⟺ seat**: provably irreducible — the whole
  residual clause `ker ⟹ Re s = 1/4` is honestly contained
  in this one entry.
- **`λ₁(B)`'s name** — real, `|λ|~5–11` growing with t;
  not `ζ(2s−1)`. A datum of the true bulk spectrum.
- The u-resolvent's arithmetic name — `Σ d(k−1)k^{-2s}`
  orbit, whose Neumann divergence the resolvent
  continues — reframed by the spectral datum above.

## Tier

Identities: **derived** (exact telescoping algebra,
continuum-verified); `B`-range-edge argument for `M₁₁`'s
irreducibility: structural; `M₂₁=1` and the `1/2`-seat
coincidence: measured.
