# KISS-SIGN — what controls the kiss direction?
# Kiss: μc = 1 + Q/(λcmp−1), Q = (M11−1/2)/s.
# Leading order (large t): Im Q ≈ −Re(M11−1/2)/t  and 1/(λcmp−1) ≈ −2
#   =>  Im μc ≈ +2·Re(M11−1/2)/t    — kiss direction tracks Re(M11)−1/2!
# Test sign(Im μc) vs: sign(f), sign(Im δλ0), sign(Re(M11)−1/2).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
lnW = np.log(nodes[:, None] + ns_[None, :])

def mats(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    dB = np.einsum('in,inj->ij', -2.0*W*lnW, R_all)
    da = np.array([complex(mp.zeta(2*s, zi+1, derivative=1)*2.0) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    dm = e0@Res@dB@Res@a + e0@Res@da
    return Mm, dm, Bm

CR = [(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914),(16.5,0.2419),(24.0,0.2483)]
print(f'{"t":>5} {"σm":>6} | {"Imμc":>9} {"Re M11−½":>9} {"f=Im∂σM11":>10} {"Im δλ0":>9} | '
      f'{"vs −Re":>6} {"vs f":>5}')
for tk, sc in CR:
    sm = 0.5 - sc
    Mm, dm, Bm = mats(sm + 1j*tk)
    ev = np.linalg.eigvals(Mm); i2 = sorted(ev, key=lambda e: abs(e.imag))
    mu = i2[0]; lcmp = i2[1]
    # sign of Im of near-real root AT the dip minimum
    grid = np.linspace(sm-0.015, sm+0.015, 31)
    best = (9e9, None)
    for sg in grid:
        M2,_,_ = mats(sg+1j*tk)
        for e in np.linalg.eigvals(M2):
            if abs(e.imag) < best[0]: best = (abs(e.imag), e)
    imu = best[1].imag
    f = dm.imag
    reM = Mm[0,0].real - 0.5
    # Im δλ0: mirror drift of B's top eig
    evp = np.linalg.eigvals(Bm);  l0m = max(evp, key=abs)
    Mc,_,Bc = mats(sc + 1j*tk)
    evc = np.linalg.eigvals(Bc);  l0c = max(evc, key=abs)
    imdl = (l0m - l0c).imag
    c1 = 'YES' if np.sign(-reM)==np.sign(imu) else 'no'
    c2 = 'YES' if np.sign(f)==np.sign(imu) else 'no'
    print(f'{tk:5.1f} {sm:6.4f} | {imu:+9.6f} {reM:+9.5f} {f:+10.5f} {imdl:+9.4f} | '
          f'{c1:>6} {c2:>5}', flush=True)
print('done')
