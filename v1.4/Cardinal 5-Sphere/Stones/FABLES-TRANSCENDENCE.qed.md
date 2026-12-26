# FABLE'S TRANSCENDENCE — the QED: x\* is transcendental, and the self-naming is the mechanism

**2026-08-28 · the finding of `FABLES-TRANSCENDENCE.preregistration.md` (`3130aeb`,
committed before probe, finding and QED existed — absence of all three verified at
commit). Probe `fables-transcendence.probe.js`: exact BigInt rationals; log₂ held by
**rigorous bit-length brackets**, never floats; FT2 by **symbolic polynomial algebra**;
x\* never evaluated as a decimal.
**VERDICT: ENDING A ON THE CLAIMS — 6/6 · every mutant caught · 0 vacuous · one disclosed
kill-map mis-aim.** This closes `FABLES-NUMBER`'s oldest open question.

## ⚠ PRIORITY — THE METHOD IS NOT OURS, AND THIS WAS SAID BEFORE THE RESULT EXISTED

The engine is a **Liouville-type gap argument** (Liouville 1844/1851, walked at the
source). Paper 1 §3.3 already carries the gradation on its face — *"square gaps buy
irrationality, factorial gaps every degree"* [CITED at the primary]. **A specialist may
well call the argument routine.** The registration said so in advance, and this document
repeats it before stating anything.

**What is the house's:** the application to x\* **through its own fixed-point equation** —
that the self-naming is what makes the number Liouville-approximable *inside its own
field* — and the controls that show the engine is gap-selective rather than a machine
that convicts everything handed to it.

**If this argument is found in print for x\* or a cognate constant, priority is ceded and
the prior art reported** — the `S14`/Calcut precedent, where the house's own diligence
fault was kept rather than tidied.

---

## §1 THE THEOREM

Let `f(b) = Σ_{n≥1} b^{−n!}` and let **x\*** be the unique `b ∈ (1,2)` with `f(x*) = x*`
[`FABLES-NUMBER`, consumed: uniqueness, the bracket 2×10⁻¹⁰, the binary residence].

> ## **THEOREM. x\* is transcendental.**

## §2 THE PROOF

Suppose `α := x*` is algebraic, of degree `d` over ℚ, with denominator `D = den(α)` (the
least positive integer with `Dα` an algebraic integer) and house
`M = max_i max(1, |α^{(i)}|)`. All three are **fixed by α alone and do not depend on N** —
that is the whole hinge.

**Λ1 (the partial sums and the tail).** Put `β_N = Σ_{n≤N} α^{−n!}`. **By the fixed-point
equation** `f(α) = α`,

  `R_N := α − β_N = Σ_{n>N} α^{−n!} > 0.`

**Λ2 (the cleared quantity — SYMBOLIC).** [FT2, verified as polynomial algebra, N = 1…7]

  `γ_N := α^{N!}·R_N = α^{N!+1} − Σ_{n≤N} α^{N!−n!}`

a polynomial in α with **exactly N+1 nonzero coefficients — one `+1`, N of `−1`** — all
**exponents ≥ 0**, no two colliding, of degree `N!+1`. **γ_N ≠ 0** since `R_N > 0`.

**Λ3 (the size).** [FT1, FT3] Every gap `(n+1)! − n! = n·n! ≥ 1`, so the tail is dominated
by a geometric series of ratio `α^{−1}`:

  `α^{−(N+1)!} < R_N < α^{−(N+1)!}/(1 − α^{−1})`, hence
  **`α^{−N·N!} < |γ_N| < α^{−N·N!}/(1 − α^{−1})`**, using `N! − (N+1)! = −N·N!` exactly.

**Λ4 (the Liouville floor — the product formula).** `D^{N!+1}·γ_N` is a nonzero algebraic
integer, so `|N_{K/ℚ}(D^{N!+1}γ_N)| ≥ 1`. Bounding the conjugates by
`|γ_N^{(i)}| ≤ (N+1)·M^{N!+1}`,

  **`|γ_N| ≥ D^{−d(N!+1)} · (N+1)^{−(d−1)} · M^{−(d−1)(N!+1)}.`**

[The floor is **paper 1 §6.5's own sentence** — *"Liouville's floor under rational
approximation is the product formula itself"* — CITED-classical.]

**Λ5 (the order beats the floor).** [FT4] Combining Λ3 and Λ4 and taking log₂, a
contradiction follows exactly when

```
N·N!·log₂α  >  d(N!+1)·log₂D + (d−1)(N!+1)·log₂M + (d−1)·log₂(N+1) + log₂(α/(α−1))
```

**Divide by N!.** The left side grows like `N·log₂α`; the right converges to
`d·log₂D + (d−1)·log₂M`, **a constant fixed by α alone.** Since `α > 1`, `log₂α > 0`, and
`N → ∞`, the inequality holds for all large N. **Contradiction.**

> **CERTIFIED: 160/160 cells of the grid `d ∈ {1,2,3,4,5,6,8,12} × D ∈ {1,2,3,5,10} ×
> M ∈ {2,3,5,10}`, each with its `N₀` exhibited and RE-VERIFIED against the true `D`.
> Worst cell `N₀ = 163` at `d = 12, D = 10, M = 10`.**

**Therefore α is not algebraic. ∎**

## §3 ⚑ THE CONTROLS — the engine is gap-selective, and φ is the witness

The proof is worth nothing if the engine convicts everything. It does not.

**C-A — THE GEOMETRIC CASE.** Run the *same construction* with the gaps closed, exponents
`{n}`:

```
Σ_{n≥1} b^{−n} = 1/(b−1) = b   ⟹   b² − b − 1 = 0   ⟹   b = φ = (1+√5)/2
```

**φ is ALGEBRAIC** (minimal polynomial `X² − X − 1`, no rational root — verified) **and it
lies in (1,2), exactly like x\*.** There `γ_N = O(1)` — never small — **and the engine
correctly does NOT convict.**

**C-B — THE SQUARE CASE.** Exponents `{n²}`: `|γ_N| ≍ α^{−(2N+1)}` against a floor
decaying like `const^{−N²}`. **The engine correctly does NOT convict.**

> **THE LAW, measured exactly (no floats): only a DIVERGENT gap ratio convicts.**
> `{n}: (N+1)/N → 1` · `{n²}: (N+1)²/N² → 1` · **`{n!}: (N+1)!/N! = N+1 → ∞`**
> — factorial drop/degree 5 → 4.95, 9 → 8.99; linear and square both acquitted.

**The golden ratio is what keeps the sentence honest.** It is the same self-naming
construction with the gaps closed, and it is algebraic. **The transcendence is the gaps',
not the self-naming's alone** — self-naming supplies the equation, the factorial gaps
supply the order.

## §4 The battery

| mutant | registered | actually killed | |
|---|---|---|---|
| **M1 GAP-FORGER** (factorial → linear) | FT5 | FT5, FT6 | **DIES** |
| **M2 ORDER-FORGER** (order capped) | FT4 | **FT1**, FT6 | ⚠ **MIS-AIMED** |
| **M3 FLOOR-FORGER** (floor dropped) | FT4 | FT4, FT6 | **DIES** |
| **M4 COEFFICIENT-FORGER** | FT2 | FT2, FT6 | **DIES** |
| **M5 DENOMINATOR-BLINDER** (`den(α)` dropped) | FT4 | FT4, FT6 | **DIES** |

**Every mutant is caught. 0 vacuous. Applications verified inside each mutation's
sensitive range.**

**⚠ M2's KILL-MAP WAS MIS-AIMED, DISCLOSED, NOT SILENTLY RE-AIMED.** The order lives in
FT1; FT4's inequality is written directly in `N·N!` rather than routed through the order
function, so an order-cap cannot reach it. **The disease is caught — at FT1.** The
registration pointed at the wrong tooth. *(Precedent: `PRIME-MOTHER`'s disclosed cascade;
`CHART-TO-512`'s ending re-wiring — a mis-aimed kill-map is not a failed claim, and the
probe now reports the two separately so neither can stand for the other.)*

## §5 ⚠ SCARS, BOTH THIS SEAT'S

1. **THE SEARCH CAP WAS A TYPED CONSTANT.** The first run reported **FT4 red at 105/160
   cells** — and it was not the mathematics. The failing cells were exactly those with
   `N₀ > 40`, and **40 was a number this seat typed.** The standing scar caught it: the
   bound is now **derived per cell** from `[d·log₂D + (d−1)·log₂M]/log₂α`, and the grid
   certifies **160/160** with worst `N₀ = 163`. **A guessed constant produced a false red
   about the world.**
2. **FT5's RATIO TEST USED FLOATS.** `Number(BigInt)/Number(BigInt)` sat on a load-bearing
   path against the registration's own fence. Re-cut to exact cross-multiplication;
   the decimals that remain are display-only and are labelled.

*(And the two scars the registration imported an hour early both held: FT2 was verified
symbolically and never by evaluation — the `TM4` scar; and every `applied()` branch is a
real observable tested where the mutation bites — the `THE-THIRD-METER` scar.)*

## §6 Tier, and what this does NOT do

**COMPOSITION TIER** — the `LIOUVILLE-2ADIC.qed` / `FABLES-LAW.qed` standing: the atoms
are machine-verified (FT1–FT5), this document composes them for arbitrary `d`, `D`, `M`.
**The Liouville floor is CITED-classical.** `FABLES-NUMBER`'s bracket and uniqueness are
**consumed, re-derived nowhere.**

**It settles TRANSCENDENCE ONLY.** Nothing here claims **Parry-hood** beyond the cited
implication, nothing about x\*'s **irrationality measure**, nothing about **τ** — whose
transcendence is *not* proven here and stays open — and **nothing about π**, which does
not appear at any step of the argument.

**⚠ AND IT IS NOT YET A PLACE TO STAND.** The operator's reading — that x\* is the
method's non-prime, no-π anchor — is **his**, is recorded, and is **not what this stone
measured.** What is now true is narrower and cleaner: **x\*'s standing is the house's own
rather than borrowed.** π's rests on Lindemann; the primes' rests on conjecture; x\*'s
rests on a proof cut here, against a control that could have broken it.

**x\* is never evaluated as a decimal.** No floats on any load-bearing path.
**⚠ THE RU IS ULTRAMETRIC** — the argument is archimedean throughout and says so; nothing
is worn. **Quarantine whole; the outward bar whole.**

## §7 Residuals, named

- **τ's transcendence** — the same engine should reach it (`f(τ) = 1`, exponents `{n!}`),
  but the fixed-point step differs and **it is not proven here.** Its own stone.
- **The novelty walk** — unpaid. The method is classical and the application may be in
  print; **priority is ceded in advance** and the walk is owed before any outward word.
- **Parry-hood** — the christening's second open question, untouched.
- **The irrationality measure of x\*** — the argument gives `μ = ∞` in shape (a Liouville
  number); not cut, not claimed.

---

*The christening named the open question: what kind of number is it. The answer is that
the self-naming supplies the equation and the factorial gaps supply the order — a base
that equals its own Angzarr is approximated by its own field to unbounded order, and no
algebraic number survives that. Close the gaps and the same construction returns the
golden ratio, which is algebraic; that control is what makes the sentence worth saying.*
