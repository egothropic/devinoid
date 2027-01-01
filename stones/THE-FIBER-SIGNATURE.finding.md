# THE FIBER SIGNATURE — asymmetry from the corpus's only measured non-injective map

**Stone:** the door EIGEN-SIGNATURE named and could not open. ES5 measured that `evolve` is invertible — a cycle has no hard direction. The fiber has one: `f(w) = w·e0` is a **group-action map** — images are cheap (matrix products), preimages face the stabilizer ambiguity (many words, one image — the FIBER-CHANNEL's measured rate-invisibility). This is the braid-crypto family: a Schnorr-style sigma protocol over the group action, Fiat–Shamir'd into a signature. Probe `THE-FIBER-SIGNATURE.probe.js` — **6/6 green**.

## The construction

```
secret   word b — a product of braid generators (depth 24)
public   v0 = b·e0 — a point on the image orbit

per round i (challenges = H(commits ‖ m)):
  commit   c0_i = r_i·e0,  c1_i = r_i·v0     (r_i = fresh word)
  ch=0 → reveal r_i:      check r·e0=c0 AND r·v0=c1
  ch=1 → reveal r_i·b:    check (r·b)·e0 = r·v0 = c1
```

Soundness rests on the fiber problem, twice: prepared-for-0 commits can't answer `ch=1` (needs a preimage of `r·v0`); prepared-for-1 can't answer `ch=0` (needs `r` with `r·v0 = s·e0` — same problem). The two commits pin the response to *the same* `r`.

## The six teeth

- **FS1** — 32-round signature verifies on m, fails on m′. Sig ≈ 20KB.
- **FS2** — soundness measured: bit-0-prepared cheater wins 20/32 rounds, bit-1-prepared 15/32 — each passes *only their prepared bit*; full forgery ≈ 2⁻³² per attempt.
- **FS3** — **special soundness demonstrated**: two transcripts on shared commits (ch=0 → r, ch=1 → r·b) extract `b̂ = r⁻¹·r·b`, acting on e0 to 1.1e-16. The soundness *argument* is proven-shape, not just empirical.
- **FS4** — nonce-reuse is fatal, measured: reused r hands the verifier both r and r·b → secret recovered. Freshness is load-bearing — the fourth writing of the freshness law (OTS reuse, degenerate phases, now this).
- **FS5** — **the honest tier**: at depth ≤4 the fiber is real but *enumerable* (the census does it — 1 stabilizer at depth 4, 233 by depth 6). The hardness is **asymptotic family membership**, not instantiated — the probe measures the protocol, not a security level.
- **FS6** — bounds: group-action family (braid/isogeny-adjacent — the PQ research frontier); ~20KB sigs (family cost); float drift at depth 24 (~1e-12 — exact-arithmetic fiber machinery is a named refinement).

## Why this door mattered

The campaign's asymmetry inventory before this stone:

```
commitment layer   preimage-search one-wayness — carries ALL prior
                   asymmetric primitives (Lamport, manifests, chains)
eigen layer        grammar only — measured invertible (ES5)
fiber layer        measured non-injective — the candidate (here)
```

The eigen wall taught the lesson cleanly: **verifiability-by-evolution ≠ hardness.** The fiber is where the corpus has a *many-to-one* map whose inverse isn't structure you can just apply — it's a search. This is the first asymmetric primitive whose hardness is *geometric*, not borrowed from the hash.

## Honest accounting

- **The protocol is what's proven-shape**: completeness, soundness-vs-guessing, special-soundness extraction — all demonstrated. What's *not* claimed: instantiated hardness (the fiber is enumerable at every depth the corpus has run).
- **Family honesty**: this is the same shape as real braid group-action cryptography (and its cousins in isogeny crypto — the PQ frontier). Family membership, not a security proof — the corpus's fibers would need measured exponential growth in *species depth* to instantiate real hardness, and braid crypto's classical track record is honestly mixed.
- **The size is the honest cost**: group-action signatures are big — commits plus matrix reveals, round-by-round.
- **Float machinery**: words live in f64 8×8s; tolerances carry the comparisons. An exact-arithmetic fiber (dyadic — the corpus's own coordinates!) is the natural hardening.
