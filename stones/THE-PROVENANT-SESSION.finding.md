# THE PROVENANT SESSION — the session key as a certified two-seat mint

**Stone:** the "quantum nature bolsters the corpus" thread, resolved. The transported KEM derives `K` from a DH transcript — provenance is *presumed* ("whoever ran the DH"). This stone mints the session material as a **joint record carrying its certificate in-object**: `det(corr) ≠ 0` certifies non-product structure; both halves' committed material lives in the amplitudes so **no seat dictates the key**; and the record walks the heartbeat trajectory — **the key schedule IS the epoch evolution**, so stale-epoch rollback is caught by continuity. Probe `THE-PROVENANT-SESSION.probe.js` — **6/6 green**.

## The stack

```
L1  transported DH → K_dh → K_OP {λ-idx, ζ-order}      [unchanged — transport demo]
L2  half-exchange in-channel: commit → reveal         [COMMITMENT-PROTOCOL]
L3  joint mint Φ (18 cells):
      sector E (sB=+1): eigenstepped block, trits bind  λ-keyed integrity
                        digest(hA‖hB‖transcript)
      sector P (sB=−1): cell(a,b) = ω^{u_ab} + ζ_j·ω^{v_ab}  coherent deposit
                        of BOTH halves, ζ_j-weighted → det ≠ 0
L4  session key = bigsha( ser(Φ) ‖ transcript ) → TK cipher underneath
L5  epochs: Φ_{t+1} = ζ·(T×T)·Φ_t — drifted ratchet, clock lcm(3, ord ζ)
```

## The six teeth

- **PS1 — the mint is real.** 18-cell record: eigen-residual(E) 1.2e-16, det(P)|² ≈ 7.9 after the rejection-salt, both seats mint identically and derive the same key, TK encrypt+MAC round-trips underneath.
- **PS2 — no unilateral control.** Fixed committed hA, 200 sampled hB → **200 distinct fingerprints**. The fingerprint needs the joint; a seat holding only its own half samples blind. A solo-half record fingerprints *wrong* — half-material alone determines nothing.
- **PS3 — solo/product rejected.** JC3's product forgeries all det=0 on sector P; a wrong-λ sector-E gives residual 1.73 (vs 1e-16 legit). Two certificates, two checks.
- **PS4 — the key schedule IS the trajectory.** Epoch keys rotate by evolution — 12/12 distinct under the ζ-ratchet — and **`det` is conjugation-invariant**: |det|² = 32.2 *constant through every beat* — the provenance certificate survives evolution, checkable at any epoch. A stale epoch-1 record presented at epoch 5 fails continuity — **anti-rollback on the key itself**, a property no KEM key schedule expresses.
- **PS5 — split-mint MITM caught.** Mallory splits the half-exchange → two different Φ → confirmation tags differ → detected (TK4's shape, one layer up).
- **PS6 — bounds.** DH transport unchanged (toy M31); commitment needs the KM1 denylist; **det≠0 certifies non-product structure — "minted as one joint object", not WHICH seats** (that binding is transcript+commitments); custody required; clock = lcm(3, ord ζ) = 21..33 epochs; K_OP verification-side; singular-mint rate ~1/500 → rejection-salt is load-bearing.

## The scars — three of them, two structural

1. **`det3` had a sign bug — hidden in shared machinery since JOINT-CEREMONY.** `a(ei−fh) − b(di−fg) − c(dh−eg)` where the c-term must be PLUS. It survived because every prior call was on **diagonal or rank-1 matrices** — the wrong term is identically zero there. The provenance sector was the corpus's first *dense* matrix. Fixed in `coherent-scribe.js`; **all dependent probes re-verified green** (JOINT-CEREMONY, JOINT-RECORD, FULL-FOURIER, REP-MATRICES, circulation-holonomy, infinite-seat, PRIME-ECONOMY, all three eigen stones).
2. **Eigenstepping and provenance are incompatible on the same cells.** A λ-eigenstepped block makes corrMatrix circulant with zero-sum eigenvalues — det = 0 *by structure*, not by accident. The two certificates need separate sign-sectors. Measured, then designed around.
3. **The coherent-sum alphabet is too coarse.** ω^u + ω^v lands on a 6-element set → ~11% of mints singular. Per-cell ζ_j weighting → ~1/500; the deterministic rejection-salt loop (both seats reproduce identically) is part of the protocol, not a patch.
4. **Plain (T×T) wraps at 3 — measured: 6 epochs → 3 keys.** The ζ-ratchet isn't an option for multi-epoch sessions; it's load-bearing.

## What the composition buys — the honest ledger

| property | transported DH-KEM | provenant session |
|---|---|---|
| key provenance | presumed (whoever ran DH) | **in-object**: det≠0 + transcript-bound trits |
| unilateral control | contributory but unstructured | fingerprint needs BOTH committed halves |
| key integrity over life | none (key is bytes) | eigenresidual check, no recompute |
| epoch rotation | external key schedule | **evolution IS the schedule** |
| rollback of old-epoch key | valid forever (timeless) | caught by continuity (positional) |
| custody | none needed | record custodied between epochs |

## The eigen arc, complete

```
EIGEN-MAC          verification-by-evolution — self-verifying object
EIGEN-LAYER        inside the hybrid — duty-split: verify without read access
EIGEN-HEARTBEAT    evolution AS verification — freshness/anti-rollback
PROVENANT-SESSION  all three on one object — the key carries its certificate
```
