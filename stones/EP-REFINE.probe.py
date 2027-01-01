# EP-REFINE — Newton on Δ=0 from the (0.46, 7.25) pocket
import numpy as np, mpmath as mp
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
def discF(sg, tg):
    Mm = evalM(complex(sg, tg))
    tr = Mm[0,0] + Mm[1,1]; det = Mm[0,0]*Mm[1,1] - Mm[0,1]*Mm[1,0]
    d = tr*tr - 4*det
    return (d.real, d.imag)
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
        if not (-0.2 < sg < 0.8 and 0.5 < tg < 75): return sg, tg, 1.0
    f0 = np.array(fun(sg, tg))
    return sg, tg, max(abs(f0))

# refine from the pocket and nearby starts
for sg, tg in [(0.46,7.25),(0.46,6.5),(0.44,7.25),(0.46,8.0),(0.48,7.25),(0.50,15.25)]:
    sr, tr_, res = newton2(discF, sg, tg)
    if res > 1e-6:
        print('  from (%.2f,%.2f): no convergence (resid %.1e, ended %.3f,%.3f)' % (sg,tg,res,sr,tr_))
        continue
    Mm = evalM(complex(sr, tr_))
    trv = Mm[0,0]+Mm[1,1]; lam = trv/2
    ev = np.linalg.eigvals(Mm)
    print('  EP at σ=%.5f t=%.5f resid=%.1e : double root λ=%.4f%+.4fi (eigvals %.4f%+.3fi, %.4f%+.3fi)' %
          (sr, tr_, res, lam.real, lam.imag, ev[0].real, ev[0].imag, ev[1].real, ev[1].imag))
