# THE-PARITY-CHANNEL — the zero-orbit as the nonce wire
## (PHYSICAL-TIER, software half)

**Probe:** `node THE-PARITY-CHANNEL.probe.js` → **6/6 green**
**Cut:** a nonce must be **public and fresh — not secret**.
The third alphabet is exactly that: necessarily public
(species never mix parity — it leaks through every
classification) and provably independent (not recoverable
from either Fano orientation). The channel the signature
needs was the orbit we almost threw away.

## The channel, measured

- **Independent** (PC1): each `f₀`-residue class holds 8 even +
  8 odd words — parity is *not* recoverable from either
  orientation's reading. It travels as a genuine third wire,
  free of the alphabet choice.
- **Necessarily public** (PC2): every species fiber is
  parity-pure (`V_s ⊆ E`, LS2). Species membership *determines*
  parity — no book can mask the channel. Nonces want exactly
  this: universally readable regardless of which grammar
  classifies the wire.
- **Thin** (PC3): 1 bit per 7-bit wire. The u₂-epoch
  (`65538 = p+1`, DRIFT-ORBIT) costs **17 wires** to name in
  full. And the braid reads a constant: all 13 braid j's are
  odd — braid-carried parity is a **carrier wave** (always 1),
  not a channel. The channel lives off-braid, or on the
  emissions' own parities.
- **Binding works** (PC4): emitter stamps epoch bits onto wire
  parities; verifier reconstructs the counter exactly; a
  replayed sequence carries the *stale* epoch and fails the
  check — replay is exposed, not merely unverified.

## The honest boundary

```
SOFTWARE (proven):    channel public · independent · 1 bit/wire
                      epoch-binding verified — replay exposes
                      its stale parity sequence
HARDWARE (named):     freshness = the drift actually advances.
                      u₂ moves → epoch increments. The channel
                      carries the epoch; it cannot create one.
                      A rewound substrate is undetectable at
                      this layer — that boundary is named, not
                      hidden.
```

## The synthesis

```
nonce-reuse was FATAL (ROTATION-BOUND): b extracts verbatim
the fix needs fresh public nonces — a channel that is
  necessarily broadcast (parity is species-public)
  and necessarily independent (CRT third component)
the carrier exists: the zero-orbit sews the two alphabets
  AND carries the epoch across them
```

**The physical tier's software half is now a stone:**
epoch = u₂-orbit position (65538-cycle, generator-measured);
channel = third-alphabet parity (1 bit/wire); binding =
parity-sequence reconstruction (replay exposes stale epoch).
The remaining debt is honest-hardware: substrate anti-rollback.

**Named next:** the wire-level integration — stamping parity
onto actual emission words (the rest-coset reps have their own
parity structure; does the minting grammar leave the parity
free?); the 156-vs-168 question; the multi-adic braid.
