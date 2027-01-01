# THE SEALED MANIFEST — the declaring wire, and the grid's bridge cell

**Stone:** the absent × recognizable cell. A wire that *announces* a sealed object exists while carrying nothing of it. Probe `THE-SEALED-MANIFEST.probe.js` — **6/6 green**. The gut call was right: this is the grid's most *deployable* cell, not its curiosity.

## The wire

```
{ epoch, disc, marker, chain, ct }
  epoch   u32  declared position — the signpost says WHEN
  disc    16B  markerOf(K_seat, epoch, 'disc') — discovery:
               holders scan for it CONTENT-FREE
  marker  16B  markerOf(K_seat, epoch, digest(content)) — the seal:
               a public commitment to the sealed bytes
  chain   8B   chainOf(K_chain, epoch, prev_marker) — continuity
  ct      N B  the sealed record — the absent object
```

## The six teeth

- **SM1** — declaring format: any observer detects the signpost shape; marker is a commitment (changes with content) yet leaks zero record vocabulary.
- **SM2** — **rendezvous without a directory**: 200-manifest traffic, holder found **50/50 of its drops content-free, 0 false hits**. The discovery marker is an *address* — the thing the unrecognizable wires structurally cannot provide.
- **SM3** — commitment: existence proven at publish (`marker = H(seat|epoch|digest)`), re-stuffing mismatches, open + certify works (det|² = 43.5). **Provable secrecy** — everyone verifies the object crossed; nobody reads it.
- **SM4** — epoch-bound opening: the seal key rides trajectory position (`epochKey = H(K_seal|epoch)`). Opens at committed position; 5/5 wrong-position opens starve.
- **SM5** — marker-chain custody: continuity checkable without opening a single manifest; epoch-5 excision detected downstream. **The accountability dial measured**: publish K_chain → anyone audits, anyone extends; keep it → unforgeable, holder-audited.
- **SM6** — bounds: deniability zero *by design*; epoch-bound ≠ wall-clock (real-time binding needs the organ's physical descriptor — composable, not composed); two markers, two jobs.

## Why the gut was right — four unique buys

1. **Rendezvous** — keyed discovery in open traffic. Every other wire in the corpus hides its existence; you can't scan for what hides. This is the only cell that can be *found*.
2. **The organ's wire format** — the guardian's duty-split health-check needs to *locate* custodied objects. SM5 is literally that job: continuity-audit without read access.
3. **The accountability half** — the whole custody arc (heartbeat, provenance, eigen-duty-split) built private verification; the manifest adds *public* existence-proof. Custody you can show a third party.
4. **Bound opening** — epoch-position binding today; space-binding (PSO4's room-keyed epoch) is one composition away: a manifest that opens only in the room.

## The bridge cell — the taxonomy's hinge

```
absent content (structural: nothing on the surface reads the record)
     declared through a one-way marker (computational: the commitment)
```

The manifest sits ON the boundary AC6 drew: the computational row's tool serving a structural row. That makes it the **hinge** of the taxonomy — the place where the four classes cooperate rather than partition. It's also the honest answer to "why declare at all": the moment you need *accountability* (proof-of-existence, audit, rendezvous), unrecognizability is the wrong tool — the signpost is the cell for every threat-model where the channel's existence is the *point*.

## The grid is full

```
                 unrecognizable              recognizable
absent           sign-layer                  SEALED-MANIFEST
unrepresentable  INVISIBLE-CUSTODY           joint record
rate-invisible   hybrid wire                 naked image-wire
```

Six cells, all measured, all named. The hiding taxonomy is a *map* now — each cell a deployed dialect for a distinct threat model.

## Open composition

- manifest × organ — space-bound opening (the PSO4 room-keyed epoch as the seal key: can't open from outside the room)
- manifest × heartbeat — a custodied custody-chain (chain continuity + record trajectory: the two continua at once)
