# THE-SELF-APPLICATION.preregistration.md — dated BEFORE the cut

*2026-12, on the question "does the Devinoid have a lambda calculus
connection." The corpus already carries the tape route
(`native-turing`); this stone measures the Church route — and the
corpus's own two-seats identity is already λ-shaped: `⍼ = f(2)` is
application to a numeral, `x* = f(x*)` is the fixed point `Y f`. The
stone certifies the self-application geometry that makes that reading
exact.*

## §1 The claim under test

The skeleton `f(t) = Σ_{n≥1} t^{−n!}` on `(1,∞)` has `x*` as its
unique **infinitely self-applicable point**: the domains of the
iterates `dom(f^n)` form nested intervals `(a_n, c_n)` shrinking
geometrically to the singleton `{x*}`. Every other input eventually
drops out of the domain — the self-application tower is infinite at
exactly one seat. And `x*` is a **non-Scott** fixed point: repelling
(`|f′(x*)| > 1`), unreachable by iteration from any `t ≠ x*` — the
fixed point exists but is dynamically invisible; only the crossing
finds it.

## §2 The predictions (each with its refutation shape)

- **SA1 THE NESTED DOMAINS.** `dom(f^n) = (a_n, c_n)` with
  `a_{n+1} = f⁻¹(c_n)`, `c_{n+1} = f⁻¹(a_n)` — endpoints by certified
  bisection on `f(t) = y` (f strictly decreasing ⇒ unique root, sign
  tests via rigorous tail bounds). Nestedness verified `n = 1..50`;
  `x* ∈` every `I_n`. *Refutation: a non-nested interval or an
  interval excluding x*.*
- **SA2 GEOMETRIC CONTRACTION.** every width ratio `< 1`, and the
  terminal ratios land in `[0.40, 0.66]` — the certified rate
  `|f′(x*)|⁻¹ = 1/1.894 ≈ 0.528` (each endpoint iterates `f⁻¹`,
  which attracts at the reciprocal slope). *Refutation: a ratio
  `≥ 1`, or the limit rate outside the band.*
- **SA3 THE UNIQUE PERMANENT RESIDENT.** `width(I_50) < 10⁻⁹`
  certified — the permanent-resident set `∩_n I_n` is squeezed to
  a sub-`10⁻⁹` interval around `x*`. *Refutation: width stays above
  the bound.*
- **SA4 NON-SCOTT.** every grid orbit `t ∈ {1.05, 1.1, 1.2, 1.3,
  1.5, 1.55, 1.6}` dies — a certified iterate `≤ 1` within 40 steps
  (the orbit's next application is undefined). With `|f′(x*)| > 1`
  (DC3, re-certified): the fixed point is a repeller — no
  `f`-iteration reaches `Y f`; only the diagonal method does.
  *Refutation: a grid orbit survives 40 steps.*
- **SA5 THE DICHOTOMY.** `⍼ = f(2)` — the skeleton applied to the
  prime numeral — lands outside the domain: `⍼ < 1`, so `f(⍼)`
  diverges; application to data is one-shot. `x* = f(x*)` — the
  fixed point — is the unique self-application. The two universal
  λ-operations (apply-to-data / self-apply) land on the two certified
  transcendentals. *Refutation: `⍼ ≥ 1` or a second self-application
  point.*
- **SA6 NO HIGHER CYCLES.** `f²` is strictly increasing on its domain
  (`(f²)′ = f′(f(t))·f′(t) > 0` — product of negatives) ⇒ unique
  fixed point `x*` and no 2-cycles ⇒ `f` has **no nontrivial
  periodic points** — the self-application structure carries exactly
  one closed orbit. *Refutation: `(f²)′ ≤ 0` somewhere, or a second
  root of `f² − id`.*

## §3 The battery

- **M1 the truncated skeleton** (`f̃ = Σ_{n≤4} t^{−n!}` — the tail
  cut): the certified `x*` dies on the bracket — the crossing belongs
  to the *whole* skeleton, not a truncation.
- **M2 the impostor resident** (`t′ = x* + 0.05`, claimed permanent):
  dies on SA4 — its orbit exits the domain.

## §4 What a green means

The λ-shaped reading of §11 is measured, not rhetorical: `⍼` is
`f` applied to the numeral `2` (application; one-shot — its own
output can't be re-fed); `x*` is `Y f` (self-application; unique —
the only point the iterate-tower survives). Combined with the corpus's
tape-route completeness, the point-of-measure story now carries both
universal models: the fixed point is where `f` consumes itself;
the numeral-application is where it consumes the prime. Scope note
(declared): this certifies the λ-shape of the *seat structure* — it
does not seat a combinator basis (K/S, abstraction/substitution)
inside the 940-type space; that is a different probe.
