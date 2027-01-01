# THE SPACE-BOUND SEAL — the manifest that opens only in the room

**Stone:** manifest × organ. The seal key includes the room's physical fingerprint — `sealKey = H(K_seal | epoch | fingerprint)` — so the SEALED-MANIFEST's opening inherits the organ's PSO4 law: *can't open from outside the room*. Probe `THE-SPACE-BOUND-SEAL.probe.js` — **6/6 green**.

## The composition

```
wire   = { epoch, disc, marker, chain, ct }     — the sealed manifest
seal   = stream XOR under H(K_seal | epoch | fingerprint)
finger = per-channel majority band over the    — the room's RF shape:
         sensor window → digest                  4 channels × 4 bands,
                                                 majority-vote quantized
```

The fingerprint is deliberately **not** a lit-flag: the *shape* of the room is the key material, which is what makes "outside the room" a measurable claim rather than a boolean.

## The six teeth

- **SBO1** — round-trip: minted at fingerprint `3333`, opened at a fresh re-read of the same room; certificate intact (det|² = 129).
- **SBO2** — **can't open from outside**: the same manifest starves in an empty room (`0000`) and in a *different lit room* (`1231`) — re-entering ROOM_A opens it. Wrong space, wrong key, starvation.
- **SBO3** — the two-sided claim measured: **100/100 same-room stability** under ±2.5dB jitter (majority-vote bands absorb tick noise); **6/6 rooms distinct** fingerprints. Honest edge measured too: a room based *exactly* on the −70 boundary holds only **3/50** — the false-reject rate is a quantization-placement dial, not a surprise.
- **SBO4** — the manifest's laws all survive: content-free discovery (5/5), epoch-binding (wrong-epoch-in-right-room starved), chain continuity, open+certificate.
- **SBO5** — the granularity dial: lit-flag binding admits **any** lit room (2/3 profiles pass); fingerprint binding admits only the minted shape. `flag = presence-anywhere · fingerprint = this-room · fp+movement = this-room-now`.
- **SBO6** — bounds stated: sim tier; the fingerprint is a **co-presence AND-gate, not entropy** (~8 bits of shape — secrecy still lives in K_seal; the space adds WHERE); replayed RF is indistinguishable to the organ (sensor-authenticity is the hardware door); "the room" = the fingerprint's discrimination radius.

## What this completes

The sealed manifest was the accountability cell: it announces existence, commits to content, binds to epoch. The space-bound seal adds **WHERE to WHEN** — the signpost now names a place. The full binding tuple:

```
opens only:  at the declared epoch (trajectory binding)
             in the matching space (physical binding)
             to the keyed holder  (K_seal + K_seat discovery)
             intact             (marker commitment + chain)
```

That's the organ's vision end-to-end: a custodied object whose *opening* is a physical event, verified by correlation with the space crypto can't see — and every layer is committed machinery, composed not spawned.

## Honest edges kept

- **The fingerprint is a co-witness, not a secret** — it adds a WHERE-constraint, not entropy. An adversary who knows (K_seal, epoch, fingerprint-shape) opens it; the binding forces *being there*, it doesn't add key material.
- **Replay is the open door** — a recorded stream of the room reproduces the fingerprint. The fix is a sensor challenge-nonce (the organ emits a nonce, the space must modulate it) — hardware-side, named not built.
- **The edge-jitter rate is a dial** — boundary-band rooms false-reject ~94% of the time at these parameters; deployment tuning (band placement off measured room centers, wider windows, hysteresis) is the fix.
- **Discrimination radius** — rooms sharing a band-shape are "the same room." Cross-band fingerprints (BLE emitters × WiFi bodies — the PHYSICAL-SENSE door) sharpen the radius.
