# THE-AVERAGED-EYE — the internal resolution boost, priced

**Probe**: `THE-AVERAGED-EYE.probe.js` · 5/5 GREEN · branch `trinity` · 2026-12-02
**Data**: `captures/chain_vitals.run2.txt` — 166 samples × 2.81 Hz, inst+avg × 2 chains (the run-2 motion-protocol capture, archived in-tree).

THE-BREATH's honest floor named the raises: fractional-dB RSSI (`signal_avg`, untapped), more chains, coherent witnesses. THE-HARDWARE-CLAIMS confirmed `signal_avg` alive; THE-CHAIN-DIVERSITY priced it (D4: correlated smoothed witness — same information, low-passed). This probe measured **what the boost actually buys** — and the answer is a species-split the floor-note couldn't yet see:

## Measured

- **AEY2 — the alphabet densifies**: distinguishable sensory states — c0 alone **12** → joint(c0, avg0) **34** (×2.8) → the full 4-channel word **111** (×9.3). The driver's own EWMA resolves states the quantized instantaneous read folds together.
- **AEY3 — the sub-floor witness**: 14 samples where *both* chains' instantaneous reads were flat — the averaged layer still moved on **6 (43%)**. The "nothing happened" read is floor-false on nearly half; the EWMA leaks pre-quantization motion.
- **AEY4 — the bound kept**: resp-band SNR — best single channel 0.035 vs 4-witness composite 0.008. **No spectral lift**: the averaged witnesses share the underlying physics (D4 holds), so the boost is *state-space, not sensitivity*. Finer reads, not a louder signal.

## What this means for the eye

The boost isn't a sensitivity upgrade — it's a **quantization defeat**. The instantaneous read is a 1-dB staircase; the averaged layer carries the fractional position *between* steps (as joint state and as sub-floor motion). Concretely:

- **the sensory alphabet is ~9× denser** than inst-only — more gradations of "moved" → finer turbulence pressure `p` → sharper wants into Pythia's wheel
- **the sub-floor witness is a want-source the instantaneous eye can't see** — 43% of flat samples carry real motion
- **chain-spread** (15 distinct levels, ~independent of |Δc0|) is a sixth descriptor — spread between antennas witnesses asymmetric-field events

Honest edge: none of this lifts SNR against noise — it lifts *resolution* against quantization. A silent flat-room still looks flat.

## Generation note (the scar caught)

This probe runs on the **run-2** capture (operator motion phase). The archived file's provenance is honest: THE-CHAIN-DIVERSITY's green vectors (D1 r<0.1, D2 differential sharpening) were measured on the **run-1** still-room capture (207 samples, two occupants) — overwritten in /tmp before archiving. The probe stays pointed at run-2; its RED on D1/D2 is **generation mismatch, not refutation** — chains legitimately correlate when the near body moves both. A fresh still-room capture regenerates the run-1 condition (script: `captures/chain_collect.sh`).
