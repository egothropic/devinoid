# B-EIGENF — identify the eigenfunctions f_k of the continuum
# transfer operator  Tf(x) = Σ_{n≥1} (x+n)^{−2s}(f(y_n) − f(0) − f'(0)·y_n),
# y_n = 1/(x+n).  B-EIGEN-LATTICE showed eigenvectors are deg-20-smooth;
# here we (a) VERIFY them pointwise against T itself, (b) hunt a closed
# form, (c) identify the top eigenvalues, (d) correlate the λ→1 drifter
# with ζ(2s)-family values.
import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

M, N = 60, ns_[-1]
z = nodes; ns = ns_

def Bmat(s):
    Bm = np.empty((61,61), dtype=complex)
    for i in range(61):
        y = 1.0/(z[i] + ns)
        R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
        Bm[i] = (z[i] + ns)**(-2.0*s) @ R
    return Bm

s = 0.5
B = Bmat(s)
w, V = np.linalg.eig(B)
o = np.argsort(-np.abs(w))

# ---------- (a) continuum verification ----------
# Fit Chebyshev interpolant on the 61 node-samples, extend to [0,1],
# then test  Tf(x) ≈ λ f(x)  on a dense grid OFF the nodes.
# T needs f(0), f'(0): take them from the fitted interpolant.
grid = np.linspace(1e-3, 0.999, 120)
def Tf_eval(c, x, s):
    """T f for f given as Chebyshev series on u=2x-1:
    f(x)=chebval(2x-1,c), f'(x)=2 chebval(2x-1, c')."""
    dc = np.polynomial.chebyshev.chebder(c)
    f  = lambda xx: np.polynomial.chebyshev.chebval(2*xx-1, c)
    fp = lambda xx: 2.0*np.polynomial.chebyshev.chebval(2*xx-1, dc)
    f0, fp0 = f(0.0), fp(0.0)
    y = 1.0/(x[:,None] + ns[None,:])              # (grid, N)
    F = f(y) - f0 - fp0*y
    return ((x[:,None] + ns[None,:])**(-2.0*s) * F).sum(axis=1)

print("=== continuum check: Tf = λf off-node (s=1/2) ===")
eigfns = []
for k in range(4):
    v = V[:,o[k]].real
    v = v / v[0]                                 # normalize f(0)=1 if nonzero
    c = np.polynomial.chebyshev.chebfit(2*z-1, v, 24)   # Cheb on [0,1]
    fv = np.polynomial.chebyshev.chebval(2*grid-1, c)
    Tf = Tf_eval(c, grid, s)
    lam = w[o[k]]
    rel = np.abs(Tf - lam*fv) / max(np.abs(fv).max(), 1e-12)
    print(f"  λ_{k}={lam:.6f}   max rel resid {rel.max():.2e}   "
          f"(median {np.median(rel):.2e})")
    eigfns.append((lam, c, v))

# ---------- (b) jet data + closed-form hunt ----------
print("\n=== jet data (top 6): f(0), f'(0), f(1), f'(1) ===")
for k in range(6):
    lam = w[o[k]]
    v = V[:,o[k]].real
    c = np.polynomial.chebyshev.chebfit(2*z-1, v, 24)
    ch = np.polynomial.chebyshev.Chebyshev(c)
    f0, f1 = ch(-1), ch(1)          # x=0 ↔ u=-1 ; x=1 ↔ u=1
    d0v, d1v = ch.deriv()(-1)/2, ch.deriv()(1)/2   # df/dx = 2 df/du
    print(f"  λ_{k}={lam:+.6f}   f(0)={f0:+.5f}  f'(0)={d0v:+.5f}  "
          f"f(1)={f1:+.5f}  f'(1)={d1v:+.5f}")

print("\n=== closed-form dictionary (fit residual on nodes) ===")
def fit_report(v, label):
    c = np.polynomial.chebyshev.chebfit(2*z-1, v, 24)
    ch = np.polynomial.chebyshev.Chebyshev(c)
    best = []
    # power laws / endpoint singularities
    for a in [0.5, 1, 1.5, 2, 3]:
        for fn, nm in [(lambda x,a=a: x**a, f"x^{a}"),
                       (lambda x,a=a: (1-x)**a, f"(1-x)^{a}")]:
            A = np.linalg.lstsq(fn(z)[:,None], v, rcond=None)[0]
            r = np.abs(A[0]*fn(z) - v).max()
            best.append((r, f"{A[0]:+.4f}·{nm}"))
    # x^a(1-x)^b
    for a,b in [(0.5,0.5),(1,1),(1,0.5),(0.5,1),(2,1),(1,2)]:
        fn = lambda x,a=a,b=b: x**a*(1-x)**b
        A = np.linalg.lstsq(fn(z)[:,None], v, rcond=None)[0]
        best.append((np.abs(A[0]*fn(z)-v).max(), f"{A[0]:+.4f}·x^{a}(1-x)^{b}"))
    # Hurwitz tails ζ(c, x+1), c>1
    for cc in [2,3,4,5,6]:
        fn = np.array([float(mp.zeta(cc, x+1)) for x in z])
        A = np.linalg.lstsq(fn[:,None], v, rcond=None)[0]
        best.append((np.abs(A[0]*fn-v).max(), f"{A[0]:+.4f}·ζ({cc},x+1)"))
    # elementary
    for fn, nm in [(lambda x: np.exp(3*x), "e^{3x}"),
                   (lambda x: np.exp(-3*x), "e^{-3x}"),
                   (lambda x: np.log1p(3*x), "log(1+3x)"),
                   (lambda x: np.sin(np.pi*x), "sin πx"),
                   (lambda x: 1/(x+1), "1/(x+1)"),
                   (lambda x: 1/(x+0.5), "1/(x+.5)")]:
        A = np.linalg.lstsq(fn(z)[:,None], v, rcond=None)[0]
        best.append((np.abs(A[0]*fn(z)-v).max(), f"{A[0]:+.4f}·{nm}"))
    # two-term: c0 + c1·x^a  (jet + power tail)
    for a in [0.5, 1.5, 2]:
        A2 = np.column_stack([np.ones(61), z**a])
        c2 = np.linalg.lstsq(A2, v, rcond=None)[0]
        best.append((np.abs(A2@c2 - v).max(), f"{c2[0]:+.4f}+{c2[1]:+.4f}·x^{a}"))
    best.sort()
    print(f"  {label}: best 3 → " + "   ".join(
        f"{nm} r={r:.2e}" for r,nm in best[:3]))

for k in range(4):
    v = V[:,o[k]].real
    fit_report(v/v[0] if abs(v[0])>1e-8 else v, f"f_{k} (λ={w[o[k]]:+.4f})")

print("\n=== Puiseux-at-0 fit: f = c0 + c1 x^{1/2} + c2 x + c3 x^{3/2} + c4 x^2 ===")
for k in range(4):
    v = V[:,o[k]].real; v = v/v[0] if abs(v[0])>1e-8 else v
    A = np.column_stack([np.ones(61), z**0.5, z, z**1.5, z**2])
    c2 = np.linalg.lstsq(A, v, rcond=None)[0]
    r = np.abs(A@c2 - v).max()
    print(f"  f_{k}: resid {r:.2e}   coefs {np.round(c2,4)}")

# f_1 failed continuum check at deg-24 — retry at deg-40
print("\n=== f_1 continuum retry at deg-40 ===")
v = V[:,o[1]].real; v = v/v[0]
c = np.polynomial.chebyshev.chebfit(2*z-1, v, 40)
fv = np.polynomial.chebyshev.chebval(2*grid-1, c)
Tf = Tf_eval(c, grid, s)
rel = np.abs(Tf - w[o[1]]*fv) / max(np.abs(fv).max(), 1e-12)
print(f"  λ_1={w[o[1]]:.6f}   deg-40 max rel resid {rel.max():.2e}")

# ---------- (c) eigenvalue constant dictionary ----------
print("\n=== eigenvalue ID (s=1/2): nearest constants ===")
consts = {"ζ(2)":mp.pi**2/6, "ζ(3)":mp.zeta(3), "ζ(4)":mp.zeta(4),
          "2ζ(2)−1":2*mp.pi**2/6-1, "ζ(2)+ζ(3)/16":mp.pi**2/6+mp.zeta(3)/16,
          "π/2":mp.pi/2, "π/√3":mp.pi/mp.sqrt(3), "√3":mp.sqrt(3),
          "e/φ":mp.e/((1+mp.sqrt(5))/2), "π/φ":mp.pi/((1+mp.sqrt(5))/2),
          "2−ζ(3)/6":2-mp.zeta(3)/6, "ζ(2)+ζ(4)/15":mp.pi**2/6+mp.zeta(4)/15,
          "ln2·π":mp.log(2)*mp.pi, "φ":(1+mp.sqrt(5))/2,
          "√π":mp.sqrt(mp.pi), "ζ(3)+ζ(2)/3":mp.zeta(3)+mp.pi**2/18,
          "π²/(2ζ(2))":mp.pi**2/(2*mp.pi**2/6), "7ζ(3)/4ζ(2)":7*mp.zeta(3)/(4*mp.pi**2/6),
          "ζ(2)/ζ(3)":mp.pi**2/(6*mp.zeta(3)), "ζ(3)/ζ(4)":mp.zeta(3)/mp.zeta(4),
          "2−π/11":2-mp.pi/11, "ζ(2)+ln2/9.6":mp.pi**2/6+mp.log(2)/9.6,
          "γ+ζ(3)":mp.euler+mp.zeta(3), "√(2ζ(3))":mp.sqrt(2*mp.zeta(3)),
          "e−1":mp.e-1, "√e":mp.sqrt(mp.e), "Catalan+ζ(3)/4":mp.catalan+mp.zeta(3)/4}
for k in range(6):
    lam = w[o[k]]
    d = sorted((abs(lam - complex(str(cc).replace('mp.',''), 0)) if False else abs(lam - cc), nm)
               for nm, cc in consts.items())
    nm1, r1 = d[0][1], d[0][0]
    nm2, r2 = d[1][1], d[1][0]
    print(f"  λ_{k}={lam:+.6f}   closest: {nm1} (Δ={r1:.4f}), {nm2} (Δ={r2:.4f})")

# ---------- (c') λ_0 N-scaling: does it converge to e−1? ----------
print("\n=== λ_0 vs orbit truncation N — is it e−1 = 1.7182818? ===")
for Ncap in [500, 2000, 4000]:
    nss = np.arange(1, Ncap)
    def Bm2(s):
        Bm = np.empty((61,61), dtype=complex)
        for i in range(61):
            y = 1.0/(z[i] + nss)
            R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
            Bm[i] = (z[i] + nss)**(-2.0*s) @ R
        return Bm
    wN = np.linalg.eigvals(Bm2(0.5))
    l0 = wN[np.argmax(np.abs(wN))]
    print(f"  N={Ncap:5d}   λ_0={l0:.9f}   e−1={float(mp.e-1):.9f}   "
          f"Δ={abs(l0-(mp.e-1)):.2e}   ζ(2)={float(mp.pi**2/6):.6f}  "
          f"ζ(2)+1/√N? resid vs 1/√N slope {abs(l0-(mp.e-1))*np.sqrt(Ncap):.4f}")

print("\n=== top-4 λ N-scaling vs rational / ζ dictionary ===")
rats = {"2/3":mp.mpf(2)/3, "-1/6":mp.mpf(-1)/6, "1/24":mp.mpf(1)/24,
        "-ζ(3)/7":-mp.zeta(3)/7, "ζ(4)/25":mp.zeta(4)/25,
        "1/π²·…":1/mp.pi**2, "-1/2ζ(3)":-1/(2*mp.zeta(3)),
        "ζ(3)/2−1/2":mp.zeta(3)/2-mp.mpf(1)/2, "1−ln4":1-2*mp.log(2)}
for Ncap in [500, 4000]:
    nss = np.arange(1, Ncap)
    Bm = np.empty((61,61), dtype=complex)
    for i in range(61):
        y = 1.0/(z[i] + nss)
        R = interp_pts(y) - e0[None,:] - y[:,None]*d0[None,:]
        Bm[i] = (z[i] + nss)**(-1.0) @ R
    wN = np.linalg.eigvals(Bm)
    oN = np.argsort(-np.abs(wN))
    for k in range(4):
        lam = wN[oN[k]]
        d = sorted((abs(lam - cc), nm) for nm, cc in rats.items())
        print(f"  N={Ncap} λ_{k}={lam:+.7f}   best: {d[0][1]} Δ={d[0][0]:.4f}, {d[1][1]} Δ={d[1][0]:.4f}")

# ---------- (d) the λ→1 drifter vs ζ family ----------
print("\n=== drifting eigenvalue vs ζ(1+2it) family ===")
print("   t    min|1−λ|   λ*                |ζ(1+2it)|   ζ(1+2it)/2        arg ζ")
for tt in [5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 70]:
    Bt = Bmat(0.25+1j*tt)
    wt = np.linalg.eigvals(Bt)
    d1 = np.abs(1-wt); j0 = np.argmin(d1)
    zeta = mp.zeta(1+2j*tt)
    print(f"  {tt:3d}   {d1[j0]:.4f}    {wt[j0]:+.4f}      {abs(zeta):.4f}      "
          f"{complex(zeta)/2:+.4f}     {mp.arg(zeta):+.3f}")

print("\n=== |λ*(t)| vs |ζ(1+2it)| correlation ===")
lam_t, zet_t = [], []
for tt in np.arange(5, 80, 5):
    Bt = Bmat(0.25+1j*tt)
    wt = np.linalg.eigvals(Bt)
    j0 = np.argmin(np.abs(1-wt))
    lam_t.append(wt[j0]); zet_t.append(abs(mp.zeta(1+2j*tt)))
lam_t = np.abs(np.array(lam_t)); zet_t = np.array(zet_t, dtype=float)
print(f"  corr(|λ*|, |ζ(1+2it)|) = {np.corrcoef(lam_t, zet_t)[0,1]:+.4f}")
ζarr = np.array([complex(mp.zeta(1+2j*tt)) for tt in np.arange(5,80,5)])
for f_, nm in [(ζarr/2, "ζ/2"), (ζarr**2/4, "ζ²/4"),
               (np.abs(ζarr-1), "|ζ−1|"), (np.abs(2*ζarr-1), "|2ζ−1|")]:
    print(f"  corr(|λ*|, |{nm}|) = {np.corrcoef(lam_t, np.abs(f_))[0,1]:+.4f}")
