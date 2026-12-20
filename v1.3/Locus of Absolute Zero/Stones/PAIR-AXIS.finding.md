# PAIR-AXIS — the content of the stratum-wide zero at `e*`

`node PAIR-AXIS.probe.js` → **4/4**.

The `±`-arc's last mechanism edge. SIGN-PARITY reduced everything to
`w_e(−j) = (−1)^j·w_e(j)` plus the observation that `w_e ≡ 0` stratum-wide at
`e* = 2^T`. This stone identifies *what the zero is*.

## The mechanism

`w_e(j) = Σ_{t odd} σ_t·jv[t]` — a signed sample of `jv` on odd positions,
where `σ_t` is a **step function** (sector boundary at `n−s`, `s = 2mj mod e`
the fold shift, `n = e/2`).

At `e*`, the signed sample is **anti-mirror under a reflection `t ↦ c−t mod n`**:

```
σ_{c−t}·jv[c−t] = −σ_t·jv[t]        for every odd t
```

Every contribution pairs with its negative — the sum dies pairwise.
Two pair-types coexist: σ-flip pairs (same `jv`, opposite sector) and jv-flip
pairs (same sector, `jv` anti-mirror).

## The axis

Each element has a unique valid center `c` (t-space); the orbit axis
`A = j·c` is **stratum-constant mod `n`** — one axis family `{A, A+n}`.

Closed form, verified on all 10 probed strata (5 frames):

```
A ≡ (−1)^{v₂(m−1)} · 4 · m · 2^{v₂(m0)}   (mod n)
```

- `v₂(m−1)=1` strata (m=3,7,15): `A ≡ −4m·2^{v₂(m0)} ≡ n/2` (self-negating)
- `v₂(m−1)=2` strata (m=5,21):   `A ≡ +4m·2^{v₂(m0)}` — e.g. `m=5` → `n/4`
- `v₂(m−1)=3` (m=9):             `A ≡ −4m·2^{v₂(m0)}` — `−288 ≡ 224 mod 256`
  (the sign flip was the earlier "anomaly" — now explained)

So the axis is **±4·m·(m0's 2-part)** — built from exactly the two magnitude
budgets that fix `e* = 8·2^{v₂(m0)}·2^{v₂(m−1)}`, with sign `(−1)^{v₂(m−1)}`.

## Checks

- **PA1** every element of every `s=0, m>1` stratum admits an anti-mirror
  center at `e*` — 100%, no exceptions.
- **PA2** `A = j·c` stratum-constant mod `n` (≤2 values, paired by `n`).
- **PA3** the anti-mirror is **e*-exclusive**: `0/1800` element-levels admit
  a center at any other fold level.
- **PA4** `A ≡ (−1)^{v₂(m−1)}·4·m·2^{v₂(m0)} mod n` — all 10 strata.

## What remains open

The *source* of the `jv` anti-mirror is still unreduced: the reflection
`x ↦ A−x` on the read-orbit makes `σ·jv` anti-symmetric on odd positions
without any pointwise `cc`-symmetry (`cc[A−x] = ±cc[x]` fails globally and
on-orbit). The zero is a difference-array mirror whose generator in the
Jacobi-sum/`y`-structure is unidentified — the deepest remaining mechanism
question, now precisely localized: **what `y`-map sends `S(y) ↦ A − S(y)`?**
