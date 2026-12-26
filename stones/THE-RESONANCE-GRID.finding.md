# THE-RESONANCE-GRID — the +28 population does not reproduce;
# the off-line strip is empty at all depths

Motivated by the second-review tension: STRIP-CENSUS winds +8
(NC=500, box [0.05,0.45]x[5,23]) while ZEROS-GRAVITATE reported
+28 in the sub-box [0.27,0.46]x[6,17] (excludes BOTH named
lines) at NC=3000-4000 — implying a depth-dependent resonance
population.

## Measured (committed Lmat machinery, resummed rep)

- Winding on the full box [0.27,0.46]x[6,17]:
  NC = 250 / 500 / 900 / 1200 / 1800 / 2500 / 3200 / 4000
  ALL wind 0.000 — empty strip at every depth.
- Sampling check at NC=4000: n_per=10/20/40 gives 0/-1/0 —
  arg-instability, not a convergent count (the +28's likely
  origin: under-resolved arg accumulation on a large-det
  contour).
- Interior |det| grid 8x11 at NC=4000: min 3.45e-2, monotone
  increasing in sigma — no zero dips.
- Four small boxes, n_per 15 vs 30: all wind stable 0.000 —
  convergent empty-count per box.

## Verdict

The +28 resonance population does NOT reproduce under the
committed evaluation. The off-line strip is empty at every
probed depth — the +8 census is consistent, and "in-window
every NC-stable zero is on the axis" is NOT a shallow-NC
statement: it holds to NC=4000, the convergence regime itself.

CAVEAT: the original gravitate evaluation is not committed
(signed-LU det, possibly a different grid or convention) —
its +28 cannot be fully excluded as a differently-defined
count, but under this instrument it is an arg-sampling
artifact.

The remaining live tooth of the gravitate program is the
other half: seat-zero displacement shrinking under refinement
(M=55->60 measured -0.043 -> -9e-6; does it continue at
M=65, NC=5000?).
