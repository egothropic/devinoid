# B-EIGEN-LATTICE — what IS spec(B)? kernel dim, eigenvector structure,
# and does the top-K product recover det(I−B)?
import numpy as np
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

M, N = 60, ns_[-1]          # 61 nodes, orbit truncation
z = nodes; ns = ns_

def Bmat(s):
    Bm = np.empty((61,61), dtype=complex)
    for i in range(61):
        y = 1.0/(z[i] + ns)                    # (N,)
        R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
        w = (z[i] + ns)**(-2.0*s)
        Bm[i] = w @ R
    return Bm

s = 0.5
B = Bmat(s)
w, V = np.linalg.eig(B)
o = np.argsort(-np.abs(w))
print("=== kernel / tail census at s=1/2 ===")
print(f"|λ| < 1e-12: {np.sum(np.abs(w)<1e-12)}   <1e-10: {np.sum(np.abs(w)<1e-10)}   <1e-8: {np.sum(np.abs(w)<1e-8)}")
print(f"top 12: {np.abs(w[o[:12]]).round(6)}")
print(f"tail band [1e-9,1e-14]: {np.sum((np.abs(w)<1e-9)&(np.abs(w)>1e-14))}")

print("\n=== does B kill the linear polynomials? ===")
ones = np.ones(61); zv = z.astype(complex)
for name, f in [("1⃗", ones), ("z⃗", zv), ("z²", zv**2), ("z³", zv**3)]:
    print(f"  ‖B·{name}‖∞ = {np.abs(B@f).max():.3e}")

print("\n=== partial product vs det ===")
d_true = np.linalg.det(np.eye(61)-B)
for K in [3, 5, 8, 12, 20, 30, 61]:
    lam = w[o[:K]]
    dK = np.prod(1-lam)
    print(f"  top-{K:2d} product = {abs(dK):.8f}   true |det| = {abs(d_true):.8f}   rel err {abs(abs(dK)-abs(d_true))/abs(d_true):.2e}")
print(f"  det(I−B) = {d_true:.8f}   |det| = {abs(d_true):.6f}")

print("\n=== eigenvector smoothness (top 4): are they function-samples? ===")
# continue v_k via barycentric interp_pts on a grid; smooth => Chebyshev-ish
ygrid = np.linspace(1e-4, 0.98, 8)
for k in range(4):
    v = V[:,o[k]]
    if np.linalg.norm(v.real) > np.linalg.norm(v.imag): v = v.real/v.real[0]
    else: v = v/v[0]
    # fit degree-8 poly via least squares on the 61 samples
    deg8 = np.polyfit(z, v.real, 8)
    resid = np.abs(v.real - np.polyval(deg8, z)).max()
    deg20 = np.polyfit(z, v.real, 20)
    resid20 = np.abs(v.real - np.polyval(deg20, z)).max()
    print(f"  λ_{k}={w[o[k]]:.6f}   deg-8 fit resid {resid:.2e}   deg-20 resid {resid20:.2e}")

print("\n=== eigenvalue s-motion: which λ approaches 1, and does it wind? ===")
for tt in [0, 10, 20, 30, 40, 54, 70, 100]:
    Bt = Bmat(0.25+1j*tt)
    wt = np.linalg.eigvals(Bt)
    d1 = np.abs(1-wt); j0 = np.argmin(d1)
    print(f"  s=.25+{tt:3d}i  min|1−λ|={d1[j0]:.4f}   λ*={wt[j0]:.4f}   #|λ|>0.1: {np.sum(np.abs(wt)>0.1)}")
