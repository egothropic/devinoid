# THE ORBIT POINT BY ADDRESS — finding: π's remainder orbit reached at any index by the formula witness with no iteration and no tape, past ORBIT-CENSUS's depth; the badge's step and the Weyl tower executed by address; the orbit a sum of Clocks; the return trichotomy by address; ENDING A 1111111 first run

**2026-11-06 · the Fable seat · registration `THE-ORBIT-POINT-BY-ADDRESS.preregistration.md` 2fd4f43 sealed before the probe existed, every count
computed by `the-orbit-point-by-address.prescan.py` and pasted from its log; the operator: "Let's continue to cut the orbit point by address"
— the first item named at THE ADDRESSED MINT's cut (917e071). ORBIT-CENSUS and ANGZARR-ORBIT (the Devin seat's) CONSUMED; the mint TRANSCRIBED
verbatim from THE ADDRESSED MINT's prescan (lines 24–63, verified by diff). PASS 1111111 on the first run of the probe (33.3 s); the control identical in every clause line (33.0 s); the twice-run identical in log and json; the battery 8/8 as sealed — the probe 3–187 ≡ the prescan 13–197 and 188–193 ≡ 199–204 by diff.**

## §0 The verdict
The record 1111111 on the first run of the probe assembled from the prescan's lines 13–197 and 199–204; the control (the index loop and the term
loop backwards) identical in every clause line; the twice-run identical in log and json; the eight forges as sealed. ORBIT-CENSUS's object —
the remainder orbit r_n = frac(2ⁿ·frac π), the seam-letter ⌊2r_n⌋ its first bit — is addressable, not populated: any point at any index from
the odd Clocks, the mint's state, no walk.

## §1 The point by address (OP0, the sealed positive)
For n = 4h + s the window is the mint's at the hex address h shifted s bits, certified to D_h − s. **At 98 indices — 96 log-uniform by an
integer LCG and the specials, every residue mod 4, the deepest 4,194,047 — the addressed window equals the tape's suffix window r_n at every
one, the certified depth never under 98 bits where ORBIT-CENSUS read 64;** ORBIT-CENSUS's own ten-point certificate (r_0 … r_9 against
frac(2ⁿ(π − 3)) at 62 bits) re-executed by address 10/10.

## §2 The seam-letter, the badge's step and the Weyl tower (OP1, OP2)
⌊2r_n⌋ = b_{n+1} at every index; r_{n+1} = frac(2r_n) on the certified overlap at every index, the crossings of a hex boundary (n ≡ 3 mod 4,
where the two windows come from two mints sharing no term) counted: 98/98, 20 across a hex boundary, the overlap ≥ 97. ORBIT-CENSUS's A3 — e(2m·r_n) = e(m·r_{n+1}), the tower
collapse the map's structure — executed as an integer congruence on the certified bits at m = 1 … 16 and every index: 1568/1568. The
identity needs no sequence: it is the badge's action on one addressed point.

## §3 The orbit is a sum of Clocks (OP3)
A rational's orbit point at step e under the badge ×b is (p·bᵉ mod q)/q — its Clock's reading, periodic with period ord_q(b): verified on
4900/4900 readings. At the hex addresses h = 0 … 48, π's point r_{4h} lies in the exact bracket Σ_j c_j Σ_{k≤h} r_{4(h−k)}(1/(8k+j)) + (a_{h+1}/16,
a_{h+1}/15): 49/49. **π's orbit point is the weighted sum of h + 1 rational orbits' Clock readings at shifted addresses, plus a tail that is the
deeper Clocks' share** — its width a_{h+1}/240 ~ 1/(8h²) (the leading 1/k terms of a_k cancel, Σc_j = 0), the Clocks up to h locating the point
to 11…22 bits and the mint's tail supplying the rest. The aperiodicity of π's orbit (THE THIRD FATE: escapes) is carried by the unbounded
family of moduli; every finite family is periodic.

## §4 The return trichotomy by address (OP4)
1/7 by its Clock: (2ⁿ mod 7)/7 = its tape's window at every index, the points {1/7, 2/7, 4/7}, the period ord₇(2) = 3 — the return case. ⍼₂ by
the factorial calendar alone: Σ_{i!>n} 2^{n−i!} = its 2²²-bit tape's window at every index within reach (98/98), the maximum past n = 1000
0.0 ≤ ½ — ANGZARR-ORBIT's point mass, read by address with O(log n) factorials and no tape. π by the Clocks' sum. Three fates, three
addressings — the Clock, the calendar, the Clocks' sum.

## §5 The sparse census (OP5, a measurement) and the price (OP6)
The addressed sample of π's orbit at the 98 log-uniform indices, as a point set on the top 53 certified bits: D* 0.10775 in [0.04114, 0.16851], the Weyl maximum 1.6161 in [0.7865, 2.8186] — inside the
256-seed envelopes, a measurement reported and not a law (N is small; the sample is sparse). The price: at every index the readings 4(⌊n/4⌋ + 1)
plus tails and the live state ≤ W + bitlength(8⌊n/4⌋ + 6) + 4 — 147 bits at the deepest against the tape's 4,199,997; the point's, the
mint's and the term's code name no tape.

## §6 The battery
| forge | the face | vector | what it reached |
|---|---|---|---|
| M1 the point read at its hex address, the n mod 4 shift forgotten | `shiftDropped` | 0001111 | OP0 tapeEq 29/98 Dmin 101 orbitCensusCertificate 3/10 · OP1 seamLetters 62/98 badgeSteps 0/98 overlapMin 100 · OP2 identities 0/1568 |
| M2 base ÷ 2 in the rational's reading | `clockBaseForged` | 1110011 | OP3 bracketed 1/49 clockIsOrbit 590/4900 · OP4 seventhByClock 41/98 seventhPoints ['1/7'] angzarrByCalendar 98/98 |
| M3 the triangular numbers for the factorials | `calendarForged` | 1111011 | OP4 seventhByClock 98/98 seventhPoints ['1/7', '2/7', '4/7'] angzarrByCalendar 28/98 |
| M4 e(m·r_{n+2}) for e(m·r_{n+1}) | `weylForged` | 1101111 | OP2 identities 0/1568 |
| M5 the guard dropped | `W = 24` | 0001110 | OP0 tapeEq 0/98 Dmin 0 orbitCensusCertificate 0/10 · OP1 seamLetters 98/98 badgeSteps 0/98 overlapMin -1 · OP2 identities 0/1568 · OP6 priced 86/98 namesTouched [] |
| M6 the seeds drawn from [0, ½) | `envelopeForged` | 1111101 | OP5 Dstar 0.10775 DstarEnvelope [0.50002, 0.53669] |
| M7 the point read from the tape | `tapeSmuggled` | 1111110 | OP6 priced 0/98 namesTouched ['TAPE', 'tape_bits'] |
| M8 the seam-letter read one bit deeper | `letterForged` | 1011111 | OP1 seamLetters 46/98 badgeSteps 98/98 overlapMin 97 |
Every vector as sealed. M1's reach at full scale: the sparse census of the hex-aligned sample STOOD (OP5 1) where the smoke's 19-point
sample fell — the registration's row written from the smoke, corrected at the seal.

## §7 Ears, scars, fences
- **Ears.** The bracket's width is the finding of OP3 (scar b): the Clocks to h fix only ~2log₂h + 7 bits — the tail is not a correction but
  the deeper Clocks' whole share. Named: the lacunary subsequences of π's orbit (2^i, i!) by address beyond any tape's reach · the Clocks'
  periods as a census over the moduli · the base-2 ledger · the orbit point as an organ beside the seam-letter.
- **Scars (before the seal, §3 of the registration).** The certificate's depth under the smoke's guard; the bracket's impossible width; the
  depth floor 90 against the mint's minimum 98 less the shift. **At the seal (disclosed here, the registration's prose left as committed):** the
  registration's §0 typed the deepest index as 4,193,791; the sealed clause line reads 4,194,047 = 4·(2²⁰ − 64) − 1, the LCG's cap — the count
  is the prescan's, the prose was this seat's arithmetic.
- **Fences.** Nothing outward; no priority (BBP and Weyl cited); nothing about normality beyond the sparse sample's placement; no speed over
  the tape within its reach; THE STALE GATEKEEPERS ruling; mpmath in the ten-point certificate alone, the census's floats on certified bits.
