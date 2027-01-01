# THE EISENSTEIN FIELD — the image plane, verified on a test image

**Probe:** `THE-EISENSTEIN-FIELD.probe.js` — 5/5 green.
**Tier:** derived + measured (layer 1 of the machine-vision lane;
Fable's interval-law cell run as an actual image plane with the
Fano retina over it).

## The construction

The raster: Eisenstein cells `z = a + bu`, hex-distance
`(|a|+|b|+|a+b|)/2`, the six unit steps `±1, ±u, ±u²`. A radius-4
hexagon: **61 cells = 3R(R+1)+1 exactly**, 37 cells of degree 6
(interior), 24 on the boundary. Hex topology verified cell-by-cell.

## The metric — Fable's interval law as anisotropy

The norm-ring census from the origin is the Loeschian sequence,
measured exactly:

```
N:    0   1   3   4   7    9   12   13   16
cells:1   6   6   6   12   6   6    12   6
type: ori null spc tim null spc  mix  null tim
      (toll-free rings = norms coprime to 6: {1, 7, 13, ...})
```

Under `N(I) = 4ᵗ3ˢm`, the **null rings — intervals paying nothing
at either ramified place — are exactly the norms coprime to 6**.
The field's own metric alternates null / space-gate / time-gate:
a native multi-scale anisotropy no Euclidean metric carries —
propagation is toll-free at unit distance and again at `√7, √13`,
while `√3` pays the space toll and `2` pays the time toll.

## The retina on the field — edge detection as a theorem

A disk image (`0 < N ≤ 9`, 36 cells) is rendered on the raster and
every cell's 7-cell patch is read by the Fano-retina orbit
descriptor (THE-FANO-RETINA):

- **Interior reads flat** — 12 cells deep in the disk signature
  `0,0,0,0,0,0`
- **The edge field is EXACT** — the firing cells are *precisely*
  the boundary halo: a cell fires **iff its receptive field
  straddles the image boundary**, measured 49/49 — no misses, no
  false positives. `sig ≠ flat ⟺ patch intersects both sides`.

The descriptor map (radius-4 field, disk `N≤9`):

```
     xxxxx         x = outside halo firing
    xXXXXx         X = inside boundary firing
   xXOOOXx         O = flat interior
   xXOXXOXx
    xXOXXOXx
     xXOOOXx
      xXXXXx
       xxxxx
```

## What this is and isn't

**Is:** a working image plane — hex raster topology (EF1), a
metric carrying real typed anisotropy (EF2), and edge detection
that is a *theorem* (EF4) rather than a learned filter — all with
zero parameters, all in the object's own arithmetic.

**Isn't (named, honest):** intensity is one bit per cell (the
binary field); the descriptor's single-bit alphabet means the
signature discriminates *shapes of support*, not gray levels —
gray-scale is the mass/registers layer (fable-print), unbuilt
here. And the orbit signature's aliasing boundary measured in
THE-FANO-RETINA still stands: saturated orbits can't distinguish
all patch shapes.

## The standing road

```
✓ layer 0  THE-FANO-RETINA        — derived 7-cell descriptor
✓ layer 1  THE-EISENSTEIN-FIELD   — raster + typed metric + exact edge field
  layer 2  aggregation — pooling + strata-grep sieve matching;
           and GRAY-SCALE: multi-bit pixels via the fable-print
           registers (the mass layer is already denominated)
  layer 3  the Mawu-face readout — ste_train on orbit-signatures
```
