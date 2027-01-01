# THE INVISIBLE CUSTODY — the unrepresentable × unrecognizable cell, populated

**Stone:** the ABSENT-CHANNEL grid's named empty cell. A certified joint record — *unrepresentable* (det(corr)≠0, no solo seat mints it) — custodied inside a fiber dialect — *unrecognizable* (the wire shows only winding-shaped traffic). The wire can't tell a ceremony crossed; the object still carries its own gate. Probe `THE-INVISIBLE-CUSTODY.probe.js` — **6/6 green**.

## The stack

```
L0 wire        { winding, ct }                   — unrecognizable (HYBRID-WIRE)
L1 ct plain    { v0, ct_inner, tag_inner }       — fiber wire inside ct
L2 ct_inner    { fiber idx, Φ-record bytes }      — 863B serialized record
L3 the object  joint record, two sectors:
                 P (sB=−1): coherent two-half deposits → det≠0
                 E (sB=+1): eigenstepped → λ-keyed integrity
```

## The six teeth

- **UC1 — the certificate survives transport.** Sent: det|² = 54.77, resid = 1.2e-16 → received: identical. Both certificates ride inside the record through serialize → encrypt → wire → decrypt (JSON round-trips doubles exactly).
- **UC2 — unrecognizable measured.** Joint-record payload vs ordinary payload of equal size: identical wire shape `{winding:32B, ct:938B}`. The `a:s|b:s` cell vocabulary — zero bytes on the wire, encrypted away.
- **UC3 — the object carries its own gate.** 3/3 product forgeries *transported fine* (the channel is honest) — 3/3 rejected at receipt (det|² < 1e-9). The wire smuggles invisibly but doesn't certify: provenance is checked on the object, not the channel.
- **UC4 — the heartbeat crosses the wire.** 12/12 beats custodied through the channel with continuity verified — a stale epoch-3 record replayed at epoch 12 is REJECTED. Anti-rollback survives transport: the trajectory lives on both sides of the invisible channel.
- **UC5 — two-layer integrity, with the honest scar.** Wire tamper → winding catches; sector-E object tamper → residual 5e-3 catches. **And the honest finding: a sector-P tamper keeps det|² = 24.9 > 1e-9** — `det≠0` is a *structure* certificate (non-product), not a tamper sensor — a perturbed dense matrix stays dense. Object-level integrity lives in the eigenstepped sector (and in the inner tag on bytes).
- **UC6 — bounds.** Unrecognizable is a *wire* property — the key-holder sees joint-record vocabulary in the payload, intended (the receiver IS the audience); det≠0 certifies non-product mint, not which seats (transcript-binding is PROVENANT-SESSION's job); eigen custody needs K_OP verification-side; the fiber index adds covertness, not confidentiality.

## What the composition buys

Each property existed; the cell is their conjunction measured:

| property | source | survives here |
|---|---|---|
| can't solo-mint | JR6 / JOINT-CEREMONY | det≠0 at receipt |
| can't see it crossed | HYBRID-WIRE | shape-identical wire |
| live anti-rollback | EIGEN-HEARTBEAT | continuity through channel |
| two-layer integrity | TW law | winding + eigenresidual |

**The certificate and the smuggling are orthogonal** — that's the cell's content: UC3 shows a channel that transports forgeries *and* keeps working; the gate is on the object, and it rides inside the same wire. An observer sees ordinary dialect traffic; a receiver sees a certified joint mint.

## The taxonomy grid, filled

```
mechanism × shape grid (all measured):
   ┌─────────────────────┬──────────────────┬──────────────────┐
   │                     │  unrecognizable   │  recognizable    │
   ├─────────────────────┼──────────────────┼──────────────────┤
   │ absent (sign-layer) │  witnesses in ct │  [empty: sealed- │
   │                     │                  │   manifest wire] │
   ├─────────────────────┼──────────────────┼──────────────────┤
   │ unrepresentable     │  THIS STONE      │  joint record    │
   │                     │  (joint rec in   │  declaring       │
   │                     │   fiber dialect) │                  │
   ├─────────────────────┼──────────────────┼──────────────────┤
   │ rate-invisible      │  hybrid wire     │  naked image-wire│
   │ (fiber element)     │                  │  (dyadic coords) │
   └─────────────────────┴──────────────────┴──────────────────┘
```

One named cell remains: **absent × recognizable** — a wire that *declares* a hidden tier exists while carrying nothing of it (the sealed-manifest dialect).

## The scar kept

`det≠0` is provenance, not integrity — my first UC5 tampered a provenance-sector cell and it passed. The two certificates have different jobs: det answers "was this minted as one object" (structure, robust to perturbation); eigenresidual answers "is this record unperturbed" (a cliff at 1e-16 vs 5e-3). Don't ask a structure-check to do an integrity-check's job — same lesson TAMPER-WINDOW taught on the MAC side.
