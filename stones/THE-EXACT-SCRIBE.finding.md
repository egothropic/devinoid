# THE-EXACT-SCRIBE — finding (6/6 GREEN)

The rewiring stone: `exact-scribe.js` is now **load-bearing organ
machinery** — the coherent-scribe's crypto path on the deployed
exact substrate (ℤ[ζ₇] 6-tuples → ℚ(ζ₂₁) pairs), and a probe that
runs mint → certify → eigen-verify → evolve → tamper →
health-check **with no epsilon anywhere in the file**.

## What end-to-end exactness measured

| check | result |
|---|---|
| XS1 | the exact mint produces **the same record** the f64 scribe mints — max gap 4.4e-16 = f64's own rounding. The objects were always these; the container was approximate |
| XS2 | provenance decidable: minted det ≡ **44** (integer); product material ≡ 0 — `det ≠ 0` needs no `>1e-9` |
| XS3 | eigenresidence **≡ 0** — verify-by-evolution with integer zero, not a window |
| XS4 | tamper cliff: legit 0, +1-component tamper → 1. **Nothing between.** |
| XS5 | 12 epochs → 12 distinct trajectory positions; stale replay = exact inequality |
| XS6 | duty-split health check decidable at all 8 epochs — `{eigen, certified}` as booleans, no payload read |

## The small finding inside the stone

XS5's first version failed on a *modeling* error, not arithmetic:
position tracked as the key-set is **permutation-invariant by
construction** — identical every epoch. Position in the corpus's
sense is the trajectory *content* (drift changes values each beat).
The exact register forced the distinction the f64 tolerance had
hidden: 'same object' now means canonical content equal, exactly.

## What the substrate provides (the module)

```
Z[ζ7]      z6 zAdd zMul zEq zOrd      — drift & deposits
Q(ζ21)     qAdd qMul qSub qEq qMag    — the full cell field
records    mintJointE corrMatrixE qDet3 certifiedE
           evolveE eigenResidE driftE epochE
           organCheckE recordEqE       — organ-facing, decidable
```

`zOrd` — the degenerate-drift scar's closure as an API: primitivity
is a *computed order*, so a ζ=1 parameter is a **failed predicate at
mint time**, not a silently green ratchet.

## Status of the claim

- **Deployed, not just available**: future stones `require` this
  module; the f64 crypto path is now the *display layer* (qF64 is
  exported for logging only — never a predicate).
- Still open within the layer: the ζ-drift keeps its ≤21-cycle
  (the aperiodic rational-rotation upgrade is the next named stone);
  the braid/fiber dialect rewiring onto BigInt-dyadic machinery is
  its own port (census machinery exists).
- The sensor stays approximate — correctly, by nature.

**Ground:** `exact-scribe.js` · `THE-EXACT-SCRIBE.probe.js` (6/6) ·
builds on THE-EXACT-REGISTER (6/6), THE-STAGED-LIFTS (8/8)
