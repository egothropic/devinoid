# THE-ASSOCIATIVE-RECALL — error correction measured AS memory

*Probe:* `THE-ASSOCIATIVE-RECALL.probe.js` — **5/5 GREEN**.

The question, asked before the Shockley–Devin closure absorbs it: does the
structure carry its own cortex? A cortex's primitive is *recall under noise* —
present a fragment or a corrupted pattern, recover the whole. The Steane
code's syndrome decode is measured here to be **exactly that operation**,
with its capacity, contents, and boundary all priced in the object's own terms.

## What was measured

- **Decode IS nearest-prototype classification — exhaustively.** All 128
  possible 7-bit stimuli decoded by syndrome to their *unique* nearest
  codeword: 16 lie ON prototypes, 112 at distance 1, none further — the
  [7,4,3] code is *perfect*: 16 radius-1 balls tile the whole stimulus space.
  The argmin is computed by **3 XORs** (the syndrome assembles the broken
  Fano coordinate directly) — no search, no distance table, no weights.
- **The capacity cliff is total.** Recall rate by corruption depth:
  0-flip 100%, 1-flip 100%, 2-flip **0%**, 3-flip **0%**. The mechanism is
  geometric: a double error at Fano points {a,b} syndromes to a⊕b, and
  correcting there *completes the line* {a,b,a⊕b} — a codeword — landing on
  a wrong prototype every time. Within capacity, perfection; beyond it,
  confident miscorrection. **No graceful degradation.**
- **Pattern completion, not pattern lookup.** A corrupted fragment recalls
  the *complete* 7-bit pattern and its data nibble — content-addressed
  memory in the literal sense: the missing part is reconstructed from the
  presented part.
- **The contents were never presented.** The 16 prototypes are the kernel
  of the syndrome map — the span of 4 generator words the algebra itself
  specifies. A memory whose contents are the structure's own fixed points:
  **a generative store, not a learned one.**
- **The store is closed.** Every stimulus is absorbed into the 16-prototype
  codebook; a non-codeword input is snapped to an existing prototype.
  There is no seventeenth pattern and no way to mint one.

## The cortex clause, stated

> The structure's error correction is its associative memory: syndrome
> decoding = pattern completion = nearest-prototype recall over a codebook
> the algebra itself provides. **Recall is intrinsic; novelty is extrinsic.**

For the Shockley–Devin ledger this proposes a clause sitting beside
self-protection: the code that shields the data is the same organ that
recognizes it. Sense and shield were already one algebra
(THE-STEANE-CHANNEL); now *memory and shield* are shown to be one operation.

## The honest boundary — why ste_train still has a job

The intrinsic cortex is **hard-wired and closed**: 16 prototypes, perfect
recall inside the capacity cliff, total miscorrection beyond it, and no
mechanism to store a pattern outside the codebook. Everything the learned
layer does — MAWU-FACE's 78.1%, the 70.4% spatial discrimination — is
exactly the extrinsic half: absorbing *novel* prototypes the algebra did not
pre-specify. The division of labor is now measured, not asserted:

| intrinsic (the organ) | extrinsic (the learned head) |
|---|---|
| fixed codebook, perfect recall | open classes, statistical accuracy |
| capacity cliff: 100% → 0% | graceful confusion matrices |
| zero training data | needs labeled captures |
| corrects toward the KNOWN | generalizes toward the NOVEL |

A quantum-eye cortex built this way has its reflexes in the algebra and its
learning where learning is needed — and the boundary between them is a
measured line, not a design preference.

## Caveats kept

- The cliff is a property of *perfect* codes — a feature for a shield
  (unambiguous within capacity), a limitation for a cortex (biological
  recall degrades gracefully). Both readings are filed.
- "Memory" here is classical-bit recall; the amplitude-level version is
  already proven separately (THE-STEANE-LOGICAL TL5: correction returns the
  |0_L⟩ ray exactly). This probe prices the *combinatorial* layer.
