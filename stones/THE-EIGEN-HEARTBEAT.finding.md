# THE EIGEN HEARTBEAT — re-verification-by-evolution as a deployment model: freshness a MAC can't express

**Stone:** what if re-verification-by-evolution isn't a *role* but *the* deployment? A tag answers "was this tampered since tagging" — checked once, at receipt. An eigenrecord answers "is this still genuine" — checked whenever you look. The deployment this stone measures: custodied state **walks a keyed trajectory** `Φ_{t+1} = T·Φ_t`; the organ re-verifies each beat by evolving its stored copy and comparing. Probe `THE-EIGEN-HEARTBEAT.probe.js` — **5/5 green**.

## The model

```
beat t      organ holds Φ_t (custody copy)
beat t+1    organ computes T·Φ_t, compares to Φ_{t+1} from the custodian
            — nothing recomputed from message+key, no tag field to strip
tamper      exits the eigenspace → caught at the NEXT beat (not at receipt)
rollback    stale record sits at wrong trajectory position → caught by continuity
```

## The five teeth

- **EH1 — the state re-verifies by evolution, continuously.** 30/30 beats verified by continuity: evolve the stored copy, compare — no tag stored, nothing recomputed from (key, msg). The check *is* the evolution.
- **EH2 — storage tamper between beats is caught at the next beat.** One corrupted cell → continuity check REJECTED. A MAC detects tampering at *verification time*; the heartbeat detects it at the *beat* — the custodied material is continuously self-auditing.
- **EH3 — anti-rollback: the property no MAC has ever had.** A stale record — *genuinely* eigenfixed, minted under the same key, which any tag-check would PASS — sits at the wrong trajectory position and is REJECTED by continuity. `λ=ω` gives a real period-3 trajectory; a `Δ≡0 mod 3` rollback wraps it (honest bound below). **MACs are timeless: a stale (msg, tag) pair is a valid pair forever. Trajectories are not.**
- **EH4 — off-trajectory forgeries rejected.** A foreign-session record (eigenfixed, but not on *this* trajectory) fails continuity; an arbitrary fabrication fails eigenresidence. Validity is positional, not just structural.
- **EH5 — honest bounds, with the clock extension measured.** Plain heartbeat window = 3 beats (the λ orbit's period). The **phase-drift ratchet** — `evolve' = ζ·(T×T)` with ζ a keyed N-th root — extends it: measured periods **21 = lcm(3,7)** and **33 = lcm(3,11)** in fixed coordinates. Freshness granularity scales with the keyed drift order.

## The scar — the degenerate eigenphase kills freshness silently

First run went 3/5, and the failure is the finding: `LAMIDX = K_OP % 3` drew **λ = 1** — the fixed-point ray. With λ=1, `TΦ = Φ`: *every* trajectory is a fixed point, so EH1 "verified" 30/30 vacuously and stale records passed (there was no trajectory to sit wrong on). **A degenerate eigenphase doesn't fail verification — it makes verification vacuous.** This is the heartbeat's version of the ×1e6 tag scar: a parameter that silently narrows the thing being checked. Fix: `LAMIDX = 1 + (K_OP % 2)` — λ ∈ {ω, ω²}, never the fixed-point ray.

Second measurement scar: `driftPeriod` serialized state in *evolving Map order* — `jointT` permutes keys each beat, hiding the eigen-permutation's λ-phase and reading period-N (7/11) where fixed-coordinate truth is lcm(3,N) = 21/33. The verifier's continuity check compares in stored coordinates — the sorted-key serialization is the honest one.

## What the heartbeat is FOR

Custodied material that must stay *live*: session keys (PROVENANT-SESSION), the KM1 winding denylist, census state, ceremony records. The organ health-checks without read access (the EIGEN-LAYER duty-split), and now *over time* — the state answers "same trajectory as last verified?" every beat.

## Kept honest bounds

1. **Custody required** — the organ must hold the record between beats (same constraint as any custodied material).
2. **K_OP compromise = forge-everything** — the same class as any MAC key.
3. **Freshness is organ-relative** — answers "same trajectory as last verified?", not "how old?" (no wall-clock).
4. **Deterministic eigenstepping** — anyone holding K_OP can fast-forward a trajectory: freshness holds iff K_OP stays verification-side.
5. **Window = the trajectory period** — 3 beats plain; lcm(3, ord ζ) with the keyed drift ratchet (21/33 measured).

## The eigen arc

```
EIGEN-MAC        verification-by-evolution — the tag is a self-verifying object
EIGEN-LAYER      eigen-MAC inside the hybrid — the duty-split is the prize
EIGEN-HEARTBEAT  evolution AS verification — custodied state walks a trajectory;
                 freshness/anti-rollback that no tag can express
```
