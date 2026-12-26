# OL-1.P — The Hologram Theorem: Formal Proof

**Status:** Proof supplement to OL-1 §6. Every theorem below is proven in full; no result is cited without proof except those listed in §0.3.
**Scope:** All statements are theorems of standard mathematics about the two places' completions: the archimedean ℝ (whose unit cell is [0,1]) and the 2-adic ring ℤ₂ (the ring of integers of ℚ₂, the 2-adic completion of ℚ). Physical interpretation is excluded (OL-1 §0).

---

## 0. Definitions and conventions

**0.1 The fold-space** *(the Cantor space; the 2-adic integers)*. Let Σ = {0,1}^ℕ, the space of infinite binary digit strings a = (a₀, a₁, a₂, …), with metric

ρ(a, b) = 2^(−n(a,b)), where n(a,b) = min{k : aₖ ≠ bₖ}  (and ρ(a,a) = 0).

This is precisely the 2-adic metric: identifying a with the 2-adic integer Σ aₖ2^k, two strings agree in their first n digits iff their difference is divisible by 2ⁿ, so (Σ, ρ) = (ℤ₂, d₂) as metric spaces. We write **ℤ₂** throughout. A **cylinder** [w] of depth n is the set of strings extending a finite word w of length n; cylinders of depth n are exactly the balls of radius 2^(−n).

**0.2 The maps and relations.**
- The **digit map** *(the binary coding/evaluation map)* φ: ℤ₂ → [0,1], φ(a) = Σ_{k≥0} aₖ 2^(−(k+1)).
- A **carry pair** *(the two binary expansions of one dyadic rational)* is a pair {w011111…, w100000…} for any finite word w (including empty).
- The **carry relation** ∼c *(the dyadic-tail identification)* identifies exactly the carry pairs and nothing else.
- A **faithful self-similar expression** *(an injective coding)* of ℤ₂ in ℝ at ratio r ∈ (0, 1/2] is the coding map π_r: ℤ₂ → ℝ determined by the contractions f₀(t) = rt, f₁(t) = (1−r) + rt, i.e. π_r(a) = lim f_{a₀} ∘ f_{a₁} ∘ ⋯ ∘ f_{a_n}(0); it is *faithful* if injective.

**0.3 Assumed without proof:** the ordered-field axioms of ℝ and completeness (every bounded set has a supremum); Carathéodory extension (a countably additive set function on cylinders extends to a Borel measure). Everything else is proven below.

---

## 1. Lemmas

**Lemma 1 (Compactness).** ℤ₂ is sequentially compact.

*Proof.* Let (x^(i)) be a sequence in ℤ₂. Infinitely many x^(i) share the same digit b₀ at position 0; pass to that subsequence. Inductively, refine to a subsequence agreeing in positions 0,…,n. Diagonalize: the diagonal subsequence agrees with the string b = (b₀, b₁, …) in its first n digits from index n onward, so converges to b in ρ. ∎

**Lemma 2 (Clopen balls; total disconnectedness).** Every ball in ℤ₂ is clopen, and ℤ₂ is totally disconnected.

*Proof.* The ball of radius 2^(−n) about x is the cylinder [x₀…x_{n−1}], which is open by definition of ρ; its complement is the union of the other 2ⁿ − 1 cylinders of depth n, also open; hence the ball is clopen. If x ≠ y, take n with xₙ₋₁ ≠ yₙ₋₁ at some position < n; the cylinder containing x at that depth is a clopen set containing x and not y, so {x, y} is separated by clopen sets; hence no connected subset contains two points. ∎

**Lemma 3 (Connectedness of [0,1]).** [0,1] is connected.

*Proof.* Suppose [0,1] = U ⊔ V with U, V open in [0,1], nonempty, disjoint; say 0 ∈ U. Let s = sup{x : [0,x] ⊆ U}. If s ∈ U, openness gives ε with [s, s+ε) ⊆ U, contradicting the supremum unless s = 1, in which case V = ∅, contradiction. If s ∈ V, openness of V gives (s−ε, s] ⊆ V, contradicting [0, x] ⊆ U for x > s−ε. Both cases fail; no such separation exists. ∎

**Lemma 4 (Images of connected sets).** A continuous image of a connected space is connected.

*Proof.* If f: C → Y is continuous and f(C) = A ⊔ B is a separation by relatively open sets, then C = f⁻¹(A) ⊔ f⁻¹(B) is a separation of C by open sets, contradicting connectedness. ∎

**Lemma 5 (Closed-map/quotient lemma).** A continuous surjection from a compact metric space onto a Hausdorff space is a closed map, hence a quotient map.

*Proof.* A closed subset F of a compact space is compact (any sequence in F has a convergent subsequence with limit in F); its continuous image is compact (continuous image of sequentially compact is sequentially compact); a compact subset of a metric (Hausdorff) space is closed. Hence the map is closed. For the quotient property: if A ⊆ Y has open preimage, its complement has closed preimage; by surjectivity the image of that closed preimage is Y∖A, which is closed; so A is open. ∎

---

## 2. Theorem A — The Digit Map Theorem

**Theorem A.** The digit map φ: ℤ₂ → [0,1] is (i) 1-Lipschitz from ρ to the Euclidean metric; (ii) surjective; (iii) its fibers are exactly the carry pairs: φ(x) = φ(y) with x ≠ y **iff** {x, y} is a carry pair, in which case the common value is a dyadic rational in (0,1); (iv) consequently [0,1] is homeomorphic to the quotient ℤ₂/∼c.

*Proof.*

**(i)** If ρ(x,y) ≤ 2^(−n), the strings agree in digits 0,…,n−1, so
|φ(x) − φ(y)| ≤ Σ_{k≥n} 2^(−(k+1)) = 2^(−n) = ρ(x,y). ∎(i)

**(ii)** Given t ∈ [0,1], define digits greedily: having chosen a₀,…,a_{n−1} with sₙ = Σ_{k<n} aₖ2^(−(k+1)) ≤ t ≤ sₙ + 2^(−n), set aₙ = 1 if t ≥ sₙ + 2^(−(n+1)), else aₙ = 0; the invariant is preserved and |t − φ(a)| ≤ 2^(−n) for all n, so φ(a) = t. ∎(ii)

**(iii)** Let x ≠ y and let n be the first index where they differ; without loss aₙ(x) = 0, aₙ(y) = 1. Then

φ(y) − φ(x) = 2^(−(n+1)) + Σ_{k>n} (aₖ(y) − aₖ(x)) 2^(−(k+1)) ≥ 2^(−(n+1)) − Σ_{k>n} 2^(−(k+1)) = 0,

with **equality iff** aₖ(y) − aₖ(x) = −1 for every k > n, i.e. aₖ(x) = 1 and aₖ(y) = 0 for all k > n. Thus φ(x) = φ(y) forces x = w0111…, y = w1000… — a carry pair — and conversely both members of a carry pair evidently share the value φ(w1000…) = (value of w) + 2^(−(n+1)), a dyadic rational; it lies in (0,1) since neither the all-0 nor all-1 tail occupies the whole string. Distinct strings not forming a carry pair give strict inequality, hence distinct values. ∎(iii)

**(iv)** φ is a continuous surjection from a compact metric space (Lemma 1) onto the Hausdorff space [0,1], hence a quotient map (Lemma 5). Its identifications are exactly ∼c by (iii). Therefore [0,1] ≅ ℤ₂/∼c. ∎

---

## 3. Theorem B — Opacity

**Theorem B.** (B1) Every continuous map from a connected topological space into ℤ₂ is constant. (B2) The digit map admits no continuous section: there is no continuous s: [0,1] → ℤ₂ with φ ∘ s = id. (B3) Hence every nonconstant continuous map between the two spaces runs ℤ₂ → [0,1]; none runs [0,1] → ℤ₂.

*Proof.* (B1) The image of a connected space is connected (Lemma 4); the only nonempty connected subsets of a totally disconnected space (Lemma 2) are singletons. (B2) A section would be a continuous map from the connected [0,1] (Lemma 3) into ℤ₂, hence constant by (B1); then φ ∘ s is constant, not the identity. (B3) Immediate from (B1) and the existence of φ. ∎

---

## 4. Theorem C — Genesis of connectedness

**Theorem C.** ℤ₂ is totally disconnected; its quotient by the carry relation is connected; and the carry pairs are the *only* identifications made in that passage. Hence connectedness appears exactly at the carry quotient.

*Proof.* Total disconnectedness is Lemma 2. The quotient is [0,1] by Theorem A(iv), which is connected by Lemma 3. That the identifications are exactly the carry pairs is Theorem A(iii). ∎

**Remark (precision of "manufactured").** The carry identifications act jointly: if one carry pair is left unidentified, the resulting quotient is the interval with one doubled point — a space that is connected but **not Hausdorff**. The formally exact statement is therefore: the full carry quotient is the unique passage from ℤ₂ to a connected *Hausdorff* continuum along φ; connectedness-with-Hausdorffness is purchased by the carries collectively. This remark sharpens, and does not weaken, the theorem.

---

## 5. Theorem D — The Universal Hologram

**Theorem D.** Every nonempty compact metric space K is a continuous image of ℤ₂.

*Proof.* We construct a coding by a binary tree with padded blocks.

*Levels.* Set F_∅ = K. Suppose nonempty closed sets {F_w} (w ranging over the addresses of level n) cover K, each of diameter ≤ 2^(1−n). By compactness, cover K by finitely many closed balls of radius 2^(−(n+2)); intersecting these with F_w and discarding empty intersections yields, for each w, finitely many nonempty closed **children** of diameter ≤ 2^(−(n+1)) whose union is F_w.

*Padding.* Let Mₙ be the least integer with 2^(Mₙ) ≥ the maximum number of children of any level-n node. Assign to each node a surjection from the 2^(Mₙ) binary blocks of length Mₙ onto its children (repeating children as needed to exhaust the blocks). Every infinite binary string a ∈ ℤ₂ now parses uniquely as a concatenation of blocks of lengths M₀, M₁, M₂, …, selecting a nested sequence F_∅ ⊇ F₁ ⊇ F₂ ⊇ ⋯ of nonempty closed sets with diam Fₙ ≤ 2^(1−n).

*The map.* By compactness (nested nonempty closed sets in a sequentially compact space have nonempty intersection) and diam → 0, the intersection is a single point; define ψ(a) to be that point.

*Continuity.* If two strings agree in their first M₀ + ⋯ + Mₙ digits they select the same level-(n+1) set, so d(ψ(a), ψ(b)) ≤ 2^(−n). Thus ψ is uniformly continuous.

*Surjectivity.* Given x ∈ K: at each level, x lies in some child of its current node (children cover the parent); choose a block naming that child. The resulting string a satisfies x ∈ Fₙ(a) for all n, and since ⋂ₙ Fₙ(a) = {ψ(a)} is a single point containing x, ψ(a) = x. ∎

**Corollary D′.** Every compact Euclidean body of every dimension — the interval, the square, the n-cube, the sphere — is a continuous image of the fold-space. A space of topological dimension 0 covers all compact geometry. ∎

---

## 6. Theorem E — The dimensions

**E1 (The ideal point).** A singleton {x} ⊂ ℝ has Hausdorff dimension 0.

*Proof.* For any s > 0 and ε > 0, the cover by one interval of length ε gives H^s({x}) ≤ ε^s → 0; hence H^s = 0 for all s > 0, so dim = 0. ∎

**E2 (Local dimension at home).** Equip ℤ₂ with the Bernoulli(½) measure μ defined on cylinders by μ([w]) = 2^(−|w|) (Carathéodory extension, §0.3). Balls are cylinders (Lemma 2 construction), so for every point x and every n,

μ(B(x, 2^(−n))) = 2^(−n),  hence  log μ(B)/log r = 1 identically.

Every point of the fold-space has local dimension **exactly 1** in its own metric. ∎

**E3 (The canonical Euclidean expression).** The image C = π_{1/3}(ℤ₂) (the middle-thirds set) has Hausdorff dimension s₀ = log 2/log 3.

*Proof.* **Upper bound:** C is covered by 2ⁿ intervals of length 3^(−n); Σ(3^(−n))^(s₀) = 2ⁿ·2^(−n) = 1, so H^(s₀)(C) ≤ 1 < ∞ and dim C ≤ s₀.

**Mass Distribution Principle:** if a Borel probability measure ν on E satisfies ν(I) ≤ C|I|^s for all intervals I, then for any cover {Iⱼ} of E, 1 = ν(E) ≤ Σν(Iⱼ) ≤ C Σ|Iⱼ|^s, so H^s(E) ≥ 1/C > 0 and dim E ≥ s.

**Lower bound:** transport μ to C by the (injective, by E4 below) coding map; call it ν. Level-n pieces of C have length 3^(−n) and adjacent pieces are separated by gaps of length ≥ 3^(−n). An interval I with 3^(−(n+1)) ≤ |I| < 3^(−n) cannot span a gap plus a piece (length ≥ 2·3^(−n) > |I|), so it meets at most 2 level-n pieces: ν(I) ≤ 2·2^(−n) = 2·(3^(−n))^(s₀) ≤ 2·(3|I|)^(s₀) ≤ 6|I|^(s₀). The principle gives dim C ≥ s₀. ∎

**E4 (Faithfulness forces dimension < 1).** For the pair f₀(t) = rt, f₁(t) = (1−r) + rt on [0,1]: the images are [0, r] and [1−r, 1], disjoint **iff** r < 1/2. At r = 1/2 the coding map is exactly the digit map φ, whose non-injectivity is precisely the carry pairs (Theorem A(iii)). Hence:

- every faithful self-similar expression has r < 1/2, and by the argument of E3 (with 3 replaced by 1/r), its dimension is log 2/log(1/r) **< 1 strictly**;
- the supremum 1 is approached as r → 1/2⁻ and is **not attained**: attaining it requires r = 1/2, which surrenders faithfulness to the carry and yields the full interval [0,1] = ℤ₂/∼c (Theorem A(iv)). ∎

**Corollary E′.** Dimension exactly 1 in Euclidean expression is achieved **only** by the carry quotient; the strict deficit of every faithful expression is forced by the carry pairs. ∎

---

## 7. Synthesis — the named theorem

**The Hologram Theorem** *(the quotient realization of the continuum)*. *Euclidean space is the opaque hologram of the fold:*

1. **Hologram (existence of the projection):** ℤ₂ surjects continuously onto [0,1] (Theorem A) and onto every compact metric space, in particular every compact Euclidean body of every dimension (Theorem D). — *Proven.*
2. **The gluing is the carry:** the projection onto the interval identifies exactly the carry pairs; the interval is ℤ₂/∼c; connectedness (with Hausdorffness) appears exactly at that quotient (Theorems A, C). — *Proven.*
3. **Opacity (no return):** every continuous map from any connected Euclidean set into the fold-space is constant; the projection admits no continuous section (Theorem B). — *Proven.*
4. **The price of faithfulness:** every faithful Euclidean expression of the fold has dimension strictly below 1; full dimension is bought only by the carry-gluing; at home, every point has local dimension exactly 1 (Theorem E). — *Proven.*

The dependency between the two places' completions — the 2-adic ring ℤ₂ and the archimedean ℝ — at the level of continuous maps, runs in one direction only: **fold → Euclid.** ∎

**Boundary of the theorem (kept per OL-1 §0):** this is a statement about the topology and measure theory of ℤ₂ and ℝ. Euclid's ideal point retains Hausdorff dimension 0 (E1); the fractional and unit dimensions attach to the point's *expression* and *measure*, not to the ideal singleton. No claim about physical space is made or implied.

*End of proof supplement. Every numbered statement above is proven within this document from §0.3's declared assumptions.*
