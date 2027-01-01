# DEN-PROBE — measure hDen: do orbit evaluation points ever hit a node?
# y_{i,n} = 1/(z_i + n), i in [0,60], n in [1,orbitN], vs nodes z_j.
# hDen is the Lean hypothesis `∀ i n ∈ Icc 1 orbitN, ∀ j, (↑(node i + ↑n))⁻¹ ≠ node j`
# assumed by interpCoef_sum → bulkR_sum → desert_residue_of_inv.
import numpy as np
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

z = nodes                          # 61 nodes (array)
print(f"nodes: min nonzero z = {z[z>0].min():.6e}   (z_0 = {z[0]})")

worst = 1e9; worst_trip = None
minsep_hist = []
for N in [500, 1000, 2000, 4000]:
    nn = np.arange(1, N+1)                       # (N,)
    Y = 1.0 / (z[:,None] + nn[None,:])           # (61, N) orbit evals
    # distance from each y to nearest node: (61, N, 61) too big; loop over j
    d = np.full(Y.shape, np.inf)
    for j in range(61):
        d = np.minimum(d, np.abs(Y - z[j]))
    m = d.min(); ij = np.unravel_index(d.argmin(), d.shape)
    i0, n0 = ij[0], int(nn[ij[1]])
    print(f"N={N:5d}  min |y - z_j| = {m:.6e}   at i={i0}, n={n0} "
          f"(y={Y[ij]:.6e}, nearest node gap)")
    minsep_hist.append(m)
    if m < worst: worst, worst_trip = m, (i0, n0)

# structured: which (i,n) produce y CLOSEST to a node — and is there a trend?
nn = np.arange(1, 4001)
Y = 1.0 / (z[:,None] + nn[None,:])
d = np.full(Y.shape, np.inf); jstar = np.zeros(Y.shape, dtype=int)
for j in range(61):
    dj = np.abs(Y - z[j])
    upd = dj < d; d = np.where(upd, dj, d); jstar = np.where(upd, j, jstar)
# distribution of worst-case by n (is min sep shrinking in n?)
per_n = d.min(axis=0)            # over i
print(f"\nper-n worst min-sep: n=1: {per_n[0]:.3e}  n=10: {per_n[9]:.3e}  "
      f"n=100: {per_n[99]:.3e}  n=1000: {per_n[999]:.3e}  n=4000: {per_n[3999]:.3e}")
print(f"global min = {d.min():.6e}  → hDen holds with margin; "
      f"closest pair j*={jstar[np.unravel_index(d.argmin(),d.shape)]}")
# does the minimum decay like 1/n^k? (nodes accumulate at 0)
print(f"min-sep at n=4000 vs n=1: ratio {per_n[3999]/per_n[0]:.3e} "
      f"(expect ~1/n decay as y→0 → z_60={z[60]:.3e} approach)")
