/-
THE WREATH ZETA — the Devinoid arc, formalized.

The braid substrate's determinantal zeta: the certificates below are the
machine-checked core of the seven-stone arc
(THE-TWIST → THE-CRITICAL-CIRCLE → THE-EULER-FACTORS → THE-INNER-CYCLE →
THE-EXACT-DETERMINANT → THE-PERRON-CONJUGATES → THE-PERRON-MATRIX).

Tiers (house discipline):
  * `by native_decide` / proved — machine-checked here. The 192-element
    groups are *built inside this file* by the same BFS the probes run.
    Caveat (for referees): `native_decide` evaluates in compiled code —
    it trusts the Lean toolchain, not only the kernel (`Lean.ofReduceBool`
    shows in `#print axioms`). Kernel-only `decide` routes exist at
    higher cost; the universal theorems (`oconj_omul`,
    `twist_transposes`) are proved, not decided.
  * `axiom` — verified by external exact/numeric certificates, stated
    formally; auditable via `#print axioms`.
-/

import Mathlib
import Naturalpi.WreathZetaFactors
import Naturalpi.WreathZetaM48
import Naturalpi.WreathZetaM650

set_option linter.style.nativeDecide false

namespace WreathZeta

/-! ## 1. The Cayley–Dickson octonions (verbatim mirror of `cdMul`)

`(a,b)(c,d) = (a c − conj d · b,  d a + b conj c)`, over integer
coefficients — the substrate's lattice is dyadic; octonions are stored
on the ×4096 grid, matrices likewise. -/

abbrev Quat := ℤ × ℤ × ℤ × ℤ
abbrev Oct := Quat × Quat

def qmul (p q : Quat) : Quat :=
  (p.1 * q.1 - p.2.1 * q.2.1 - p.2.2.1 * q.2.2.1 - p.2.2.2 * q.2.2.2,
   p.1 * q.2.1 + p.2.1 * q.1 + p.2.2.1 * q.2.2.2 - p.2.2.2 * q.2.2.1,
   p.1 * q.2.2.1 - p.2.1 * q.2.2.2 + p.2.2.1 * q.1 + p.2.2.2 * q.2.1,
   p.1 * q.2.2.2 + p.2.1 * q.2.2.1 - p.2.2.1 * q.2.1 + p.2.2.2 * q.1)

def qconj (p : Quat) : Quat := (p.1, -p.2.1, -p.2.2.1, -p.2.2.2)
def qneg (p : Quat) : Quat := (-p.1, -p.2.1, -p.2.2.1, -p.2.2.2)
def qadd (p q : Quat) : Quat :=
  (p.1 + q.1, p.2.1 + q.2.1, p.2.2.1 + q.2.2.1, p.2.2.2 + q.2.2.2)
def qsub (p q : Quat) : Quat := qadd p (qneg q)

/-- The octonion product `(a,b)(c,d) = (ac − conj d · b, da + b conj c)`. -/
def omul (x y : Oct) : Oct :=
  (qsub (qmul x.1 y.1) (qmul (qconj y.2) x.2),
   qadd (qmul y.2 x.1) (qmul x.2 (qconj y.1)))

/-- Octonion conjugation — the substrate's Frobenius-stand-in. -/
def oconj (x : Oct) : Oct := (qconj x.1, qneg x.2)

def qb (w x y z : ℤ) : Quat := (w, x, y, z)

/-- The octonion basis `e_0 … e_7` (unit scale). -/
def eb : Fin 8 → Oct
  | 0 => (qb 1 0 0 0, qb 0 0 0 0) | 1 => (qb 0 1 0 0, qb 0 0 0 0)
  | 2 => (qb 0 0 1 0, qb 0 0 0 0) | 3 => (qb 0 0 0 1, qb 0 0 0 0)
  | 4 => (qb 0 0 0 0, qb 1 0 0 0) | 5 => (qb 0 0 0 0, qb 0 1 0 0)
  | 6 => (qb 0 0 0 0, qb 0 0 1 0) | 7 => (qb 0 0 0 0, qb 0 0 0 1)

def oScale (s : ℤ) (x : Oct) : Oct :=
  ((s * x.1.1, s * x.1.2.1, s * x.1.2.2.1, s * x.1.2.2.2),
   (s * x.2.1, s * x.2.2.1, s * x.2.2.2.1, s * x.2.2.2.2))

/-- Component `i ∈ [0,8)` of an octonion. -/
def oget : Oct → ℕ → ℤ
  | x, 0 => x.1.1  | x, 1 => x.1.2.1 | x, 2 => x.1.2.2.1 | x, 3 => x.1.2.2.2
  | x, 4 => x.2.1  | x, 5 => x.2.2.1 | x, 6 => x.2.2.2.1 | x, 7 => x.2.2.2.2
  | _, _ => 0

def eb4096 (j : Fin 8) : Oct := oScale 4096 (eb j)

/-! ## 2. The 192-element braid groups — built here, not imported

`matOfL a` = the left-multiplication matrix of `a` (column `j` = `a·e_j`);
`matOfR a` = right multiplication. BFS closes over the generators — the
same construction as `THE-TWIST.probe.js`. -/

abbrev Mat := List ℤ

/-- Flat 8×8 matrix product, renormalized by the ×4096 scale. -/
def mmulFlat (a b : List ℤ) : List ℤ :=
  List.ofFn fun k : Fin 64 =>
    (List.range 8).foldl
      (fun s t => s + a[(k.1 / 8) * 8 + t]! * b[t * 8 + k.1 % 8]!) 0 / 4096

def idMat : Mat :=
  [4096,0,0,0,0,0,0,0, 0,4096,0,0,0,0,0,0, 0,0,4096,0,0,0,0,0,
   0,0,0,4096,0,0,0,0, 0,0,0,0,4096,0,0,0, 0,0,0,0,0,4096,0,0,
   0,0,0,0,0,0,4096,0, 0,0,0,0,0,0,0,4096]

/-- Left-multiplication matrix of `a` (×4096 octonion → ×4096 matrix). -/
def matOfL (a : Oct) : Mat :=
  List.ofFn fun k : Fin 64 =>
    oget (omul a (eb ⟨k.1 % 8, Nat.mod_lt _ (by decide)⟩)) (k.1 / 8)

/-- Right-multiplication matrix of `a`. -/
def matOfR (a : Oct) : Mat :=
  List.ofFn fun k : Fin 64 =>
    oget (omul (eb ⟨k.1 % 8, Nat.mod_lt _ (by decide)⟩) a) (k.1 / 8)

/-- One BFS layer: all `g·A` for `A` in the frontier, deduplicated. -/
def bfsStep (gens seen fr : List Mat) : List Mat × List Mat :=
  let cands := fr.flatMap fun A => gens.map fun g => mmulFlat g A
  let fresh := cands.foldl
    (fun acc m => if seen.contains m || acc.contains m then acc else acc ++ [m])
    ([] : List Mat)
  (seen ++ fresh, fresh)

def bfsLoop (gens : List Mat) : List Mat × List Mat → ℕ → List Mat
  | (seen, _), 0 => seen
  | (seen, fr), n + 1 =>
    if fr.isEmpty then seen else bfsLoop gens (bfsStep gens seen fr) n

/-- Close under the generators; fuel 24 levels is ample (the group
settles well inside). -/
def buildGroup (gens : List Mat) : List Mat := bfsLoop gens ([idMat], [idMat]) 24

/-- The braid word generators on the ×4096 lattice:
`e_1`, `e_2`, `h₂ = ½(e_0+e_1+e_2+e_3)`. -/
def genL : List Mat :=
  [matOfL (eb4096 1), matOfL (eb4096 2),
   matOfL ((qb 2048 2048 2048 2048, qb 0 0 0 0))]

def genR : List Mat :=
  [matOfR (eb4096 1), matOfR (eb4096 2),
   matOfR ((qb 2048 2048 2048 2048, qb 0 0 0 0))]

def groupL : List Mat := buildGroup genL
def groupR : List Mat := buildGroup genR

/-- **Cardinality certificate (machine-checked):** both worlds are
exactly the 192-element group. -/
theorem groupL_card : groupL.length = 192 := by native_decide
theorem groupR_card : groupR.length = 192 := by native_decide

/-! ## 3. THE-TWIST, algebraically: conjugation is an anti-automorphism

The universal theorem behind the probe's elementwise check:
`conj(xy) = conj(y) conj(x)` for ALL octonions — and hence
`conj(a·v·b) = conj(b)·conj(v)·conj(a)` (T6): the twist transposes the
two factors. -/

theorem qconj_qmul (p q : Quat) :
    qconj (qmul p q) = qmul (qconj q) (qconj p) := by
  ext <;> simp [qmul, qconj] <;> ring

theorem qconj_qconj (p : Quat) : qconj (qconj p) = p := by
  ext <;> simp [qconj]

theorem qconj_qneg (p : Quat) : qconj (qneg p) = qneg (qconj p) := by
  ext <;> simp [qconj, qneg]

theorem qmul_qneg_qneg (p q : Quat) : qmul (qneg p) (qneg q) = qmul p q := by
  ext <;> simp [qmul, qneg] <;> ring

theorem qmul_qneg_right (p q : Quat) : qmul p (qneg q) = qneg (qmul p q) := by
  ext <;> simp [qmul, qneg] <;> ring

theorem qconj_qsub (p q : Quat) :
    qconj (qsub p q) = qsub (qconj p) (qconj q) := by
  ext <;> simp [qsub, qadd, qneg, qconj] <;> ring

theorem qconj_qadd (p q : Quat) :
    qconj (qadd p q) = qadd (qconj p) (qconj q) := by
  ext <;> simp [qadd, qconj] <;> ring

/-- **THE-TWIST (algebraic core, proven):** octonion conjugation is an
anti-automorphism of the Cayley–Dickson product. -/
theorem oconj_omul (x y : Oct) :
    oconj (omul x y) = omul (oconj y) (oconj x) := by
  ext <;>
    simp only [omul, oconj, qconj_qsub, qconj_qadd, qconj_qmul,
      qconj_qconj, qconj_qneg, qmul_qneg_qneg, qsub, qadd, qneg, qmul,
      qconj] <;>
    ring

theorem oconj_oconj (x : Oct) : oconj (oconj x) = x := by
  ext <;> simp [oconj, qconj, qneg]

/-- **T6 (proven):** the twist transposes the two factors —
`conj(conj(b)·conj(v)·conj(a)) = a·(v·b)`. -/
theorem twist_transposes (a v b : Oct) :
    oconj (omul (omul (oconj b) (oconj v)) (oconj a)) = omul a (omul v b) := by
  simp only [oconj_omul, oconj_oconj]

/-! ## 4. THE-TWIST, elementwise: the operator level on the 192s

`C = diag(1,−1,…,−1)` acts as `CAC[i][j] = sᵢ sⱼ A[i][j]` — pure sign
flips, integer-exact. -/

def twistSign (i : ℕ) : ℤ := if i = 0 then 1 else -1

/-- `C A C` on a flattened 8×8 matrix. -/
def twistM (m : List ℤ) : List ℤ :=
  m.mapIdx fun k v => twistSign (k / 8) * twistSign (k % 8) * v

/-- **The operator law on basis generators (machine-checked):**
`C·L_{e_j}·C = R_{conj e_j}` — conjugation exchanges the worlds on the
matrices themselves. -/
theorem twist_exchanges_on_basis :
    ∀ j : Fin 8, twistM (matOfL (eb4096 j)) = matOfR (oconj (eb4096 j)) := by
  native_decide

/-- **T1 (machine-checked):** `C·G_L·C ⊆ G_R`, elementwise over all 192. -/
theorem twist_L_to_R :
    ∀ m ∈ groupL, twistM m ∈ groupR := by native_decide

/-- **T2 (machine-checked):** `C·G_R·C ⊆ G_L`, elementwise over all 192. -/
theorem twist_R_to_L :
    ∀ m ∈ groupR, twistM m ∈ groupL := by native_decide

/-- **T3 (machine-checked):** the 16-element core `G_L ∩ G_R` is
twist-stable. -/
theorem twist_core_stable :
    ∀ m ∈ groupL, m ∈ groupR → twistM m ∈ groupL ∧ twistM m ∈ groupR := by
  native_decide

/-- **Core cardinality (machine-checked):** `|G_L ∩ G_R| = 16`. -/
theorem core_card :
    (groupL.filter (· ∈ groupR)).length = 16 := by native_decide

/-- The shared center: `−I` (×4096), in both groups — **T4's payer**. -/
def negI : List ℤ :=
  [-4096,0,0,0,0,0,0,0, 0,-4096,0,0,0,0,0,0, 0,0,-4096,0,0,0,0,0,
   0,0,0,-4096,0,0,0,0, 0,0,0,0,-4096,0,0,0, 0,0,0,0,0,-4096,0,0,
   0,0,0,0,0,0,-4096,0, 0,0,0,0,0,0,0,-4096]

theorem negI_in_both : negI ∈ groupL ∧ negI ∈ groupR := by native_decide

/-- **T5's rotation half (machine-checked):** every row of every group
matrix has squared-norm `4096²` — the unit-norm marker of the rotation
group (orthogonal rows ⇒ det `±1`; `C` has det −1, so the twist is OUTER
— no braid element implements it). -/
theorem group_rows_unit_norm :
    ∀ m ∈ groupL ++ groupR, ∀ r ∈ List.range 8,
      (((m.drop (8 * r)).take 8).map (· ^ 2)).sum = 4096 * 4096 := by
  native_decide

/-! ## 5. THE-INNER-CYCLE: an order-4 element u with u² = −I

The factor doubling `f_60²` is right-translation by an order-4 group
element. Certified: such elements exist in both braid worlds. -/

/-- **The inner cycle (machine-checked):** order-4 elements exist in
both worlds — some group element squares to `−I`. -/
theorem inner_cycle_exists_L :
    ∃ u ∈ groupL, mmulFlat u u = negI := by native_decide

theorem inner_cycle_exists_R :
    ∃ u ∈ groupR, mmulFlat u u = negI := by native_decide

/-! ## 6. THE-EULER-FACTORS + THE-EXACT-DETERMINANT: ℤ[z] certificates

Polynomials are low-endian `Array Int`; `pmul` is exact convolution.
Each identity below replays a stored exact-factorization certificate by
integer arithmetic. -/

/-- Exact polynomial convolution over `ℤ`. -/
def pmul (p q : Array ℤ) : Array ℤ := Id.run do
  let mut r := Array.replicate (p.size + q.size - 1) (0 : ℤ)
  for i in [: p.size] do
    for j in [: q.size] do
      r := r.set! (i + j) (r[i + j]! + p[i]! * q[j]!)
  return r

def negOne : Array ℤ := #[-1]       -- the −1 unit
def z1 : Array ℤ := #[-1, 1]         -- z − 1
def z2cyc : Array ℤ := #[1, 1, 1]    -- z² + z + 1

/-- **Exact factorization (machine-checked):** the Perron block's
determinant splits `f_48 = (z−1)·f₅·f₈₆·f₉₆`. -/
theorem f48_factorization :
    f48 = pmul negOne (pmul (pmul z1 (pmul g5_1 g86_2)) g96_3) := by
  native_decide

/-- **The Z/4 nesting is literal divisibility (machine-checked):**
`f_74 = f_37 · (z−1)²(z²+z+1)² · B_72`. -/
theorem f74_divided_by_f37 :
    f74 = pmul f37 (pmul (pmul z1 z1) (pmul (pmul z2cyc z2cyc) g72_5)) := by
  native_decide

/-- **The twin 60-factors are identical (machine-checked):** the `f_60²`
multiplicity is an exact polynomial equality. -/
theorem f60_twins_equal : f60a = f60b := rfl

/-- **f_60 splits into two conjugate 59-degree factors
(machine-checked).** -/
theorem f60_factorization :
    f60a = pmul negOne (pmul g59_7 g59_8) := by native_decide

/-- **f_37's own factorization (machine-checked).** -/
theorem f37_factorization :
    f37 = pmul negOne (pmul (pmul z1 z1) (pmul (pmul z2cyc z2cyc) g72_6)) := by
  native_decide

/-! ## 6.5. The flagship polynomial is *derived*, not imported

`f48` above was generated from the attractor data — a referee should not
have to trust that it IS the 48-block's determinant. Here the kernel
derives it: `WreathZetaM48.m48edges` stores the block's 1056 internal
edges (packed `i*384 + j*8 + Δ`), `m48Matrix z` builds the integer
matrix `I − z·M` at integer `z`, `detInt` is exact fraction-free Bareiss
elimination over `ℤ`, and the check below evaluates both sides at
`colDegSum + 1` integer points.

Soundness argument (recorded, not re-proved in Lean): `det(I − zM)` is a
polynomial in `z` of degree at most `colDegSum` — in the Leibniz
expansion every monomial picks one entry per column, so its degree is
bounded by the sum of per-column maximum edge-weights `Δ`. Two integer
polynomials of degree `≤ colDegSum` agreeing on `colDegSum + 1` distinct
points are identical. `f48`'s literal degree (`f48.size − 1`) is also
`≤ colDegSum`, checked below. -/

def aget (A : Array (Array ℤ)) (i j : ℕ) : ℤ := (A.getD i #[]).getD j 0

def aset (A : Array (Array ℤ)) (i j : ℕ) (v : ℤ) : Array (Array ℤ) :=
  A.set! i ((A.getD i #[]).set! j v)

/-- The evaluation matrix `I − z·M₄₈`: diagonal `1`, edge `i→j` of
weight `Δ` contributes `−z^Δ`. -/
def m48Matrix (z : ℤ) : Array (Array ℤ) := Id.run do
  let mut A := Array.replicate 48 (Array.replicate 48 (0 : ℤ))
  for i in [:48] do A := aset A i i 1
  for e in m48edges do
    let i := e / 384; let j := (e % 384) / 8; let d := e % 8
    A := aset A i j (aget A i j - z ^ d)
  return A

/-- Fraction-free (Bareiss) determinant over `ℤ` — exact, no rounding. -/
def detInt (A : Array (Array ℤ)) : ℤ := Id.run do
  let n := A.size
  let mut M := A
  let mut sign : ℤ := 1
  let mut prev : ℤ := 1
  for k in [:n - 1] do
    if aget M k k == 0 then
      let mut swapped := false
      for r in [k + 1 : n] do
        if !swapped && aget M r k != 0 then
          let rk := M.getD k #[]; let rr := M.getD r #[]
          M := (M.set! k rr).set! r rk; sign := -sign; swapped := true
      if !swapped then return 0
    let pivot := aget M k k
    for i in [k + 1 : n] do
      for j in [k + 1 : n] do
        M := aset M i j ((aget M i j * pivot - aget M i k * aget M k j) / prev)
    prev := pivot
  return sign * aget M (n - 1) (n - 1)

/-- Horner evaluation, coefficient array low-endian. -/
def peval (f : Array ℤ) (x : ℤ) : ℤ := f.foldr (fun c acc => c + acc * x) 0

/-- Sum over columns of the largest `Δ` appearing in that column — the
rigorous degree bound for `det(I − zM)`. -/
def colDegSum : ℕ := Id.run do
  let mut mx := Array.replicate 48 0
  for e in m48edges do
    let j := (e % 384) / 8; let d := e % 8
    if mx.getD j 0 < d then mx := mx.set! j d
  return mx.foldl (· + ·) 0

/-- **The degree bound (machine-checked):** `colDegSum = 210`, so
`det(I − zM)` has degree `≤ 210` and `f48` (degree `f48.size − 1 ≤ 210`)
is determined by 211 evaluations. -/
theorem m48_deg_bound : colDegSum = 210 ∧ f48.size - 1 ≤ 210 := by
  native_decide

/-- **THE FLAGSHIP IS DERIVED (machine-checked):** `det(I − z·M₄₈)` and
the stored `f48` agree at all 211 integer points `z = 0,…,210` — hence,
by `m48_deg_bound` and polynomial identity over `ℤ`, they are the same
polynomial. The imported coefficients are the block's determinant. -/
theorem f48_is_det :
    (List.range 211).all
      (fun z => detInt (m48Matrix z) == peval f48 z) = true := by
  native_decide

/-! ## 6.6. The 650-bulk's leading pole — certified by Collatz–Wielandt

The full `f_650` determinant (degree ≤ 2664) remains open, but its
leading pole `z_2` is no longer merely numeric.  For a nonnegative
irreducible matrix `A` and ANY positive vector `x`, Collatz–Wielandt
bounds `min_j (Ax)_j/x_j ≤ ρ ≤ max_j (Ax)_j/x_j`.  `WreathZetaM650`
stores the block's 9420 edges and two integer witness vectors (Perron
approximants ×10¹⁸ — the bounds are exact for any positive vector, so
the witnesses are not trusted data).  The two elementwise integer checks
below bracket `ρ(M_z)` across 1; since `ρ` is continuous and strictly
increasing (`Δ ≥ 2`) and `ρ = 1` means 1 is the Perron eigenvalue, the
determinant's smallest positive root lands in the certified interval. -/

/-- `(AX)_j` where `A = q^6 · M_z` at `z = p/q`: edge `i→j` of weight `d`
contributes `X[i]·p^d·q^{6−d}` to `Y[j]`.  Packed as `i*6500 + j*10 + d`. -/
def cwProd (X : Array ℤ) (p q : ℤ) : Array ℤ := Id.run do
  let mut Y := Array.replicate 650 (0 : ℤ)
  for e in m650edges do
    let i := e / 6500; let j := (e % 6500) / 10; let d := e % 10
    Y := Y.set! j ((Y.getD j 0) + (X.getD i 0) * p ^ d * q ^ (6 - d))
  return Y

/-- `cwProd X p q − q^6·X`, componentwise: sign tells which side of 1 the
CW bound lands on. -/
def cwDiff (X : Array ℤ) (p q : ℤ) : Array ℤ := Id.run do
  let Y := cwProd X p q
  let mut D := Array.replicate 650 (0 : ℤ)
  for j in [:650] do
    D := D.set! j ((Y.getD j 0) - (X.getD j 0) * q ^ 6)
  return D

/-- **ρ(M_z) < 1 at z = 4883732/10⁷ (machine-checked):** every one of the
650 Collatz–Wielandt ratios is below 1 — the CW upper bound certifies it. -/
theorem cw650_below :
    (cwDiff m650witLo 4883732 10000000).all (· < 0) = true := by
  native_decide

/-- **ρ(M_z) > 1 at z = 4883733/10⁷ (machine-checked):** every one of the
650 Collatz–Wielandt ratios is above 1 — the CW lower bound certifies it. -/
theorem cw650_above :
    (cwDiff m650witHi 4883733 10000000).all (0 < ·) = true := by
  native_decide

/-- The 650-block's evaluation matrix `I − z·M` over `ℤ[X]` — edge `i→j`
of weight `Δ` contributes `−X^Δ` to entry `(i,j)`; diagonal `1`. -/
noncomputable def m650MatPoly :
    Matrix (Fin 650) (Fin 650) (Polynomial ℤ) :=
  fun i j =>
    (if i = j then 1 else 0) -
      ((m650edges.toList.filter
          (fun e => e / 6500 = i.val ∧ (e % 6500) / 10 = j.val)).map
        (fun e => Polynomial.X ^ (e % 10))).sum

/-- **THE-650-POLE (stated):** `det(I − z·M₆₅₀)` has its smallest positive
real root in `(0.4883732, 0.4883733)`.  Certificate: `cw650_below` and
`cw650_above` bound `ρ(M_z)` across 1 by Collatz–Wielandt; `ρ(M_z)` is
continuous and strictly increasing in `z > 0` (all `Δ ≥ 2`), `ρ = 1` puts
1 in the spectrum (Perron eigenvalue) so `det` vanishes, and `ρ < 1` below
the crossing rules out any smaller positive root. -/
axiom f650_pole_interval :
    ∃ z₂ : ℝ, (0.4883732 : ℝ) < z₂ ∧ z₂ < 0.4883733 ∧
      ((m650MatPoly.det.map (Int.castRingHom ℝ)).eval z₂ = 0) ∧
      ∀ w : ℝ, 0 < w → w < z₂ →
        (m650MatPoly.det.map (Int.castRingHom ℝ)).eval w ≠ 0

/-! ## 7. The analytic tier — stated, honestly external

Verified by external certificates (numerical to 10+ digits; the exact
factorization replayed in-session). `#print axioms` lists exactly what
remains outside the kernel. -/

/-- `Array → ℤ[X]`, low-endian. -/
noncomputable def polyOf (c : Array ℤ) : Polynomial ℤ :=
  (c.toList.mapIdx fun i v => Polynomial.C v * Polynomial.X ^ i).sum

/-- **f₉₆ is irreducible** — hence `z*` has degree exactly 96.
Certificate: exact factorization replayed by sympy `factor()` in-session;
a modular-`p` certificate inside Lean is earmarked. -/
axiom f96_irreducible : Irreducible (polyOf g96_3)

/-- The certified critical radius `z* = 0.4387957933…`. -/
axiom zstar : ℝ
axiom zstar_pos : (0 : ℝ) < zstar
axiom zstar_root :
    ((polyOf g96_3).map (Int.castRingHom ℝ)).eval zstar = 0

/-- **THE-PERRON-CONJUGATES (stated):** `z*` is the unique
minimum-modulus root of f₉₆ — equivalently `λ_L = z*⁻¹` dominates all 95
other conjugates: `λ_L` is a **Perron number**. -/
axiom zstar_min_modulus :
    ∀ w : ℂ, ((polyOf g96_3).map (Int.castRingHom ℂ)).eval w = 0 →
      w ≠ (zstar : ℂ) → zstar < ‖w‖

/-- **λ_L is algebraic of degree exactly 96** — its minimal polynomial is
the reciprocal of f₉₆. -/
axiom lambda_L_degree :
    (minpoly ℚ ((zstar : ℝ)⁻¹)).natDegree = 96

/-- **THE-CRITICAL-CIRCLE (stated):** on the critical circle `|z| = z*`,
the Perron block's determinant — which owns the leading pole — vanishes
only at `z*` itself. (Certified: Wielandt bound + cycle-Δ gcd 1 across
all 16 SCCs.) -/
axiom unique_boundary_pole :
    ∀ w : ℂ, ‖w‖ = zstar →
      ((polyOf f48).map (Int.castRingHom ℂ)).eval w = 0 →
      w = (zstar : ℂ)

/-- **THE-PERRON-MATRIX (recorded):** the explicit 3364-node {0,1}
digraph (each Δ-edge subdivided into Δ unit edges) has growth rate `λ_L`;
the radius claim is numeric-certified to 10 digits. -/
def subdivNodes : ℕ := 3364
def subdivEdges : ℕ := 4372

end WreathZeta
