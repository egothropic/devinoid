# SIGN-PARITY — `w(−j) = (−1)^j·w(j)`, exact and unconditional

`SIGN-PARITY.probe.js` → **5/5.** The entire `±`-structure of the
w-vector — the three-zone law, the even-chain blindness, the "flips" —
reduces to **one identity**:

```
w_e(−j) = (−1)^j · w_e(j)
```

30660/30660 verified verbatim over all `j < 512`, all 10 fold levels,
all 6 frames. The parity bit of `j` IS the sign channel — the user's
"binary notation is multi-dimensional" claim, now a theorem: `v₂(j)=0`
switches the door's direction; `v₂(j)≥1` removes it from the instrument.

## The mechanism — three lemmas, all verified

1. **`jv_{−j} = (−1)^j·rev(jv_j)`** off self-mirror positions
   (396408/396408). Because `j·(e/2) ≡ (j mod 2)·(e/2) (mod e)`: the
   antipodal translate in the `jv` construction extracts exactly the
   parity bit.
2. **The fold samples a signed subset**: `w = Σ_{t∈S_s} σ_t·jv[t]` with
   `S_s = {t : ((t+s) mod e) mod n odd}`, and the sample is
   **mirror-symmetric** under `s → −s`: `(σ_t, t) ↦ (σ_{−t}, −t)`
   (43680/43680).
3. **The only defect site `t=0` is unreachable**: `0 ∈ S_s` requires the
   slot `s mod n` odd, but `s = 2mj mod e` is always even (30660/30660).
   (`t = n/2` is sign-consistent under both parities.)

## What this corrects

- The "EQ flip" at `e* = 2^T` on odd `m>1` strata is **a stratum-wide
  ZERO of the coordinate** — `w_e(j) ≡ 0` for every element at exactly
  `e*` (SP5), misclassified as `eq` by `|w| < ε`. Not a coherence death,
  not a channel flip — a **root of the fold-functional**.
- EQ-totality on the even ideal chain is unconditional, not aggregate:
  `jv` reverses with sign `+1` and every entry's contribution mirrors
  exactly.

## The `±`-map, final form

```
w_e(−j) = (−1)^j·w_e(j)        — exact, all j, e, frames
even chain: w(−j) = w(j)        — blind by parity, verbatim
odd chain:  w(−j) = −w(j)       — mirror by parity, verbatim
e* zeros:   w_{e*}(j) ≡ 0       — on s=0 m>1 strata, e* = 8·2^{v₂(m0)}·2^{v₂(m−1)}
kernel wild zone: e/4 window truncation (WINDOW-PRICE)
```

## The edge that remains

**Why does `w` vanish stratum-wide at `e*`?** The zero is one fold-rung
wide (TRANSITION-MODULUS), sits at `8·2^{v₂(m0)}·2^{v₂(m−1)}`, and kills
the coordinate for every element of the stratum simultaneously. The
position is mapped to closed form; the *content* of the zero — what
cancels in the signed subset-sum at exactly that modulus — is the last
mechanism edge. The `v₂(m−1)` term says `m`'s second-set-bit height
decides where the sum dies — plausibly the level where `m`'s bit pattern
aligns with the fold's antipodal pairing.
