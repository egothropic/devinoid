# E-PRIME — the surviving factor det₂ = ζ(2s)·E'.  Four tests:
#  (A) N-scaling: det₂'s zero → ρ/2 as orbit-depth N grows (theorem-shaped?)
#  (B) E' zero-free scan over (σ,t) — are det₂'s zeros EXACTLY ζ's?
#  (C) 2×2 decomposition at the seat — which moment vanishes
#  (D) null vector of I−L_full at a seat — identify the eigenfunction
import numpy as np, mpmath as mp
mp.mp.dps = 30

# --- grid (self-contained copy of THE-CARDINAL-ZETA header, parametric in N) ---
M = 60
nodes = np.concatenate([[0.0],
        0.5 * (1 + np.cos(np.pi * (np.arange(M) + 0.5) / M))])
nn = len(nodes)
cw = 1.0 / np.array(
    [np.prod(nodes[j] - np.delete(nodes, j)) for j in range(nn)])
W = cw[None, :] / cw[:, None]; DX = nodes[:, None] - nodes[None, :]
with np.errstate(divide='ignore', invalid='ignore'):
    D = W / DX
np.fill_diagonal(D, 0.0); D[~np.isfinite(D)] = 0.0
np.fill_diagonal(D, -D.sum(axis=1))
d0 = D[0, :]; e0 = np.zeros(nn); e0[0] = 1.0
z = nodes

def interp_pts(y):
    dd = y[:, None] - nodes[None, :]
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw[None, :] / dd
    A[~np.isfinite(A)] = 0.0
    return A / A.sum(axis=1, keepdims=True)

def build(s, N):
    """Return (L_interp, U2[N×2], Vt[2×N], L_full) for orbit depth N."""
    ns = np.arange(1, N + 1)
    L = np.empty((nn, nn), complex)
    for i in range(nn):
        y = 1.0 / (z[i] + ns)
        w = (z[i] + ns) ** (-2.0 * s)
        L[i] = w @ interp_pts(y)
    t2  = np.array([complex(mp.zeta(2*s,   zi + N + 1)) for zi in z])
    t2p = np.array([complex(mp.zeta(2*s+1, zi + N + 1)) for zi in z])
    U2 = np.column_stack([t2, t2p]); Vt = np.vstack([e0, d0])
    return L, U2, Vt, L + U2 @ Vt

def det2(s, N):
    L, U2, Vt, Lf = build(s, N)
    M2 = Vt @ np.linalg.solve(np.eye(nn) - L, U2)
    return np.linalg.det(np.eye(2) - M2), M2

print("="*74)
print("(A)  N-SCALING — does det₂'s zero converge to ρ/2?")
print("="*74)
seat1 = float(mp.zetazero(1).imag) / 2        # 7.067357…
for N in [500, 1000, 2000, 4000]:
    ts = np.linspace(seat1 - 0.15, seat1 + 0.15, 121)
    vals = np.array([abs(det2(0.25 + 1j*t, N)[0]) for t in ts])
    i0 = int(np.argmin(vals))
    # refine: 3-point parabolic on log|det2| if interior
    tm = ts[i0]
    if 0 < i0 < 120:
        y0,y1,y2 = np.log(vals[i0-1]), np.log(vals[i0]), np.log(vals[i0+1])
        dt = ts[1]-ts[0]; sh = 0.5*(y0-y2)/(y0-2*y1+y2)
        tm = ts[i0] + sh*dt
    print(f"  N={N:5d}:  min|det₂|={vals[i0]:.3e}  zero at t≈{tm:.5f}  "
          f"Δ(t−ρ/2)={tm-seat1:+.5f}")

print()
print("="*74)
print("(B)  E'(s)=det₂/ζ(2s) zero-free scan  (σ×t grid, N=4000)")
print("="*74)
minE, minloc = 1e9, None
for sg in [0.05, 0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45]:
    row = []
    for tt in np.arange(1.0, 20.5, 1.0):
        s = sg + 1j*tt
        d2, _ = det2(s, 4000)
        zt = complex(mp.zeta(2*s))
        e = abs(d2/zt) if abs(zt) > 1e-14 else np.nan
        row.append(e)
        if np.isfinite(e) and e < minE: minE, minloc = e, s
    print(f"  σ={sg:.2f}: |E'| range [{min(row):.4f}, {max(row):.4f}]")
print(f"  GLOBAL min |E'| = {minE:.4f} at s={minloc}")
print("  (nonvanishing + bounded ⟹ det₂ zeros ⊆ ζ zeros, in-strip)")

print()
print("="*74)
print("(C)  2×2 decomposition AT the seat  s = 1/4 + iρ₁/2,  N=4000")
print("="*74)
s = 0.25 + 1j*seat1
d2, M2 = det2(s, 4000)
print(f"  M' = [[{M2[0,0]:+.5f}, {M2[0,1]:+.5f}],")
print(f"        [{M2[1,0]:+.5f}, {M2[1,1]:+.5f}]]")
print(f"  (1−M11)      = {1-M2[0,0]:+.3e}")
print(f"  (1−M22)      = {1-M2[1,1]:+.3e}")
print(f"  M12·M21      = {M2[0,1]*M2[1,0]:+.3e}")
print(f"  det₂         = {d2:+.3e}")
print(f"  ζ(2s)        = {complex(mp.zeta(2*s)):+.3e}")
# walk ACROSS the seat: does 1−M11 cross zero linearly with ζ?
print("  |1−M11| and |det₂| across the seat (t−ρ/2):")
for dt in [-0.05, -0.02, -0.01, 0.0, 0.01, 0.02, 0.05]:
    dd, MM = det2(s + 1j*dt, 4000)
    zz = complex(mp.zeta(2*(s+1j*dt)))
    print(f"   Δt={dt:+.2f}: 1−M11={1-MM[0,0]:+.3e}  M12M21={MM[0,1]*MM[1,0]:+.3e}"
          f"  det₂={dd:+.3e}  ζ={zz:+.3e}")

print()
print("="*74)
print("(D)  NULL VECTOR of I−L_full at the seat — what eigenfunction?")
print("="*74)
L, U2, Vt, Lf = build(s, 4000)
A = np.eye(nn) - Lf
# smallest singular vector
U_, S_, Vh = np.linalg.svd(A)
v = Vh[-1].conj()
print(f"  σ_min = {S_[-1]:.3e}   σ_{'{−2}'} = {S_[-2]:.3e}  (gap {S_[-2]/S_[-1]:.0f}×)")
# is the null vector smooth? fit poly deg-15
V = np.polynomial.chebyshev.chebvander(2*z-1, 15)
coef, *_ = np.linalg.lstsq(V, v, rcond=None)
fitres = np.linalg.norm(v - V@coef)/np.linalg.norm(v)
print(f"  |v − polyfit₁₅|/|v| = {fitres:.2e}")
# candidate identifications
cands = {
  "1/(1+x) (Gauss)": 1.0/(1+z),
  "ζ(2s,x+1) (tail fn)": np.array([complex(mp.zeta(2*s, xi+1)) for xi in z]),
  "ζ(2s,x+1)/ζ-scaled": None,
  "x^a power": z.astype(complex)**(-0.5),
  "1+x·…": 1+z.astype(complex)*0.0,
}
for nm, f in cands.items():
    if f is None: continue
    f = np.asarray(f, complex)
    if np.linalg.norm(f) < 1e-30: continue
    f = f/np.linalg.norm(f); vv = v/np.linalg.norm(v)
    # best scalar alignment
    c = (f.conj() @ vv)
    resid = np.linalg.norm(vv - c*f)
    print(f"  vs {nm:24s}: |v − c·f| = {resid:.3e}")
# jet of v
print(f"  v(0)={v[0]:+.4f}  v'(0)={d0@v:+.4f}")
