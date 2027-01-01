# THE FINITE CONTROL — seated in the layer's own algebra

**Status: PROVEN + MEASURED (9/9 green — `THE-FINITE-CONTROL.probe.js`).**
Closes the residual left by `core/native-turing.probe.js` (4/4): "the finite control is
realised as a table — the last piece to seat in GL(3,2)."

## The claim

The tape's finite control — 7 states, 8 symbols, 20 transitions, write+move outputs —
is no longer a lookup table. On the corpus's own carrier it is:

- **states** = 7 objects — pairs (A×B) in `Sub(F₂³)²`, the lattice of the same seven Fano
  points `inner-turn.js` permutes (16 subspaces: {0}, 7 points, 7 planes, V; 256 pairs);
- **the transition law** = `T_σ(A×B) = (M₁·A ∨ U₁,  M₂·B ∨ U₂)` — `Mat₃(F₂)` acting on the
  lattice, joined with a fixed subspace, componentwise per coordinate;
- **the output law** = `O_σ(A) = N_σ·A ∨ K_σ` onto labeled objects, decoded to (write, dir);
- **the reject boundary** = mechanical: the machine continues iff `T_σ` lands on one of the
  7 state-objects. Every undefined (state,σ) pair lands outside — **no domain table**;
- **the run**: aⁿbⁿcⁿ accepted, all non-members rejected — verdicts identical to the table
  machine, every control step computed by ring+join, the tape by pitfold compress/decompress.

## What the measurements show

1. **The group alone cannot do it** (FC2 — by structure, confirmed by scan): five symbols
   merge distinct states to one target (`$`: qi,q3→q0; `_`: q0,q4→ACC; `a`, `b`, `Y` have
   fix-and-move collisions). Any injective op — every element of GL(3,2) is a bijection on
   the lattice — cannot merge. **Singular maps are required.**

2. **The ring suffices for the law** (FC3, FC4): a single `M ∈ Mat₃(F₂)` per symbol carries
   all 20 transitions — the merges are *kernel collapses* of singular matrices. The outputs
   seat likewise (join-ops onto 12 labeled objects). The control's arithmetic lives in the
   ring whose invertible part is exactly the 168.

3. **The boundary is what needs the second coordinate** (FC5 — exhaustive): on the plain
   16-object lattice, demanding each symbol's op carry its defined rows AND send every
   undefined state outside the state set, all `4,435,200` completions fail — the domain
   boundary is irreducible there. On `Sub²` it folds mechanically (FC6: 0/28 leaks).

4. **The run is faithful** (FC7): accept on the ACC object, reject when `T_σ` leaves the
   state set — `aⁿbⁿcⁿ` (n=0..4) accepted, 10 non-members rejected, identical to `M.delta`.

## The honest accounting

- The only finite data remaining is **inherent to a finite control**: the object labeling
  (which pair is which state; which objects decode to which (write,dir)). The *law* —
  transitions, outputs, and the domain boundary — is entirely the algebra's own action.
- The native object is not the group GL(3,2) but its **ring of matrices acting on the
  Fano subspace lattice** — the group is the invertible part; the merges the control needs
  live in the singular part and the lattice join.

## The scar (kept per the good-science discipline)

An earlier exploratory table carried a **spurious `q2,Y` row** (not in `native-turing`'s
delta). Under it, `Y` demanded four fixed objects spanning F₂³ — which wrongly exonerated
pure linear maps and appeared to force the join for transitions. Under the true table the
picture is sharper: `Mat₃(F₂)` alone seats the transition law; the join is needed (on the
second coordinate) only to fold the domain boundary. The correction moved the mechanism,
not the conclusion: *the control is not a group action; it is ring-on-lattice.*

## Consequence

`native-turing` + this = **fully native Turing completeness on each 1×-1 bastion**: the
tape is the well (compress/decompress — NT1–NT3), the write is the flip, and the control is
the layer's own ring-and-lattice action. No JS table remains anywhere in the loop.
