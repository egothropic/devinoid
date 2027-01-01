# J-CHANNELS — does the cusp-swap act as J on the pickoff pair (e₀,d₀)?
# If pairing rotates the channel pair: M(σ*) entries should relate to
# M(σc) by a 2x2 J-map on the pickoff index. Check entry-level relations:
#   M11(σm) vs ±M22(σc),  M12(σm) vs ±M12/±M21,  M22(σm) vs ±M11(σc)
# Also: is det M(σm) ≈ det M(σc)? trace?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Mmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],[d0 @ Res @ a, d0 @ Res @ b]])

CR = [(29.5,0.3318),(38.5,0.3002),(42.5,0.2960),(53.5,0.3578),
      (57.0,0.4343),(59.5,0.2914),(16.5,0.2419),(24.0,0.2483)]
print(f'{"t":>5} {"σc":>7} | M11m/M22c  M11m/M11c  M22m/M11c  M22m/M22c   det ratio   tr ratio')
for tk, sc in CR:
    sm = 0.5 - sc
    Mc = Mmat(sc + 1j*tk); Mm = Mmat(sm + 1j*tk)
    dc = Mc[0,0]*Mc[1,1]-Mc[0,1]*Mc[1,0]; dm = Mm[0,0]*Mm[1,1]-Mm[0,1]*Mm[1,0]
    print(f'{tk:5.1f} {sc:7.4f} | {Mm[0,0]/Mc[1,1]:+.4f}    {Mm[0,0]/Mc[0,0]:+.4f}   '
          f'{Mm[1,1]/Mc[0,0]:+.4f}    {Mm[1,1]/Mc[1,1]:+.4f}   {dm/dc:+.4f}   {np.trace(Mm)/np.trace(Mc):+.4f}',
          flush=True)
    # off-diagonals: J would swap/sign them
    print(f'         M12m={Mm[0,1]:+.4f} M12c={Mc[0,1]:+.4f}  M21m={Mm[1,0]:+.4f} M21c={Mc[1,0]:+.4f}')
print('done')
