# EP-CENSUS — map the cusp-skirt EP structure: Δ floor on
# σ ∈ [0.44,0.70] × t ∈ [6,68] (coarser t-step 0.5), refine
# sub-0.06 minima. Question: is there an EP lattice, or isolated
# pockets? Do EP heights track spectral heights?
import numpy as np, mpmath as mp, time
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
    return np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
def disc(sg, tg):
    Mm = evalM(complex(sg, tg))
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    return tr*tr-4*det, tr, det
def discF(sg, tg):
    d, _, _ = disc(sg, tg); return (d.real, d.imag)
def newton2(fun, sg, tg, iters=14, h=3e-4):
    for _ in range(iters):
        f0 = np.array(fun(sg, tg))
        if max(abs(f0)) < 1e-10: break
        fs_ = np.array(fun(sg+h, tg)); ft_ = np.array(fun(sg, tg+h))
        J = np.column_stack([(fs_-f0)/h, (ft_-f0)/h])
        try: d = np.linalg.solve(J, f0)
        except np.linalg.LinAlgError: break
        sg -= d[0]; tg -= d[1]
        if abs(d[0])+abs(d[1]) < 1e-12: break
        if not (-0.2 < sg < 0.9 and 0.5 < tg < 75): return sg, tg, 1.0
    f0 = np.array(fun(sg, tg))
    return sg, tg, max(abs(f0))

t0 = time.time()
SGRID = np.arange(0.44, 0.71, 0.04)
TGRID = np.arange(6.0, 68.01, 0.5)
field = np.zeros((len(SGRID), len(TGRID)))
for i, sg in enumerate(SGRID):
    for j, tg in enumerate(TGRID):
        d, _, _ = disc(sg, tg)
        field[i, j] = abs(d)
    print('  σ=%.2f  min|Δ|=%.4f at t=%.1f  (%.0fs)' %
          (sg, field[i].min(), TGRID[int(np.argmin(field[i]))],
           time.time()-t0), flush=True)

cands = []
for i in range(len(SGRID)):
    for j in range(len(TGRID)):
        if field[i,j] < 0.06: cands.append((field[i,j], SGRID[i], TGRID[j]))
cands.sort()
print('\n%d cells below 0.06 — refining:' % len(cands), flush=True)
seen = []
for v, sg, tg in cands[:10]:
    if any(abs(sg-a)+abs(tg-b) < 0.3 for a,b in seen): continue
    seen.append((sg, tg))
    sr, tr_, res = newton2(discF, sg, tg)
    if res > 1e-6:
        print('  (%.2f,%.2f): no EP (resid %.1e)' % (sg, tg, res), flush=True)
        continue
    _, trv, _ = disc(sr, tr_)
    lam = trv/2
    print('  EP σ=%.5f t=%.5f resid=%.1e λ_double=%.4f%+.4fi' %
          (sr, tr_, res, lam.real, lam.imag), flush=True)
print('total %.0fs' % (time.time()-t0))
