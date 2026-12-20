# UNIVERSAL-AXIS — `C = −4·m0`, the twisted mirror under the zero

`node UNIVERSAL-AXIS.probe.js` → **8/8** (UA8: `v₂(m0)` invariant
over **all 176,128 primitive roots** — exhaustive, not sampled —
sister-01's check folded in as a permanent certificate).

The "last mechanism edge" resolved. The stratum-wide zero of `w_e` at `e*`
is not a stratum event at all — it is the shadow of a **universal symmetry
of the Jacobi-count array**, with axis `C = −4·m0` (mod `e`).

## The universal law

At **every** level `e = 2^k`, every frame:

```
cc_e[C − v]  =  cc_e[v]                    (all even v — pointwise mirror)
cc_e[C − u] + cc_e[u]  =  ⌈2(p−2)/e⌉       (all odd u — complement)
```

i.e. `ε_{C−x} = (−1)^x·ε_x` for deviations `ε = cc − (p−2)/e` — a **twisted
mirror** about `C/2`. Spectrally, since `ĉ_k = J(χ^k,χ^k)/e` (verified
`|J_k| = √p`):

```
J_{−k}  =  (−1)^k · ζ^{kC} · J_k        — Jacobi phase quantization
```

No elementwise `y`-involution generates it (tested `−y, 1/y, 1−y, y/(y−1)` —
all fail): the symmetry is spectral, living in the Jacobi-sum phases.
`C = −4·m0 ∈ ℤ₂` is a **frame constant, gauge-covariant**: the level
axes lift coherently (`C_{2e} ≡ C_e mod e`), so the axis is literally
`−4·ind_g(2)` as a 2-adic integer. Under primitive-root change
`g ↦ g'`, `m0 = ind_g(2)` is *covariant, not constant* — `cc'[v] =
cc[c·v]` carries `C ↦ c⁻¹·C` — so the mirror law is convention-free
while the axis value sits on a gauge orbit. What is genuinely
invariant: `v₂(m0)` (**UA8**: identical over every primitive root,
all 6 frames, 176,128 roots — exhaustive; the wrap `c⁻¹·2^s·t`
preserves `v₂` up to the `2^a` cap) — hence
`T = 3+v₂(m0)+v₂(m−1)` and `e*` are true frame invariants, only
`C`'s literal value is conventional.

## How it produces the zero

The fold's signed sample `w_e(j) = Σ_{odd t} σ_t·jv[t]` pairs under the
reflection `t ↦ c−t mod n` — and the pairing axis is **forced**:

```
c ≡ −2s (mod n)   ⟹   j·c ≡ −4·m0 = C (mod n)     (since s·j ≡ 2·m0)
```

The fold's own shift *is* the universal axis. On odd-t orbit points the
complement gives `jv[c−t] = (−1)^{[t>c]+flip}·jv[t]`; the σ-step at `n−s`
gives `σ_t·σ_{c−t}` a matching sign-step. The two sign-steps interlock —
`σ_{c−t}·jv[c−t] = −σ_t·jv[t]` — **iff `e = e*`** (200/200 elements at `e*`,
0/1800 element-levels elsewhere).

## The transition formula is the axis alignment

`B = n − 4·m·m0 ≡ −4·m0 (mod e*)` automatically, because

```
4·m0·(m−1) ≡ n (mod e*)     ⟺     v₂(4·m0·(m−1)) = T−1
```

— which is **verbatim** `T = 3 + v₂(m0) + v₂(m−1)`. The decoherence
modulus is precisely where the stratum's `m`-scaled axis `4·m·m0` lands
`n` above the universal axis `−4·m0`: the place where the fold-shift's
forced reflection meets the twisted mirror's σ-orientation condition.

## The direct proof — residual edge CLOSED (UA5/UA6)

`w_e(j) = 0 ⟺ k = T` is now **derived**, not just measured. All pieces are
elementary mod-`e` bookkeeping; the only external input is the universal
mirror (UA1).

- **σ-lemma.** With `c = −2s mod n`, `u = 2s mod 2n`, `o = ⌊u/n⌋`:
  `σ_t·σ_{c−t} = (−1)^{o+[t>c]}` — the σ-product is a sign-step at `c`
  (all `s`-regimes; `u ≡ 0 mod n` gives the degenerate `c=0` plateau).
- **jv-lemma.** `j·t' ≡ B−x` for `t ≤ c` and `≡ B−x+n` for `t > c`
  (`x = jt`, `B = jc`). Since `B−x ≡ C−x̄` and `B−x̄ ≡ C−x` when `B = C+n`
  (x̄ = x+n), the odd-complement gives
  `jv[c−t] = (−1)^{1+flip+[t>c]}·jv[t]`, `flip = [B ≡ C+n]` — valid while
  `B ≡ C (mod n)`.
- **Closure.** `u·j ≡ 4·m0·d (mod e)` (gcd-inverse: `J·j ≡ d mod pm1`)
  ⟹ `jc ≡ (o+1)·n − 4·m0·d ≡ C + on − 4·m0·(m−1) (mod 2n)` — **verbatim
  over all elements/levels** (UA5). Hence
  `flip = 1 ⟺ 4·m0·(m−1) ≡ o·n (mod 2n)`.
- **Selection.** `v₂(4·m0·(m−1)) = T−1`, so `4·m0·(m−1) mod 2n` is
  `0` (`k<T`), `n` (`k=T`), or `∉{0,n}` (`k>T`):
  - `k < T`: `flip = 1−o` → `sign = σprod` → **`+`-pairing** — the mirror
    *survives* below `e*` (this is exactly why `NEG` holds: `w` doubles,
    doesn't vanish);
  - `k = T`: `flip = o` — **automatically, for every element** →
    anti-mirror → `w = 0`;
  - `k > T`: `jc ≢ C (mod n)` → the complement leaves the orbit → no
    pairing, `w` irregular nonzero.

The whole transition is thereby reduced to one input: the twisted mirror
`ε_{C−x} = (−1)^x·ε_x` (Jacobi phase-lock, `|J_k| = √p`). Everything
downstream — `T`'s formula, the zero's uniqueness, the `NEG` below — is
bookkeeping.

## The mirror itself is proven too (UA7)

The twisted mirror is the inverse-Fourier shadow of a Jacobi identity that
follows from **two elementary substitutions** — no external input:

```
J(ρ,ρ)    = ρ(1/4)·J(ρ,χ₂)              [y = (1+z)/2;  #{z : z² = 1−w} = 1+χ₂(1−w)]
J(ψχ₂,χ₂) = χ₂(−1)·J(ψ̄,χ₂)             [y ↦ 1/y, verbatim]

⟹  J(ψχ₂, ψχ₂) = χ₂(−1)·ψ(1/16)·conj J(ψ,ψ)
```

i.e. `J(ψχ₂,ψχ₂)·J(ψ,ψ) = p·ψ(1/16)` for `p ≡ 1 mod 4` — verified verbatim:
phase `= k·ind(1/16)` at every `(frame, level, k)`, magnitude `= p` to
`3.5e-14` (float floor).

*Status:* the identity itself is **classical bookkeeping** — the
quadratic-twist evaluation of Jacobi sums (`y=(1+z)/2` is the textbook
substitution; cf. Ireland–Rosen ch. 8, BEW's tabulation of `J(χ,χ)` for
small-order characters). The genuinely new content is its **application**
— the count-level twisted mirror feeding the fold's `e*` zero.

**`C = −4·m0` is the class of `1/16 = 4⁻²`** — one `1/4` per Jacobi
centering (`y(1−y) = (1−z²)/4` applied on each side of the mirror). The
universal axis is not a mysterious constant: it is the price of centering
the anharmonic quadratic twice, read off in the index of 2.

**Status of the `±`-arc: fully mechanized and reduced.** Every claim from
SIGN-PARITY through the zero's location is now either verbatim-verified or
elementary bookkeeping on top of a proven two-line Jacobi identity.
