# MAASS-TAIL — does the N^{-3/2} channel cross sheets?
#
# SHEET-TAIL: scattering seats (sigma=1/4, +1 sheet) decay ~N^{-3/2}.
# The even-Maass family lives on det(1+L) at sigma=1/2 (r = 9.53,
# 12.17, 14.42 — dips confirmed in det(1+L_N), NOT det(I_2+M)).
# Prediction: tail mass there is N^{-(1+2*1/2)} = N^{-2} — same
# mechanism, exponent set by the seat's own sigma.
# Newton on det(1+L_N) directly (det(I2+M) is not the carrier),
# windowed + step-clamped; then m- = lam_minus+1 and drift rate.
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
EVEN = [9.53370, 12.17300]                    # 14.42 didn't dip at 1600
NCS = np.array([150, 350, 700, 1100, 1400])

def L_at(s, NC):
    w = W_i[:, :NC] ** (-2.0 * s)
    B = np.einsum('in,inj->ij', w, R_max[:, :NC, :])
    return B + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0)

def dLp(sarr, NC):
    return np.linalg.det(EYE[None] + np.stack([L_at(s, NC) for s in sarr]))

def seat(NC, s0):
    # local min of |det(1+L)| on t-window around Im s0, then Newton
    tt = s0.imag + np.linspace(-0.05, 0.05, 21)
    sarr = s0.real + 1j * tt
    s = sarr[int(np.argmin(np.abs(dLp(sarr, NC))))]
    h = 1e-3
    for _ in range(60):
        f0 = dLp(np.array([s]), NC)[0]
        fp = (dLp(np.array([s + h]), NC)[0]
              - dLp(np.array([s - h]), NC)[0]) / (2 * h)
        if abs(fp) < 1e-14 or abs(f0) < 1e-13:
            break
        step = f0 / fp
        if abs(step) > 0.02:
            step *= 0.02 / abs(step)
        s -= step
    return s

def eigminus(s, NC):
    wv = np.linalg.eigvals(L_at(s, NC))
    return wv[int(np.argmin(np.abs(wv + 1.0)))]

print('=== MAASS-TAIL: even family, -1 sheet, sigma = 1/2 ===')
print('    prediction: tails ~ N^{-2}  (vs N^{-3/2} at sigma=1/4)')
hdr = f'{"r":>8} {"N":>5} | {"Re z":>8} {"|det(1+L)|":>10} {"|lam+1|":>9} {"|dz|":>9}'
print(hdr); print('-' * len(hdr))
for r in EVEN:
    zinf = seat(1600, 0.5 + 1j * r)
    print(f'{r:8.4f} {1600:5d} | {zinf.real:8.5f} '
          f'{abs(dLp(np.array([zinf]),1600)[0]):10.2e} '
          f'{abs(eigminus(zinf,1600)+1):9.2e} | {"--":>9}')
    z_prev = zinf
    ms, ds = [], []
    for N in NCS:
        z_n = seat(int(N), z_prev)
        z_prev = z_n
        m = eigminus(z_n, int(N)) + 1.0
        ms.append(abs(m)); ds.append(abs(z_n - zinf))
        print(f'{"":8s} {N:5d} | {z_n.real:8.5f} '
              f'{abs(dLp(np.array([z_n]),int(N))[0]):10.2e} '
              f'{abs(m):9.2e} | {ds[-1]:9.2e}')
    lo = np.log(NCS.astype(float))
    al, _ = np.polyfit(lo, np.log(ms), 1)
    al2, _ = np.polyfit(lo, np.log(ds), 1)
    print(f'      >>> m- rate: {-al:.3f}   seat-drift rate: {-al2:.3f} '
          f'  (2.0 = sigma-set, 1.5 = family-shared)')
    print('-' * len(hdr))
print(f'[{time.time()-t0:.0f}s]')
