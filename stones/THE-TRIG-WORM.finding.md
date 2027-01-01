# THE TRIG WORM — triangulation is ring arithmetic on the lattice

**Probe:** `THE-TRIG-WORM.probe.js` — 5/5 green.
**Tier:** measured (simulated 3-sensor RSSI).
**Extends:** THE-WIFI-WORM — the second channel buys *where*.

## The answer

One channel sees presence/movement; two or more see **where**.
Each sensor's RSSI band is a coarse range constraint — an annulus
on the hex lattice (band-2 = rings 2+3 = 30 cells around a
centered sensor). Presence at P constrains P to every sensor's
annulus at once: **localization = annulus intersection**. No
Euclidean trig — the interval-law norm IS the ranging metric;
"trig-vision" is lattice ring arithmetic.

## What was measured

- **TV2**: the estimate contains the truth — 0 misses over all 91
  positions; every true cell inside its 2- and 3-channel
  intersection
- **TV3**: the third channel sharpens — median region 15 cells
  (2 channels) → **5 cells** (3 channels) — ~3× resolution per
  added sensor at this band coarseness
- **TV4**: the multi-channel stream digests as one custody chain
  (90 readings, verified)

## Reading

Sensors are lattice points; ranges are norms; position is
intersection. The same organs carry it: bands are the Pauli
letters, the worm digests, the descriptor reads structure. The
honest boundaries: band quantization sets the resolution floor
(finer bands = finer annuli); real RSSI path-loss is noisy
(annuli become probabilistic — the natural seat for the learned
forecaster to weight intersections); and angle-of-arrival from
CSI *phase* is a different channel entirely — still unmeasured.
