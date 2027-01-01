# THE-CORRECTION-CONTROL — the last import, seated

**Status: green — `node THE-CORRECTION-CONTROL.probe.js` → 6/6.**

THE-STEANE-LOGICAL closed the loop at amplitude level, but the *decision* still ran through
JS: measure → `if`-decode → apply. This probe seats the decision: a finite control is loaded
onto the same pair-carrier as THE-FINITE-CONTROL, and the measured syndrome bits drive the
**seated machine** — its halting leaf names the correction.

## The automaton: a depth-3 read tree — and that thinness is the finding

The correction control is a 15-state deserializer: `S → A_{b0} → B_{2b0+b1} → E_{4b0+2b1+b2}`,
one run per channel. It is *the thinnest possible control* — and that's not a weakness, it's
the measurement: **Hamming made the syndrome IS the broken qubit's Fano index**, so the
control's whole job is to read. The geometry did the work upstream.

## The seating: constructive, and the group alone suffices

The tree is literally word-concatenation (`w --b→ wb`), so the seating is exact, not searched:

> `pair(w) = g_w·(p3×p4)` — the state is the input word's own GL(3,2) element acting on a
> seed flag, `M₀=94, M₁=95`.

- **On the plain lattice the diagonal orbit is ≤7** (`{0}, V, 7 points, 7 planes`) — too small
  for 15 states. On the pair-carrier it reaches 168 — *that's* why the second coordinate is needed.
- **The tree has no merges → GL(3,2) alone seats it.** The aⁿbⁿcⁿ control needed the ring's
  singular maps (kernel collapses) for its five merge symbols; a tree needs only invertible
  maps. The ring-vs-group dichotomy is now measured both ways.
- The boundary folds by pure group arithmetic: the 15 word-products are distinct elements,
  disjoint from the 16 length-4 products — leaves halt mechanically, no domain table.

## The full loop, decision in the algebra

```
corrupt → projective syndrome measurement (deterministic bits)
        → SEATED decoder (pairs stepped by M₀/M₁, membership in the state set decides)
        → halting leaf E_s → its label "flip point s" → Pauli applied → ray restored EXACTLY
```

**21/21 single-Pauli errors** corrected (X, Z via the two syndrome channels; Y as XZ — its
`i` projectively invisible). The clean state decodes `000 → E_0` = no-op. And the machine's
own halt is mechanical: a 4th bit at any leaf lands outside the state set — **16/16** rejects,
FC6-style, no domain table.

## What this proves — and what remains imported

**Proven**: the pair-carrier is a *programmable substrate* — a second, different table seats
in the same algebra and runs (the first needed the ring; this one only the group). The loop's
branching — which qubit, whether to act — lives in the algebra.

**Still imported** (the honest residue, same tier as FC4): ferrying measured bits into the
machine, applying the Pauli the leaf labels name, and the finite labeling itself
(`E_s ↔ flip point s` — 8 objects named by decree). The sequencing "run decoder per channel"
is a fixed loop, not a decision.

## The arc

mint → extract → transport → spend → concentrate → employ → protect → **decide**.

The exact-amplitude register now computes (Grover, Shor), protects (Steane on the Fano
skeleton), and *decides* — its correction control running in the corpus's own group algebra.
The only foreign machinery left is the ferry: bits out, commands in.
