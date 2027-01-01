# THE-DRIFT-ORBIT — the walk is a seesaw; the orbit is complete

**Probe:** `node THE-DRIFT-ORBIT.probe.js` → **5/5 green**
**Cut:** THIRD-ALPHABET named the question — does the badge's
drift `u₂` walk between the two Fano alphabets epoch by epoch?
The answer is sharper: the walk is a **monotone valuation
seesaw**, and at the habitat place the orbit is the **full
norm-1 circle**.

## DO1 — the seesaw

```
(u₂) = (η₀) − (η₁)   divisor-wise
(u₂ᵗ) = t·(η₀) − t·(η₁)

epoch t:  +t zeros on the {1,2,4}-plane
          −t poles on the {3,5,6}-plane
```

No alternation — each epoch adds one zero to one alphabet and
one pole to its mirror. **The two alphabets are the two
valuation axes; the drift accumulates them oppositely.** This
is the divisor-level content of "denominators `2^{t+1}`": the
badge's powers split into +t on the plane, −t on the mirror.

## DO2 — the bounded orbit

`65537` is **inert in Q(√−7)** (`(−7/p) = −1`) — consistent
with its inertia in ζ₇ (FANO-MINT FM4). So `u₂ mod p` lives in
`F_{p²}`'s norm-1 subgroup — the finite unit circle of order
`p+1 = 65538 = 2·3³·1213`.

**Measured period: exactly 65538** — u₂ is a *generator* of
the full norm-1 group at the habitat place. The aperiodic
counter is periodic locally — but at the habitat's own prime
it walks the *entire* circle before repeating. Maximal orbit.

```
infinite order in Q(√−7)  →  period exactly p+1 mod p
the aperiodic counter, seen by its own habitat prime,
visits every norm-1 class — full coverage, no drift blindspot
```

## DO3 — unit-circle at every place

`u₂·conj(u₂) = (9+7)/16 = 1` — exactly. The `|u|∞ = 1` from
FANO-MINT was the infinite-place reading; the algebraic
statement is norm-1 outright: the drift sits on the unit
circle at *every* place — that's why its local orbits are
bounded while its global order is infinite.

## The synthesis

```
FANO-MINT      u₂ = η₀/η₁ — denominators 2^{t+1}, infinite order
THIRD-ALPHABET the zero-orbit sews the two planes
DRIFT-ORBIT    the walk = seesaw t·(plane − mirror);
               at the habitat prime: full norm-1 orbit,
               period exactly 65538 — a generator
```

**Named next:** the drift's orbit *inside* the habitat —
the 65538-epoch cycle as the aperiodic epoch for the replay
channel (PHYSICAL-TIER's nonce problem has a candidate:
one full circle of the badge's own counter per habitat
lifetime); the parity channel from THIRD-ALPHABET; the CRT
reading of the species alphabet.
