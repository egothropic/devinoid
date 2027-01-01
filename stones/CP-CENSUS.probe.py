# CP-CENSUS — the real-coefficient events: {Im tr = 0} ∩ {Im det = 0}
# Newton on (Im tr, Im det). Every solution is a point where the
# block's char poly has real coefficients; classify by sign(Δ):
#   Δ > 0 → real roots (eigen-Im-zero, the known lattice)
#   Δ < 0 → conjugate pair (the BROKEN channel — new object class)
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
def trdet(sg, tg):
    Mm = evalM(complex(sg, tg))
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    return tr, det
def trF(sg, tg):
    tr, det = trdet(sg, tg)
    return (tr.imag, det.imag)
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

STARTS = [(sg,tg) for sg in [0.20,0.30,0.40]
          for tg in [10,14,18,22,26,30,34,38,42,46,50,54,58,62,66]]
found = []
t0 = time.time()
for sg, tg in STARTS:
    sr, tr_, res = newton2(trF, sg, tg)
    if res > 1e-6: continue
    if any(abs(sr-a)+abs(tr_-b) < 1e-2 for a,b in found): continue
    found.append((sr, tr_))
    tr, det = trdet(sr, tr_)
    d = tr*tr - 4*det
    ev = np.linalg.eigvals(evalM(complex(sr, tr_)))
    kind = 'REAL-ROOT (eigen-Im)' if d.real > 0 else 'CONJUGATE-PAIR (broken)'
    print('(%.4f,%.4f)  Δ=%+.4f%+.4fi  %s  roots %.3f%+.3fi %.3f%+.3fi  (%.0fs)' %
          (sr, tr_, d.real, d.imag, kind, ev[0].real, ev[0].imag,
           ev[1].real, ev[1].imag, time.time()-t0), flush=True)
print('%d real-coefficient events found, %.0fs' % (len(found), time.time()-t0))
