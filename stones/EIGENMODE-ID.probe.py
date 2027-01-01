# EIGENMODE-ID — identify the fused +1-eigenfunction at a seat.
# Derived: c1/c2 = -1/s  ⟹  phi'(0)/phi(0) = -s.
# Question: what is phi(z) on the interior? Candidate modes:
#   exp(-s z),  (1+s z)^-1 -like,  z^-s-family,  Bessel/parabolic ...
# Test: log-derivative profile phi'/phi across z; residual vs exp(-s z).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 2000)

def seat_eigenfn(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],
                   [d0 @ Res @ a, d0 @ Res @ b]])
    # eigenfunction:  phi = Res·(a·c1 + b·c2), c = (1, -s)/norm
    c1, c2 = 1.0, -s
    phi = Res @ (a*c1 + b*c2)
    phi = phi / phi[0]                      # normalize phi(0)=1
    return phi

gam = [float(x) for x in open('Voltage_Binary/zeta-zeros-100k.local.txt')
       .read().split()[:40]]
t0=time.time()
for tk in [gam[0]/2, gam[3]/2, gam[7]/2]:
    s = 0.25 + 1j*tk
    phi = seat_eigenfn(s)
    # log-derivative on nodes via differentiation matrix
    phip = D @ phi
    ld = phip/np.where(np.abs(phi)>1e-30, phi, np.nan)
    # candidate comparison: exp(-s z)
    target = np.exp(-s*nodes)
    resid = np.abs(phi - target)
    print(f'=== seat t={tk:.3f}  s={s:.3f} ===')
    print('   z       |phi|       arg(phi)   ld=phi''/phi        vs exp(-sz) resid')
    for j in [0,2,5,10,15,25,40,60]:
        print(f'  {nodes[j]:5.3f}  {abs(phi[j]):9.4f}  {np.angle(phi[j]):8.3f}'
              f'   {ld[j].real:8.3f}{ld[j].imag:+8.3f}i    {resid[j]:.2e}')
    print(f'  max|phi-exp(-sz)| = {resid.max():.2e}   '
          f'|phi''(0)/phi(0)+s| = {abs(ld[0]+s):.2e}')
print(f'done [{time.time()-t0:.0f}s]')
