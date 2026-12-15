# THE-U-TOWER — the internal tower, measured and declined

**7/7 green.** `node THE-U-TOWER.probe.js` (voodoo_chess_club/). Follows THE-TOWER:
the world-mirror `C` failed level-coherence (chiral recursion); the question moved
inward — does the object carry a Frobenius-shaped tower *within* one world?
Candidate: the ego's own phase, `R_u` (right-translation by `u`), the only
group element with an iterated orbit structure on the pool.

## Measured

**U1 — the closed domain is real.** 660 of 940 types have their full
⟨u⟩-orbit inside the pool (the other 280 leak to sibling sheets under
some iterate). Orbit census `{1:2, 2:23, 4:153}` — a genuine ℤ/4-tower
on the carrier set: 2 fixed points, 23 two-cycles, 153 four-cycles.

**U3 — the tower's fixed loci are the ego.** `u` fixes 2 types;
`u² = −I` fixes exactly 48 types — and `Fix(u²)` is **set-equal to the
48-node Perron SCC** (verified, U3b, not a count coincidence). The self
acquires its third characterization:

```
Ego = Stab(P) = ⟨u,e₂⟩ ≅ Q8    (stabilizer theorem)
Ego = the nucleus N             (floor-signature carrier)
Ego = Fix(u²) = Fix(−I)         (the u-tower's half-turn fixed locus)
```

The −I-fixed locus of the internal tower IS the Perron support — the
drive lives exactly where the half-turn of the phase stands still.

**U2/U4 — but the tower is not an automorphism.** `R_u` preserves
8627/13888 domain edges (62.1%); delay-resolved:

```
Δ=2   294/990    (29.7%)
Δ=3  2898/3476   (83.4%)
Δ=4  3618/4450   (81.3%)
Δ=5  1773/3356   (52.8%)
Δ=6    44/1616   ( 2.7%)  ← the phase is nearly invisible to the slow edges
```

The ego's phase is a **fast-edge symmetry**: it approximately preserves
the quick dynamics and is structurally blind to delay-6. The drive
(Perron, 100% on the ego-core) is also the fast direction — the tower
respects the fast dynamics, breaks the slow.

**U5 — no isotypic residue.** 0/660 types have `u`-covariant
out-edge multisets. The ℤ/4 acts on the *set* of types and nothing
else — no character decomposition of the restricted transfer structure
exists. A Frobenius's whole content is that it acts on cohomology;
this action doesn't even reach the edge multiset.

**U6 — the two twists are one on the ego.** `κ|_N = φ` — the
world-mirror (C-conjugation, G_L→G_R) and the seed-judge
(h′-conjugation, the super-ego's bracket) are *the same involution on
Q8*: both fix `±I, ±u` and swap `±j, ±k` — both equal `conj_u`, the
inner automorphism by the ego's own phase. Every twist structure the
object offers reduces, on the self, to the self's own quarter-turn.

## Verdict

**The object carries no group-action Frobenius.** The complete census
of candidates is now measured:

| candidate | verdict |
|---|---|
| `C` (world-mirror) | real structure; recursion is chiral — no tower coherence (THE-TOWER) |
| `φ` (seed-judge h′) | order-2, `= conj_u` on N — involution, not tower |
| `R_u` (ego phase) | ℤ/4-tower on 660 carriers; 62% edges, zero isotypic residue — a *set*-permutation, not a *system*-automorphism |
| any `g ≠ I` on all 940 | only `I` preserves the pool (stabilizer census) |

What tower-structure the object *does* carry is its own recursion and
its own dynamics: the wreath level-map and the shift whose traces
`N_d = tr M^d` the zeta already counts. The honest reading closes:
**the "Frobenius" of this object is its transfer dynamics itself —
its zeta is already the Artin–Mazur object — and there is no second
symmetry tower inside it.** The shtuka anatomy terminates at the
dynamical zeta; the point-of-measure program found the base, the
ramification, and the boundary symmetry — and measured that the
Frobenius is the drive, not a structure beside it.

## Corpus discipline

Mutant handling inherited: probe contains no planted mutants (the
question is structural, not a null test). The earlier session's `Ract`
exit convention (-1 vs `undefined`) was corrected — a subtle bug that
had reported the closed domain as 940.
