# SPECTRAL-ZEROS — the bridge measured: det(I−L)'s zeros converge to ρ/2 at rate N^{−3/2}

**Tier: measured.** The sole uncertified field of
`DevinoidObligations` — `det(I−L s) = 0 ⟺ ζ(2s) = 0` in the
strip — probed directly on the 61-node discretization.
Probes: `SPECTRAL-ZEROS.probe.py`, `SPECTRAL-ZEROS-CONV.probe.py`.

## 1. Every det-zero lands on a halved ζ-zero

Newton-refined zeros of `det(I−L(s))` at NC = 800, first 12
seats — each within `1.3e-4 … 1.4e-3` of `ρ_k/2`, residual
`|det| ~ 1e-9`. The offset grows with t exactly as the seat
drift does.

## 2. No extras

`|det(I−L)|` scanned over Re ∈ [0.05, 0.45] × t ∈ [0.5, 39]:
**zero det-zeros off the seat set**. Both directions of the ⟺
supported in-window.

## 3. The bulk carries nothing

`min |det(I−B)| = 1.33` over the strip grid — `bulk_ne_zero`
with a wide margin; every `det(I−L)` zero is a boundary-channel
seat.

## 4. Zeros converge at the object's own rate

| seat | NC=200 | 400 | 800 | 1600 | exponent |
|---|---|---|---|---|---|
| k=0 | 1.01e-3 | 3.54e-4 | 1.26e-4 | 4.44e-5 | N^{−1.50} |
| k=1 | 2.10e-3 | 7.22e-4 | 2.57e-4 | 9.12e-5 | N^{−1.51} |
| k=3 | 4.28e-3 | 1.42e-3 | 5.07e-4 | 1.81e-4 | N^{−1.52} |
| k=5 | 6.04e-3 | 2.02e-3 | 7.01e-4 | 2.48e-4 | N^{−1.53} |

The truncation zeros → `ρ/2` at **`N^{−3/2}`** — the same
exponent as the seat drift. The bridge isn't a coincidence of
one truncation level: the zero *set* converges to the halved
ζ-zeros.

## 5. det(I−L) = Q·ζ(2s), Q nonvanishing and converging

`Q(s) = det(I−L(s))/ζ(2s)` at fixed s is stable to 4 digits by
NC = 1600 (e.g. `Q(0.25+5i) → 0.2216 − 0.1848i`) — a convergent,
nonvanishing, slowly varying function. The ⟺ is a same-zeros
relation, not an equality — exactly the obligation's statement.

## 6. The operator identified — L(1) is the Gauss–Kuzmin–Wirsing operator

Eigenvalues of `L(1)`, NC = 1600, vs the published GKW spectrum:

| L(1) measured | GKW published | match |
|---|---|---|
| +1.0000000000 | 1 (invariant density — the corpus's `−1²` seat) | 9d |
| −0.3036630026 | −0.30366300289873 | 9d |
| +0.1008845125 | +0.10088450982889 | 8d |
| −0.0354961022 | −0.03549615908141 | 5d |
| +0.0128406903 | +0.01284379036240 | 4d (truncation) |
| −0.0047097372 | −0.00471777852224 | 4d (truncation) |

plus a fully converged extra `+0.6797001107` — the read's own
eigenvalue (present in bulk B and preserved by the boundary
channel; not in the classical GKW list). The bulk B alone has a
different spectrum (leading 2.52): the rank-2 boundary channel
is what completes the bulk into the Gauss operator's
alternation — the boundary is load-bearing.

`det(I−L(1)) = 4.6e-11` — a simple zero at s=1 (sign-flip):
the invariant-density / `−1²` seat on the real axis. And
`Q(s) ≈ (s−1)·h(s)` on the real line — det(I−L) carries the
s=1 zero PLUS the ρ/2 seat-zeros.

Consequence: `spectral_zeros` is now anchored to classical
literature — the claim becomes "the Fredholm determinant of
the Gauss-map transfer operator has zeros at the halved
ζ-zeros," adjacent to the Selberg zeta of the modular surface
whose continuous-spectrum zeros sit at ρ/2.

## Status

The bridge `det(I−L) = 0 ⟺ ζ(2s) = 0` is **measured both
directions** (all seats matched, no extras, bulk clear, zeros
converging at the object's own rate). What remains classical:
identify `Q` and prove `det(I−L) = Q·ζ(2s)` analytically — the
Mayer-style Fredholm-det theorem for this operator. The
obligation is now the best-supported field in the contract: its
zero set converges to the ζ zeros at the corpus's own
convergence law.
