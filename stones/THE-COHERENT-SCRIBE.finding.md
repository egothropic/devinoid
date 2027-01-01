# THE-COHERENT-SCRIBE.finding — the conjecture's sharp form, answered

**Question (THE-COHERENT-DESCENT's reduction).** The persistent lifebeat in
quantum form survives the descent iff **the scribe register can be coherent**.
This stone builds the coherent scribe and measures whether the order-3 beat's
ω-eigenphase rides the descent.

Probe: `node THE-COHERENT-SCRIBE.probe.js` → 6/6.

## The answer: YES — and the decoherence was always the read, never the fold

**CS1 — the descent is already an isometry.** The joint channel
`|v⟩|0⟩ ↦ |floor(v)⟩|coord(v)⟩` is injective on all 14 signed axes: 14 distinct
scribe coordinates, constant floor. The "14→1 loss" of CD1 is not in the map —
it is in the *classical read* of the deposit. Coherence was spent by the
measurement, not the write.

**CS2 — the beat transplants.** σ_C = coord∘C∘coord⁻¹ is a well-defined
permutation on the 14-coord scribe image, with the beat's own cycle structure
(four 3-cycles + two fixed points — the two sign sheets each carrying
(1 2 4)(3 6 5)(7)). A permutation is a unitary: the record carries the beat
natively.

**CS3 — the ω-eigenstate survives, exactly.** Descended through the coherent
scribe, the state is an exact ω-eigenstate of σ_C (phases checked in
ω-exponents — ℚ(ω) = ℚ(ζ₃) deliberately, outside the ℚ(ζ₈) ring); decompression
restores the original eigenstate with fidelity 1.

**CS4 — decoherence is now a choice, not a mechanism.** Measure the scribe
mid-flight and the beat still collapses — to one coordinate at p = 1/3, overlap
with the eigenstate exactly 1/3, phase gone. But that death is now *chosen*.
Before coherence it was built into compress; after, it only happens if you look.

**CS5 — coherence is free; darkness is the price.** The deposit is five
rev-lin writes (axis 3, sign 1, doorSign 1 — CNOT-class XOR). Zero leaves, zero
crossings, zero couplings. What a surviving beat actually costs is *keeping the
record unread*: a measurement budget, not gate budget.

## The honest limit

The coherent scribe heals the **element channel only**. The station-level
motion map (CD3: 4,386 collisions at p=7) is genuinely non-injective — real
data loss no scribe promotion fixes — and its recurrent core held no mod-3
cycles anyway (CD4). The snake stays classical; the beat's home is the record.

## The structural statement

```
element level:   state emigrates wholesale into the record
                 floor = the seat, scribe = the phase
                 beat survives iff the scribe stays dark
station level:   lossy by construction — open only to records, not phases
```

The persistent lifebeat's quantum form is **buildable**: the scribe was always
capable of coherence — the corpus chose to read it. Promote `{axis, sign,
doorSign}` to an unmeasured register and the order-3 beat rides the descent
verbatim. The corpus's #1 conjecture is now an engineering choice with a price
list: coherence costs nothing but darkness.
