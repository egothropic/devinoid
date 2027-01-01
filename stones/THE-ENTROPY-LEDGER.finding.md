# THE-ENTROPY-LEDGER — the synthesis: what is determined, what is forced, what is measured

**Status: verified (6/6).** `node THE-ENTROPY-LEDGER.probe.js`

The consolidation stone for the entropy arc. The claim being pinned:
**in this substrate, entropy is not an empirical statistic — it is a
structural invariant read off the geometry.** Here is the ledger with
its honest tiers.

## DETERMINED — exact, verified

| entry | value | source |
|---|---|---|
| shell entropies | `ln(240·σ₃(m))`, m=1..5: ln 240, ln 2160, ln 6720, ln 17520, ln 30240 | Θ_E8 = E₄²; the lattice *is* E8 (TWO-LATTICES, 2160-CODE); shell-5 orbit measured 30240 transitive |
| group entropy | `ln 348364800 = 19.6688` nats, telescoping `2160·14·12·10·8·6·2` | ROOT-ACTION's stabilizer chain |
| image entropy | `ln 174182400 = 18.9756` nats, telescoping `135·70·36·8·8·4·2` | 2160-CODE's mod-2 chain |
| fiber bits | 4 bits/point (`ln 2160 = ln 135 + ln 16`) | 16-fold cover; 1 bit S-vs-Sᶜ + 3 bits sign-pattern (CLASS-16) |
| sign kernel | 1 bit (`ln|G| = ln|Ω⁺| + ln 2`) | {±I} = what char-2 drops |
| ovoid bookkeeping | `ln|Ω⁺| = ln 960 + ln(9!/2)` | OVOID-ORBIT; stab = A9 |
| incidence | `ln(960·9) = ln 135 + ln 64` | 64 ovoids/point |
| filtration ladder | `8 bits per doubling` (`|Λ/2Λ| = 256 = 2⁸`) | the magnitude axis as an entropy ladder — `2·2` vs `2+2` made literal |

## FORCED — theorem-guaranteed

| entry | value | source |
|---|---|---|
| entropy ceiling | `ln Vol(S⁷) = 4 ln π − ln 3 = 3.4803` nats | density verified (DENSITY-QUESTION: closure = SO(8)) → Cayley-graph random walk → Haar; the orbit's limit is the theorem's, not a fitted target |

## MEASURED — converging, honest tier

| entry | value | status |
|---|---|---|
| KL entropy estimate | 4.03 → 3.56 → (3.4803 target) | converging with n; residual estimator bias |
| braid production | ~1.1–1.34 nats/step | collision-discounted branching; determined by the generating set's growth rate |
| word price | `d(ε) ≈ 6.7·ln(1/ε)` | slope measured −0.148 vs −γ/7 ≈ −0.18 predicted |

## OPEN — not yet determined

- **closed form for γ**: the braid's growth entropy — presumably
  computable from the generators' spectral data; the deepest open
  problem in this vein
- shell-6 = 60480: next split test
- the two solid families: one or two Ω⁺-orbits
- braid-side **j383**

## The synthesis

```
the stack:      shells → quadric → solids → ovoids → A9
each entry:     entropy = ln(count) = a geometric invariant
each arrow:     quotient drops exactly the kernel's bits
the ceiling:    π⁴/3's log — forced by density, not chosen
the residue:    γ — the one entropy not yet in closed form
```

What this session's measurements amount to: a system whose information
content is *fixed at every level* — modular forms count the shells,
kernels measure the reductions, volumes bound the continuum, and only
the braid's raw growth rate remains empirical. The geometry of entropy
is determined; the one free variable left is the braid's own speed.
