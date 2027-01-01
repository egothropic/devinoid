# Q-COMPOUND — test: the kiss depth as a dual-root compound.
# Q(s) = det M − tr M + 1 = (λ1−1)(λ2−1)  — a scalar 'compound zeta':
# zeros of Q ⟺ M has eigenvalue exactly +1 (the seat locus).
# Claim: at mirror points, the landing root's miss
#   δ = μc − 1  ≈  Q / (λcmp − 1)
# i.e. the kiss dip = |Im[Q/(λcmp−1)]| — BOTH roots in one scalar.
import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def eigsM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])
    tr = Mm[0,0]+Mm[1,1]; det = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    return np.linalg.eigvals(Mm), Mm, det-tr+1

CR = [(29.5,0.3320),(38.5,0.3033),(42.5,0.2940),(53.5,0.3578),
      (57.0,0.4311),(59.5,0.2951)]
print(f'{"t":>5} | {"Q(s_m)":>20} {"Q/(λcmp−1)":>20} {"μc−1 actual":>20} {"resid":>9}')
for tk, sc in CR:
    sm = 0.5 - sc
    # refine the dip σ
    grid = np.linspace(sm-0.02, sm+0.02, 81)
    best=(9e9,None)
    for sg in grid:
        ev,Mm,Q = eigsM(sg+1j*tk)
        for e in ev:
            if abs(e.imag)<best[0]: best=(abs(e.imag),sg)
    sg = best[1]
    ev,Mm,Q = eigsM(sg+1j*tk)
    i2 = sorted(ev, key=lambda e: abs(e.imag))
    mu, mcmp = i2[0], i2[1]
    pred = Q/(mcmp-1)
    act = mu-1
    resid = abs(pred-act)/abs(act)
    print(f'{tk:5.1f} | {Q.real:+.8f}{Q.imag:+.8f}j {pred.real:+.8f}{pred.imag:+.8f}j '
          f'{act.real:+.8f}{act.imag:+.8f}j {resid:9.4f}', flush=True)
    # and the kiss dip vs Im Q relation
    print(f'      dip={abs(mu.imag):.7f}  Im Q={Q.imag:+.7f}  '
          f'ratio dip/|Im Q|={abs(mu.imag)/abs(Q.imag):.4f}  |λcmp−1|={abs(mcmp-1):.4f}')
print('\n=== Q at crossings (should be ≈0) ===')
for tk, sc in CR:
    ev,Mm,Q = eigsM(sc+1j*tk)
    i2 = sorted(ev, key=lambda e: abs(e.imag))
    print(f't={tk:5.1f} σc={sc:.4f}: Q={Q.real:+.8f}{Q.imag:+.8f}j  λc={i2[0]:+.6f}')
print('done')
