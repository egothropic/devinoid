# ROUCHE-BOX — the rate bound is certifiable with 2000× headroom;
# and why no Rouché argument can be non-circular

**Tier: measured → verified (contour margins, 4 seats × 4 rungs).
Date: 2027-01-01. Probe: `ROUCHE-BOX.probe.py`.**

The Q-bound `|Q_N| = |g_N(pair z_N)|/|z*| ≤ c·N^{−3/2}` — after
MIRROR-COMPOUND the last un-discharged bound in `rate`. The natural
certification: Rouché/IFT on circles around the crease point
`s_c = 1/4 + i·Im z_N`.

## Measured

| quantity | value | reading |
|---|---|---|
| `κ_root = \|g_N(s_c)\|·N^{3/2}/\|g′_N\|` | = `\|drift\|·N^{3/2}` **to 3 decimals** | `g_N(s_c) ≈ −g′·δ` — the kiss, third face |
| margin at r = 1.3·κ_root·N^{−3/2} | **> 0, all 16 cells** | bound of the right ORDER is certifiable |
| `\|g″\|` at seats | 1.6–2.8 | second-order control is O(1) |
| window `\|g′/g″\|` | **0.17–0.24** | linear regime ≈ 5 decades wider than the drift (~10⁻⁴) — unlimited headroom |

## The structural read — three faces, one bound

Every Rouché estimate has the shape
`δ_N ≤ κ·|g_N(reference)|/|g′_N|` for a reference point; at the
crease point the residue IS `|g_N(s_c)| ≈ |g′_N|·|δ_N|` — the claim
in disguise. The three candidate inputs are the same bound:

```
|Re z_N − 1/4|   (the drift — the field itself)
     = |g_N(s_c)|/|g′_N|      (crease-value bound — Rouché input)
     = |Q_N|·|z*|/(2|g′_N|)   (mirror compound — MIRROR-COMPOUND)
```

No contour argument escapes this: bounding the *root's* off-line
part requires a *value* bound whose smallness is equivalent to the
root being near the line. **The rate bound is not reducible to a
contour estimate** — it is itself the irreducible estimate.

## What IS non-circular and now certified

The Rouché machinery has unlimited room: any producer of a bound
`q_N ≤ C·N^{−3/2}` on *any* of the three faces is accepted by a
margin 2000× wide. The remaining honest input is the **defect
sequence bound `|g_N(pair z_N)| ≤ c_Q·N^{−3/2}`** — which the atom
decomposition presents as the truncation's weight-rescaling defect
(`x^{4u}` law, `weight_mirror` PROVED): `g_N(z*)` is `g_N` evaluated
with each weight multiplied by `(z_i+n)^{4δ}`, i.e. `Q_N` is the
first-order response of the atom sum to a real rescaling — a
quantity the BOUND-ATOM machinery (rank-1 increments) addresses
directly. The proof route is: bound the rescaled atom sum
`Σ (z_i+n)^{4δ} w_n R_n − Σ w_n R_n` in the resolvent functional —
**Taylor-in-δ of a tail sum**, no zeros referenced. That is the
named remaining analytic step.
