# THE-FIBER-HORIZON — finding (6/6 GREEN)

Stone 3: the fiber's hardness measured at depth on canonical exact
arithmetic (Int16 numerators — species are orthogonal, entries
bounded). 1,922,706 species censused through depth 8.

## The growth constant, tracked

```
depth | new species | stabilizers arriving | growth
  5   | 11,149      | 100                  | ×5.38
  6   | 58,186      | 109                  | ×5.22
  7   | 303,295     | 232                  | ×5.21
  8   | 1,547,584   | 2,399                | ×5.10
```

- **Exponential and holding**: tail geo-mean ≈ ×5.18 → species
  ≈ 2^(2.37·d). **Enumeration budget 2^128 ⟹ word-depth ≈ 54** —
  the horizon is now an arithmetic statement, not a conjecture.
- **Stabilizer arrivals jumped ×10 at d=8** (232 → 2,399): the
  coset above e₀ thickens sharply — ambiguity compounds with depth.
- **Per-image distribution** (deep layers): mean 63 preimages/image,
  max 4,082 — the hardness-bearing cosets are thick.

## The signature consequence

- **FH3**: 1000/1000 sampled species satisfy WᵀW = I **exactly** —
  every inverse is a transpose. Special-soundness extraction needs
  no inversion machinery at all.
- **FH4**: signature v2 (32-round commit/challenge/reveal) verifies
  and extracts `b̂ ≡ b` on canonical exact equality — no tolerance.

## The scar inside the stone

The first run's counts diverged from THE-EXACT-CENSUS (56 vs 55 at
depth 2) — my Int16 canonicalization was **inverted**: it took
`kmax = max(trailing-zeros)` instead of `max(s − trailing-zeros)`.
Entry −4 at scale 2 kept denominator 4 instead of reducing to −1;
−I split into two keys, and the splits grew with depth. Caught by
cross-checking against the (correct) BigInt census. **Sixth scar in
the arithmetic class: canonicalization is where exactness lives or
dies** — the field ops were right; the normal-form was the bug.

## Bounds

- Growth "holding" ≠ "converged": ×5.10 at d=8 still declining;
  pinning the asymptote needs d≥9–10 (next census tier, ~8M species
  — storage plan: flat Int16 canonical, ~1 GB)
- Species growth bounds *enumeration cost*, not directly preimage
  hardness — the coset distribution (FH2) is the hardness-bearing
  quantity; per-image stats at depth ~50 is the deployed claim
- Signature v2 is machinery at demo depth; a security claim needs
  the horizon depth (~54 words) and measured coset thickness there

## Breadcrumbs

- `THE-EXACT-CENSUS.probe.js` — the d≤7 baseline this extends (and
  whose canonicalization was correct — it caught my bug)
- `THE-STAGED-LIFTS.probe.js` — the dyadic claim this deploys
- `THE-FIBER-SIGNATURE.finding.md` — FS5's door, now arithmetic
