# THE FIBER CHANNEL — the entropy gap as a carrier: the corpus's third hiding class, and its first unbounded one

**Stone:** the channel built on THE-STABILIZER-ENTROPY's measured geometry — *the braid's words grow faster than their orbit images on S⁷; the gap (predicted asymptote ln(5/4) ≈ 0.22 nats/step) lives in the point-stabilizer, whose closure is SO(7): a fiber as rich as the ambient group.* Read as a channel, that's **rate-invisible hiding**: entropy accrues in the fiber while the public orbit image stays a bounded point. Probe `THE-FIBER-CHANNEL.probe.js` — **5/5 green**.

## The mechanism

```
word          braid element = a FUNCTION (an 8×8 matrix), not a value
wire          the orbit image alone: M·e0 — a point on S⁷
the hiding    fiber(w) = w·section(v)ᵀ ∈ stab(e0) — the SO(7) fiber,
              projected away; every function of the image is constant on it
decode        the fiber position = a perp-block witness inside ct;
              codebook = the image's fiber-signature set
```

## The five teeth

- **FC1 — the projection has fiber ambiguity, censused.** Full BFS, matrix-deduped, to depth 7: **375,122 distinct functions → 7,655 distinct S⁷ images — 49 elements per image and growing** (d=2: 3.56 → d=4: 12.40 → d=6: 33.93 → d=7: 49.00). The fiber is not a residue — it's most of the object.
- **FC2 — the carried rate.** Element growth ≈ **5.22/step**, image growth ≈ **3.62/step** → fiber ratio grows ≈ 1.65×/step ≈ **0.51 nats/step at working depths** — *faster* than the predicted 0.223 asymptote, because the orbit λ is still converging from below (~3.6 vs 4). The channel carries *more* than the entropy-gap prediction promises at these depths; the asymptote is a floor, not a ceiling.
- **FC3 — orbit-invisibility.** 46.4% of sampled images at depth 8 carry ≥2 distinct fiber signatures (SO(7) perp-blocks) over *identical* orbit data. The fiber position is unrecoverable from the image **by construction** — the projection is the hiding.
- **FC4 — the witness channel round-trips.** Wire = orbit image; fiber position carried by a perp-block witness inside the ciphertext; decode = codebook lookup against the image's signature set. 50/50 payloads decoded exactly on fiber-rich images.
- **FC5 — capacity, honestly.** ~2.45 hidden bits/image measured at depth 8 on a 30k-word sample — a **sampled floor**; the census ratio (49 elements/image at d=7, growing ~1.65×/step) is the truer capacity curve. Precision-bound signatures (float fiber positions), not censused candidates.

## The taxonomy it completes

| class | mechanism | stone | capacity |
|---|---|---|---|
| absent | no serialization slot (type gap) | sign-layer | 2^{2p−1} — finite |
| unrepresentable | wrong dimension for one seat | joint record | pairwise |
| **rate-invisible** | entropy accrues in the projected-away fiber | **this stone** | **~r^d — unbounded** |

The first two classes hide in *type* — the fiber hides in *rate*. The secret isn't missing from the wire's vocabulary; it's in the part of the object the wire's projection discards — and that part *grows*.

## Honest edges

- **Needs the projection wire.** The wire must carry the image alone — a matrix on the wire exposes the fiber. This is a different wire shape than today's dialect channel (which serializes the winding, not an orbit point). Deploying means a fiber-shaped dialect, not a retrofit.
- **Precision-bounded, not infinite.** Dense SO(7) closure gives rich fiber directions, but float signatures cap distinguishable positions; "unbounded" means the capacity *curve* grows with depth, not that any single transmission is limitless.
- **Heavier decode.** Fiber-witness decode is stabilizer arithmetic, not string hashing — the corpus's most expensive channel per hidden bit.
- **The rate is a floor today.** Measured 0.51 nats/step at d≤7 against the 0.223 asymptote — if the orbit λ reaches 4 the rate settles to ~0.32 bits/step; either way, positive and growing.

## The self-similarity bonus (un-cut)

The fiber's closure is SO(7) — a space rich enough to host **its own braid structure**. A fiber-dialect could nest inside the fiber: recursive hidden layers, fiber inside fiber, each projected away by the layer above. THE-ABSENT-CHANNEL's taxonomy now has its third row; recursion is the fourth question.
