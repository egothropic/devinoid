# THE HYBRID WIRE — winding outside, fiber inside: unrecognizability restored

**Stone:** the answer to FIBER-DIALECT's measured edge (FD6: the image-wire is fingerprintable — v₀ coordinates dyadic ≤2³). The hybrid nests the fiber dialect *inside* a standard winding dialect: the public wire is ordinary dialect traffic, the braid material rides in ciphertext. Probe `THE-HYBRID-WIRE.probe.js` — **5/5 green**.

## The nesting

```
L0 wire        { winding(ct), ct }              — standard dialect shape
L1 ct plain    { v0, ct_inner, tag_inner }      — the fiber wire, verbatim
L2 ct_inner    { fiber index, message }          — the payload tiers
```

Each layer independently keyed (K_OUT / K_IN). The fiber dialect runs verbatim inside — same encode/decode, same consistency law — just relocated from wire to ciphertext.

## The five teeth

- **HW1 — the outer shape.** `{winding:32B, ct}` — two byte fields, no f64, no S⁷ point. Indistinguishable in shape from standard dialect traffic.
- **HW2 — round-trip through both layers.** 100/100: outer unwrap → inner consistency (`b·e₀ = v₀`) → payload + fiber index.
- **HW3 — layer independence.** Outer-key-only adversary: unwraps to v₀ + opaque ct_inner → 50/50 starved at the payload. Inner-key-only: 50/50 can't even unwrap the outer — v₀ unreachable. **Single-layer compromise never cascades.**
- **HW4 — tamper caught at both layers.** 50/50 outer (winding rejects), 50/50 inner (tag rejects).
- **HW5 — the fingerprint is gone.** Naked fiber wire: **1064/200 dyadic-flagged**; hybrid ct: **0/200**. The braid-shape signature exists only inside the ciphertext.

## The kept scars — two real fixes the stone demanded

- **Tag granularity.** First HW4 showed 0/50 outer tamper caught: a 1.9e-9 corruption of v₀ passed because `tagOf` rounded coordinates at ×1e6 — `0.5` and `0.5000000018553692` hashed identically. Fixed by hashing the **exact f64 bit pattern**. Lesson for the corpus: integrity over geometric objects must hash bits, not quantized values — *any rounding in the MAC is a tamper window*.
- **Unchecked MAC.** The outer winding existed on the wire but `outerDecode` never verified it — an integrity field that was decorative. Fixed: winding verified before decryption. A MAC that isn't checked isn't a MAC.

## The honest accounting

- **What the hybrid buys:** unrecognizability restored (no braid signature on the wire) + defense-in-depth (independent keys; either layer alone survives the other's compromise) + the fiber dial preserved (the inner dialect is untouched).
- **What it costs:** the fiber dialect's *public* structural consistency — in the naked wire, any observer could verify v₀ was a real braid image; buried in ct, that check is receiver-only. The corpus's "anatomy is its own MAC" still works, just privately.
- **Nesting is conservative:** inner key compromise exposes the fiber layer while the outer stands, and vice versa — no cross-layer amplification, good and bad.

## The stack's wire menu now

```
winding-wire   serializes the object — recognizably dialect-shaped
image-wire     projects it — dial-shaped, dyadic-fingerprinted
hybrid wire    winding outside, fiber inside — unrecognizable AND layered
```

The corpus now has a wire for each threat model: speed of structure (winding), tunable ambiguity (image), or the maximally boring wire carrying the maximally strange payload (hybrid).
