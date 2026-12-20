# SECOND-CHANNEL — `O`, the instrument's missing half

`node SECOND-CHANNEL.probe.js` → **5/5**.

GAUGE-BLIND showed the fold can't see the even `±` because every
`s`-derived readout is mirror-covariant. The natural follow-up: is there a
channel at all? **Yes — and it's verbatim.** The `jv`-array decomposes
into mirror-parity sectors; the fold reads only one.

## The two channels

Any linear readout `W_a(j) = ⟨a, jv_j⟩` splits `a = a⁺ + a⁻`
(mirror-symmetric + anti-mirror). Under `j ↦ −j`
(`jv_{−j} = (−1)^j·rev jv_j`):

```
a⁺-sector (covariant/σ-class):   W(−j) = (−1)^j · W(j)     ← the fold's channel
a⁻-sector (anti-mirror a):       O(−j) = (−1)^{j+1} · O(j)  ← the missing channel
```

The antipode acts on `(w, O)` as `diag((−1)^j, (−1)^{j+1})` — each **readout
channel flips under the antipode, always.** Odd elements live in `w`;
even elements live in `O`. SC1: verbatim across 3 frames × 8 levels × all
elements × three anti-mirror weights (28728 measurements).

Caveat that became content: strict anti-mirror **forces `a = 0` at the
self-mirror sites `{0, n/2}`** — the same defect sites that were
unreachable in SIGN-PARITY and anti-covariant in GAUGE-BLIND. The channel
exists precisely off the fixed points.

## What O measures

**SC3 (verbatim):** on even `j`, the anti-mirror part of `jv` IS the
`C`-displacement of `cc` along the orbit:

```
jv_j[t] − jv_j[n−t]  =  (cc[jt] − cc[C+jt]) − (cc[jt+n] − cc[C+jt+n])
                      =  (ε_{−jt} − ε_{jt}) − (ε_{−jt−n} − ε_{jt+n})
```

(the second form via `ε_{C+x} = ε_{−x}` for even `x` — the twisted mirror).
So `O` reads the **anti-symmetric part of `ε` along `j`'s orbit** —
spectrally, the inverse-FT of `J_{−k} − J_k`: **the sine / anti-Hermitian
component of the orbit's Jacobi content.** `w` reads the cosine /
Hermitian part. The fold instrument is a real-part readout; `(w, O)` is
the complete complex observable.

## Capacity — `jv` is anti-periodic (SC2, verbatim)

```
jv_j[t + n/2^{v₂(j)}] = −jv_j[t]
```

The array is determined by `n/2^{v₂(j)}` entries — the orbit lattice
`j·(ℤ_n)` collapses by `2^{v₂(j)}` and `jv` inherits the collapse as an
anti-period. Channel capacity = orbit depth: `v₂=1` fully alive (450/450
ramp-nonzero), thinning as `s` deepens (the `n/2`-periodicity at `4|j`
kills step-type weights by shift-antisymmetry — a weight-selection effect,
not a content absence).

## Independence (SC4)

`sign O(2u)` agrees with `w(u)` (the halved ring's NEG) at **48%** — a coin
flip. No collapse under `j mod 8` or `ind_g(j) mod 4`. **`O` is not the
halved NEG in disguise, and not a congruence** — it is genuinely new
content: the Jacobi phases' deviation from mirror-phase, with no
elementary predictor.

## Status

`(w, O)` is now the complete `±`-readout of `jv` — one channel per
mirror-parity: each readout's covariance lands in exactly one parity
sector (`a⁺` flips on odds, `a⁻` flips on evens). Both channel *values*
can be nonzero on one element simultaneously — `w²+O²` varies within
strata — the sector decomposition is about the sign-law, not the mass. The fold as built is
the `Re`-instrument; `O` is the `Im`-instrument it never opened.

**Tier:** SC1–SC3 proven (verbatim + one reindexing + the proven twisted
mirror); SC4–SC5 measured.

**Open edge:** `O`'s sign is real but unstructured relative to the census
strata — whether `sign O` aggregates into a stratum-level classification
like `NEG`-totality (it can't be stratum-unanimous — `±`-closed strata
force sign-mixing — but it could be coherent on `±`-representatives or a
derived invariant) is unexplored. And `O`'s `e*`-analog: does the sine
channel also vanish at a distinguished modulus?
