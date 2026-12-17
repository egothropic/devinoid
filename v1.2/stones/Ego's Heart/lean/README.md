# lean/ — the formalized skeleton

`EgosHeart.lean` — display copy. **Canonical, buildable location:**
`lean/Naturalpi/EgosHeart.lean` at the repository root — it is a module
of the `Naturalpi` lake project (`import Naturalpi.TheWreathZeta`) and
only builds inside it:

    cd lean && lake exe cache get && lake build

The theorem `the_heart` carries axioms `[devinoid]` only (the pool's
existence/cardinality, certified externally by the probes +
`data/THE-INNER-CYCLE.types.json`). Verify the axiom surface:

    #print axioms the_heart

This copy is synced at release; the canonical file is the source of truth.
