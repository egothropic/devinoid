# THE CERTIFIED BOOTSTRAP — strangers reach a provenant session

**Stone:** the KEM vein's joining stone. The two KEM branches — *transported* (strangers bootstrap a covert channel over the braidcast) and *provenant* (the key is a certified joint object) — were green and disconnected. A joint ceremony needs shared material strangers lack; the transported channel provides it. This stone runs the ceremony **inside the minted dialect**. Probe `THE-CERTIFIED-BOOTSTRAP.probe.js` — **6/6 green**.

## The composition

```
phase 1   DH on the public braidcast → K                 (transported)
phase 2   K → dialect σ'+signs — covert channel up       (transported)
phase 3   commit→reveal of transcript-bound seat halves
          INSIDE ct → joint record Φ:
          sector E (eigenstepped) + sector P (det≠0)     (joint mint)
phase 4   epoch keys = f(Φ_t), primitive-ζ ratchet       (provenant)
```

## The six teeth

- **CB1** — the transported layer holds inside the composition: DH → identical dialects.
- **CB2** — commit→reveal rides the covert channel: halves travel as digits under tag+verify, commitments checked (the corpus's own coin-flip discipline — no last-mover grinding). Nothing joint-shaped on the braidcast.
- **CB3** — **strangers mint a certified joint session**: det|² = 27.5, resid = 2.5e-16; product-forgery rejected at the certificate.
- **CB4** — **the MITM finding**: a split transport produces *two genuine-but-divergent certificates* (fp `4a03…` vs `fa8a…`). Each leg minted honestly — the divergence is now **object-level and organ-verifiable** (a K_OP-only auditor health-checks both eigenstepped records without read access). Sharper than the old dialect-mismatch: the certificate itself testifies.
- **CB5** — the certified session lives: **12/12 distinct epoch keys** on the ζ-ratchet; stale-position replay rejected.
- **CB6** — bounds: the certificate certifies *the mint*, not *which seats* (identity is the KX5 signatures door — still open); MITM remains detect-not-prevent, now at object level; toy DH (the claim is the architecture — a real PQ KEM slots into the same three lines); ceremony covertness inherits the dialect's.

## The ζ=1 scar — measured, latent, and intermittent (three sites)

CB5's first failure was the corpus's *third* degenerate-phase scar:

| file | form | status |
|---|---|---|
| CERTIFIED-BOOTSTRAP | `ZETA(7) ≡ [1,0]` | **measured** — 12 epochs → 3 keys |
| INVISIBLE-CUSTODY | same | **latent** — UC4 stayed green on position-permutation alone; the ratchet silently contributed nothing |
| PROVENANT-SESSION | `zord = 7 + dig%5` | **intermittent** — 1/5 of mints drew the identity drift |

All three fixed: `ZETA(1)` for the primitive root; `zord ∈ 8..11` (`j mod 7 ∈ {1,2,3,4}` — all primitive since 7 is prime). All three probes re-verified green.

**The corpus law, third writing**: *a phase parameter must be verified primitive, never assumed.* λ=1 vacuous-verified (EIGEN-HEARTBEAT); ζ=1 vacuous-drifted (here, and twice more). The scar-class is now named: **degenerate-phase parameters don't fail — they make verification mean less than you think.**

## The KEM vein, finally joined

```
strangers
   │  DH on braidcast              (transported)
   ▼
shared dialect σ'                  (covert channel — unrecognizable tier)
   │  commit→reveal halves inside ct
   ▼
Φ: certified joint mint            (unrepresentable — det≠0)
   │  eigenstepped + ζ-ratcheted
   ▼
live session: epoch keys,          (provenant — integrity + freshness
organ-health-checkable,             + organ-auditable, all in-object)
anti-rollback, provenance-at-any-epoch
```

**What the vein still owes**: native signatures — the one gap that keeps MITM at detect-not-prevent (KX5). Everything else in the handshake's life — bootstrap, covertness, provenance, integrity, freshness, auditability — is now measured machinery.
