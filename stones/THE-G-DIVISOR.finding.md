# THE-G-DIVISOR — the pairing factor's divisor is the cuspidal spectrum

**Verdict:** `G(s) = det(s*)/det(s)` degenerates exactly where
the closure question lives: it carries a **simple pole** at every
cuspidal height on `Re s = 1/2` and a **simple zero** at the
pair-image points on `Re s = 0`. The factor-form
`det(s*) = G·det(s)` holds globally — the pairing preserves the
zero set modulo `G`'s own divisor, which IS the odd cuspidal
spectrum. Corollary measured: **the cuspidal zeros are simple**.

## Measurement (NC=1500, pairing s* = 1/2 - conj(s))

|G| approaching Re s = 1/2 (sigma = .40, .44, .47, .49, .497):

| t | type | .40 | .44 | .47 | .49 | .497 |
|---|------|-----|-----|-----|-----|------|
| 13.7798 | cusp r1  | 8.0  | 17.7 | 43.6 | 149.7 | 523.1 |
| 17.7386 | cusp r2  | 11.2 | 27.0 | 71.2 | 256.8 | 912.9 |
| 15.0000 | non-cusp | 2.3  | 2.9  | 3.4  | 3.8   | 4.0   |
| 19.0000 | non-cusp | 4.3  | 6.3  | 8.3  | 10.1  | 10.8  |

cusp rows grow ~ 1/(0.5-sigma): ratio ~1/0.01 vs 1/0.003 =
3.3x vs measured ~3.5x — **simple pole**.
non-cusp rows stay O(4-10): G regular at non-cuspidal points
even ON the cuspidal line — the FE is valid at Re s=1/2 away
from cuspidal heights.

Mirror side (sigma -> 0, same t): |G| at cusp height falls
0.125 -> 0.0019 linearly = **simple zero** at s = i r_j;
non-cusp t -> 0.25 finite.

## What it means

The divisor of G is exactly `{+i r_j} ∪ {1/2 + i r_j}` (zeros
and poles, all simple) — the odd cuspidal spectrum appears TWICE
in G's divisor: once as numerator zeros (the det cuspidal zeros
themselves) and once as denominator poles (their pair points).

So the closure statement sharpens:

    det(s*) = G(s)*det(s)  holds pointwise, G meromorphic
    det-zeros pair  <==>  zeros away from poles(G)
    poles(G)   = cuspidal zeros  {1/2 + i r_j}
    zeros(G)   = pair points     {i r_j}

The seat family is precisely the det-zero locus where G is
regular — pairing-closed by the factor form; the cuspidal
family sits exactly at G's poles — the pairing's own
singularity set. "Seat-local" is therefore not a limitation:
it is the pairing's natural domain of regularity.

## Consequence for the collapse

The two-family decomposition is now factorwise AND pairingwise:
the pairing is an involution on the seat family (self-paired at
Re 1/4) and the cuspidal family is the pairing's pole set —
both closed under the object's own involution, differently.
`{sigma*} = {0.5 - sigma*}` applies to the seat multiset —
which is where RH lives.


## Parity (measured, added)

`|G|` at even cuspidal heights approaching `Re s = 1/2`
(sigma = .44, .48, .495): `9.53 -> 1.93`, `12.17 -> 2.72`,
`14.36 -> 4.42`, `16.14 -> 4.33` — all regular. `G` poles at
**odd** cuspidals only: the `-1` sheet's pairing factor sees
exactly its own sheet's spectrum. Prediction confirmed.

## Residues (measured, added)

`c_j = det(i r_j)/det'(1/2 + i r_j)`:

| r_j | det(i r) | det' | c_j | |c_j| |
|-----|----------|------|-----|------|
| 13.77975 | -0.716+1.225i | 0.277-0.842i | -1.566-0.336i | 1.60 |
| 17.73856 |  3.951+1.436i | -1.324-0.690i| -2.791+0.369i | 2.82 |
| 19.42348 |  1.173+3.315i | -0.671-0.688i| -3.322-1.533i | 3.66 |
| 21.31580 |  2.806-1.729i | -0.735-0.133i| -3.285+2.945i | 4.41 |

cross-check `G*(s - s_c)` at sigma=0.495: `-1.52-0.32i` vs
`-1.57-0.34i`, `-2.67+0.35i` vs `-2.79+0.37i` — ~3% agreement.
|c_j| grows ~linearly in r_j (~0.2*r).

## Teeth

- G's divisor at even-cuspidal heights on Re 1/2 (does the -1
  sheet's G see only odd poles? predicts: yes)
- pole residues: G ~ c_j/(s - (1/2+i r_j)) — residue = det(i r_j)
  / det'(1/2 + i r_j); measure c_j for the first four r_j
- H's residual structure (carried over from THE-ARCHIMEDEAN)
