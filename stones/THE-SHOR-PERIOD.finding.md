# THE-SHOR-PERIOD — Shor's mechanism, run natively at ring-depth 3

**Status: green — `node THE-SHOR-PERIOD.probe.js` → 7/7.**

The second algorithm of the pair. Grover measured the *query* advantage (√N); this
measures Shor's mechanism — global period structure extracted by interference — at the
largest size the native ring supports, with the advantage counted in queries and the
boundary priced exactly.

## The ring: ℚ(ζ₈) — complex amplitudes are native currency

Shor needs phases, so the register extends from ℚ(√2) to **ℚ(ζ₈) = ℚ(√2) + i·ℚ(√2)**:
amplitudes are `{re, im}` pairs of `(a + b√2)·2^{−e/2}` rays — integer arithmetic only,
no floats anywhere. The cyclotomic identities hold *exactly as ring identities*:

- `ζ₈² = i`, `ζ₈⁴ = −1`, `ζ₈⁸ = 1` — verified in the {a,b,e} representation (SL1).

This is the same ring the exact-synthesis literature uses for Clifford+T arithmetic —
and it is precisely the sector the corpus's amplitude counts already live in.

## The oracle — carry-class arithmetic

`|x⟩|t⟩ → |x⟩|t·7ˣ mod 15⟩` on a 7-qubit register (3 work + 4 target). The map is a
**classical-reversible permutation** — verified bijective on all 128 basis states (SL2).
Modular multiplication *is* the corpus's own operation class: carry, wrap, mod — the
voodoo layer's native arithmetic, applied coherently.

One subtlety earned the hard way: the target must start at **|1⟩**, the multiplicative
identity — `t·7ˣ` on `t=0` stays 0 and no structure is ever written. The probe caught
it: marginal all-at-0 instead of concentrated on multiples of 2.

## The QFT — gate-decomposed, every phase in-ring

The 3-qubit QFT decomposes as `H · controlled-R₂(=i) · controlled-R₃(=ζ₈) · swap`
(MSB-first ordering) — verified to reproduce the **exact DFT** on basis inputs, norm
preserved (SL3). Every controlled phase is a ζ₈-power: the whole transform is native.

## The interference — period 4 from one coherent query

`Σ_x |x⟩|7ˣ mod 15⟩ / √8` → QFT → work-register marginal:

```
y:        0      1      2      3      4      5      6      7
P(y):   0.25   0      0.25   0      0.25   0      0.25   0
```

Exactly `{0,2,4,6}` = multiples of `M/r = 8/4` — the `1 + ζ⁴ʸ = 1 + (−1)ʸ` collapse.
Reading `y ∈ {2,6}` gives `r = 8/gcd(8,y) = 4` — and `7⁴ ≡ 1 (mod 15)` checks (SL4).

## The advantage, counted — and the honest residual

- **Quantum: 1 coherent oracle query.** **Classical: ~r+1 = 5 sequential evaluations**
  before the repeat is witnessed (SL5).
- **Honest residual**: the asymptotic win (poly-log gates vs sub-exponential classical)
  is a *scaling fact* this size cannot display. What the probe measures is the
  *mechanism* — period structure extracted by interference in O(1) queries — not
  wall-clock, which does not exist here.

## The boundary, priced exactly

**Native Fourier depth = 3 qubits** (SL6). QFT₄ needs `ζ₁₆`; `deg ℚ(ζ₁₆)/ℚ = φ(16) = 8 > 4 = φ(8)`.
The corpus's ring is degree-4 — **ζ₁₆ is the second octave, the priced extension.** This is
the sharpest boundary in the arc so far: not "beyond our reach" but a named algebraic
extension with an exact degree.

## Where this sits in the arc

The ladder: mint → extract → transport → spend → concentrate → employ (**Grover √N**,
**Shor period-4**) — and the unit measured quantum (**fanobit = 4 coherent qubits**).
Both algorithms ran on the same exact-amplitude register; both advantages counted in
the corpus's native unit — queries, not seconds. Remaining: the fanobit-native Grover
(the 16-cell sector, sign-axis as the 4th qubit — the algorithm read in the corpus's
own denominations).
