#!/usr/bin/env python3
# GHOST-VERIFY — check (lambda-1)^2 = delta/s  and  Delta = (tr-2)^2 - 4*delta/s
# at the nine refined EPs. Predicted: |delta|~0.37, arg(delta)~+16deg.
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

EP = [
    (0.45650,  7.22126), (0.53574, 15.26264), (0.55912, 20.50732),
    (0.56727, 24.00922), (0.59707, 30.51988), (0.61780, 44.49227),
    (0.61905, 48.02235), (0.61838, 56.01912), (0.61157, 61.49227),
]
print(f"{'sigma':>7} {'t':>8} | {'|Delta|':>9} | {'lambda-1':>16} {'(lam-1)^2':>16} {'delta/s':>16} | {'|delta|':>7} {'arg_d':>7}")
for sg, tg in EP:
    s = complex(sg, tg)
    M = evalM(s)
    tr = M[0,0]+M[1,1]; det = M[0,0]*M[1,1]-M[0,1]*M[0+1,0] if False else M[0,0]*M[1,1]-M[0,1]*M[1,0]
    delta = M[0,0] - 0.5
    lam = tr/2
    D = tr*tr - 4*det
    lhs = (lam - 1)**2; rhs = delta/s
    print(f"{sg:7.4f} {tg:8.4f} | {abs(D):9.2e} | {lhs:16.6f} {rhs:16.6f} | {abs(delta):7.4f} {np.degrees(np.angle(delta)):+7.2f}")
print("\nidentity check: Delta=(tr-2)^2-4*delta/s residual")
for sg, tg in EP:
    s = complex(sg, tg); M = evalM(s)
    tr = M[0,0]+M[1,1]; det = M[0,0]*M[1,1]-M[0,1]*M[1,0]
    delta = M[0,0]-0.5
    print(f"  t={tg:7.2f}: Delta={tr*tr-4*det:+.2e}  (tr-2)^2-4*d/s={(tr-2)**2-4*delta/s:+.2e}")
