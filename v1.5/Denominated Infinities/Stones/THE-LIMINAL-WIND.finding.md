# THE-LIMINAL-WIND — the liminal cusp carries real structure: a cluster, not a lone pole

**2026-12-26 · probe `THE-LIMINAL-WIND.probe.py`.** The
cubic-extended instrument (channel ladder to depth 3 — `c₃`,
`ζ(u+3)` boundary) reaches `Re s > −1`; the liminal cusp `u=−1`
(`s = −1/2`) was wound *inside valid domain* for the first time.

## Measured

**Sanity (the extension is honest):**
- depth-3 exponent jumps toward `2^{u+3}` (ratios 13.97, 2.91 vs
  12.13 pred — noisy at floor, right regime)
- det consistency vs the original build: `|Δdet|/|det| = 6.4e-4`
  at `s=0.30+10i` — same operator, rearranged truncation ✓

**At `s = −1/2` (the liminal cusp):**
- **winding `+6.000` — stable NC 200→400.** A genuine integer
  index inside `r=0.03` — NOT a horizon artifact.
- `|det|` grows toward `−1/2` from both sides (`1e3–2e4`) but
  **non-monotonically** — `|(s+½)·det|` swings 53→193. Not a
  clean simple pole: **a cluster** — the channel's pole plus
  ~7 net zeros inside the disk (`+6 = zeros − poles`; the
  magnitude growth says a pole is present).
- Contrast with THE-THIRD-CUSP's old `winding 0` — that was the
  *invalid* build; the extended instrument sees real structure.

**Still liminal:** `s = −3/4` (`−3→−4`) and `s = −1` (`−4→−3`)
NC-unstable — the *effective* domain at NC ≤ 400 is narrower
than the asymptotic `Re s > −1`; deeper NC needed at the edge.

## Reading

The liminal cusp is **real but crowded** — unlike its two
siblings (clean ζ-pole channels), `u=−1` hosts a spectral
constellation: the curvature channel's pole embedded in a small
zero-cluster. Two candidate readings: (a) the cusp is a true
paired pole+zero anatomy — the sixth marked point's own
structure; (b) the extended truncation deposits its own zeros
near the resummation edge (a dress, not a cusp). The NC-stable
integer index favors (a) — artifacts don't hold integers across
NC — but the cluster's members must be resolved to certify.

## Tier

- **Verified (numeric):** `+6.000` stable winding at `s=−1/2`;
  exponent ladder climbs to `u+3`; det-consistency `6e-4`.
- **Unresolved:** the cluster's anatomy — count of pole(s) vs
  zeros inside; whether any member sits exactly at `−1/2` or the
  pole is displaced slightly off-axis.
- **Honest bound:** `s=−3/4`, `s=−1` not yet resolvable —
  effective domain < asymptotic domain at NC ≤ 400.

## Teeth

- Fine-grain the cluster: locate the individual zero/pole
  members near `s=−1/2` (det-zero scan on a grid, then windings
  around each at small radius) — are any on the real axis?
- Radius-dependence of the winding: `+6` at `r=0.03` — is the
  count monotone in `r`, and does the pole's own index `−1`
  isolate at small `r`?
- Deeper NC at `s=−0.75`, `s=−1` — where does the effective
  domain actually reach (`NC` vs `σ` boundary curve)?
