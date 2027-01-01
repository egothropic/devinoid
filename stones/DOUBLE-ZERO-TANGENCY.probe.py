# DOUBLE-ZERO-TANGENCY — is every on-axis seat a double zero in σ?
#
# THEOREM-SHAPE under test: the determinant obeys the pairing FE
#   dM(s*) = f(s)·dM(s),   s* = (1/2−σ)+it  (mirror at fixed t),
# with f measured nonvanishing. At a seat s₀ = (1/4, t_k) the axis is
# fixed, so u = σ−1/4:  dM'(0) = f'(0)dM(0) − f(0)dM'(0) = −dM'(0)
#   ⟹ dM'(0) = 0  ⟹ the seat is a tangency — an EVEN-order zero in σ.
# The "double zero paired structure" literalized: the pairing forces
# on-axis seats to be double roots in the σ-direction; off-axis seats
# would be simple transverse roots in mirrored pairs.
#
# Measures, per certified seat t_k = γ_k/2:
#   (a) local zero order p:  |dM(1/4+u+it)| ~ c·|u|^p   (expect p≈2)
#   (b) unitarity: |r_M(u)| = |dM(+u)/dM(−u)| ≈ 1 across u
#   (c) near-1 eigenvalue of M-block: σ-minimum of |λ−1| at axis?
#   (d) cusp-channel balance: |e₀-row| vs |d₀-row| of the M-block
#   (e) |dM| σ-profile at OFF-seat heights: W-shape or V>0?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 2000)

def block(s):
    """Return (Mm, Res) — 2x2 boundary pairing matrix + resolvent."""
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
    return Mm

def dM(s):
    Mm = block(s)
    return np.linalg.det(np.eye(2) - Mm), Mm

# seat heights: γ_k/2
gam = [float(x) for x in open('Voltage_Binary/zeta-zeros-100k.local.txt')
       .read().split()[:40]]
seats = [g/2 for g in gam[:14]]

t0 = time.time()
print('=== (a)+(b) zero order p and unitarity at each seat ===')
print(f'{"t_k":>8} {"p (σ-order)":>11} {"max|r_M−1|":>10} '
      f'{"|dM| at axis":>11}')
Us = [1e-4, 2e-4, 4e-4, 8e-4, 1.6e-3, 3.2e-3]
for tk in seats:
    dp = []; dm = []
    for u in Us:
        vp, _ = dM(0.25 + u + 1j*tk)
        vm, _ = dM(0.25 - u + 1j*tk)
        dp.append(vp); dm.append(vm)
    # zero order from symmetric geometric mean |dM(u)·dM(−u)|^1/2 ~ c u^p
    gm = np.sqrt(np.abs(dp)*np.abs(dm))
    ok = gm > 0
    p = np.polyfit(np.log(np.array(Us)[ok]),
                   np.log(gm[ok]), 1)[0]
    rat = np.abs(np.array(dp)/np.array(dm))
    v0, _ = dM(0.25 + 1j*tk)
    print(f'{tk:8.3f} {p:11.3f} {np.max(np.abs(rat-1)):10.2e} '
          f'{abs(v0):11.3e}')

print('\n=== (c) near-1 eigenvalue σ-profile at seats 1,4,8 ===')
for tk in [seats[0], seats[3], seats[7]]:
    print(f'  t={tk:.3f}:  σ : |near1−1|')
    for sg in [0.15,0.20,0.23,0.25,0.27,0.30,0.35]:
        Mm = block(sg + 1j*tk)
        ev = np.linalg.eigvals(Mm)
        n1 = ev[np.argmin(np.abs(ev-1))]
        print(f'    σ={sg:.2f}   {abs(n1-1):.3e}')

print('\n=== (d) cusp-channel balance at seats ===')
print(f'{"t_k":>8} {"|e₀-row|":>11} {"|d₀-row|":>11} {"ratio":>7}')
for tk in seats[:8]:
    Mm = block(0.25 + 1j*tk)
    r1 = np.abs(Mm[0]).sum(); r2 = np.abs(Mm[1]).sum()
    print(f'{tk:8.3f} {r1:11.3e} {r2:11.3e} {r1/r2:7.3f}')

print('\n=== (e) |dM| σ-profile at OFF-seat heights ===')
for tk in [8.0, 12.5, 18.0, 30.0]:
    prof = []
    for sg in np.linspace(0.12, 0.38, 14):
        v, _ = dM(sg + 1j*tk); prof.append(abs(v))
    i = int(np.argmin(prof)); smin = 0.12+0.26*i/13
    print(f'  t={tk:5.1f}: min|dM|={min(prof):.3e} at σ≈{smin:.2f}  '
          f'(profile range {min(prof):.2e}..{max(prof):.2e})')
print(f'done [{time.time()-t0:.0f}s]')
