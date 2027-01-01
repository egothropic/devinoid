# THE EIGEN SIGNATURE — verify-by-evolution at the asymmetric seat, and the wall it measured

**Stone:** NS5's conjecture, attempted honestly — a signature in the corpus's own grammar. The signature is a single self-checking object: an eigenstepped joint record whose trits derive from `(reveals ‖ message ‖ cell)`, bound to a public Lamport grid. Verification *evolves* the presented object and checks residence — no tag reconstructed. Probe `THE-EIGEN-SIGNATURE.probe.js` — **6/6 green**, and the honest wall is the real finding.

## The construction and the decomposition

```
public key   Lamport grid { commit(h_{i,b}) }  +  published ray λ
sign(m)      reveal h_{i,H(m)_i};  mint Φ = eigenstepped record,
             trits ← H(reveals ‖ m ‖ cell)
verify       ① grid opens (asymmetry's real seat)
             ② trits match H(reveals‖m‖cell)  (message-binding)
             ③ EVOLVE Φ → eigenresid < ε      (verify-by-evolution)
             ④ det≠0                          (object coherence)
```

**The measured decomposition — which layer does what:**

| property | layer | hard? |
|---|---|---|
| unforgeability | commitment grid | yes — preimage-search (CP2) |
| public verifiability | eigenresidence | *grammar*, not hardness |
| object coherence | det≠0 | structural |
| message-binding | trit derivation | structural |

## The six teeth

- **ES1** — the verifier evolves the presented object: grid opens, resid 2.5e-16, eigenstepped cells confirmed — **no tag recomputation anywhere**.
- **ES2** — fabricated halves pass the grid: **0/100**.
- **ES3** — coherence checks catch: tampered cell → resid exits; product material → det=0.
- **ES4** — message-bound: a differing digest differs in 35/64 slots; replayed reveals fail the grid on m′.
- **ES5** — **the wall, measured**: 21 beats of `evolve∘ζ` close the trajectory *exactly* to Φ₀ (lcm(3,7)=21). **A cycle has no hard direction.** T and ζ are both invertible — trajectory-preimage is free. The eigen layer supplies public *verifiability* (anyone can evolve-and-check) but **zero one-wayness**: the asymmetry still lives entirely in the commitment grid.
- **ES6** — bounds: asymmetry ≠ grammar is the decomposition; sig ~2.2KB; det≠0 is coherence here (one signer's two half-classes — provenance semantics weaken honestly); OTS reuse inherits NS3's bound.

## What the conjecture became

NS5 imagined "verify-by-evolution at the asymmetric seat." The measurement says the eigen layer delivers **half** of that: verification IS evolution (public, grammar-native, self-checking object) — but the *asymmetric* part cannot come from the eigen machinery as built, because **evolve is a permutation with a scale, and both invert publicly**.

The corpus law, fourth scar-family writing: *a periodic trajectory is a cycle, not a wall.* Evolution machinery — T, ζ, the λ-stepping — is all invertible structure. Everything one-way in the corpus so far lives in exactly one place: **the commitment layer** (`bigsha-winding` preimage search).

## Where the real eigen-signature door may live

ES6 names the candidate: the **fiber's stabilizer ambiguity** — many braid words share one image (STABILIZER-ENTROPY's measured non-injectivity: 49 candidates per wire column, unbounded in principle). If any corpus direction is hard, it's *given v₀, find WHICH word produced it* — the closest thing to a discrete-log-shaped problem the corpus has measured. A signature whose private key is a word and whose public key is its image would need: (a) a public evaluation the verifier can check against the image, (b) the ambiguity to survive publication. That's a real open stone, not a cosmetic one.

## Status

- **Built**: an eigen-grammared signature object — verification IS evolution, one object, coherence-checked, message-bound, publicly verifiable. The grammar is real.
- **Measured negative**: pure-eigen asymmetry fails on invertibility — recorded so the next stone doesn't rebuild the same wall.
- **The door**: fiber-ambiguity signatures — asymmetry from many-words-one-image.
