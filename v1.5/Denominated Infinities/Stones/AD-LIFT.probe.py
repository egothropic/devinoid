#!/usr/bin/env python3
# AD-LIFT — collision point 7's next stone: does the operator side carry
# an object realizing the adjoint lift GL(2)->GL(3)?
#
# Algebra: Ad(M) on sl_2 has eigenvalues {lambda/mu, 1, mu/lambda} for
# block eigenvalues lambda,mu. The GL(3)-side "seat" is |lambda/mu|=1
# off the trivial +1. EPs sit ON that circle by definition (lambda=mu).
# The margin |lambda|-|mu| is the adjoint channel's distance to unit —
# the candidate THIRD margin beside the kiss gap and the modulus gap.
import numpy as np, mpmath as mp
mp.mp.dps = 30
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
def evalM(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
def eigs(M):
    tr = M[0,0]+M[1,1]; det = M[0,0]*M[1,1]-M[0,1]*M[1,0]
    D = tr*tr - 4*det; sq = np.sqrt(complex(D))
    return (tr+sq)/2, (tr-sq)/2

EP = [(0.45650,7.22126),(0.53574,15.26264),(0.55912,20.50732),
      (0.56727,24.00922),(0.59707,30.51988),(0.61780,44.49227),
      (0.61905,48.02235),(0.61838,56.01912),(0.61157,61.49227)]
EIM = [(0.2674,25.026),(0.3086,41.535),(0.2759,42.475),(0.3022,46.324),
       (0.3205,47.404),(0.2776,49.508),(0.2851,50.749),(0.3024,51.944),
       (0.2798,57.252),(0.2793,59.486),(0.3087,63.85)]
ZEROS = [14.1347,21.0220,25.0109,30.4249,32.9351,37.5862,40.9187,
         43.3271,48.0052,49.7738,52.9703,56.4462,59.3470,60.8318,65.1125]

print("=== Ad(M) = {lam/mu, 1, mu/lam} on the three lattices ===")
print("--- EPs (lambda=mu => ratio should be exactly 1) ---")
for sg,tg in EP:
    l1,l2 = eigs(evalM(complex(sg,tg))); r = l1/l2
    print(f"  EP t={tg:7.3f}: |lam/mu|={abs(r):.8f}  arg={np.degrees(np.angle(r)):+8.3f}deg")
print("--- eigen-Im events (both real; |ratio|=1 needs |lam|=|mu|) ---")
for sg,tg in EIM:
    l1,l2 = eigs(evalM(complex(sg,tg)))
    if abs(l1) < abs(l2): l1,l2 = l2,l1
    r = l1/l2
    print(f"  eIm t={tg:7.3f}: lam={l1.real:+.4f} mu={l2.real:+.4f}  |lam/mu|={abs(r):.6f}  sgn={np.sign(l1*l2):+.0f}")
print("--- seats (lam_land=+1 => |lam/mu| = 1/|mu_comp| = the modulus gap) ---")
for z in ZEROS:
    s = complex(0.25, z/2); M = evalM(s)
    tr = M[0,0]+M[1,1]; det = M[0,0]*M[1,1]-M[0,1]*M[1,0]
    mu = tr - 1.0
    print(f"  seat z={z:7.3f} t={z/2:6.2f}: |lam/mu|=1/|mu|={1/abs(mu):.6f}  |mu|={abs(mu):.6f}  arg_mu={np.degrees(np.angle(mu)):+7.2f}")

print("\n=== adjoint-margin field: ||lam|-|mu|| over the strip ===")
best = []
for sg in np.linspace(0.20, 0.70, 11):
    for tg in np.linspace(5, 68, 22):
        l1,l2 = eigs(evalM(complex(sg,tg)))
        m = abs(abs(l1)-abs(l2)) / max(abs(l1),abs(l2),1e-12)
        best.append((m, sg, tg, l1, l2))
best.sort()
print("min-margin points (closest to the Ad unit circle |lam|=|mu|):")
for m,sg,tg,l1,l2 in best[:12]:
    print(f"  |lam|-|mu| rel={m:.4f}  sigma={sg:.3f} t={tg:6.2f}  lam={l1.real:+.3f}{l1.imag:+.3f}i mu={l2.real:+.3f}{l2.imag:+.3f}i")
big = [x for x in best if abs(x[0])]
print(f"\nfield: median rel margin {np.median([b[0] for b in best]):.4f}, "
      f"min {best[0][0]:.4f}, max {best[-1][0]:.4f}")
print("\n=== sign-opposite real pairs (lam=-mu route, Im free) ===")
# near eigen-Im locus only real pairings occur; report ratio sign/arg on grid minima
for m,sg,tg,l1,l2 in best[:6]:
    print(f"  sigma={sg:.3f} t={tg:6.2f}: lam/mu={l1/l2:+.4f}  Im-lam={l1.imag:+.3f} Im-mu={l2.imag:+.3f}")
