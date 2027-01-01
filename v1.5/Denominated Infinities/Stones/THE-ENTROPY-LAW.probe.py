#!/usr/bin/env python3
"""THE-ENTROPY-LAW — is the radius law the entropy law?
For the Gauss-map transfer operator (weights (z+n)^{-2s}):
  ln lambda_max(sigma) = P(2 sigma)  the topological pressure
  kappa_lead = -d ln lambda_max / d sigma = 2 chi(mu_{2sigma})
             twice the Lyapunov exponent of the equilibrium state.
Predictions:
  lambda_max(1) = 1            (Gauss measure normalization)
  kappa_lead(sigma->1/2+) -> 2 * chi(Gauss) = pi^2/(3 ln 2) = 4.747
  ln lambda_max diverges as sigma -> 1/2+  (pressure singularity
                                = the trace-class boundary)
Independent chi: equilibrium state mu_t = u*w (right x left
eigenvector), chi = integral 2|log x| d mu over nodes.
"""
import numpy as np, mpmath as mp, json
mp.mp.dps = 50
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split('if __name__')[0])

NC = 300
PRED = mp.pi**2/(3*mp.log(2))          # = 2 * pi^2/(6 ln2) = 4.7470...
CHI_GAUSS = mp.pi**2/(6*mp.log(2))    # 2.3731

rows = []
for sg in [1.4, 1.3, 1.2, 1.1, 1.0, 0.9, 0.8, 0.7, 0.65, 0.60, 0.55, 0.52]:
    s = mp.mpc(sg, 0)
    L = np.array(Lmat(s, NC), dtype=complex)
    vals, vecs = np.linalg.eig(L)
    k = int(np.argmax(np.abs(vals)))
    lam = vals[k]
    u = vecs[:, k]                        # right PF eigenvector
    # left eigenvector
    valsT, vecsT = np.linalg.eig(L.T)
    kT = int(np.argmin(np.abs(valsT - lam)))
    w = np.conj(vecsT[:, kT])
    # equilibrium measure on collocation nodes: mu_i ~ u_i * w_i
    mu = np.real(u * w); mu = np.abs(mu); mu /= mu.sum()
    # chi = sum mu_i * log|G'(x_i)|,  G'(x) = -1/x^2 -> 2|log x|
    chi = float(np.sum(mu * 2*np.abs(np.log(np.maximum(nodes, 1e-15)))))
    rows.append(dict(sigma=sg, lam_abs=float(abs(lam)),
                     ln_lam=float(mp.log(abs(lam))), chi=chi))
    print(f'sig={sg:4.2f}  lam_max={abs(lam):10.6f}  ln={mp.log(abs(lam)):9.5f}'
          f'  chi(mu)={chi:7.4f}', flush=True)

# kappa_lead = -d ln lam / d sigma (numeric, centered)
print(f'\nENTROPY CHECK: prediction kappa -> {float(PRED):.4f}'
      f' (= 2*chi_Gauss = 2*{float(CHI_GAUSS):.4f})')
for i in range(1, len(rows)-1):
    kappa = -(rows[i-1]['ln_lam'] - rows[i+1]['ln_lam']) / \
            (rows[i-1]['sigma'] - rows[i+1]['sigma'])
    print(f"  sig={rows[i]['sigma']:4.2f}:  kappa_lead={kappa:6.3f}"
          f"   2*chi={2*rows[i]['chi']:6.3f}   ratio={kappa/(2*rows[i]['chi']):5.3f}")

json.dump(rows, open('THE-ENTROPY-LAW.pressure.json','w'), indent=1)
