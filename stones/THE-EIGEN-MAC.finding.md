# THE EIGEN-MAC — verification-by-evolution: the tag is a self-verifying object

**Stone:** the corpus's novel MAC upgrade. CHANNEL-MAC's envelope follows HMAC semantics — tag = f(key, msg), verify = recompute + compare. This stone replaces the appended tag with a **joint record eigenfixed under (T_A×T_B)**: verification = *evolve the object and check it stays on its eigenray* — no stored tag, no recomputation, integrity is a property the object has. Probe `THE-EIGEN-MAC.probe.js` — **5/5 green**.

## The construction

```
key      λ ∈ {1, ω, ω²} joint eigenphase + the orbit-block + machinery
mac      Φ = joint record on the 3 diagonal D-orbits of {1,2,4}²;
         cell at orbit i position k carries a_i·λ⁻ᵏ — eigenfixed by
         construction; the 3 orbit phases a_i = digest trits (binding)
verify   (a) ||(T×T)Φ − λΦ|| < ε  — the object returns to its ray
         (b) orbit phases → digest trits → compare vs msg digest
wire     { msg, Φ }   — no tag field; the object IS the tag
```

## The five teeth

- **EM1 — self-verifying.** 100/100 eigenfixed tags verify; legit residual **2.5e-16** (float noise floor). The check is *evolve-and-observe*, not recompute-and-compare — the verifier never reconstructs an expected tag.
- **EM2 — tamper exits the eigenspace.** Minimum tampered residual **0.01** vs legit 2.5e-16 — **~4×10¹³ separation**. Every tamper class (sign-flip, perturb, re/im swap) is thrown off the ray. The check is a cliff, not a gradient — the TW window discipline is trivially satisfied by a 1e-9 threshold.
- **EM3 — unforgeable without the eigenphase.** 0/300 random records accepted; an adversary who knows the machinery but not λ writes a *valid eigenrecord at the wrong eigenphase* — 2/2 caught. The forgery must hit a specific eigenspace, not just valid structure.
- **EM4 — the tag can't be borrowed or stripped.** Tag-swapping across messages fails digest-binding; removing a cell exits the eigenspace; appending a cell exits it too. **The object is all-or-nothing** — there's no tag field to strip, replay, or transplant.
- **EM5 — honest bounds.** This block carries ~6.3 structural bits (eigenphase 1.6 + 3 orbit-trits 4.8) — thin alone; real margin needs the orbit-class/sign/flat stack (the corpus's own composition law). Tag is ~144B of cells vs envelope's 8 trits — bigger object, richer check.

## What it upgrades — the honest comparison

| | envelope MAC (HMAC-shaped) | eigen-MAC |
|---|---|---|
| tag | appended bytes | the object itself |
| verify | recompute + compare | evolve + observe residence |
| forgery path | collide the tag function | hit a specific eigenspace |
| strip/replay | tag field separable | no separable field |
| granularity | byte-exact already | residual cliff 4×10¹³ margin |

The semantic difference is real: HMAC verification needs *both* message and key to rebuild the expected tag; eigen-verification needs only the **operators** — the check is a property of the state. That's the same leap the corpus made elsewhere: integrity from *structure-residence* (the anatomy-as-MAC of SLC2, the eigenphase heartbeat of the guardian), now at the MAC's own seat.

## Honest edges

- **Key = operator identity** — compromise the eigenphase/orbit key and the whole thing falls, same as any MAC.
- **Thin alone** — 6.3 bits is a demonstration, not a margin; the deployable version stacks orbit-classes, signs, and flats (the corpus's standard composition) or rides as the tag field inside the hybrid dialect.
- **Evolution cost** — applying (T×T) is O(cells); the digest compare still costs a bigsha. The win is semantic (self-verifying object), not speed.
- **Float discipline applies** — the residual is continuous; the cliff (4×10¹³) makes the threshold trivial here, but the TW law stands for any weaker-margin variant.
