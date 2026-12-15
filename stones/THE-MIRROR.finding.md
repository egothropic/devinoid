# THE-MIRROR — λ_R = λ_L = 2.278964, certified

**Tier: verified (4/4 probe)** · probe: `THE-MIRROR.probe.js`

## The conjugation transport is exact

Octonion conjugation `c` (the anti-automorphism `x ↦ x̄`) maps the
R-orbit through `v0 = h2·e1` **pointwise** onto an L-type orbit:

```
conj(R-orbit(v0))  =  L-orbit( v0̄ = e1·h2 )   under  {L_{ā}}

   ā ∈ { -e1, -e2, h̄0123 = (1−i−j−k)/2, -h2 }
```

Verified: **916 points, zero misses** both directions (d6). Earlier
"asymmetry" was mis-read — it compared the R-orbit through v0 against
the *standard-generator* L-orbit through v0̄; the true mirror uses the
conjugated generators, and it is exact.

## Why the same wreath

The conjugated generators produce the **same** wreath architecture:

- `⟨L_{-e1}, L_{-e2}, L_{h̄0123}⟩ = G_L` — verified: the sign-changed and
  h-conjugated Weyls generate the identical 192-group (since
  `-I = L_{e1}² ∈ G_L` and `h̄0123 ∈ 2T`)
- the exotic `L_{-h2} = -L_{h2}` differs from `L_{h2}` by the central
  `-I` in the nucleus — same coset fibers, same port automaton

So the mirror orbit has the same cluster tree, same 24-coset ports,
same lateral pairing, same profile dynamics — **the same 940-type
attractor**, the same determinantal equation:

```
λ_R = λ_L = 1/z* = 2.278964   (algebraic)
```

## Structural cross-checks (independent)

- R-orbit clusters: **12 complete 192-node blocks + the 24-node 2T
  root** — the Cay(G_R) decomposition, verbatim mirror
- `R_{h2}` fans: **~24 ports of 8** (21 clean fan-8s + truncation-split
  halves — the minD-0 block)
- R-frontier ratios `2.27–2.41` — the L-band
- Nucleus `N_R = Q8`, `R_{h2}`-stable both directions
  (THE-RIGHT-WREATH)

## What this closes and opens

**Closed**: both single-side growth rates are certified algebraic,
equal to `2.278964`. The left and right wreaths are one machine under
conjugation.

**Open**: the *joint* rate. The braid orbit is NOT the sum of the two
sides — its super-block quotient is ~500-dense (THE-SUPER-BLOCK), and
the measured frontier (~3.9–4.0 at d10) needs the two-wreath
interaction, not either wreath alone. The conjugation symmetry may
constrain the joint system — e.g., the braid's L/R-balanced sub-lattice
is fixed under `c`.
