import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 2000)
def block(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_); w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1)); b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0 @ Res @ a, e0 @ Res @ b],
                     [d0 @ Res @ a, d0 @ Res @ b]])
gam = [float(x) for x in open('Voltage_Binary/zeta-zeros-100k.local.txt')
       .read().split()[:40]]
seats = [g/2 for g in gam[:10]]
t0=time.time()
print('=== seat eigenvector c = (phi(0), phi''(0)) of eigenvalue +1 ===')
print(f'{"t_k":>8} {"|c1|":>10} {"|c2|":>10} {"|c1/c2|":>9} {"Im(c1/c2)":>11}')
for tk in seats:
    Mm = block(0.25 + 1j*tk)
    ev, vec = np.linalg.eig(Mm)
    i = int(np.argmin(np.abs(ev-1))); c = vec[:,i]
    r = c[0]/c[1]
    print(f'{tk:8.3f} {abs(c[0]):10.3f} {abs(c[1]):10.3f} {abs(r):9.4f} {r.imag:11.4f}')
print(f'done [{time.time()-t0:.0f}s]')
