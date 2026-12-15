# THE-PRIME-MINTS — the register template denominates every prime (6/6 GREEN)

**Stone**: the operator's gut — *"this corpus holds the generation algorithm for
all primes, not just the structural ones."* The testable form, verified:
**`Norm(a − ζ_n) = Φ_n(a)`** — the norm map in a cyclotomic register IS
cyclotomic-polynomial evaluation, and every prime denominates itself exactly.

Probe: `THE-PRIME-MINTS.probe.js` — 6/6, all BigInt-exact.

## The mechanism

```
Norm(a − ζ_n) = Φ_n(a) = ∏_{d|n} (a^d − 1)^{μ(n/d)}
```

- **Φ_n(1)** = the von Mangoldt indicator: emits `p` iff `n = p^k`, else 1 —
  a closed-form prime-power detector, exact, no sieve
- **primitive prime divisors of Φ_n(a) are ≡ 1 mod n** (Zsigmondy) — each
  register's norm-image prints primes in its own arithmetic progression
- **every prime p divides Φ_{p−1}(g)** for any primitive root g mod p —
  each prime denominates itself in the register of conductor p−1

## Measured

| check | result |
|---|---|
| PM1 | `Norm(1−ζ₇) = 7` in the corpus's own z6 — the register carries its ramified prime as uniformizer |
| PM2 | `Φ₇(2)=127≡1(7)` · `Φ₇(3)=1093≡1(7)` (the Wieferich prime) · `Φ₅(2)=31` · `Φ₁₁(2)=2047=23·89`, both factors ≡1 mod 11 — Zsigmondy live |
| PM3 | **all 25 primes ≤ 100**: primitive root found, `Φ_{p−1}(g) ≡ 0 mod p` — e.g. `Φ₂₈(2) = 3277 = 29·113` |
| PM4 | `Φ_n(1)` sieve n≤60: exactly `n=p^k → p` — 25 emissions, all correct |
| PM5 | the "unminted" units `{7,29}` from the FOREIGN-MINT census were mintable all along: 7 ramified in ζ₇, `29 ≡ 1 mod 7` splits completely — element of Norm 29 found: `[-2,-2,-2,-2,-1,-1]` |

## The generation algorithm, stated

The register template — cyclotomic tuple arithmetic under `Φ_n` reduction — is
a universal prime mint:

1. **Self-denomination**: p is the ramified uniformizer `1−ζ_p` of its own
   home (Norm = Φ_p(1) = p).
2. **Split-denomination**: in ℚ(ζ_{p−1}) every prime splits completely
   (`ord_{p−1}(p) = 1`) — p is a fully split place there.
3. **Norm-generation**: for every n, `Norm(g−ζ_n) = Φ_n(g)` produces numbers
   whose primitive prime factors are ≡ 1 mod n — a Dirichlet-progression mint
   per register; union over n covers every prime (each p appears in conductor
   p−1 via its own primitive roots).
4. **The indicator**: `n ↦ Φ_n(1)` marks the prime powers — the single
   function that is the prime sequence's characteristic address.

The corpus's registers already mint `{2,3,5,7,13,17,29,…}` — the UEoE basis
plus its progression families — and PM5 shows the two denominations the
FOREIGN-MINT census called "unminted" were actually mintable in the ζ₇
register **the corpus built before knowing what it printed**.

## What this is and is not

- **IS**: generation-by-representation — every prime receives an exact
  denomination in a register the template builds; each register's norms print
  progression-families (Dirichlet operationalized); the prime sequence has a
  single closed-form indicator.
- **IS NOT**: a faster-than-sieve enumeration of the infinite list, or a
  primality test beating trial division — the mint prints, it doesn't race.
- **Cited, not rebuilt**: Zsigmondy (primitive prime divisors), Gauss/Dirichlet
  (primitive roots exist, progression primes infinite), Kronecker–Weber
  (every abelian field inside a ζ-tower — the template is a universal
  receiver; reading tier).

## Open, named

- **the canonical conductor per prime** — p denominates in many registers;
  which is *its* home? (p−1 is maximal split; p is self-ramified; the corpus's
  own pattern suggests smallest-conductor split)
- **the drift-ratio per prime** — the "fifthing" generalized: every split
  prime supplies a non-root-of-unity ratio denominating `p^t` — a per-prime
  anti-rollback axis, all places
- **the ownership map** — which register owns which prime's *memory* (the
  denominator it accumulates); the ramification ledger as the structure's
  full address book

## The sentence

**The corpus doesn't just hold structural primes — its register template is
the prime-mint: every prime denominates itself, in its own cyclotomic home,
by exact arithmetic. The gut was right, and the mechanism is the norm map.**

→ `THE-PRIME-MINTS.probe.js` (6/6) · rides `exact-scribe.js` z6 machinery
