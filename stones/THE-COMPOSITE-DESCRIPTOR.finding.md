# THE COMPOSITE DESCRIPTOR — the alphabet question, closed

**Probe:** `THE-COMPOSITE-DESCRIPTOR.probe.js` — 5/5 green.
**Tier:** measured.

## The question

The descriptor grew by channels — linear (syndrome orbit),
quadratic (host polar), signed (rival read) — each measured
alone. Composed, do they resolve the alphabet to *injectivity*?

## The census

```
binary (2^7 = 128 patches):
  syndrome orbit alone           10 classes
  + polar channel               124 classes
  + rival read-vector           124 classes   (4 residual pairs)

Pauli (4^7 = 16384 words):
  syndrome-pair orbit alone     300 classes
  + dual polar (x-mask, z-mask) 16112 = 98.3% injective
```

## The residual, named

All 4 binary collisions are **orbit-mates** — the same pattern at
two orientations that even the rival pose channel can't separate.
Not an aliasing bug: a characterized boundary — the
invariant+variant channels leave a small class of genuinely
pose-blind pairs. Under recognition semantics (rotation = same
object) the descriptor is effectively lossless on binary patches.

## Reading

The alphabet arc, end to end: `10 → 40 → 300 → 124/128 → 16112`.
The descriptor is now a *unique name* — a pattern's channels
identify it to within a known, tiny residual. What remains is not
more alphabet but the readout: the Mawu-face — a learned head
over a feature space that is now provably sufficient.
