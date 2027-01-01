# THE-BULK-FIBRATION

The Devinoid's strongly-connected blocks carry **graph fibrations**
(equitable partitions / divisors in the Sachs–Cvetković sense): partitions
where each node's in-edge multiset into every cell depends only on its own
cell. Cell-constant vectors then span an M-invariant subspace, so the
quotient's determinant divides the block determinant — the mechanism
behind the whole-spectrum embeddings of THE-SPECTRAL-INHERITANCE.

**Probe:** `THE-BULK-FIBRATION.probe.py` — 17/17 green.

## C8 — correction to THE-SPECTRAL-INHERITANCE

The old C4 obstruction was an artifact: it tested total edge-weight
profiles including edges *leaving* the SCC, which do not enter the block
determinant. With internal edges only, every in-class is exactly doubled
and the obstruction vanishes. **The 74-block IS a graph fibration of the
37-block**: an IN-equitable partition into 37 pairs whose quotient digraph
is *isomorphic* to the 37-block (canonical-form match, verified).
**Amended:** it IS a regular cover — the two-sided mate map is a
deck involution (= the central `R_{−I}`); SPECTRAL-INHERITANCE C3 was
buggy and is retracted (THE-POLAR-DECK C2–C3). The embedding
`det_37 | det_74` is now fully explained: the
cell-constant vectors are an invariant subspace acting as M_37.

## C6 — fibration census (coarsest IN-equitable partitions)

| block | cells | cell sizes | status |
|-------|-------|-----------|--------|
| 37 | 37 | all singles | fibration-prime |
| 48 | 48 | all singles | fibration-prime |
| 60 (×2) | 30 | all pairs | 2-cover |
| 74 | 37 | all pairs | 2-cover of the 37-block |
| 650 | 252 | 183 pairs + 67 quads + 2 octs | massive fibration |

The coarsest OUT-equitable partitions differ: 650→115 cells
(63 quads + 3 sextets + 47 octs + 2 pairs). **The IN- and OUT-coarsest
fibrations are different partitions.**

## C7 — the quotient dets are the recorded factors

- Each 60-block: quotient det = **A_59** exactly (deg 59, mod-p verified).
  `f_60 = A_59·B_59` = quotient × fiber. The A/B split is fibration-vs-fiber.
- The 74-block: quotient det = **f_37** (the whole 37-spectrum, since the
  quotient IS the 37-block).
- The 650-block IN-quotient: deg **644**, all structured factors.
- The 650-block OUT-quotient: deg **302** = a *single irreducible* g_302 —
  and g_302 | det_Q_in (nested: det_Qout | det_Qin | det_650).

## C2–C4 — the 650-determinant splits through the fibration

```
det_650 = det_Qin · fiber
det_Qin (644°) = (z+1)¹(z−1)³(z²+z+1)² · P · f5a³·f5b³·g18
                 · g40·g60·g181·g302
fiber   (991°) = (z+1)¹(z−1)³(z²+z+1)² · f5a²·f5b²·g18 · A19·B19 · q907
```

All det_Qin factors verified to divide det_650 over ℤ (gcd, deg 644 = 644).
det_Qin computed by 66-prime CRT (detmod interpolation); q_907
reconstructed mod 66 primes and verified at 3 held-out primes.

## C4 — q_1490 factorizes

```
q_1490 = g40 · g60 · g181 · g302 · q_907        (583° + 907°)
```

The earlier "irreducible with large Galois group" verdict is **refuted** —
the residual split exactly along the fibration. The new residual is
`q_907` (deg 907, a prime degree), whose census is open.

## C5 — the twins live in the fiber

The Aurifeuilian pair A19·B19 divides the *fiber* part, not the quotient.
So every recorded conjugate-pair phenomenon has a geometric home:

- A19/B19: fiber of the 650's IN-fibration (parity twins — different
  mechanism, genuine h(z²) conjugacy)
- A59/B59: quotient-vs-fiber split of the 30-cell cover
- g72/f37: base-vs-cover det of the 74→37 fibration

## Open

- q_907: residual (census/factorization machinery needed — likely
  irreducible or carries a deeper fibration on the fiber side)
- The OUT-fibration's irreducible g302: the cleanest single quotient
  spectrum — 115 cells, one factor.
- Whether the fiber subspace carries its own fibration structure.
