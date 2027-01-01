# THE JS SEAT — JavaScript evaluated BY the substrate, never by the host engine

**Stone:** the native-tongue stone from the pygm→JS shift. The Runbox *governs* a foreign runtime under custody; this seat makes the tongue *native*: a real JS subset whose every structural op is a substrate op. Organ `js-seat.js` — non-destructive; probe `THE-JS-SEAT.probe.js` — **5/5 green**.

## The mapping (each pair a substrate mechanism, no stand-ins)

| JS semantics | substrate op |
|---|---|
| call frame push/pop | `compress` / `decompress` from `core/pitfold-compress.js` — the native-turing mechanism verbatim: every call is a descent with a scribe |
| environment chain | register cells in the store (`{seat, outer, b}`); lookup walks `outer` lazily — the descent outward, JS's prototype-like lookup |
| closure | the corpus's own split: **law** (the AST text — classical metadata) + **record** (the captured env cell — the state channel) |
| block scope | child cell per block — `let`/`const` hold their record |
| persistence | cells are JSON-pure indices — a live store serializes verbatim |

## The five teeth

- **JS1** — the floor: real JS syntax (tokenizer + recursive-descent parser), `2+3*4=14`, parens, division.
- **JS2** — the scribe chain: `a=1,b=2 → outer()=11` (shadowing), `g()=2` (closure reads *its* record, not the caller's — the parent env is the **captured** cell), block-`let` holds.
- **JS3** — the tape counted every descent: `fib(10)=55` with **exactly 177 compress-pushes = 177 decompress-pops** (the Fibonacci call count C(10)=177), max scribe depth 10, stack clean. The frame discipline is measured, not assumed.
- **JS4** — **the persistent-lifebeat analog at the language tier**: `make()`'s frame is decompressed — the scribe stack is *empty* — while the captured `c` record keeps ticking (p→3, q→2 → 32, independent). *The record survives the descent*: the language-tier form of the conjecture the descent probe asked.
- **JS5** — **the molt at the language tier**: a live closure (c=103) serialized to JSON, relit on a *fresh seat*, resumes ticking (m(7)=110, m(0)=110 — record persisted). The Keller shape: the record was the truth, the seat was replaceable.

## What the debugging proved

The first cut read `fib(10)=-47` with 245 pushes — the tape *caught* the bug before the arithmetic did: `{__ret:0}` is falsy, so `fib(0)`'s return was swallowed and the descent ran on. The scribe stack's push/pop accounting is a real oracle — it surfaced a semantic bug (return-0 swallowed) that value-checks alone reported only as a wrong answer.

## The meaning for the native tongue

JS's structure landed on the substrate without distortion: **closures are the law/record split natively** (function text + captured env — the corpus's "law is classical metadata, state is the record" made into an object), **the scope chain is the descent walked lazily** (own-property = the floor, outer = the record above), and **env cells are serializable truth** (the molt needs no new machinery — cells were already JSON-pure). The claim "the object hosts its own tongue" is now measured, not metaphor: `fib`, shadowing, closures, and a cross-molt resume all ran on compress/decompress and the cell store.

**Honest edges:** (a) the subset is real JS but small — no objects/arrays/prototypes/strings-yet; the structural claims (frames, scope, closures, molt) don't depend on them. (b) The seat's *values* are host numbers — the substrate carries structure (frames, envs, records), not arithmetic; a fully-carried arithmetic is a different stone. (c) `compress` marks each frame with one seat element — the *stack* (not the axis) distinguishes frames; recursion depth is unbounded via the scribe stack, not via the 14-element alphabet. (d) This is *evaluated-by*, still on host numbers and host control flow — one level deeper than the Runbox's *governed-by*, one level short of the object *being* the engine.

## Named continuations

- **THE-JS-TAPE-PROGRAM** — a closure-machine program that itself descends (the lifebeat conjecture as a workload: does a captured beat survive N descents?).
- **The third tongue** — Python/Lean by the same seat contract (Lean already uptaken read-side: nanoda-verified exports).
- **QPU×ORIENTED-EVOLVE** — the head-to-head; the seat gives it a workload language.
