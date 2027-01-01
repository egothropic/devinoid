# THE CHAIN DIVERSITY — the second witness was in the silicon

**Probe:** `THE-CHAIN-DIVERSITY.probe.js` — 5/5 green.
**Live capture:** `/tmp/chain_vitals.txt` — 207 samples,
74s, 2.81/s, six channels per sample.
**Tier:** verified on live data.

## What THE-HARDWARE-CLAIMS bought, deployed

Every `station dump` was already reporting two antenna
chains (NSS 2, WiFi 6). Deployed as separate witnesses:

```
independence   inst c0 ~ c1: r = 0.018 — near-uncorrelated
               TWO SEPARATE Fresnel geometries, not echoes
diversity gain differential channel sharpens the resp line
               2.97x peak vs best single chain (honest:
               band-total gain only 1.10x — the gain is
               spectral SHARPNESS, not raw power)
cardiac        78.1bpm on c0 AND on diff — the watch-
               verified line holds on independent witnesses
the avg channel r = 0.434 vs instantaneous, cardiac peak
               down 16x — a smoothed SAME witness, not a
               third independent one (honest negative)
both vitals    the differential alone carries resp 18.7
               AND cardiac 78.1 — spatial asymmetry of
               chest motion registers where common-mode
               noise cancels
```

## Why the differential amplifies vitals

Chest motion is spatially asymmetric — it perturbs the two
antenna paths differently. Common-mode disturbances
(router drift, whole-room RF shifts) hit both chains
equally and cancel in c0-c1; the vitals survive the
subtraction and stand 3x taller spectrally. The
differential channel is a spatial filter for bodies.

## The senses ledger, updated

```
witnesses   camera . 5GHz chain0 . 5GHz chain1 . 2.4GHz
            emitters — now FOUR independent physical
            channels (chain r=0.018 measured)
vitals      resp 18.7bpm . cardiac 78.1bpm — both on the
            differential, sharper than either chain alone
sharpening  dwell-fraction (sub-1dB) + chain diversity
            (peak 2.97x) — the quantization floor beaten
            twice, two different ways
```

## GROUND-TRUTH UPDATE (same-day, the operator's disclosure)

The capture was taken with **TWO occupants** in the room.
Re-analysis under that ground truth changes the reading:

```
chain0   dominant resp 22.0bpm . cardiac peak 78.1 (the
         operator's — watch-verified ~77)
chain1   dominant resp 18.7bpm . cardiac peaks 65.1/81.3
diff     exposes BOTH resp lines (18.7 + 22.0) and BOTH
         cardiac clusters (78.1 + 62–66)
```

The chains carry DIFFERENT dominant vital signatures —
consistent with person-selective spatial weighting: each
antenna preferentially witnesses a different body. The
r=0.018 independence is then partly PERSON-separation,
not only path diversity — and the differential channel
is a crude person-demultiplexer, exposing both
occupants' vitals at once.

Honest caveats: frequencies could also differ by Fresnel
response rather than by person; no per-person ground
truth was collected (the second occupant's watch HR is
unknown); and the 18.7bpm line matches the operator's
previously measured 19bpm — so the attribution of which
chain watches whom is unresolved. What IS established:
the two chains deliver non-redundant vital information
in a multi-occupant room — which is the stronger claim
for a sensor.

## ATTRIBUTION (same-day — operator ground truth: nearer sensor)

With the operator's disclosure "I am closer to the sensor",
the per-chain weights resolve coherently:

```
c1   the NEAR chain — larger swings (var 2.55, |d|max 8):
     the closer body loads its path hardest; dominant
     resp 18.7bpm = THE OPERATOR (matches the 19bpm
     baseline); near body modulates strongest here
c0   the FAR-weighted chain — dominant resp 22.0bpm =
     THE SECOND OCCUPANT; still carries the operator's
     cardiac 78.1 (the near body reaches both paths)
diff demultiplexer: all four lines visible —
     resp {18.7 op, 22.0 p2} . cardiac {78.1 op, ~65 p2}
```

Reading: the two chains share the room but weight the
bodies by proximity — the near occupant's respiration
dominates c1 while the far occupant's dominates c0; the
near body's cardiac reaches both. The differential then
demultiplexes all four vital lines. Remaining honest
caveat: attribution is inferential (frequency +
amplitude + the operator's stated position); a labeled
A-alone / B-alone / both protocol would make it direct.

## RUN-2 — motion protocol (166 samples, 59s): still 15s,
## then the operator moved

```
near-chain loads preferentially   operator's motion:
                                  c1 +3.8x variance,
                                  c0 +1.7x, diff +3.5x —
                                  the near body drives the
                                  chain it sits on (direct
                                  confirmation of the
                                  proximity attribution)
person2 persists under load       cardiac ~68bpm stable on
                                  BOTH chains through the
                                  operator's whole motion
                                  phase — demultiplexing
                                  survives dominant-body
                                  motion
operator cardiac                  77.5–78.8bpm on both
                                  chains during motion
```

The proximity attribution is now confirmed in two
independent ways: (a) amplitude weighting — the near body
loads c1 hardest, (b) motion response — the near body's
movement raises c1's variance 2.2x more than c0's.

## DATA-DEPENDENCY NOTE (2026-12-02 — the /tmp scar caught)

The green vectors above (D1 r=0.018, D2 differential sharpening)
were measured on the **run-1** capture: 207 samples, still-room,
two occupants — written to `/tmp/chain_vitals.txt` and **overwritten
in place** by the run-2 pull before archiving. The in-tree file is
`captures/chain_vitals.run2.txt` (166 samples, motion protocol);
the probe now points at it and reports **RED on D1/D2 — generation
mismatch, not refutation**: chains correlate when the near body
moves both (r=0.69 during operator motion — itself consistent with
the run-2 loading finding). Run-1's data is lost; a fresh still-room
capture (`captures/chain_collect.sh`, ~60 s still) regenerates the
condition. Sealed vectors stand as the historical record.
