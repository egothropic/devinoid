# PHASE-LAW — the Angzarr's trig: is the seat-counting law carried by
# the argument of the boundary channel on the fixed line?
#
#   det(1-L) = det(1-B)·det(I2-M)   (Weinstein–Aronszajn, proven)
#   det(I2-M) = (M11 - 1/2)/s       (block_det, proven)
# so arg det = arg det(1-B) + arg(M11-1/2) - arg s  on sigma = 1/4.
#
# Questions:
#   1. is arg(M11-1/2) on the axis monotone / a true winding law?
#   2. is the winding boundary-carried (block factor vs bulk factor)?
#   3. does x* = 1.3851442415... appear as a phase anchor
#      (mean angular rate, per-seat winding, phase scale)?
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

NMAX = 1200
ns_all = np.arange(1, NMAX + 1)
NZ = 256
MZ = np.arange(NZ)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + NZ
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))

print('building R_max ...', flush=True)
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
W_i = (nodes[:, None] + ns_all[None, :])
EYE = np.eye(nn)
NC = 1200
RNC = np.stack([R[:NC] for R in R_max])
ns = ns_all[:NC]

def pieces(sarr):
    """det(1-B), M11-1/2, and det(I2-M) = (M11-1/2)/s at a vector of s."""
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])          # m x 61 x NC
    Bm = np.einsum('min,inj->mij', w, RNC)
    av = np.stack([zeta_h(2 * s) for s in sarr])             # m x 61
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    dB = np.linalg.det(EYE[None] - Bm)
    M11 = np.einsum('j,mjk,mk->m', e0, S, av)
    g = M11 - 0.5
    return dB, g, g / sarr

def unwrap(a):
    return np.unwrap(a)

XSTAR = 1.3851442415
T = np.linspace(0.5, 60.0, 8000)
sg = 0.25 + 1j * T
dB, g, dM = pieces(sg)
aB, ag, aM = unwrap(np.angle(dB)), unwrap(np.angle(g)), unwrap(np.angle(dM))

print(f'=== arg-law on sigma=1/4, t in [0.5,60], NC={NC} ===')
print(f'arg det(1-B)   drift: {aB[-1]-aB[0]:+9.3f} rad   ({(aB[-1]-aB[0])/(2*np.pi):+.3f} windings)')
print(f'arg(M11-1/2)   drift: {ag[-1]-ag[0]:+9.3f} rad   ({(ag[-1]-ag[0])/(2*np.pi):+.3f} windings)')
print(f'arg det(I2-M)  drift: {aM[-1]-aM[0]:+9.3f} rad   ({(aM[-1]-aM[0])/(2*np.pi):+.3f} windings)')
print(f'sum check: {aB[-1]-aB[0]+ag[-1]-ag[0]:.3f} = B+g   seats N(60) ~ 38')

# monotonicity: signed increments of each argument
for name, a in [('dB', aB), ('g', ag), ('dM', aM)]:
    d = np.diff(a)
    mono = np.all(d >= -1e-9) or np.all(d <= 1e-9)
    frac_neg = np.mean(d < 0); frac_pos = np.mean(d > 0)
    print(f'arg {name}: monotone={mono}  frac+/frac- = {frac_pos:.2f}/{frac_neg:.2f}  '
          f'mean|d|={np.abs(d).mean():.3e}')

# g zeros on-axis = sign changes of Re g at Im g ~ 0: locate |g| minima & phase slips
gmag = np.abs(g)
mins = []
for k in range(2, len(T) - 2):
    if gmag[k] < gmag[k-1] and gmag[k] < gmag[k+1] and gmag[k] < 0.3:
        mins.append(k)
print(f'|g| minima (<0.3): {len(mins)} at t = {[round(T[k],2) for k in mins[:40]]}')

# per-seat phase slip: d(arg g) across each minimum's neighborhood
slips = []
for k in mins:
    w = 20
    slips.append(ag[min(k+w, len(ag)-1)] - ag[max(k-w, 0)])
slips = np.array(slips)
print(f'per-minimum arg-slip: mean {slips.mean():+.3f} rad ({slips.mean()/np.pi:+.3f} pi), '
      f'std {slips.std():.3f}, min {slips.min():+.3f}, max {slips.max():+.3f}')

# x* anchor checks
rate = (ag[-1]-ag[0])/(T[-1]-T[0])
print(f'\narg g mean rate: {rate:.4f} rad/unit-t   x*={XSTAR}')
print(f'  rate/x* = {rate/XSTAR:.4f}   rate/x*^2 = {rate/XSTAR**2:.4f}')
print(f'  per-seat winding = {(ag[-1]-ag[0])/len(mins)/np.pi:.4f} pi/seat')
print(f'  t-gaps between minima: mean {np.diff(T[mins]).mean():.4f}, '
      f'ratio to x*: {np.diff(T[mins]).mean()/XSTAR:.4f}')
print(f'done [{time.time()-0:.0f}s]' if False else '')
