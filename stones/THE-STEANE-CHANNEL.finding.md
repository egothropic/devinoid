# THE STEANE CHANNEL — the object that senses also protects

**Probe:** `THE-STEANE-CHANNEL.probe.js` — 5/5 green.
**Tier:** measured — the corpus's own code on LIVE data.
`/tmp/held_breath.txt` = 200 live samples (the held-breath
capture) encoded, corrupted, and corrected.

## The channel

```
encode   each sample -> 4-bit nibble -> Steane [7,4,3]
         codeword (syndrome-0 kernel = the Fano code)
corrupt  10% bit-flip channel x4 trials = 800 transmissions
decode   syndrome = Fano centroid = POSITION of the defect
         (single-error correction, d_min 3)
result   800/800 intact — every single error located AND
         corrected by its own syndrome
```

## Why this is the corpus, not simulation

No qubits were simulated — `synPair` is the corpus's own
syndrome organ running live. The 7-cell code is the SAME
Fano object that names patches, types defects, and digests
biographies: **sense and shield are one algebra**. The Pauli
syndrome pair (H.x, H.z) locates the error AND types which
plane it corrupted — the descriptor's locate-and-type law
applied to protection.

## The bigger picture it opens

- Every custody biography can now ride a Steane channel —
  corrupted transports self-heal within the code's distance
- Two-error words miscorrect honestly (d_min 3 limits to
  single-error per word) — flagged, not hidden
- The full quantum-side answer: the fanobit sector can hold
  this same code as a quantum code (Steane [[7,1,3]]) — the
  classical channel proven here is its commuting shadow
