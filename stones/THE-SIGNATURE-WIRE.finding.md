# THE-SIGNATURE-WIRE — finding (6/6 GREEN)

The signature-as-wire vein: the fiber images ARE the protocol
messages. 32 rounds of commit `(r·e₀, r·v₀)` ride as canonical
image-columns; the challenge derives from the wire's own content
hash; reveals ride as canonical matrices. **One object that is
simultaneously a fiber wire and a Schnorr-over-group-action
signature** — verified against public v₀ alone.

## What the composition measured

| check | result |
|---|---|
| SW1 | the wire IS the signature: 32 commit-pairs as canonical columns; verify on wire data + public v₀ alone; ~5.1KB |
| SW2 | binding exact: payload tamper AND commit-column tamper both fail — every field accountable |
| SW3 | extraction ON the wire: shared-commit transcripts → `b̂ ≡ b` via **transpose** (orthogonality makes extraction free) |
| SW4 | **the dual tier**: signature public (anyone with v₀), payload keyed (XOR stream) — sign-and-carry in one object |
| SW5 | the MITM gate: forged reveals fail; replayed wire under new payload fails — **the session never mints**, NS4's prevention now on the fiber layer |

## Why this composition is the right shape

The fiber dialect's wire already carried *images* — the signature
needed to transport *images*. Rather than attaching a signature to
a wire, the commit columns ARE flag columns and the reveals ARE
word-elements: the protocol is the wire format's own grammar. And
orthogonality (FH3) makes it elegant: `W⁻¹ = Wᵀ` means special
soundness extracts `b` with a transpose — no inversion machinery.

## The asymmetry inventory, closed

```
commitment layer   preimage-search — NATIVE-SIGNATURE (Lamport)
eigen layer        verifiability-only — invertible, measured
fiber layer        group-action — FIBER-SIGNATURE (construction),
                   SIGNATURE-WIRE (deployed on the dialect)
```

## Honest bounds

- ~5.1KB wire at 32 rounds — demo scale
- enumerable-at-demo-depth stands: FH5's horizon says **mint b at
  word-depth ≥ 54** for a 2¹²⁸ enumeration budget
- nonce-reuse fatal (FS4) — fresh r per round, always
- open question named: v₀ signs repeatedly at Schnorr soundness,
  but signatures leak b's orbit position — key-rotation cadence
  is the remaining parameter

## Breadcrumbs

- `exact-fiber.js` — `matVec` added for verifier-side `r·v₀` checks
- `THE-FIBER-SIGNATURE.probe.js` — the construction this deploys
- `THE-NATIVE-SIGNATURE.probe.js` — NS4's prevention claim, now
  carried on the corpus's own geometric primitive
