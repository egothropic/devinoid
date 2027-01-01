# THE-EXACT-HYBRID — finding (6/6 GREEN)

The hybrid wire re-greened on the deployed substrate: fiber-inner
(exact-fiber) inside winding-outer (always integer). **The
composition now has zero windows in any predicate** — the last
f64-carried wire in the taxonomy is exact.

## What re-greening measured

| check | result |
|---|---|
| HX1 | outer surface unchanged: `{winding:32B, ct}` — nothing typed on the wire |
| HX2 | 100/100 two-layer round-trips, every predicate exact |
| HX3 | duty-split preserved: outer admits, inner gates — both decidable |
| HX4 | tamper caught at the *right* layer: outer flips → winding; v0 numerator → vEq+tag; inner ct → tag |
| HX5 | **the fingerprint sharpens**: canonical `{int16, s}` is MORE braid-typed than f64 (literally dyadic form) — and the hybrid still encrypts it away |

## The wire, tightened

```
before:  inner v0 = 8×f64 = 64B, imgKey 1/256, imgClose 1e-10
after:   inner v0 = 8×int16 + scale = 17B, canonical vEq
         — 3.8× smaller AND every bit accountable
```

The taxonomy's last approximate cell is closed: the hybrid — the
unrecognizable-tier dialect — is now exact end-to-end, and its
hiding claim (HX5) survived the stronger typing: the wire shows
bytes only, whatever the inner encoding is.

## The deployment state

```
exact-scribe.js   records + epochs + certificates   — decidable
exact-fiber.js    braid action + images + codebooks — decidable
hybrid            winding-outer ∘ fiber-inner       — decidable
sensor            (RSSI) — the one honest epsilon
```

## Breadcrumbs

- `exact-fiber.js` — the inner layer this composes (XF series)
- `THE-HYBRID-WIRE.probe.js` — the original, now superseded in
  machinery (its findings stand; the windows it named are closed)
- `THE-FIBER-HORIZON.probe.js` — the canonicalization law this
  runs on (sixth scar: normal-form is where exactness lives)
