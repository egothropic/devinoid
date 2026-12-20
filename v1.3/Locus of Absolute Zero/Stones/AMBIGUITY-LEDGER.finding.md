# AMBIGUITY-LEDGER — the exact miss predicate, the closed-form visibility law, and the stratum census

**Status: VERIFIED — `node AMBIGUITY-LEDGER.probe.js` → 5/5.** The
three open edges of STRATA-LAW, resolved.

## AL1 — the exact miss envelope (edge 1, closed)

`frameWs_c(j)` and `frameWs_1(c·j mod p−1)` differ ONLY through
`mj` — the count-array reads are exact by substitution. So the
entire discrepancy is one number:

```
δ(j,c) = m0·( invMod(cj) − c⁻¹·invMod(j) )  mod (p−1)
```

and the kernel reads `mj` only through `{2mj mod e ≤ 4096}` — the
`s4` parity channel is dead at every frame (`m0 = ind(2)` is even
at every frame since `p ≡ 1 mod 8` ⟹ `2` is a QR).

```
miss  ⟹  δ mod 2048 ≠ 0        — 100%, zero exceptions,
                                 all 8 frames × 3 gauges
```

The miss-envelope is *exact* in the necessary direction: no
invisible discrepancy ever lands.

## AL3 — sufficiency is absorption-limited (the honest half)

`δ ≠ 0` does NOT always land as a miss — sufficiency runs
`{100, 66, 8, 87, 85, 43, 68, 15}%` by frame. The kernel's own
annihilator room (the `(d,t)` mass of KERNEL-LATTICE/BINARY-MASS)
absorbs some shift-changes: a visible δ perturbs `foldB`'s shift
but the `unitsum` can still collide. The absorption depth — how
much δ a frame swallows — is a frame datum, ranging from
sufficient-always (Fermat trivially) to 8% (114689). **The
complete account: miss ⟺ δ-visible AND the perturbation escapes
the kernel's absorption; the envelope is exact, the landing is
the kernel's own room.**

## AL2 — the closed-form visibility law (edge 3, closed)

```
M(d) = m0·(p−1)/d ≢ 0 (mod 2048)   ⟺   v₂(m0) + a − v₂(d) < 11
```

Zero exceptions across every stratum at every frame. The
visibility threshold is pure 2-adic accounting: a stratum's
ambiguity is kernel-visible iff its quotient modulus retains
fewer than `11 − v₂(m0)` factors of 2. Fermat (`v₂(m0)=11,
a=16`) → no stratum visible. `q>1` frames (`v₂(m0) ∈ {1..4}`)
→ deep strata visible. The "scramble map" is now a formula, not
a measurement.

## AL4 — the stratum census (edge 2, opened not closed)

Distinct-kernel counts per stratum (window-restricted):

```
Fermat:  d1:149   d2:1  d4:1  d8:1  … d512:1   (149+7 = 156)
         — the ideal-chain species ARE the even strata, verbatim:
           one kernel per stratum.

q>1:     anatomy REDISTRIBUTES — the unit stratum is not always
         richest: 12289 → d3:130, d4:84, d6:51 (d1 below top-5);
         86017 → d3:113; 114689 → d4:102. Species spread across
         the ideal lattice; the q-divisor strata carry real
         partition structure — a genuine "species anatomy of the
         quotient," not a corruption zone.
```

## The completed account of gauge failure

```
K_c(j) = K_1(c·j mod p−1)   fails  ⟺   δ(j,c) visible  AND
                                       escapes absorption

δ = 0 identically on units (true inverse) and on strata whose
ambiguity m0·(p−1)/d vanishes mod 2048 — the two named channels
of STRATA-LAW are now ONE ledger entry: δ is the discrepancy,
M(d) its stratum-level bound, v₂(m0)+a−v₂(d)<11 its closed form.
```

## Tiers

- **Proven-grade**: AL1 necessity (0 exceptions), AL2 formula
  (0 exceptions), Fermat stratum-census anatomy.
- **Measured**: sufficiency/absorption curve per frame; stratum
  census numbers at q>1.
- **Open**: the absorption predicate (which visible δ's escape —
  presumably δ's 2-adic height vs the deepest window e that
  registers it); the quotient-census structure per stratum
  (does stratum d carry the U((p−1)/d)-orbit tower?); whether
  the stratum-redistribution law at q>1 has a closed form.

`AMBIGUITY-LEDGER.probe.js` — δ-predicate necessity+sufficiency,
M(d) closed-form verification, per-stratum kernel census.
