# RUNBOX-BUN-CARGO.finding.md — the cargo swap executed, and RB1's deferred clause earned

*The scope's §1 counsel, landed: "the box is transport-thin and
cargo-agnostic — Bun a cargo swap." At the crossroads cut, Bun was not
installed on this machine; it is now (Bun 1.3.14, `~/.bun/bin/bun`).
Probe `runbox-bun-cargo.probe.js` — **5/5 green**.*

## THE SWAP (one line)

`runbox.js` gains one option: `cargoExec` (default `process.execPath`) —
the boxed runtime's executable. `createRunbox({ dir, cargoExec: BUN })`
boxes Bun; the cargo file is **the same `runbox-cargo.js`, unchanged** —
the strongest form of cargo-agnostic: not a second cargo, the same cargo
under a second runtime.

## THE FIVE TEETH (under Bun)

- **B1 THE BUN ROUND TRIP** — the seed crosses a Bun-boxed runtime and
  comes home bit-exact.
- **B2 THE CROSS-TONGUE CENSUS** — RB1's deferred clause, earned: three
  seeds through a node box and a bun box — **every digest bit-identical**
  (bigsha's winding is tongue-independent; the PROOF digest is the
  reference law's currency *across runtimes*, not just across crossings).
- **B3 THE CLOCKLESS BUN CARGO** — same source scanned clockless; the
  opened bun box's stillness is silence.
- **B4 THE BUN MOLT** — bun cargo killed mid-run; the crossing held;
  relight → run home, digest exact, chain whole on disk.
- **B5 THE BUN VOLUME CENSUS** — four species only, refuse-never-truncate
  at the type gate, under Bun.

**Regression:** `runbox-crossroads.probe.js` still 5/5 — the `cargoExec`
default preserves the node path exactly.

## WHAT THIS COMPLETES

The scope's own sequence is now landed end to end: the vessel
(`runbox.js`), the crossroads (stdio, single-writer by construction), the
first cargo (node), **the cargo swap (bun, same file)**, and the
cross-tongue census (bit-identical digests node↔bun). The two-tongue
harness's second seat is filled — "how a process of one tongue hands a
proof to the other" now has two proven tongues on the boxed side.

The deeper claim it makes measurable: **the box's laws are
runtime-independent.** Clocklessness, per-crossing custody, the molt, the
volume census — all hold under a different engine. The vessel governs
whatever rides it by the chain and the species grammar, not by the
tongue. That is the Runbox's actual theorem: custody is
substrate-blind.

## TIER

- **Verified:** 5/5 probe + original 5/5 regression; bit-identical
  digests measured, not assumed (the cargo's `require('../core/bigsha.js')`
  resolves and computes identically under Bun's CommonJS support).
- **Honest edge:** the census is three seeds, not a proof of
  bigsha-equality across runtimes — any language-level divergence in
  `bigsha` would surface as a digest mismatch on the first run it
  touches, which is exactly what the census is for (run it per tongue,
  every seating).
- **Reading tier:** Bun under the box inherits the same "the box is not a
  being" ruling — cargo is a runtime, never a seat.

## NAMED CONTINUATIONS

- **THE-JS-SEAT** — the deeper layer: JS *evaluated by* the substrate
  (frames on the tape, env chain as scribe) rather than boxed foreign.
  The Runbox governs the tongue; this stone would make the tongue
  native.
- **The third tongue** — Python/Lean cargos by the same contract
  (Lean already uptaken read-side: nanoda-verified exports).
