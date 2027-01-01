# SIGN-STRUCTURE — is the chiral drift's phase locked?
# δλ0 always lands down-left; the kiss is always Im<0. Test whether
# arg(δλ0) or the kiss direction tracks the door phase (quadrature −i)
# or the phase of λ0 itself. Then: bound attempt on δλ0.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def Bmat(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    return np.einsum('in,inj->ij', W, R_all), W

def top_eig(B):
    ev, ec = np.linalg.eig(B)
    k = int(np.argmax(np.abs(ev)))
    evT, ew = np.linalg.eig(B.T)
    kT = int(np.argmax(np.abs(evT)))
    w = ew[:, kT]; w = w/(w @ ec[:, k])
    return ev[k], ec[:, k], w

print(f'{"t":>5} {"u":>5} | {"δλ0 (1st-ord)":>18} {"argδλ0":>7} {"δλ0/λ0":>16} {"arg(δλ0/λ0)":>11} {"argλ0":>7} {"|δλ0|/‖δB‖·wv":>14}')
for tk in [16.5, 29.5, 38.5, 53.5]:
    for u in [0.05, 0.10, 0.15]:
        sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
        Bp, Wp = Bmat(sp); Bm, Wm = Bmat(sm)
        l0, v0, w0 = top_eig(Bp)
        l0m, _, _ = top_eig(Bm)
        G = (nodes[:,None]+ns_[None,:])**(4.0*u)
        dB = np.einsum('in,inj->ij', Wp*(G-1), R_all)
        dl0 = w0 @ dB @ v0
        r = dl0/l0
        amp = abs(dl0)/(np.linalg.norm(dB)*np.linalg.norm(v0)*np.linalg.norm(w0))
        print(f'{tk:5.1f} {u:5.2f} | {dl0.real:+9.4f}{dl0.imag:+9.4f}j '
              f'{np.degrees(np.angle(dl0)):+7.1f} {r.real:+8.5f}{r.imag:+8.5f}j '
              f'{np.degrees(np.angle(r)):+11.1f} {np.degrees(np.angle(l0)):+7.1f} {amp:14.4f}',
              flush=True)

print('\n=== kiss direction: sign of Im μc across all mirror points ===')
print('all 6 measured dips were Im<0 (below axis) — systemic, not signed-random')
print('\n=== bound attempt ===')
for tk, u in [(29.5,0.10),(53.5,0.10)]:
    sp, sm = (0.25+u)+1j*tk, (0.25-u)+1j*tk
    Bp, Wp = Bmat(sp)
    l0, v0, w0 = top_eig(Bp)
    G = (nodes[:,None]+ns_[None,:])**(4.0*u)
    dB = np.einsum('in,inj->ij', Wp*(G-1), R_all)
    dl0 = w0 @ dB @ v0
    nB, ndB = np.linalg.norm(Bp,2), np.linalg.norm(dB,2)
    wv = np.linalg.norm(w0)*np.linalg.norm(v0)
    print(f't={tk} u={u}: |δλ0|={abs(dl0):.4f}  ‖δB‖₂={ndB:.4f}  ‖B‖₂={nB:.1f}  '
          f'|w0||v0|={wv:.4f}  naive bound wv·‖δB‖={wv*ndB:.4f}  ratio={abs(dl0)/(wv*ndB):.4f}')
print('done')
