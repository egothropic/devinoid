# THE-DIAMOND-EATER — the one wire moved (8/8 green)

**The last open attribution surface in the post-quantum doctrine is closed.**
The cite-walk (`IN-HOUSE-CITE-WALK.post-quantum-operation.2026-09-02`) found the
corpus's PQ posture complete except: *"the skineater's hash chain remains the sole
binding path (post-quantum); only the attribution signature on top is Shor-exposed —
the swap is one organ, already green on the shelf."* This is that organ.

## What was cut

`diamond-eater.js` — a **separate organ** (non-destructive fork; `skineater.js` stays
green and untouched), keeping **proof type 47 verbatim** — the proof is the same fact
(a skin digested); only the authority differs.

- **Binding**: hash links (always PQ — unchanged)
- **Attribution**: `timepressure-authority.js` — WOTS(w=16) + Merkle 2^K; security =
  hash preimage only, **no curve anywhere in the trust path**
- Same eating mechanics, canonical payload, fsync-per-entry, warp audit,
  challenge-response

## What the diamond adds (the deltas, honestly)

- `GENESIS.pub = 'tp:K:root'` — self-describing scheme; the public facet is root+K
- `e.sig = {h, sig, path}` ≈ 8.7KB/entry (vs 64B) — the diamond's weight
- **`sig.h === seq` enforced on load** — the chain is the height ledger; a re-signed
  entry at a foreign height fails (DE2 caught: height tamper)
- **Clock resumes on relight** — heights consumed = entries on disk (DE4)
- **`verifyChain(dir)` — Lisa's seat: the whole record settles KEYLESS** (DE6)
- Exhaustion throws at 2^K (DE7) — the rotation ceremony's seam
- A foreign diamond cannot take custody of an existing chain (DE6)

## Status of the Shor surface

With attribution moved: **the chain is PQ end-to-end** — binding and attribution
both rest on hashing alone. The doctrine's remaining open seams, unchanged:

- **Rotation** — chain-linked roots designed (`RUM-WELL-KNOWN.spec.md`), unbuilt;
  exhaustion is the seam where it lands
- **Not standards-XMSS** — plain chains, no masks, no BDS traversal, side-channels
  unaddressed; production = the Zig BigSHA lane
- **Custody** — the seed is the ceremony's (accepted/generated, never persisted)
- **No confidentiality claim** — hashing ≠ encryption; integrity/attribution/audit,
  an archive's needs exactly

Tier: mechanism proven green (8/8 incl. tamper battery). Consumers (proof-chain,
broadcast paths) keep their own call sites; the ed25519 organ remains the v1
lineage — the swap is offered, not forced.
