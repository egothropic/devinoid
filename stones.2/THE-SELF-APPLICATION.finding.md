# THE-SELF-APPLICATION.finding.md — the λ-shaped seat structure

*Preregistered 2026-12 (THE-SELF-APPLICATION.preregistration.md).
Probe: `THE-SELF-APPLICATION.probe.py` → **6/6 green, both mutants
die on their declared teeth.***

## The question

"Does the Devinoid have a lambda calculus connection?" The corpus
already carried the *tape* route to completeness (`native-turing`);
the Church route was unmeasured. But the two-seats identity is
already λ-shaped: `⍼ = f(2)` is application to a numeral, `x* =
f(x*)` is the fixed point `Y f`. This stone certified the
self-application geometry that makes the reading exact.

## The checks

| check | verdict | the measured fact |
|---|---|---|
| SA1 | ✓ | `dom(f^n) = (a_n, c_n)` strictly nested `n = 1..50`, `x* ∈` every `I_n` — endpoints by certified bisection on `f(t) = y` |
| SA2 | ✓ | geometric contraction: every width ratio `< 1`; **terminal rate `0.528` — exactly `\|f′(x*)\|⁻¹`** (each endpoint iterates `f⁻¹`, attracting at the reciprocal slope) |
| SA3 | ✓ | `width(I_50) = 3.5×10⁻¹⁴ < 10⁻⁹` — the permanent-resident set `∩_n I_n` squeezes to the singleton `{x*}` |
| SA4 | ✓ | **non-Scott**: every grid orbit `t ≠ x*` dies (steps 3–5 — a certified iterate `≤ 1` ends the self-application tower); `\|f′(x*)\| = 1.894 > 1` — the fixed point **repels**: no `f`-iteration reaches `Y f`; only the crossing finds it |
| SA5 | ✓ | the dichotomy: `⍼ = f(2) < 1` → `f(⍼)` **diverges** (`⍼^{-120} > 8.9×10^{12}`) — application to data is *one-shot*; `x* = f(x*)` is the unique self-application |
| SA6 | ✓ | `(f²)′ = f′(f(t))·f′(t) > 0` on `dom(f²)` (product of negatives) ⇒ `f²` increasing ⇒ unique fixed point, **no 2-cycles** ⇒ `x*` is `f`'s *only* periodic point — no higher Y-cycles |

## The battery

- **M1 the truncated skeleton** (`f̃ = Σ_{n≤4} t^{−n!}` — the tail
  cut): dies on SA1 — `g̃(x*) = −1.05×10⁻¹⁷ < 0` certified; the
  certified `x*` is **not** the truncation's crossing. The crossing
  is seated by the *whole* skeleton — the infinite tail is
  load-bearing, not decoration.
- **M2 the impostor resident** (`t′ = x* + 0.05`, claimed permanent):
  dies on SA4 — its orbit exits the domain at step 6.

## The finding

The two seats of §11 are **the two universal operations of the
λ-calculus**:

```
f(t) = Σ t^{−n!}        the one combinator

  ⍼  = f(2)   application to data — the skeleton consumed once,
              at the prime numeral 2; its output is a VALUE, not a
              radix: f(⍼) diverges — it cannot be re-fed
  x* = Y f    self-application — the fixed point; the UNIQUE point
              where f can consume its own output, forever:
              ∩_n dom(f^n) = {x*}, width < 10⁻⁹
```

Three measured facts give the reading its teeth:

1. **The self-application tower is a sieve.** `dom(f^n)` shrinks at
   exactly the reciprocal of the repeller slope — `0.528` per step,
   matching `|f′(x*)|⁻¹` to shown precision. Only the fixed point
   survives infinitely many self-applications.

2. **The fixed point is non-Scott.** `|f′(x*)| > 1` means `Y f` is
   *unreachable by iteration* — the domain-theory route
   `Y f = ⊔ f^n(⊥)` fails: every orbit from `t ≠ x*` dies within
   steps. The fixed point exists (Y finds it abstractly) but is
   dynamically invisible — only the *diagonal method* (bracketing,
   the crossing) sees it. Existence without a constructive iterate.

3. **There is exactly one closed orbit.** `f²` increasing ⇒ no
   2-cycles ⇒ no nontrivial periodic points of any period. The
   self-application structure carries one and only one fixed seat —
   no higher-order Y-cycles.

In scheme language the last clause of §11 now reads: the two places
of the point-of-measure program are `f` applied to *data* (the
finite place at 2 — one-shot, the output is a non-radix value) and
`f` applied to *itself* (the archimedean place — the unique
infinitely-self-applicable point). With the corpus's tape-route
completeness already green, the object carries both universal
models: tape (Turing) and fixed-point (Church).

## The honest residual

- **Scope, declared**: this certifies the λ-*shape* of the seat
  structure — application, fixed-point, the self-application
  dichotomy. It does **not** seat a combinator basis inside the
  940-type space — no K/S, no native abstraction/substitution has
  been measured in the object's own operations. That is a different
  probe.
- The `Tr M^d` = "Church numeral `d` applied to `M`, traced" reading
  of the zeta (`exp(Σ Tr M^d z^d/d)` = the generating function of
  numerals-at-the-operator) is structural — the iterate-traces are
  the certified census `N_d` (PRIME-CENSUS); naming it is a reading,
  not a new check.
