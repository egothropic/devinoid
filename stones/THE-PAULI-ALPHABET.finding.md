# THE PAULI ALPHABET — the descriptor gains a type dimension

**Probe:** `THE-PAULI-ALPHABET.probe.js` — 5/5 green.
**Tier:** derived + measured.
**Answers:** the measured boundary of THE-FANO-RETINA (128 binary
patterns → only 10 signature classes) and THE-RECOGNITION-BANK
(the bank is exactly as fine as the alphabet).

## The upgrade

Binary descriptor → **Pauli descriptor**: each cell now carries a
4-level letter `{I, X, Y, Z}` — a Pauli tensor factor — so the
patch is a **Pauli word on the Steane block**, and the descriptor
is the full syndrome *pair* `(H·x, H·z)` — two Fano centroids, one
per Pauli axis. The block's own syndrome space is `64` addresses —
**the same space the genie's 128 conserved readings index**: the
retina and the memory bank now speak one alphabet.

## What was measured

**PA2 — locate AND type.** A single-letter defect yields one of 21
distinct nonzero syndrome pairs: `X→(p,0)`, `Y→(0,p)`, `Z→(p,p)` —
the descriptor names **where** the defect is **and which kind**,
in one read. The binary retina located only.

**PA3 — the census.** Over all `4⁷ = 16384` patch-words:

```
distinct orbit signatures:  300     (binary alphabet: 10 — 30x finer)
weight-resolved classes:    w0:1  w1:6  w2:30  w3:131
                            w4:241  w5:269  w6:271  w7:227
max class size:             72      (uniform-ish, not spiked)
```

Richer words read finer — the alphabet's discrimination grows
with content, the shape a good descriptor should have.

**PA4 — the bank, unchanged.** The pack → shed → deposit wiring
carries the new descriptor bit-exactly; recognition is still
conservation-match. No bank code changed — the memory's conserved
charges and the retina's letters were already one alphabet.

## What this fixes and opens

- **Fixes:** the 10-class ceiling measured in THE-FANO-RETINA and
  flagged at THE-RECOGNITION-BANK. The recognition library is now
  30× finer — same organs, same laws, a bigger alphabet.
- **Opens:** cells are now *4-level pixels* — the first gray step
  toward the named gray-scale layer (multi-bit intensity now has
  a lawful seat: the Pauli letter IS a 2-bit gray).
- **The honest boundary moves, not vanishes:** 16384 words → 300
  classes still aliases (~55:1); finer signatures are the next
  axis (interval-typed features, multi-ring patches).
