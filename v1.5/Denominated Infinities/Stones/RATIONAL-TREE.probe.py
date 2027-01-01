# RATIONAL-TREE — the Neumann/tree-sum reading of tr M':
#   e0ᵀSã = Σ_k e0ᵀL^kã  =  weighted sum over the CF-orbit tree (rationals!)
#   ζ(2s)=0 ⟺ 1 + Σ_tree W·(ζ(2s,·+1)−1) + Σ_tree W'·(ζ(2s+1,·+1)−z) = 0
# Also: f_ρ ≈ c·S1⃗?  E'(s̄)=conj?  E' zero/pole scan on wider σ.
import numpy as np, mpmath as mp
mp.mp.dps = 30

exec(open('E-PRIME.probe.py').read().split('print("="*74)')[0])
one = np.ones(nn); zz = z.astype(complex)

print("="*74)
print("(1) NEUMANN: e0ᵀSã ≈ Σ_{k≥0} e0ᵀL^k·ã   (ã = a−1⃗, boundary-minus-ker)")
print("="*74)
s = 0.25 + 5j
L, U2, Vt, Lf = build(s, 4000)
S = np.linalg.inv(np.eye(nn) - L)
a  = np.array([complex(mp.zeta(2*s,   zi+1)) for zi in z])
ap = np.array([complex(mp.zeta(2*s+1, zi+1)) for zi in z])
ta, tap = a - one, ap - zz
direct = e0 @ S @ ta
run, w = 0.0, ta.copy()
for k in range(15):
    run += e0 @ w
    if k < 10 or k in (12, 14):
        print(f"   k={k:2d}: term={(e0@w):+.5e}   partial={run:+.6f}")
    w = L @ w
print(f"   direct e0ᵀSã = {direct:+.6f}   residual = {abs(run+0*0 - direct):.2e}")
print(f"   (term decay ⇒ effective spectral radius of L on this subspace)")

print()
print("="*74)
print("(2) THE TREE: e0ᵀL^kã as a sum over CF-words of length k")
print("="*74)
# At node 0: (Lf)(0) = Σ_n n^{-2s} f(1/n).  Iterate: a walk on the
# CF tree, weight product (z+n)^{-2s}, endpoint f(word-point).
# Verify k=2 against explicit word-sum:
k2_direct = e0 @ (L @ (L @ ta))
# explicit: Σ_{n1} n1^{-2s} · [interp at 1/n1 of (L ta)] — but L ta is a
# node-vector; its interp at y = barycentric evaluation:
def bary_eval(v, y):
    d = y - nodes
    with np.errstate(divide='ignore', invalid='ignore'):
        A = cw / d
    A[~np.isfinite(A)] = 0.0
    A = A / A.sum()
    return A @ v
Lta = L @ ta
expl = 0.0j
for n1 in range(1, 4000):
    expl += n1**(-2.0*s) * bary_eval(Lta, 1.0/n1)
print(f"   e0ᵀL²ã direct = {k2_direct:+.6f}   word-sum = {expl:+.6f}   Δ={abs(k2_direct-expl):.2e}")

print()
print("="*74)
print("(3) f_ρ ≈ c·S1⃗?  (tail is 1⃗-dominated ⇒ eigfn ≈ resolvent·uniform)")
print("="*74)
s = 0.25 + 1j*float(mp.zetazero(1).imag)/2
L, U2, Vt, Lf = build(s, 4000)
A_ = np.eye(nn) - Lf
U_, S_, Vh = np.linalg.svd(A_)
v = Vh[-1].conj(); v = v/np.linalg.norm(v)
S1 = np.linalg.solve(np.eye(nn) - L, one); S1 /= np.linalg.norm(S1)
c = S1.conj() @ v
print(f"   |f_ρ − c·S1⃗| = {np.linalg.norm(v - c*S1):.3e}")
print(f"   |f_ρ − c·1⃗ | = {np.linalg.norm(v - (one/np.linalg.norm(one))*(one.conj()@v/np.linalg.norm(one))):.3e}")
# jet of S1 for comparison
print(f"   S1(0)={S1[0]:+.4f}  (S1)'(0)={d0@S1:+.4f}")

print()
print("="*74)
print("(4) E' symmetries & wide scan")
print("="*74)
for s in [0.25+5j, 0.3+8j, 0.15+11j]:
    d2p,_ = det2(s, 4000); d2m,_ = det2(s.conjugate(), 4000)
    zp = complex(mp.zeta(2*s)); zm = complex(mp.zeta(2*s.conjugate()))
    Ep, Em = d2p/zp, d2m/zm
    print(f"   s={s}: E'(s)={Ep:+.4f}  conjE'(s̄)={np.conj(Em):+.4f}  Δ={abs(Ep-np.conj(Em)):.2e}")
print("   wide σ scan at t=8:  (E' poles? growth toward σ=½ expected — Maass)")
for sg in np.arange(-0.1, 0.75, 0.1):
    s = sg + 8j
    d2,_ = det2(s, 4000); zt = complex(mp.zeta(2*s))
    e = d2/zt if abs(zt)>1e-14 else complex(np.nan)
    print(f"   σ={sg:+.2f}: |E'|={abs(e):.4f}   arg E'={np.angle(e):+.3f}")
