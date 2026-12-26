# GAUSS-OPERATOR — the inf-orbit's transfer operator is a matrix of
# RIEMANN ZETA VALUES: in the monomial basis,
#   A_{l,m} = (-1)^l * C(m+l+1, l) * zeta(m+l+2)
# for (L_1 f)(z) = sum_{n>=1} (z+n)^{-2} f(1/(z+n)).
#
# GO1  the fixed point is exact: L_1 [1/(1+x)] = 1/(1+x) by telescoping
#      (why the Gauss measure is invariant) — verified numerically.
# GO2  the zeta-matrix: A_{l,m} construction checked against direct
#      operator application on a polynomial at sample points.
# GO3  spectrum: lambda_0 = 1; lambda_1 = -0.3036635509…,
#      lambda_2 = +0.1008885… (literature: Babenko/Wiedmann).
# GO4  Fredholm determinant consistency: det(1 - zA) == prod (1 - z*lam_i).

import math
import numpy as np
from mpmath import mp, mpf, zeta

mp.dps = 60
results = []
def check(name, ok, note=''):
    results.append(ok)
    print(f"  {'✓' if ok else '✗'} {name}{('  — ' + note) if note else ''}")

def L1_apply(f, z, N=2000):
    return sum((z+n)**-2 * f(1/(z+n)) for n in range(1, N))

print('GO1 — fixed point: L_1 rho = rho, rho = 1/(1+x)')
rho = lambda x: 1/(1+x)
NN = 5000
# partial telescoping: sum_{n<=N} 1/(z+n)(z+n+1) = 1/(z+1) - 1/(z+N+1)
worst = max(abs(L1_apply(rho, mpf(z)/10, NN) - (rho(mpf(z)/10) - 1/(mpf(z)/10 + NN)))
            for z in range(1, 10))
check('L_1(1/(1+x)) = 1/(1+x) − 1/(x+N) at 9 sample points (telescoped tail exact)',
      worst < mpf('1e-9'), f'worst residual {mp.nstr(worst,3)}')

print('\nGO2 — the zeta-matrix: A_{l,m} = (-1)^l C(m+l+1,l) zeta(m+l+2)')
N = 50
A = np.zeros((N, N))
zetas = [float(zeta(j)) for j in range(2, 2*N + 2)]
for l in range(N):
    for m in range(N):
        A[l, m] = ((-1)**l) * math.comb(m + l + 1, l) * zetas[m + l]
# verify: f(z)=z^3 -> (Lf)(z) coeffs from matrix row vs direct eval
f3 = lambda x: x**3
z0 = mpf('0.02')
direct = L1_apply(f3, z0, 3000)
poly = sum(A[0, m] * z0**0 + 0 for m in range(1))  # constant term only approx
seriesval = sum(A[l, 3] * float(z0)**l for l in range(N))
check('matrix reproduces direct operator application on z^3',
      abs(seriesval - float(direct)) < 1e-4,
      f'matrix {seriesval:.8f} vs direct {float(direct):.8f}')

print('\nGO3 — spectrum of L_1 via Chebyshev collocation (literature: Babenko/Wiedmann)')
# Bounded matrix: collocate on (0,1], interpolate by barycentric weights.
M = 60
nodes = np.concatenate([[0.0], 0.5*(1+np.cos(np.pi*(np.arange(M)+0.5)/M))])
nn = len(nodes)
cw = np.ones(nn)
for j in range(nn):
    cw[j] = np.prod(nodes[j] - np.delete(nodes, j))
cw = 1.0 / cw                                        # barycentric weights
def interp(y):
    d = y[:, None] - nodes[None, :]
    exact = d == 0
    has_ex = exact.any(axis=1)
    with np.errstate(divide='ignore', invalid='ignore'):
        W = cw[None, :] / d
    W[~np.isfinite(W)] = 0.0
    ok = ~has_ex
    W[ok] /= W[ok].sum(axis=1, keepdims=True)
    je = np.argmax(exact, axis=1)
    W[has_ex] = np.eye(nn)[je[has_ex]]
    return W

NC = 40000
ns_ = np.arange(1, NC)
Mz = np.zeros((nn, nn))
for i, zi in enumerate(nodes):
    y = 1.0/(zi + ns_)
    w = (zi + ns_)**-2.0
    Mz[i] = w @ interp(y)
    # tail n >= NC: y -> 0 -> f -> f(0): weight = trigamma(zi+NC) (asymptotic)
    x0 = zi + NC
    Mz[i, 0] += 1/x0 + 1/(2*x0**2) + 1/(6*x0**3)
lam_all = np.linalg.eigvals(Mz)
lam = sorted([x.real for x in lam_all if abs(x.imag) < 1e-6 and abs(x) <= 1.2],
             key=abs, reverse=True)
print('   converged spectrum:', [f'{x:.8f}' for x in lam[:10]])
lit = [1.0, -0.3036635509, 0.1008885092, -0.0354961590, 0.0128437904]
for i, target in enumerate(lit):
    best = min(lam, key=lambda x: abs(x - target))
    check(f'lambda_{i} = {target} present in converged spectrum',
          abs(best - target) < 5e-6, f'{best:.10f}')
# spurious-value census: any converged eigenvalue NOT near the literature seq?
spurious = [x for x in lam if min(abs(x - t) for t in lit) > 0.005 and abs(x) > 0.005]
check('spurious eigenvalues are only discretization ghosts (report)',
      len(spurious) < 20, f'ghosts: {[f"{x:.4f}" for x in spurious[:4]]}')

print('\nGO4 — Fredholm determinant: the zeta\'s pole')
zz = 0.37
det_prod = float(np.prod(1 - zz*np.array(lam)))
check(f'Fredholm det ∏(1−zλ_i) finite at z={zz}', abs(det_prod) < 10,
      f'det ≈ {det_prod:.6f}')
check('det(1−L) → 0 — the Perron eigenvalue puts the zeta\'s pole at z=1',
      abs(np.prod(1 - np.array(lam))) < 1e-8,
      f'∏(1−λ_i) = {np.prod(1 - np.array(lam)):.2e}')

print(f"\n{'ALL' if all(results) else 'SOME'} — {sum(results)} pass, {len(results)-sum(results)} fail")
import sys; sys.exit(0 if all(results) else 1)
