# THE-SIGNATURE-BILL (the finding)

*verified* — green probe: `THE-SIGNATURE-BILL.probe.js` (7/7) — run from
`voodoo_chess_club/` (needs `exact-fiber.js`).

The exchange triangle's last side: a deployed signature-round priced in the
structural bill units (ripple depth) from CARRY-DEPTH.

## The bill, metered

Wrapping `mmul`/`matVec` to count every integer add's carry-ripple at depth 54:

```
keygen(54):      ~5–7K ripple-stages   (adds ~8.6K · muls ~9.2K)
sign (32 rounds): ~46K ripple-stages    (adds ~55K · muls ~73K)
verify:          ~8–12K ripple-stages  (~4× cheaper than sign)
deepest single ripple: 9–11 stages · mean 0.83/add
```

## The asymmetry — a protocol-level fact (SB2)

**The carry bill is ~78% on the signing side.** Verify does column-extraction
(`act` — zero adds) plus a `matVec` on bit-0 rounds only. The protocol's
arithmetic is asymmetric by construction: the signer walks the group (mmul chains),
the verifier mostly extracts and compares canonical data. The hidden sector's
cost lands on the party who holds the private word — matching the crypto
asymmetry at the arithmetic level.

## Where it concentrates (SB4)

**~85–89% of the sign bill is nonce generation** — the 32 `randWord(8..12)`
commit products, not the key material. The protocol's security parameter
(ROUNDS = soundness rounds) is *literally* its energy parameter.

## The exchange rate (SB3) — honest

```
~46K ripple-stages   ≈ ~4ms sign (DI4 measured) ≈ ~40mJ at ~10W net
                   → ~870 pJ per ripple-stage
```

**But the ALU is not the bill.** At ~3 nJ/add (CARRY-BILL-II measured), the
55K adds would cost ~0.17 mJ — **the carry ripples are ~0.3% of the measured
bill**. The 4ms is VM-dominated: Int16Array allocation, canonicalization
scans, JS dispatch. The structural bill counts the arithmetic's hidden chain;
the carrier pays mostly elsewhere.

## The three-stone energy arc, closed

```
CARRY-SECTOR:    hidden sector exists (x&y, gauge-variant, ≤88% of mass)
CARRY-BILL II:   op-level joules unresolvable (carry-lookahead, ±40% noise)
CARRY-DEPTH:     bill exact in ripple depth (1–4 braid, 8 max, gauge-variant)
THIS STONE:      full signature-round = ~46K stages · ~78% signing-side ·
                 ~85% in nonces · ALU ≈ 0.3% of measured joules
```

## Honest bounds

- Stage counts vary with random-word sparsity (keygen 4.8K–7K across runs);
  means are stable.
- The ~870 pJ/stage is a *wall-clock-equivalent* — it attributes all measured
  energy to arithmetic uniformly, which the 0.3% figure corrects. The true
  carry-joules are sub-mJ; the bill is structural, the joules are VM.
- Verify asymmetry (~4:1) depends on the bit distribution (~half matVec rounds);
  it's protocol-inherent, not fixed-point.

*Named next: the nonce-dominance suggests a real optimization — precomputed
nonce pools cut ~85% of the sign bill. Whether the pool precomputation is
safe (nonce reuse) is a protocol question, not an arithmetic one.*
