# LOCUS OF ABSOLUTE ZERO — the species alphabet as a denominational object

The stone family that measures the species alphabet *as a function of
the adic frame* — and finds that the answer is a currency system. The
alphabet is frame-local: each modulus mints its own letters; exactly
one letter is universal — the `v₂=2` stratum, `|j|_π = 2⁻²` — and its
universality is denominational: the whole alphabet is denominated in
two asymmetric currencies (2-adic and π-adic), exchanged by `Norm`,
whose full anatomy is a binary tree.

Every claim is exact finite arithmetic, certified by probe in the
corpus discipline; the one correction the dig needed is disclosed in
place (`MULTI-ADIC-BRAID.finding.md` §Correction).

**Release surface:** `lean/UniversalLetter.lean` (display copy;
canonical `lean/Naturalpi/UniversalLetter.lean`, builds inside the
`Naturalpi` lake project — `#print axioms the_letter` →
`[devinoid65537]` + the compiled-eval tier), `ZENODO-METADATA-LOCUS-OF-ABSOLUTE-ZERO.md`,
`locus-of-absolute-zero.repo.zip` (sources only). Published
2026-12-19 as `10.5281/zenodo.25431493` — companion to
`10.5281/zenodo.25220338` / `10.5281/zenodo.25321901`.

## The anatomy (measured)

```
the species alphabet S(p) — kernel-shapes of the Jacobi census,
keys mod 8192, j ∈ Z/1024 (p = q·2^a+1 prime, a ≥ 12)

   ├─ FRAME-LOCAL: 1–9 of 156 skeleton keys at any other frame;
   │   0/31 contain the alphabet whole — species are minted locally
   │
   ├─ ONE UNIVERSAL LETTER: |∩ S(p)| = 1 over 32 frames —
   │   the v₂(j)=2 stratum (128 j ≡ 4 mod 8), a dyadic-skeleton member
   │
   ├─ the alphabet is PROJECTIVE — all fibers closed under j→−j;
   │   supports = the five −j-orbits on the Fano register
   │   ({0},{4},{±1},{±2},{±3}); the universal letter sits on the
   │   SELF-ANTIPODAL point 4 = 100; the π-cut selects one sign
   │   per ±-pair (the halving IS sign-resolution); the cuts ascend
   │   the register — the universal's boundary is bit₃, the first
   │   carry OUT of the voltage space; F deranges every letter
   │   (0/1024); J preserves species exactly on its fixed subspace
   │   {0,2,5,7} = the magic line's span — and knits the deep
   │   letters into every unit species (universal → all 79 {±1})
   │
   ├─ strata ARE π-adic annuli: v_π(j) = 2·v₂(j) — the 2-currency
   │   embeds as the even half of the π-currency (e = 2)
   │
   ├─ Norm is the HALVING-MAP: v_π(g) = v₂(Norm(g)) — every covered
   │   rational is the norm of a half-denominated Gaussian parent;
   │   each stratum splits in half (norm-covered / rational-only);
   │   NO species is sealed to a currency (156/156 mixed)
   │
   └─ the exchange is a BINARY TREE:
       · the cut is ONE BIT per level — bit_{v₂+1}(j) = 0 ⟺ covered
       · π²-self-similar: N_{k+2} = 4·N_k
       · uniform branching 2¹¹ (boundary classes degenerate at 2¹⁰)
       · two seed levels (0: mixed-parity, 1: odd-odd), then
         pure doubling — parentCt_1024(j) = 4·parentCt_256(j/4)
```

## The count side (measured)

`|S|` tracks the multiplicative anatomy of `p−1`: prime odd parts
mean 294.4, composite 397.9 (+104); `corr(|S|, τ(p−1)) = 0.454`
leads all covariates (`a`: 0.014, `log q`: 0.030 — null); the
residual is arithmetically irregular. The Fermat frame's 156 is the
factor-poorest frame's count. Gaps: `q ∈ {13,19,25,29,31,47,49,59}`
mint no frame in window.

## The erosion ladder (measured)

Fiber preservation is graded, not binary: 3 nontrivial full
preservers `{21·2¹⁶, 11²·2¹², 37²·2¹⁴}`, then a ladder
92, 77, 68, 52, 34, 31, 20, 19, 17, 12/128 — down to **0/128**
at 737281. (The 9·2¹⁴+1 "exceptional frame" was an artifact —
see the disclosed correction.)

## Stones

| file | role |
|---|---|
| `Stones/MULTI-ADIC-BRAID.probe.js` | the frame sweep (2/2, corrected root) |
| `Stones/MULTI-ADIC-BRAID.rerun.js` | sister-seat corrected rerun (banked) |
| `Stones/MULTI-ADIC-BRAID.control.js` | buggy-side control — reproduces the artifact on demand |
| `Stones/GAUSSIAN-DENOMINATION.probe.js` | the norm pushforward census (4/4) |
| `Stones/DENOMINATION-TREE.probe.js` | the binary tree (5/5) |
| `Stones/UNIVERSAL-CALIBER.probe.js` | the critical-depth sweep — `v₂=2` is a fixed point, not a slideable caliber (controls 2/2; predictions refuted, informatively) |
| `Stones/EISENSTEIN-TREE.probe.js` | the law's second instance — the `√3`-face's ramified `3` mints the identical tree (5/5) |
| `Stones/RAMIFICATION-CONTROL.probe.js` | the negative test — tree ⟺ ramified; inert alternates, split is bare (8/8) |
| `Stones/BRANCHING-DEPTH.probe.js` | `2M` branching + `p²` lift at every modulus depth (5/5) |
| `Stones/TRIADIC-FRAMES.probe.js` | the `{2,3}`-frame sweep — no 3-face universal; the instrument is currency-bound |
| `Stones/TRIADIC-CENSUS.probe.js` | the `mod-3ⁿ` instrument — `∩` over 14 frames empty; collapse exists, universality doesn't |
| `Stones/REGISTER-SPECIES.probe.js` | the alphabet inside the voltage register — projective, universal at the self-antipodal point, `F` derangement, π-cut = sign-resolution (10/10) |
| `Stones/J-KNITTING.probe.js` | generic vs Fermat — `J` is a strict derangement off its fixed subspace at all frames; the universal signature's support ⊆ `{0,4}` everywhere; fiber mass is frame-local (5/5) |
| `Stones/JOINT-CENSUS.probe.js` | the two-currency instrument — mixed-radix alphabet over `Z/(2^5·3^4)` decomposes over the `(v₂,v₃)` grid; `v₃`-letters minted even at 3-free frames (register-geometry, not 3-purchase); no `ζ₁₂`-universal (8/8) |
| `Stones/FOURTEENTH-TWELVE.probe.js` | the seam's fourteen twelves — `GL(3,2)` has exactly 14 `A₄` subgroups (7+7 orbits); alphabet = `156 = 13·12`; the missing twelve is the fourteenth `A₄ = 2T/{±I}` (5/5) |
| `Stones/TWELVE-ORBITS.probe.js` | the fourteen `A₄`s = 7 point-thrones (1+6) + 7 line-thrones (3+4); `J` in one `A₄` per world; the alphabet's unique `84+72` class split is forced `7+6` — the incomplete world holds the universal letter (8/8) |
| `Stones/DENOMINATION-THRONES.probe.js` | each twelve is a fusion `V₄⋊Z₃` of the two denominators (the abelian `Z4×Z3` is absent): `V₄`s are world-private, all 28 `Z₃`s bridge the worlds; on the line's 3-orbit `V₄` is the kernel — only `√3` sees it; `J` is `√2`-denominated in both worlds (9/9) |
| `Stones/THRONE-WIRING.probe.js` | the thrones are `K_{7,7}`-wired, two-colored by denominator: `V₄`-sharing = Fano incidence (21 involutions ↔ 21 incidences), `Z₃`-bridging = non-incidence (28 `Z₃`s ↔ 28 pairs); `⟨F,V₄₇⟩ ≅ Z₂³` whose orbits are `F`'s antipodal pairs (8/8) |
| `Stones/DOOR-THRONE.probe.js` | `J` = the `⊕5`-transvection of the magic-line `V₄` (incidence edge to `P5`); `J`'s moved set = the off-line `√3`-locus; the magic line is `F`-saturated; `P4` is `Z₃`-bridged to `J`'s throne (8/8) |
| `Stones/ZERO-BLOCK.probe.js` | the missing twelve is the **self-coset**: `168 =` self(12) + 12·12 + hot(12); the alphabet mints the 13 non-self cosets — the zero-block is the unique closed/identity-bearing/cold twelve, not a throne (5/5) |
| `Stones/GHOST-TETRAHEDRON.probe.js` | the cold world's geometry: line-thrones are tetrahedra (4-arc, `V₄` = affine translation module, `Z₃`s = vertex-axes); `J` = the magic-line tetrahedron's edge-axis at 5; point-thrones = edge-action; the zero-block = the complete closed motion-set `AGL⁺(2,2)` (8/8) |
| `Stones/TETRA-CRYSTAL.probe.js` | the tetra-bit quasicrystal: `K₇` decomposes into 7 edge-doubled tetrahedra; every non-collinear triple a unique face; vertex-incidences = the 28 `Z₃`-bridges; `J`'s fixed strings = palindromic 3-bit words, its tet = non-palindromes — `J` is string-reversal (7/7) |
| `Stones/CRYSTAL-TEETH.probe.js` | the crystal's teeth: cells are `K₇`-adjacent; the seam IS the face-set (`28×S₃ = 168`); 21 edges ↔ 21 involutions (edge-axes, with the twist: the axis-cell never carries its edge); element-doubling = edge-doubling; species↔layer map absent but `84 = 7×12` = one twelve per cell (7/7) |
| `Stones/AXIS-SPECIES.probe.js` | the cell-`K₇` is 7-colored by points = an `STS(7)` on the cells (a second Fano plane); the species' ±-classes are crystal edges — `{1,7}`+`{3,5}` = opposite edges of `tet{2,4,6}`, **one edge-axis carries 149/156 species**; the `7+6` split is intra-axis; `neg(v)=F(v)+1` (carry-denominated) (7/7) |
| `Stones/UNMINTED-ONE.probe.js` | **the unminted twelve is `A₄(L{2,4,6})`**: `neg ≡ ⊕6` exactly on the tet (the `±`-pairing IS the cell's edge-axis); `(L{2,4,6},4,6)` the unique (line,split,axis) triple; `⊕6` is IN the self-coset — the alphabet's pairing is one of the twelve missing motions (8/8) |
| `Stones/KNIT-TEETH.probe.js` | the Tetraghost's teeth: classes form two `J`-knit pairs `({4},{±1})`/`({2,6},{±3})`; the `7+6` cut severs one knit — always the heavy edge's (which is `g₀`-relative: `c≡3,5 mod 8` swaps `{±1}↔{±3}`); `{0}`-species = deep strata + the abyss; third axis `⊕2` absent; `neg` = two's complement, `{0,4}` hinge = max carry depth; anatomy is Fermat-extremal (8/8) |
| `Stones/ODD-SECTOR.probe.js` | the sign operator, measured: `GL(3,2)` simple ⇒ every element acts evenly on every G-set (oddness unmintable by theorem); `neg` on the register is ODD `= (2 6)∘⊕6` — ghost-transvection + one carry-transposition on the hinge-edge; `N(A₄) = S₄ = self ∪ hot`: the hot coset is the ODD half `S₄∖A₄`, the unminted self-coset is the EVEN kernel — "CP-odd by exclusion" measured wrong-sign; the odd symmetry is the carry, its even shadow sits in the ghost; O7 — the dorsal station complement `x↦−x mod (2^k−1)` is an odd permutation at EVERY station with `2^{k−1}−1` transpositions (oddness Mersenne-counted; born from `2^k−1≡0`) (7/7) |
| `Stones/MASS-GAUGE.probe.js` | the mass direction's gauge group IS the Tetraghost's `V₄`: `U(8)` = Klein, acting on the tet elementwise `×3≡⊕2, ×5≡⊕4, ×7≡⊕6` (=neg); `V₄` regular on the tet = the cell's affine translations; flip-gauges `{⊕2,⊕4}` = the non-pairing axes, `⊕6`/`neg` mass-preserving; `⊕2` — the fully-unminted axis — is a flip direction: the breaking direction is unminted; the swap is a single transposition on classes (odd) (8/8) |
| `Stones/MISSING-TWELVE-C.probe.js` | the multi-adic census (corrected root; the Fermat skeleton + 5 frames) |
| `Stones/SUBSUM-TURNPIKE.probe.js` | the species partition dissected: even species = additive cosets of `⟨2^k⟩` (the ideal chain); odd species = unions of `{u ≡ ±1 mod 2^k}` unit-orbits (generalized cyclotomic classes mod `2^10`) — 68 ±-pairs + 48 `V₄`-orbits + 20 fused quads + 13 double-`V₄` octets; 169 projective-key classes → 156 species via exactly **13 kernel collisions** (non-proportional keys, identical `Σ_0`-families, orbit-aligned) — the nameless object in the mosaic (8/8) |
| `Stones/KERNEL-LATTICE.probe.js` | the collision mechanism: `Σ_0`-equivalence = same block-structure + annihilator moves — kernel members partition into all-or-nothing locked coordinate blocks, `Δ` preserves the family iff `Σ_block Δ ≡ 0` on used blocks (all 13 collisions block-compatible, dead blocks unconstrained); degenerate kernel-span necessary not sufficient; residue NOT invariant — 6/13/16 collisions at `keyPow` 12/13/14 (8/8) |
| `Stones/BINARY-MASS.probe.js` | the species' zero-sum family is canonically a union of `t` cosets of an `F_2`-subspace — binary mass `= (d, t)`, `|K| = t·2^d` (all 156 decompose); all 13 collisions are `t=1` pure codes (`Σ_0`-equivalence = same binary code: blocks = parallel classes, `Ann(K)` = dual code); `t>1` = the carry's deformation of linearity; the gauge swaps the mass-triple exactly and count↔depth anti-align — the rarer class carries deeper codes (8/8) |
| `Stones/PAULI-TURNPIKE.probe.js` | the Pauli Alphabet's collision anatomy: 16384 words → 2800 Z₆-orbits → 300 classes, **zero collision-free classes**; every class = `Z₆·(rep ⊕ P)` where `P` = signature-preserving kernel moves inside `Hamming²` (the undetectable-word space) — and `P` carries the BINARY-MASS anatomy: dim-2 stabilizer, `t ∈ {1,3}`; multiplicities {4,8,12}; signature is period-blind (orbit sizes 1,2,3,6 mix within classes) and weight-nearly-blind (8/8) |
| `Stones/FRAME-MASS.probe.js` | binary mass is a frame-invariant FORM: `K` = `t` cosets of an `F_2`-subspace at every frame; but anti-alignment, `t=1`-collisions, and the exact mass-triple swap are Fermat-frame data — and the Fermat partition is **gauge-INVARIANT** (same species under every tested primitive root, unique in sample); the swap is a corollary — pure `A↔B` relabeling of fixed fibers (6/6) |
| `Stones/GAUGE-CYCLE.probe.js` | the census is gauge-COVARIANT: `K_c(j) = K_1(c·j mod 1024)` under all 2048 gauge classes (`U(4096)`, the deepest window read) — gauge = unit multiplication on the `j`-window; stabilizer `{±1 mod 1024}` (order 8); kernel spectrum invariant; the mass-triple swap = `c ≡ 3 mod 8` permuting mod-8 classes; covariance fails at `q>1` frames (6/6) |
| `Stones/WINDOW-CYCLE.probe.js` | the census window is a fundamental domain of a `ℤ/1024` circle (`K(j)=K(j+1024)` ∀j); covariance `K_c(j)=K_1(c·j)` is window-depth-universal (winHi=14, 8192-class gauge space) but kernel-resolution-tender (keyPow=14: 205 species, stabilizer `{±1 mod 2048}`); stabilizer tracks the lattice period not the window; 0 real covariance at 8 `q>1` frames (6/6) |
| `Stones/LATTICE-DEPTH.probe.js` | the per-j kernel period is the species metric: even `j` → `min(128, 2^{v2+1})` (the ideal-chain coset step verbatim), odd `j` → `{256,512,1024}` orbit-spacing; keyPow curve `{83,156,335,427,390}` non-monotone (falls when MOD reaches `p−1`); `q>1` gauge mints novel kernels + partial `c·j` adherence; `±`-closure is Fermat anatomy (6/6) |
| `Stones/SPECIES-STRIDE.probe.js` | `period(j) = 2^(orbit-level)` exactly: all 149 odd species land in 5 `(size,level,period)` cells — 5 U₈-octets (256), 48 V₄-quads + 8 U₉-octets (512), 68 ±-pairs + 20 linked-quads (1024); per-j period = fiber shift-stabilizer in `ℤ/1024`; the quads' `±1 mod 128` bridge is a link not a stabilizer (4/4) |
| `Stones/FROB-SCRAMBLE.probe.js` | the covariant law is UNIVERSAL: `K_c(j) = K_1(c·j mod p−1)` on units at all 8 frames (0 misses); the q>1 anomaly was the non-unit stratum (corrupt `invMod`) + the wrong codomain/antipode — group-`±` closure also universal; `ord_q(2)` honest negative (5/5) |
| `Stones/STRATA-LAW.probe.js` | the gcd-filtration `ℤ/(p−1) = ⊔_d d·U((p−1)/d)` is the covariant skeleton: strata are unit-torsors, the pseudo-inverse is a true quotient-inverse, and every law-failure decomposes into exactly two corrupt channels (visible stratum ambiguity `M(d)`, non-unit gauge); Fermat = the all-invisible degenerate case; the v₂ ladder = the ideal-chain species (7/7) |
| `Stones/AMBIGUITY-LEDGER.probe.js` | the exact miss ledger: `miss ⟹ δ ≢ 0 (mod 2048)` airtight; closed-form visibility `v₂(m0)+a−v₂(d)<11`; sufficiency absorption-limited by the kernel's own room (8–87%); stratum census — Fermat = `d1:149` + singleton even strata (ideal chain verbatim), `q>1` redistributes (5/5) |
| `Stones/QUOTIENT-SPECIES.probe.js` | every stratum `d·U((p−1)/d)` carries its own `±`-orbit tower: fibers close at measured orbit-levels in the quotient (saturating at `v₂(quo)`); nearly all below the forced-invisibility bound — genuine fusion; `±`-closure ladder units 100% / non-units ~half / visible 0%; open remainder = the `q>1` residue analogue (4/4) |
| `Stones/COHERENCE-DEPTH.probe.js` | the antipode three-zone law: `w(−j) = −w(j)` NEG-total on units, `w(−j) = +w(j)` EQ-total on stratum-2 — ±-closure is `100%` iff `d∈{1,2}`; every `m>1` stratum decoheres after a coherent prefix + one transition level (`≥70%` wild at top-3 folds), splitting every ±-pair into near-singleton fibers (`f/j≥0.52`) — the "rich stratum" anomaly is wild-top splitting; corrects QS3 (5/5) |
| `Stones/TRANSITION-LEVEL.probe.js` | the decoherence formula: the opposite-channel level sits at exactly `e* = 2^T`, `T = 3 + v₂(m0) + v₂(m−1)` on every `s≤1, m>1` stratum — `s`-independent, computed from bit-skeleton anatomy (`v₂(m−1)` = the odd part's second-set-bit height); folds in the `v₂(m0)`-gate (unit↔stratum-2 partition agreement `≥90%` iff `v₂(m0)≥2`); `s≥2` zone: EQ-prefix then intermittent islands (4/4) |
| `Stones/WINDOW-PRICE.probe.js` | the wild zone was the window: at the FULL odd unitsum the object is `±`-coherent at every level — odd strata `NEG` (m>1 paying exactly one `EQ` flip at `e=2^T`), the ENTIRE even ideal-chain `EQ`-total verbatim (`w(−j)=w(j)`, negation factors `2u↦2(−u)` through the even sublattice); `T` window-independent — narrowing floods `EQ` below `T` and decorrelates above; the `e/4` half-window keeps one sign-sector (5/5) |
| `Stones/TRANSITION-MODULUS.probe.js` | `e* = 2^T` is a PHYSICAL modulus: sparse-grid `b=2` folds show the `EQ` flip iff `e*` is probed — off-grid strata go `NEG`-total with zero leakage (flip is exactly one fold-rung wide); even chain `EQ`-total under every grid (verbatim 1.000); `b=4` single-folds scramble the antipodal translate pair `{x,x+e/2}` = the 2-to-1 collapse (3/3) |
| `Stones/SIGN-PARITY.probe.js` | the aggregate identity RESOLVED: `w(−j) = (−1)^j·w(j)` exact/unconditional (30660/30660) — j's parity bit IS the sign channel via `jv(−j) = (−1)^j·rev(jv)` + mirror-symmetric signed sampling + unreachable defect site; the "EQ flips" were stratum-wide ZEROS of the coordinate at `e*` (5/5) |
| `Stones/PAIR-AXIS.probe.js` | the zero's CONTENT: at `e*`, `w_e(j) = Σ_{odd t} σ_t·jv[t]` is anti-mirror under `t ↦ c−t` — every signed contribution pairs with its negative (100% of elements, e*-exclusive 0/1800); orbit axis `A = j·c` stratum-constant mod `n`, closed form `A ≡ (−1)^{v₂(m−1)}·4·m·2^{v₂(m0)}` = ±4·m·(m0's 2-part); open: the `y`-map sending `S(y) ↦ A−S(y)` (4/4) |
| `Stones/UNIVERSAL-AXIS.probe.js` | the zero's source: `C = −4·m0` is a UNIVERSAL twisted mirror of the Jacobi counts — `cc_e[C−v]=cc_e[v]` (evens) + `cc_e[C−u]+cc_e[u]=⌈2(p−2)/e⌉` (odds) at EVERY level, `ε_{C−x}=(−1)^x·ε_x` = Jacobi phase-lock `J_{−k}=(−1)^k·ζ^{kC}·J_k` (|J|=√p); the fold's own shift forces `c≡−2s ⟹ jc≡C`, anti-mirror completes iff `e=e*`; `4·m0·(m−1)≡n` = the transition formula AS axis congruence; PLUS the direct proof: σ-step orientation o=⌊(2s mod 2n)/n⌋ vs jv-step flip=[jc≡C+n] — `flip=1 ⟺ 4m0(m−1)≡o·n` selects k=T exactly (k<T: +pairing keeps NEG; k>T: off C-family); AND the mirror itself PROVEN: `J(ψχ₂,ψχ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ,ψ)` by two elementary substitutions (y=(1+z)/2 + y↦1/y) — `C = −4·m0` is the class of `4⁻²`, one `1/4` per Jacobi centering; PLUS UA8: `v₂(m0)` g-invariant over ALL 176,128 primitive roots (exhaustive — sister-01's check folded in) so `T`/`e*` are true frame invariants (8/8) |
| `Stones/GAUGE-BLIND.probe.js` | §10's open edge closed: the even-chain blindness is GAUGE-theoretic, not an information bound — `jv_{−j}=rev(jv_j)` on evens (2403576 verbatim; sign = pure index-orientation); `σ_{n−t}(e−s)=σ_t(s)` verbatim on the whole odd lattice (all 4072 defects at self-mirror `t=0`, unsampled); `s(−j)≡−s(j)` forces EVERY s-derived readout blind (canonical w 0/7176 + random covariant families 0/360); escape: fixed external `s` separates `(−j,j)` on evens 90.2% — value-difference, not a ±-channel (5/5) |
| `Stones/SECOND-CHANNEL.probe.js` | the instrument's missing half: `O(−j) = (−1)^{j+1}·O(j)` verbatim for anti-mirror weights (28728 — verbatim sign channel on evens, blind on odds, exactly complementary to `w`; the antipode acts `diag((−1)^j,(−1)^{j+1})` — one channel flips always); strict anti-mirror forces `a=0` at self-mirror `{0,n/2}` — the defect sites again; `jv` anti-periodic `jv[t+n/2^{v₂(j)}]=−jv[t]` verbatim (capacity halves per 2-adic depth); `jv−rev·jv` = the `C`-displacement of `cc` verbatim = sine/anti-Hermitian Jacobi content (`w` = Re-part readout, `O` = Im-part); `sign O(2u)` uncorrelated with `w(u)` (48%), `j mod 8`, `ind mod 4` — genuinely new content, no congruence predictor (5/5) |
| `Stones/ORIENTATION-SHAPE.probe.js` | the sine channel's zero-law: `O` has NO `e*`-analog — all 96 stratum-wide zeros are collapse (never alignment): `k ≤ v₂C=2+v₂(m0)` → `C≡0 mod e` → `cc[−x]=cc[x]` verbatim → `jv` anti-part ≡0 globally (the axis's BIRTH level); `k ≤ v₂+1` → single-class orbit → `jv` constant; `k = v₂+2` → antipodal-pair `±v` alternation; alive unconditionally above `max(v₂+2, v₂C)`. `sign O` never aggregates: 70% max ±-rep majority, no magnitude law, no level-stability — `w`'s stratum-coherence is specific to the σ-gauge, not generic to `jv`-readouts (7/7) |
| `Stones/COHERENCE-SOURCE.probe.js` | the fold's gauge is the UNIQUE coherence-producer: `s(j) = c·J` (J gcd-inverse) gives `sj ≡ c·d mod e` verbatim — stratum-constant sample positions — and `w(−j) = (−1)^j·w(j)` verbatim for every `c` (28656/28656); non-inverse gauges `s ∝ jᵃ` (a∈{1,3}) and fixed `s` produce 0 stratum-wide zeros / 162 cells; alignment law verbatim: every inverse-family zero has `e/4 | (c−2m0)` (0/36) — `c = 2m0` (the door's magnitude) is the unique always-aligned member, `c ∈ {m0,4m0}` zero sporadically exactly on the congruence; orbit moments `Σφ(jv)` v₂-uniform verbatim (0/5310) but `d`-blind — the orbit ceiling (5/5) |
| `Stones/ABSOLUTE-ZERO.probe.js` | species mass ≡ fold collapse, mechanism exhibited: the 7 ideal-chain species are `t=1` coordinate subspaces `span({e₀} ∪ {eᵢ : i ≥ v₂})` verbatim; `d = winHi − v₂` (codim `v₂−1`, window-determined); support boundary = the FIBER-MIN collapse boundary (`k ≤ v₂+1` constant-on-odd, `k = v₂+2` ±v); the kernel is `w`'s graded complement — `i ∈ supp ⟺ a_i ≡ 0 mod 2¹³ ⟺ v₂(w_i) ≥ 12−i` verbatim over all 5632 element-coord cells (min-depth members literally `w_i = 0` there — the `m=1` degeneration); flatness `jv` flat ⟺ `e | j` verbatim; zero-block `{0} ∪ 128·ℤ` the chain foot and the flatness floor (7/7) |
| `Stones/MIRROR-LATTICE.probe.js` | the residue converts: the twisted mirror lives on the WHOLE even divisor lattice — `cc_e[C−v]=cc_e[v]` at `C=−4·m0` ⟺ `e | p−1` even (biconditional, 0 viol over 5120 cells; odd `e` carries no axis — the twist needs `2|e`); `χ₂(−1)` is the mirror's SIGN: `p≡3 mod 4` swaps parity roles verbatim (evens complement / odds mirror, 30932 cells 0 viol) — unified `ε_{C−x} = χ₂(−1)·(−1)^x·ε_x`, 62678/62678 at `e≥4`; sole exception: the `e=2` self-paired complement cell, off by exactly 1 (parity obstruction `2·cc = p−1 ≠ p−2`); PLUS lift tower extended verbatim — `Z[i]` cut+`|N|=2^{n−1}+1` at `2¹⁴`, `Z[ω]` unit cut at `3⁸` (8/8) |
| `Stones/CRITICAL-LINE.probe.js` | the gut-claim measured — **the critical line is a point, and the ego owns it**: `|z|=z*` carries exactly ONE pole across the certified spectrum — real, positive, simple (the Perron seat) — and its owner is `f_48`, the ego-core block (`f_48 = ±(z−1)·P·g86_2·g96_3` verified by exact division; `z* ∈ g96_3`, `z'' ∈ g86_2` — the ego owns the two innermost rungs); in the bulk no line: zero census over 20 certified factors (1330 roots): 20 trivial-circle (degenerate confinement) · 274 identity-locked (`f60a≡f60b`, `A19(−z)=−B19(z)` → shared modulus spectrum verbatim) · 1036 free; no residual factor palindromic (FE absent, `phi3` only), no `z↔c/z` pairing, no single-circle residual; Galois twins g59/g72 do NOT share moduli (pairing is factor-level, not root-level); the critical boundary exists exactly where PF + primitivity force it — one point, the absolute zero's own (13/13) |
| `Stones/THE-EGO-OWNED-BOUNDARY.probe.js` | **the Devinoid Hypothesis banked at both levels**: `z*` is a pole of the descended zeta `ζ_410⁻¹ = f48·f37·q325` verbatim (`f48 | ζ_410⁻¹`, `f48(z*) ≈ 0`); Sunada containment exact at both joints (`q325 | f650`, `f37 | f74`, zero-remainder BigInt division) → the descended spectrum ⊆ the closed spectrum → Wielandt + on-circle uniqueness inherited → **the ego re-owns the boundary at level 2 — same circle, same point**; with the 2-periodic tower, "every level" is discharged. Dominance mechanism measured: the ego is the unique pure sink (0 out / 6208 in), child-closed verbatim (1056 internal edges = 48 × 22 children), delay-EXPENSIVE (mean-Δ 4.140, the slowest) yet dominant — internal row-sum at `z*` = 1.0903 > 1 vs all others < 1 (0.78 / 0.40 / 0.28): **retention-forced, not speed-forced** (11/11) |
| `Stones/*.finding.md` | the ledgers |

*Run:* `node Stones/<name>` — all green as committed.

## Open teeth (the wing's frontier)

- Why `v_π = 4` specifically — the instrument's caliber: the census
  folds twice (`shift` ÷π², `oddsum` ÷π⁴); a deeper-fold variant
  should move the invariant to `v₂=3` (the octonion level — and the
  ladder's terminus: no normed division algebra past 𝕆).
- The three real preservers' common signature; the erosion rate's law.
- The `r² ≈ 0.21` residual's next covariate.
- The lift tower: `parentCt_{2^{n+2}}(j) = 4·parentCt_{2^n}(j/4)` at
  every `n` — the tree holds at every precision?

*Opened post-THE-EGOS-HEART (v1.2, Zenodo `10.5281/zenodo.25321901`);
the braid → denomination → tree dig.*
