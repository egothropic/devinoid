# LAMBDA-TAIL — the decoupled test: does delta-lambda = a*zeta(2s+2,N)?
#
# LAMBDA-JACOBIAN left a k-shaped residual in the lambda<->g bridge.
# This probe removes g entirely: at each limit-seat z_k(inf),
#   delta_lam(N) = lam_N(z_inf) - 1          (NC ladder 150..1400)
#   predicted   = a_k * zeta(2s_k+2, N)      (a_k from the eigenpair)
# Fits |delta_lam| ~ C*N^alpha AND |delta_lam / (a*zeta)| -> 1?
# Match = the QED tail sum is the numerator, bridge residual is pure
# Jacobian arithmetic. Miss = telescoping needs the running-a term.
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
def hurz(u, x):
    x = np.asarray(x, float); m = np.arange(256)
    s = (x[:, None] + m[None, :]) ** (-u)
    t = x + 256.0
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
D2 = D @ D
SEATS = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                  32.935062, 37.586178, 40.918719, 43.327073,
                  48.005150, 49.773832]) / 2.0
NCS = np.array([150, 200, 250, 300, 350, 400, 500, 600, 700,
                800, 900, 1000, 1100, 1200, 1400])

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

def newton(s0, NC, h=1e-3, it=60):
    s = s0
    for _ in range(it):
        f0 = g_at(np.array([s]), NC)[0]
        fp = (g_at(np.array([s + h]), NC)[0]
              - g_at(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-12:
            break
        s -= f0 / fp
    return s

def eig1(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    L = B + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0)
    wv, V = np.linalg.eig(L)
    j = int(np.argmin(np.abs(wv - 1.0)))
    wT, UT = np.linalg.eig(L.T)
    jT = int(np.argmin(np.abs(wT - 1.0)))
    return wv[j], V[:, j], UT[:, jT]

print('=== LAMBDA-TAIL: |dlam| vs |a*zeta(2s+2,N)| — g decoupled ===')
hdr = (f'{"k":>3} {"t_k":>7} | {"alpha":>6} {"Cfit":>7} | {"ratio@600":>9} '
       f'{"ratio@1400":>10} | {"|a|":>8}')
print(hdr); print('-' * len(hdr))
for k, tk in enumerate(SEATS):
    zinf = newton(0.25 + 1j * tk, 1600)
    lam, v, u = eig1(zinf, 1600)
    u = u / (u @ v)
    a = ((D2 @ v)[0] / 2.0) * u.sum()
    dl = np.array([abs(eig1(zinf, int(N))[0] - 1.0) for N in NCS])
    pred = np.abs(a * hurz(2 * zinf + 2, NCS.astype(float)))
    lo = np.log(NCS.astype(float))
    al, lc = np.polyfit(lo, np.log(dl), 1)
    print(f'{k:3d} {tk:7.3f} | {-al:6.3f} {np.exp(lc):7.3f} | '
          f'{dl[8]/pred[8]:9.3f} {dl[-1]/pred[-1]:10.3f} | {abs(a):8.3f}')
print(f'\n[{time.time()-t0:.0f}s] ratio -> 1.0 at both rungs = QED tail '
      'confirmed; then the bridge residual is Jacobian arithmetic only.')
