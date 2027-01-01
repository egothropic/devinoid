# PAIRING-ANATOMY — decompose the det-FE across the two factors.
# Z_C = det(I-B)*det(I2-M); f(s) = Z_C(s*)/Z_C(s) = r_B * r_M.
# M = [[M11, -1/(2s)], [1, 1+1/s]] — only M11 is analytic.
# Where does the pairing live: B-factor, M-block, or both?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def pieces(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0 @ Res @ a, e0 @ Res @ b],
                   [d0 @ Res @ a, d0 @ Res @ b]])
    dB = np.linalg.det(np.eye(nn) - Bm)
    dM = np.linalg.det(np.eye(2) - Mm)
    dL = np.linalg.det(np.eye(nn) - (Bm + np.outer(a, e0) + np.outer(b, d0)))
    return dB, dM, dL, Mm
t0 = time.time()
print(f'{"s":>14s} {"f=Z(s*)/Z(s)":>16s} {"r_B":>14s} {"r_M":>14s} {"r_B*r_M/f":>12s}')
for sgm, t in [(0.20, 7.0), (0.28, 9.0), (0.15, 11.0), (0.22, 13.0)]:
    s = sgm + 1j*t; ss = (0.5 - sgm) + 1j*t
    dB, dM, dL, _ = pieces(s)
    dBs, dMs, dLs, _ = pieces(ss)
    f = dLs / dL; rB = dBs / dB; rM = dMs / dM
    print(f'{sgm}+{t}i  f={f:+.4f}{f.imag:+.4f}j  rB={rB:+.3f}{rB.imag:+.3f}j  rM={rM:+.3f}{rM.imag:+.3f}j  check={rB*rM/f:+.4f}', flush=True)
print('=== M entries: measured vs closed forms ===')
for sgm, t in [(0.20, 7.0), (0.30, 7.0)]:
    s = sgm + 1j*t
    _, dM, _, Mm = pieces(s)
    print(f's={sgm}+{t}i: M11={Mm[0,0]:+.4f}{Mm[0,0].imag:+.4f}j  M12={Mm[0,1]:+.4f} (closed {-1/(2*s):+.4f})')
    print(f'           M21={Mm[1,0]:+.6f} (=1?)  M22={Mm[1,1]:+.4f} (closed {1+1/s:+.4f})')
    print(f'           det(I-M)={dM:+.5e}   (M11-1/2)/s={(Mm[0,0]-0.5)/s:+.5e}')
print('=== cond(I-B) at depth-2 (vs depth-3 failure) ===')
for s in [0.25+8j, 0.55, 1.1]:
    Bm = np.zeros((nn, nn), dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0/(zi+ns_); w = (zi+ns_)**(-2.0*s)
        R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
        Bm[i] = w @ R
    print(f'  s={s}: cond(I-B2)={np.linalg.cond(np.eye(nn)-Bm):.2e}')
print(f'done [{time.time()-t0:.0f}s]')
