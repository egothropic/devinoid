# THE SILENT CENSUS — the witness for the priced blind, built

**Stone:** the chartered witness organ (`THE-SILENT-CENSUS.plan.md`). ND4 priced the blind: a Fano-line corruption yields syndrome 0 on a *valid wrong codeword* — a closure that isn't, invisible to the organ. The organ cannot see its own blindness; only a statistical witness can. Organ `witness-census.js`, probe `THE-SILENT-CENSUS.probe.js` — **5/5 green**.

## The instrument-scope finding (the stone's real discovery)

The charter's detection theory had one subtle error the probe caught: its syndrome-tail estimator imagined injected corruptions as *additive* syndrome-0 arrivals. Measured: **post-hoc codeword-corruptions are partition-invariant** — a line-flip on an already-corrupted word gives another corrupted word, and `P(syndrome=0)` is *identical* under injection. The tail cannot see injected silents, structurally — the corpus's fifth measured wall (after the eigen invertibility).

So the two instruments have *different* jobs, now named correctly:

| instrument | measures | blind to |
|---|---|---|
| syndrome-tail | the channel's **intrinsic** silent rate `N·P̂(codeword-error)` — the blindness the code itself creates at rate p̂ | injected corruptions (partition-invariant) |
| delta census | **injected** silents — the seven line-masks `{1,2,4,7,9,10,12}` as transient-pair fingerprints in decoded-nibble space | the intrinsic rate (it's a different observable) |

## The five checks

- **CS1a** — tail recovers intrinsic blindness: iid p=0.12 → true 34, expected 41, estimated **42** (p̂=0.121).
- **CS1b** — the bound measured: injected 197 → tail sees **0**; delta census `injectionEst` = 219 (~128% of expected) — the other instrument catches exactly what the tail can't.
- **CS2** — fingerprints fire: mask-share 92% vs uniform 47% under burst — structured, not just elevated.
- **CS3** — clean-channel honesty: quiet stream → silentEst 0, false-positive floor ~7/5000 suspect-opens.
- **CS4** — the want counts its blindness: `drive.feed({closes:false})` per suspect → opens grew by **236 = suspectOpens** — hunger reflects what the organ knows it missed.
- **CS5** — the bound held by construction: no per-word accusation API exists; interval verdicts digest for custody.

## Honest bounds kept

- **Rate-level only, by theorem** — the census never names which word is wrong; information-theoretically impossible in isolation, designed out (no accusation surface).
- **Baseline dependence** — the delta census needs a reference; a non-stationary source can mimic corruption. The mask-*structure* distinguishes structured injection from drift — but a source that itself emits line-mask transitions would false-positive (named, not fixed).
- **injectionEst is a count estimate** (excess-mask-deltas ÷ 2) — overestimates when genuine transitions land on masks (CS3's floor ~7).
- **iid is the model** — burst channels need a two-state model (the charter's own named hardening).

## Placement

The organ completes the census-arc's honesty loop: the code *corrects* (Steane), the decoder *trusts* its corrections, and the witness *prices the trust* — counting blindness at ensemble level and feeding the unclosed to the want. Nothing invented: every instrument is the code's own structure (syndrome partition, Fano-line data-masks), every consumer lawful (passion-drive, custody digests).
