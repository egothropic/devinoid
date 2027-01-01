# EP-BOUNDARY — the discriminant edge: Δ(s) = tr² − 4det over the
# strip. Δ = 0 (two real eqs on a complex quantity) is an exceptional
# point of the block: λ_land = λ_comp — the eigen-Im lattice's roots
# merging. Questions: does Δ = 0 occur in-window? If so, what is the
# double root's value (≈+1 would be a degenerate/double seat — the
# paired collision the Tetraghost wants)? Is the double root real
# (tr real at the EP ⟹ EP on the real-root boundary)?
import numpy as np, mpmath as mp, time, sys
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def evalM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    return Mm

def disc(s):
    Mm = evalM(s)
    tr = Mm[0,0] + Mm[1,1]
    det = Mm[0,0]*Mm[1,1] - Mm[0,1]*Mm[1,0]
    return tr*tr - 4*det, tr, det

# ---- grid scan
t0 = time.time()
SGRID = np.arange(0.10, 0.43, 0.04)
TGRID = np.arange(6.0, 68.01, 0.25)
field = np.zeros((len(SGRID), len(TGRID)))
print('scanning %d x %d ...' % (len(SGRID), len(TGRID)), flush=True)
for i, sg in enumerate(SGRID):
    for j, tg in enumerate(TGRID):
        d, _, _ = disc(complex(sg, tg))
        field[i, j] = abs(d)
    print('  σ=%.2f done  min|Δ|=%.4f  (%.0fs)' %
          (sg, field[i].min(), time.time()-t0), flush=True)

# ---- local minima
cands = []
for i in range(1, len(SGRID)-1):
    for j in range(1, len(TGRID)-1):
        v = field[i, j]
        nb = field[i-1:i+2, j-1:j+2]
        if v == nb.min() and v < 0.05:
            cands.append((v, SGRID[i], TGRID[j]))
cands.sort()
print('\n%d local minima below 0.05:' % len(cands))
for v, sg, tg in cands[:15]:
    print('   |Δ|=%.5f at σ=%.2f t=%.2f' % (v, sg, tg))

# ---- Newton refinement of the top candidates
def discF(sg, tg):
    d, _, _ = disc(complex(sg, tg))
    return (d.real, d.imag)
def newton2(fun, sg, tg, iters=12, h=3e-4):
    for _ in range(iters):
        f0 = np.array(fun(sg, tg))
        if max(abs(f0)) < 1e-10: break
        fs_ = np.array(fun(sg+h, tg)); ft_ = np.array(fun(sg, tg+h))
        J = np.column_stack([(fs_-f0)/h, (ft_-f0)/h])
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
        if not (0.02 < sg < 0.46 and 5 < tg < 70): return sg, tg, 1.0
    f0 = np.array(fun(sg, tg))
    return sg, tg, max(abs(f0))

print('\n=== EP refinement ===')
for v, sg, tg in cands[:8]:
    sr, tr_, res = newton2(discF, sg, tg)
    if res > 1e-6:
        print('  (%.2f,%.2f): no EP nearby (resid %.1e)' % (sg, tg, res))
        continue
    d, trv, detv = disc(complex(sr, tr_))
    lam = trv/2
    print('  EP at σ=%.4f t=%.4f resid=%.1e : double root λ=%.4f%+.4fi  (tr.imag=%.2e)' %
          (sr, tr_, res, lam.real, lam.imag, trv.imag))
print('total %.0fs' % (time.time()-t0))
