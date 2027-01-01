# SHEET-TAIL — the parity-aware mismatch: which sheet does the seat approach?
#
# The eve footnote: det(1-L^2) = det(1-L).det(1+L), {odd Maass + scat rho/2}
# on the +1 sheet, {even Maass} on -1. The substance is lambda^2=1.
# For each scattering seat, at each rung's g-zero z_k(N):
#   m+ = lam_plus - 1    (eigenvalue nearest +1)
#   m- = lam_minus + 1   (eigenvalue nearest -1)
#   m2 = lam^2 - 1       (the true locus on the approached sheet)
# Watch: (a) m+ -> 0 confirms +1 sheet for rho/2 seats;
#        (b) if |m-| shrinks comparably at any seat = a sheet shadow;
#        (c) rates of all three tails.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

NMAX = 1600
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
SEATS = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                  32.935062, 37.586178, 40.918719, 43.327073,
                  48.005150, 49.773832]) / 2.0
NCS = np.array([150, 350, 700, 1100, 1400])

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=80):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

def eigpm(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    L = B + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0)
    wv = np.linalg.eigvals(L)
    lp = wv[int(np.argmin(np.abs(wv - 1.0)))]
    lm = wv[int(np.argmin(np.abs(wv + 1.0)))]
    return lp, lm

print('=== SHEET-TAIL: which sheet does the g-zero approach? ===')
hdr = (f'{"k":>3} {"N":>5} | {"|lam+-1|":>10} {"|lam-+1|":>10} '
       f'{"|lam^2-1|":>10} | {"sheet?":>7}')
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    z_prev = zinf
    for N in NCS:
        z_n = newton(z_prev, int(N))
        z_prev = z_n
        lp, lm = eigpm(z_n, int(N))
        m2 = lp * lp - 1.0
        sheet = '  +1' if abs(lp - 1) < abs(lm + 1) else '  -1'
        print(f'{k:3d} {N:5d} | {abs(lp-1):10.3e} {abs(lm+1):10.3e} '
              f'{abs(m2):10.3e} |{sheet}')
    print('-' * len(hdr))
print(f'[{time.time()-t0:.0f}s] |lam+-1| -> 0 + |lam-+1| flat = +1 '
      'sheet clean; |lam-+1| shrinking = sheet shadow to name.')
