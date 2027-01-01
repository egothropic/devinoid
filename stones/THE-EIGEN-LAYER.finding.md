# THE EIGEN LAYER — the eigen-MAC deploys inside the hybrid: the duty-split is the prize

**Stone:** the deployable exploration of the eigen-MAC. Three deployment options measured; the answer is **inner tag layer** — and what it buys is a property no byte-tag can express: **integrity-verification without payload access**. Probe `THE-EIGEN-LAYER.probe.js` — **5/5 green**.

## The deployment

```
L0 wire        { winding(ct), ct }                    — unchanged
L1 ct plain    { v0, ct_inner, Φ }                    — Φ replaces tag_inner
L2 Φ           eigenfixed record; trits bind
               digest(v0 ‖ ct_inner ‖ nonce)          — AEAD-style associated data
```

## The five teeth

- **EL1 — it deploys.** 100/100 round-trips through the full hybrid: winding outer → eigen-MAC inner tag.
- **EL2 — THE CAPABILITY SPLIT.** The eigenresidence check needs only the **operator key** (K_OP) — not the digest key (K_IN). An organ can health-check the inner wire's integrity — 50/50 tamper caught — *without ever touching ct_inner*. **The byte-tag structurally can't express this:** verifying `tag_inner` requires the key that also reads. Eigen-MAC separates *integrity-verifier* from *reader* — a real duty-split for the organ model (the guardian health-checks what it can't open).
- **EL3 — λ-exposure measured.** The eigenrecord's amplitude stepping reads `λ⁻¹` straight off the cells — confirmed readable. **The eigen-MAC is an inner-layer primitive by type**: bare-wire deployment leaks its own key. This settles the placement question by measurement, not preference.
- **EL4 — cross-layer binding, honestly.** First design bound Φ to the outer ct → **circular** (outer ct contains Φ) — EL1 failed. The fix is the AEAD principle: bind to associated data (v0 ‖ ct_inner ‖ nonce), never to the ciphertext containing the tag. Replay under a different nonce rejected; ciphertext-level substitution remains the outer winding's job.
- **EL5 — margin + cost.** Φ = 144B/block inside ct; ~6.3 structural bits/block (1.6 eigenphase + 4.8 trit-binding). 8 blocks ≈ 50 bits + ~1.1KB expansion. **Deployable where duty-split/self-verification pays; not where bytes are tight.**

## What the eigen-MAC buys in deployment — the honest ledger

| property | byte-tag | eigen-MAC inner layer |
|---|---|---|
| integrity check | needs read-access key | eigenphase key only — **no read access** |
| tamper granularity | byte-exact | residual cliff 4×10¹³ |
| tag field | separable bytes | all-or-nothing object |
| wire-exposure | safe | **unsafe — leaks λ (EL3)** |
| cost | 4-32B | 144B/block |

## The deployable roles, ranked

1. **Organ health-check (the prize).** The guardian/census organ verifies wire integrity in transit without decryption rights — duties the corpus's organ model already wants (starvation + sensing without read access). *This is the unique capability — nothing else in the stack does it.*
2. **Long-lived session records.** Custodied material re-verified over time by evolution, no recompute — the heartbeat primitive at wire level.
3. **Custody/audit tags.** All-or-nothing object for ceremony material (composes with JOINT-CEREMONY).

Where it does NOT deploy: bare wire (λ-exposure, EL3), byte-tight channels (144B/block), and never as the only MAC for high-margin needs (thin structural bits — stack blocks or compose with the byte-tag, which costs nothing to keep).

## Kept scars

- **The circularity scar** — a tag cannot bind the ciphertext containing it. The AEAD discipline (bind associated data) is the corpus's own answer: the Φ binds v0 ‖ ct_inner ‖ nonce — session context, not self-containing ciphertext.
- **The exposure scar** — eigenphase on the wire = key on the wire. The eigen-MAC's inner-only status is *measured* (EL3), not assumed.
