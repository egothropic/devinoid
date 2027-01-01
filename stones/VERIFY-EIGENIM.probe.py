# VERIFY-EIGENIM — verify M11(s) = 1/2 + 1/conj(s) at eigen-Im-zeros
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
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    hi = ev[np.argmin(abs(ev - 1.0))]
    lo = ev[np.argmax(abs(ev - 1.0))]
    return Mm, hi, lo

EV = [(14.13,0.326,15.33),(21.02,0.309,20.58),(25.01,0.267,26.87),
      (30.42,0.236,30.31),(32.94,0.313,32.61),(37.59,0.326,38.22),
      (40.92,0.309,40.79),(43.33,0.313,42.93),(48.01,0.230,48.00),
      (49.77,0.278,49.55),(52.97,0.283,52.66),(56.45,0.250,56.07),
      (59.35,0.279,59.17)]
print('%6s %-20s %-20s %9s' % ('t_seat','M11@eigenIm','1/2+1/conj(s)','|diff|'))
for ts, sg, tev in EV:
    s = complex(sg, tev)
    m11 = evalM(s)[0][0,0]
    target = 0.5 + 1.0/complex(sg,-tev)
    print('%6.2f  (%+.5f%+.5fi)  (%+.5f%+.5fi)  %8.2e' %
          (ts, m11.real, m11.imag, target.real, target.imag, abs(m11-target)))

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

def realF(sg, tg):
    h_, l_ = evalM(complex(sg,tg))[1:3]
    return (h_.imag, l_.imag)

print()
print('=== Newton-refined: M11 vs 1/2+1/conj(s) AT the converged zero ===')
print('%6s %-8s %-8s %-20s %-20s %9s %9s' %
      ('t_seat','sig*','t*','M11','1/2+1/conj(s)','|diff|','resid'))
for ts, sg, tev in EV:
    sr, tr, res = newton2(realF, sg, tev)
    if res > 1e-6:
        print('%6.2f  NEWTON FAIL (resid %.1e) from (%.3f,%.2f)' % (ts,res,sg,tev)); continue
    s = complex(sr, tr)
    m11 = evalM(s)[0][0,0]
    target = 0.5 + 1.0/complex(sr,-tr)
    print('%6.2f  %8.4f %8.4f  (%+.5f%+.5fi)  (%+.5f%+.5fi)  %8.2e  %8.2e' %
          (ts, sr, tr, m11.real, m11.imag, target.real, target.imag,
           abs(m11-target), res))
