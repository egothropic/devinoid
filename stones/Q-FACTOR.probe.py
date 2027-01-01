# Q-FACTOR — verify Q = (M11 − 1/2)/s given structural entries
# M21=1, M12=−1/(2s), M22=1+1/s. If exact, the clause reduces to ONE
# scalar: f(s) = M11(s) − 1/2, zero-set = seat locus.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Mm(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])

pts = [(29.5,0.3320),(29.5,0.1680),(38.5,0.3033),(38.5,0.1967),
       (42.5,0.2940),(42.5,0.2060),(57.0,0.4311),(57.0,0.0689),
       (24.0,0.2498),(16.5,0.2418),(16.5,0.2582)]
print(f'{"t":>5} {"σ":>7} | {"Q=det−tr+1":>20} {"(M11−½)/s":>20} {"|diff|":>9} | {"M12 vs −1/2s":>13} {"M22 vs 1+1/s":>12} {"M21":>8}')
for tk, sg in pts:
    s = sg + 1j*tk
    M = Mm(s)
    tr = M[0,0]+M[1,1]; det = M[0,0]*M[1,1]-M[0,1]*M[1,0]
    Q = det - tr + 1
    Qf = (M[0,0] - 0.5)/s
    print(f'{tk:5.1f} {sg:7.4f} | {Q.real:+.8f}{Q.imag:+.8f}j {Qf.real:+.8f}{Qf.imag:+.8f}j '
          f'{abs(Q-Qf):9.2e} | {M[0,1]:+.6f} {-1/(2*s):+.6f} {M[1,1]-(1+1/s):+.2e} {M[1,0]:+.4f}')
print('done')
