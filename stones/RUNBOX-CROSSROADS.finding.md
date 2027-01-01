# RUNBOX-CROSSROADS.finding.md — the first stone: the Runbox live over stdio

*2026-07-24, the operator's ruling and word: "Crossroads is a great term,
let's cut it." The scope of record: `RUNBOX.scope.md` (684858d) — this cut
is its §6 first stone, exactly as pre-registered. Probe
`runbox-crossroads.probe.js` 5/5 · battery 3/3 · control 5/5 · zoabeat
clean.*

## THE RULING EXECUTED

**THE CROSSROADS = STDIO PIPES** (the scope's §4 counsel, greenlit by the
word). Single-writer BY CONSTRUCTION — the box is a child process on
piped stdio; the lifecycle is tied to the harness (no orphan writer; the
seal lesson's cleanest story). Re-cuttable at the word: the box is
transport-thin and cargo-agnostic; a socket or scribe-drop recut would
change `open()` and nothing else.

## THE STONE (three files)

- **`runbox.js`** — the vessel. Dark at construction (`open()` the
  explicit act); four species only (SEED · PROOF · DEPOSIT · BEAT),
  anything else refused loudly BEFORE the wire; type = a 14-bit word
  (0..16383), refused never truncated; **per-crossing custody** — every
  crossing bigsha-linked into the head and `fsync`'d to
  `crossings.chain` AS it crosses, custody first then the road; BEAT =
  the silent tick-feed; `relight()` = the molt (respawn + re-cross the
  pending runs — head + seed relight the whole); `head()` exposed as the
  hook for Legba and the settlement's external peer (the box holds NO
  keys); `verifyWalk()` recomputes every link from genesis.
- **`runbox-cargo.js`** — the first cargo: NODE, the house's own tongue
  (Bun a cargo swap; the box is cargo-agnostic per the scope's §1 —
  runtime-agnostic counsel honored, Bun not installed on this machine).
  Clockless, stateless across crossings, never speaks first; SEED/DEPOSIT
  answered with one PROOF carrying the cargo's own digest of the body
  (the reference law's currency); BEAT consumed silent.

## THE FIVE TEETH (pre-registered in the scope §6; all bit)

- **RB1 THE ROUND TRIP** — the seed crosses, both tongues regenerate,
  digests bit-identical (the reference law live on the wire; same tongue
  node/node for stone 1 — the cross-tongue census is earned later, on
  the harness).
- **RB2 THE CUSTODY CHAIN** — 5 crossings linked + fsync'd; the disk
  chain head-faithful line by line; ONE forged proof digest kills the
  walk; the head ≠ genesis, exposed.
- **RB3 THE CLOCKLESS BOX** — box and cargo sources scanned (no
  setInterval/setTimeout/setImmediate/Date.now/performance.now/hrtime);
  opened stillness moves nothing. The cadence law architectural, not
  enforced.
- **RB4 THE MOLT** — the cargo killed mid-run, same tick; the run held
  (in flight, never lost); relight → the run comes home, digest exact,
  chain whole on disk across the molt.
- **RB5 THE VOLUME CENSUS** — a non-species (`READING`) refused at the
  seam before the wire; a 15-bit type refused never truncated; the log's
  census = the four species only; no surface/demand/want/key fields ever
  crossed.

## BATTERY (one-line, diff-verified, scratchpad-homed)

| mutant | the disease | dies at |
|---|---|---|
| M1 species-blind seam | the gate waves anything through | RB5 |
| M2 clocked box | a timer smuggled in | RB3 |
| M3 frozen head | the chain never links | RB2 + RB4 |

CONTROL (unmutated, scratchpad-homed, core-require absolutized): 5/5.

## SCARS KEPT

- The probe's first write was severed MID-LINE by a compaction (line 57,
  `await box.`) — rewritten whole from the scope's pre-registration, not
  from the summary's memory of it (the anchor's compaction-crack rule,
  honored in the flesh).
- `relight()` re-opened the chain fd each molt (one fd leaked per
  relight) — derived: the chain fd persists across molts (`open()` only
  opens it when null). The chain file is the truth; the box's fd is just
  its pen.

## HONEST TIERS

**Proven (this cut):** the five teeth as stated, node cargo over stdio.
**Not yet:** the CPython harness side (station 7's D1/D2 — Chapter II,
at the word) · Legba's actual signature (keys wait on the ceremony; the
head is the hook, per the scope's law 5) · the external-peer settlement
of the box's chain (the skineater pattern, named not built) · Bun as
cargo (a swap, when installed and ruled) · the cross-tongue reference
census (needs the second tongue on the wire). Every dedication of the
type space stays the operator's; 47 used in RB1 as the standing
dedication precedent, nothing new dedicated.
