# THE NATIVE SIGNATURE — the KX5 door, attacked

**Stone:** the corpus's first *public* asymmetric primitive. KX5's open direction — MITM was caught at confirmation, never prevented — needed a signature layer. The corpus already owns the only ingredient a signature requires: a **measured one-way function** (`commit(σ) = bigsha(ser(σ)).winding`, hiding = preimage-search-only, CP2). Lamport's construction is exactly "one-way → signature": the public key is a grid of commitments; signing reveals the preimages the message's bits select. Probe `THE-NATIVE-SIGNATURE.probe.js` — **6/6 green**.

## The construction

```
keygen   2×64 secrets s_{i,b};  pub = { commit(s_{i,b}) }   — PUBLIC
sign(m)  reveal s_{i, H(m)_i} for each of 64 digest bits
verify   commit(revealed_i) =? pub_{i, H(m)_i}              — no shared key
```

## The six teeth

- **NS1** — verify(msg) ✓, verify(tampered) ✗.
- **NS2** — unforgeability measured: public-only attacker 0/50; **one-signature** attacker 0/200 — a differing message needs preimages in slots that were never revealed (~36/64 positions on a forged digest).
- **NS3** — **the one-time bound, measured not assumed**: 2 signatures leak both halves at 33/64 positions; random-message forgery stays 0/500 but the margin halves per reuse — a third signature would finish the key. Lamport's bound is real in *this* corpus too.
- **NS4** — **the handshake upgrade**: signed DH transcript → Mallory's swap fails verification *at the handshake* — **the session never mints**. Compare CB4 (two divergent certificates post-mint): the MITM moved from *detection* to *prevention of the silent session*. Wrong-key signatures die on contact.
- **NS5** — the multi-sign door exists (Merkle over OTS leaves, auth-path membership). Named conjecture: the **eigen-signature** — a public verifier that *evolves* the presented object onto a message-derived ray and checks residence; verify-by-evolution at the asymmetric seat, the signature as self-verifying object.
- **NS6** — bounds: toy parameters (N=64, commitment hiding at corpus scale); one-time by construction; ~2KB signatures (honest Lamport cost); hash-based = PQ-friendly family; **key-distribution is still transported** — whose key is published where remains classical.

## What changed for the KEM vein

```
before:   MITM → split session → divergent certificates  (CB4: detected,
          organ-auditable — but the false sessions minted)
after:    MITM → signature fails at handshake → ABORT    (NS4: no
          session ever mints under false material)
```

The vein's status: strangers bootstrap (transported), upgrade to certified session (provenant), and now **authenticate the bootstrap natively** — detect-not-prevent is closed at the transcript layer. The residual asymmetry is *identity distribution* (whose published commitments to trust) — which is PKI's eternal door, not a corpus defect.

## Honest accounting

- This is **Lamport, honestly claimed**: a 1979 construction, not a novel scheme — what's novel *for the corpus* is that it needs nothing outside the corpus's own measured one-way layer, and it's the first primitive verifiable by a **party with no shared key**.
- Security claims are at corpus scale: preimage-search is the measured hiding bound, not a 128-bit wall.
- The eigen-signature remains the *native-shaped* open direction — a signature you verify by evolution rather than recomputation, matching the corpus's own verification grammar.
