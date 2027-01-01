# ORBIT-EXPANSION — the orbit series of M11: term anatomy on vs off the line.
# M11 = e0' (I-B)^{-1} a = sum_{k>=0} e0' B^k a. Measure |term_k|, arg(term_k),
# cumulative sum — is the on-line 1/2-grazing constructive or a cancellation?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
def build(s):
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + ns_)
        w = (zi + ns_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
    return Bm, a
t0 = time.time()
for sgm, t in [(0.25, 10.5), (0.20, 10.5), (0.30, 10.5), (0.25, 12.0)]:
    s = sgm + 1j*t
    Bm, a = build(s)
    ev = np.linalg.eigvals(Bm); rho = np.max(np.abs(ev))
    term = a.copy(); cum = 0j; rows = []
    for k in range(9):
        tk = e0 @ term; cum += tk
        rows.append((k, abs(tk), np.angle(tk), cum))
        term = Bm @ term
    tag = 'SEAT' if (sgm, t) == (0.25, 10.5) else ('line ctrl' if sgm == 0.25 else 'off-line')
    print(f's={sgm}+{t}i ({tag}): rho(B)={rho:.4f}  M11={cum:.4f} |M11-.5|={abs(cum-0.5):.4f}')
    for k, m, ph, c in rows:
        print(f'   k={k}: |t_k|={m:.4e} arg={ph:+.3f}  cum={c.real:+.4f}{c.imag:+.4f}j |cum-.5|={abs(c-0.5):.4f}')
print(f'done [{time.time()-t0:.0f}s]')
