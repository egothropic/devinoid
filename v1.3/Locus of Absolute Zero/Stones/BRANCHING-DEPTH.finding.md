# BRANCHING-DEPTH — the law is modulus-independent (5/5)

**Probe:** `node BRANCHING-DEPTH.probe.js` (5/5) — parent-fiber
census at `M = 2^8, 2^10, 2^12` (`Z[i]`, `Z[√−2]`) and
`M = 3^5, 3^6, 3^7` (`Z[ω]`).

**Verdict:** `2M` branching is not a mod-1024 artifact — it is the
place's own constant at every depth:

| ring | M | interior | boundary |
|---|---|---|---|
| `Z[i]` | 256 / 1024 / 4096 | 512 / 2048 / 8192 = **2M** | `j≡0 mod M/2` → M |
| `Z[√−2]` | 256 / 1024 / 4096 | 512 / 2048 / 8192 = **2M** | `j≡0 mod M/4` → M |
| `Z[ω]` | 243 / 729 / 2187 | 486 / 1458 / 4374 = **2M** | `{0}` → M |

- **BD4** — the lift law `parentCt_M(j) = p²·parentCt_{M/p²}(j/p²)`
  holds for **every** `j ≡ 0 mod p²`, all three rings, zero
  violations — the tree's two-seeded doubling is exact at every
  scale (one `λ²`-step of modulus = `Norm(p) = p²` parents).
- **BD5** — `|N| = M/2 + 1` at every depth (index-2 norm group,
  explicit count).

**What `2M` says:** each covered class has twice as many parents as
the modulus — the fiber of the norm map mod `p^n` is flat of degree
`2p^n` on the interior. The boundary is where the uniformizer's
torsion runs out — ring-specific (`M/2` for `π`, `M/4` for `√−2`,
`{0}` only for `λ`).

**Open:** why the boundary thresholds differ (`v₂ ≥ n−1` vs `n−2`
vs `n`) — likely the norm's unit-kernel structure at high powers;
worth a statement before the paper claims "the" tree.
