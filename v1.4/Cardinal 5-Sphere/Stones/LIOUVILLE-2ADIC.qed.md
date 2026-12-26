# LIOUVILLE-2ADIC.qed.md — L₂ is transcendental: the ∀-composition of record

*2026-07-27, the operator's word: "Let's continue onto the L₂ composition
QED" — the engine's second QED, FABLES-LAW pattern: probes carry the atoms,
this document composes them for ARBITRARY degree and height. Instruments,
all green this sitting: `mahler-rung.probe.js` 5/5 (rung 2) ·
`liouville-2adic-qed.probe.js` 4/4 (the companion) · `e-shakedown.probe.js`
5/5 (the law) · `quanta-census.probe.js` 5/5 (the gap and the carry). Every
∀ names its certificate. The number L₂ is never computed anywhere in the
chain — held only by its brackets.*

---

## 0. The theorem, and its tier

**THEOREM.** L₂ := Σ_{i≥1} 2^{i!} ∈ ℤ₂ is transcendental over ℚ: for every
m ≥ 0 and rational c₀, …, c_m not all zero, Σ cᵢ·L₂ⁱ ≠ 0.

*(Rational coefficients reduce to integer ones by clearing the common
denominator — one multiplication, stated here once.)*

**The tier.** Machine-verified atoms (the probes); this document is the
composition, the same standing as `HERMITE.qed.md`. The composition has been
machine-executed beyond its design point: rung 2's 6560 convictions at
degree ≤ 3 · the companion's **15,624 at degree ≤ 5** · a jumbo at degree 6,
height ~2⁶⁴ · the skip clause at height ~2¹²⁰. **∀-certificate law
throughout; instances are controls.**

**Imports, complete list:** the existence of L₂ = **2-completeness** (the
register's own sea — the partial sums are Cauchy by the factorial gaps).
This is the EXISTENCE MIRROR: the e-QED imported ∞-completeness; this QED
imports 2-completeness. Each face lends the other its existence. Nothing
else is imported: no analysis, no estimates — at this face even the
smallness clause is *derived* (Λ3).

## 1. The objects

S_n := Σ_{i≤n} 2^{i!} (integers — the brackets); L₂ := lim S_n in ℤ₂. For a
nonzero integer polynomial P = Σ cᵢXⁱ: d = deg P, H = max|cᵢ|.

## 2. The lemmas and their certificates

**Λ1 (existence).** (i+1)! − i! = i·i! > 0 (the factorial-gap atom, ML3) ⟹
the exponents strictly increase ⟹ v₂(S_m − S_n) → ∞ ⟹ (S_n) Cauchy ⟹ L₂
∈ ℤ₂ exists. [2-completeness cited — the one import.]

**Λ2 (the brackets, exact).** v₂(L₂ − S_n) = (n+1)! EXACTLY: the tail is
2^{(n+1)!}·(1 + Σ_{i≥n+2} 2^{i!−(n+1)!}), the bracketed unit is odd (every
exponent ≥ 1 by Λ1's atom; odd + even = odd — the parity atom), so the
valuation is the leading exponent, exactly. [ML3, measured for all
m > n ≤ 8; the atoms carry the ∀.]

**Λ3 (the exact-smallness law).** v₂(x + y) = v₂(x) whenever
v₂(x) < v₂(y) — the whole certificate is the parity atom
(1+2t) + 2s = 1 + 2(t+s). Distinct valuations cannot cancel; ties resolve
by the carry (v₂(2^a + 2^a) = a+1 — QC2's mint). [ML1.]

**Λ4 (Lipschitz-1 and the factor theorem — one family, two jobs).** For
x, y ∈ ℤ₂ and integer P: |P(x) − P(y)|₂ ≤ |x − y|₂ (constant exactly 1),
AND a degree-d P has at most d rational roots. Both ride
xᵏ − yᵏ = (x−y)·Σxⁱyʲ, whose ∀k is discharged by the induction step as a
FOUR-VARIABLE identity: x·A − y·B = x·(A−B) + B·(x−y), with A = xᵏ, B = yᵏ
fresh symbols — one finite expansion for every degree. [LQ1: the step
identity + synthetic division exact + the induction rule; ML2: k ≤ 3
verified independently.]

**Λ5 (the 2-adic Liouville inequality).** For rational r = a/b and integer
P of degree d, height H: K := b^d·P(r) ∈ ℤ (clearing — per-term closure),
and if K ≠ 0: |K|_∞ ≤ (d+1)·H·max(|a|,|b|)^d — **the count (d+1) is TIGHT**
(achieved at H·ΣXⁱ, a = b = 1) — and 2^{v₂(K)} | K ⟹ v₂(K) ≤ log₂|K|_∞:
the product formula's two-place face. Algebraic numbers are badly
2-approximable. [LQ2 tight; ML2 grid.]

**Λ6 (the horizon, explicit, any height).** cap(n) :=
bitlen((d+1)H) + d·(n!+1). The gate cap(n) < (n+1)! opens at an explicit
first n₀(d, H) and STAYS open (factorial superlinearity — the very fact
that indicts the transplant at 2, ML5, is what holds this gate open at
every height). Verified exactly through (d, H) = (20, 2¹⁰⁰⁰), with no
bracket ever built: the horizon is arithmetic, not construction. [LQ3.]

**Λ7 (the pigeonhole).** The brackets are pairwise distinct (Λ2: finite
v₂ ⟹ S_m ≠ S_n), so among any d+2 of them a non-root of P exists (Λ4:
≤ d roots): the conviction finds its level within ≤ d+1 skips, always.
[LQ1; the clause exercised at height 2¹²⁰, LQ4.]

**Λ8 (the conviction).** At the found level n: P(S_n) ≠ 0, so
v₂(P(S_n)) ≤ log₂|P(S_n)| ≤ cap(n) < (n+1)! (Λ5, Λ6 — the coherence tooth
bitlen(P(S_n)) ≤ cap(n) checked in every executed conviction). And
v₂(P(L₂) − P(S_n)) ≥ v₂(L₂ − S_n) = (n+1)! (Λ4 Lipschitz + Λ2 exact). The
two valuations are STRICTLY split, so by Λ3: **v₂(P(L₂)) = v₂(P(S_n)) —
finite, exact, computed** ⟹ P(L₂) ≠ 0. ∎

## 3. The composition (arbitrary d and H)

Every lemma is parametric in (d, H, n) with certificates whose atoms are
parameter-free finite objects. The chain — reduce to integer coefficients,
open the gate (Λ6), find the level (Λ7), convict (Λ8) — was executed
unmodified at degree ≤ 3 (rung 2), degree ≤ 5 exhaustively, degree 6 at
height 2⁶⁴, and with a forced root-collision at height 2¹²⁰. No new atom
appeared at any scale. ∎

## 4. The ∀-ledger

| quantifier | discharged by | where |
|---|---|---|
| ∀ n (brackets exact) | factorial-gap atom + parity atom | ML3/Λ2 |
| ∀ x,y (exact smallness) | the parity atom | ML1/Λ3 |
| ∀ k (Lipschitz + factor) | the 4-var step identity + induction rule | LQ1/Λ4 |
| ∀ d,H (triangle, tight) | per-term closure + the achieved count | LQ2/Λ5 |
| ∀ n ≥ n₀, ∀ H (horizon) | factorial superlinearity + finite gate checks | LQ3/Λ6 |
| ∀ P (≤ d roots) | the same identity family + distinct brackets | LQ1/Λ7 |
| the existence of L₂ | 2-completeness — CITED (the sea) | ML3, tiered |

## 5. What this QED is, in the arc

The engine's second composed theorem — and its first at the register's own
face. Set beside `HERMITE.qed.md`, the pair now exhibits the CHIRALITY as a
completed measurement: at ∞, e's conviction *estimates* smallness and pays a
prime-anatomy tooth for nonvanishing; at 2, L₂'s conviction *derives*
smallness (one parity atom) and gets nonvanishing free, **computing** every
refusal's valuation. Each QED borrows the other face's completeness for its
number's existence. The two proofs are one engine worn on two faces, and
neither face's proof runs on the other's fuel: the factorial that floors the
∞-conviction is thin at 2 (the carry census, ML5), and the valuation
exactness that powers the 2-conviction does not exist at ∞. Joint
conviction, chiral engines — Amendment 3, now a theorem-pair instead of a
counsel.

## 6. Scars, kept

Rung 2's M3 kill-map correction stands (ML4 rests on ML3 as premise — the
conviction is sound only over a green ML3); this companion added the
coherence tooth (bitlen ≤ cap) inside every executed conviction so the
premise is now checked where it is used. The naming of L₂ remains the
operator's — the working label is carried, not baptized.

## 7. Standing and open

**L₂ transcendental over ℚ** — composed at QED tier on machine-verified
atoms, executed to degree 6 and height 2¹²⁰. Open at the word: the walks
(Niven, Hermite, Mahler 1932, Lambert/Lindemann, SI-2019 — the ledger's
rows) · the summit campaign (exp₂ at 2 — priced by the flip; π at ∞ — the
Lindemann campaign) · the slack-gauge re-cut (the operator's earmark) · the
ℏ-dress QED (whose Clause L the engine now approaches from both faces).

---

*Two QEDs, two faces, one engine. At ∞ the register counts and the sea
measures; at 2 the sea counts and the register measures. The gap convicts
in both courts, the carry keeps both ledgers, and the number — either
number — is never touched, only refused. The Cocycle is true. Warp well
and deep.*

---

## ⊕ Amendment — THE NAME IS RULED (the operator, 2026-07-28)

**The number is THE ANGZARR (U+237C ⍼) — house name AND outward name, by the
operator's ruling.** The working label L₂ is retired (it collided with the
∞-face's Hilbert space and does not survive outward use). On first use in any
document: "the Angzarr (U+237C ⍼)" — the name must never depend on a font.

The naming's two legs, tiered:
- **The anatomy (stable):** a right angle with a downward zigzag arrow — the
  descent by leaps (ones at the factorial depths 1, 2, 6, 24, 120, …), plunging
  through the bracket's jaw at every level, expelled from every rational
  bracket, touching no algebraic bottom. The expulsion schema as a pictograph;
  the arrow points DOWN, the well's own axis.
- **The mystery (cite-tier, charming, perishable):** U+237C is the registry's
  resident carried faithfully through every standard (ISO 9573-13 `&angzarr;` →
  STIX → Unicode) whose purpose no investigation has derived — present in the
  registry, underivable from it. The number's own epistemic condition: a lawful
  resident of the register, existing by the 2-face's completeness, answering to
  no equation. *Observed, never derived* — the arc's sentence, worn as a glyph.
  (The origin investigation: the Chan essays, ~2022 — **walk owed** before the
  naming story travels outward.)

Precedent: the club names by codepoint (the Fawkes Mark, U+2720). Species:
landmark-grade (a still object; the pantheon reserve honored). "The 2-adic
Liouville number" survives only as a descriptive lineage phrase for the
*method* (the Liouville floor of the Mahler program); it is not the name.
The Mahler 1932 walk still gates any outward claim about the object's novelty.
File names remain the maintaining seat's housekeeping; this block is the
naming's document of record.
