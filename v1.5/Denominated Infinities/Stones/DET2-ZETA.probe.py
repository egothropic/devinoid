# DET2-ZETA — is det₂ literally ζ(2s)·E'? and WHY — the tail≈ker(B) mechanism
# Probe: (1) fine zero-scan of det₂ vs {ρ/2}; (2) E' = det₂/ζ(2s) bounded & nonvanishing;
# (3) mechanism: tail_{2s} ≈ α·1⃗ + β·z⃗ (lives near ker B) — the resolvent sees the jet.
import numpy as np, mpmath as mp
mp.mp.dps = 30

exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
z = nodes; N = len(ns_)

def parts(s):
    Bm = np.empty((61,61),complex); L = np.empty((61,61),complex)
    u = np.zeros(61,complex); vv = np.zeros(61,complex)
    for i in range(61):
        y = 1.0/(z[i] + ns_); wgt = (z[i]+ns_)**(-2.0*s)
        C = interp_pts(y)
        Bm[i] = wgt @ (C - e0[None,:] - y[:,None]*d0[None,:])
        L[i]  = wgt @ C
        u[i]  = wgt.sum(); vv[i] = (wgt*y).sum()
    # tails: Σ_{n>N}(z+n)^{-2s} = ζ(2s, z+N+1)
    t2  = np.array([complex(mp.zeta(2*s,   zi+N+1)) for zi in z])
    t2p = np.array([complex(mp.zeta(2*s+1, zi+N+1)) for zi in z])
    return Bm, L, u, vv, t2, t2p

def det2(s, ret_M=False):
    Bm, L, u, vv, t2, t2p = parts(s)
    I = np.eye(61)
    U2 = np.column_stack([t2, t2p]); Vt = np.vstack([e0, d0])
    M2 = Vt @ np.linalg.solve(I - L, U2)
    d2 = np.linalg.det(np.eye(2) - M2)
    return (d2, M2) if ret_M else d2

print("="*72)
print("(1)  det₂ zero-location vs {ρ/2} — fine scan, seat line σ=1/4")
print("="*72)
rhos = [complex(mp.zetazero(n)) for n in range(1,4)]
for r in rhos:
    seat = r.imag/2
    # scan for local min of |det2| in a ±0.3 window
    ts = np.linspace(seat-0.3, seat+0.3, 61)
    vals = np.array([abs(det2(0.25+1j*t)) for t in ts])
    i0 = int(np.argmin(vals))
    print(f"  ρ/2={seat:9.5f}:  min|det₂|={vals[i0]:.3e} at t={ts[i0]:.4f}  "
          f"(Δt={ts[i0]-seat:+.4f})   neighbors {vals[max(0,i0-1)]:.3e}/{vals[min(60,i0+1)]:.3e}")

print()
print("="*72)
print("(2)  E'(s) = det₂/ζ(2s) — holomorphic nonvanishing check")
print("="*72)
print("  (sweep t along σ=1/4; |E'| should stay bounded, bounded-away-from-0,")
print("   smooth through the seats)")
for tt in np.arange(1.0, 16.0, 1.0):
    s = 0.25 + 1j*tt
    d2 = det2(s)
    zt = complex(mp.zeta(2*s))
    print(f"  t={tt:5.2f}  |det₂|={abs(d2):9.4f}  |ζ(2s)|={abs(zt):8.4f}  "
          f"|E'|={abs(d2/zt) if abs(zt)>1e-12 else float('nan'):9.4f}")
print("  off-line check σ=0.35 (ζ zeros still at Re(2s)=½? no — seats only on σ=¼):")
for tt in np.arange(4.0, 16.0, 2.0):
    s = 0.35 + 1j*tt
    d2 = det2(s); zt = complex(mp.zeta(2*s))
    print(f"  t={tt:5.2f}  |det₂|={abs(d2):9.4f}  |ζ(2s)|={abs(zt):8.4f}  |E'|={abs(d2/zt):9.4f}")

print()
print("="*72)
print("(3)  MECHANISM: tail_{2s} decomposed on ker B = span{1⃗, z⃗}")
print("="*72)
s = 0.25 + 7.06j
Bm, L, u, vv, t2, t2p = parts(s)
one = np.ones(61); zz = z.astype(complex)
for nm, t in [("tail_{2s}", t2), ("tail_{2s+1}", t2p)]:
    A = np.column_stack([one, zz])
    coef, res, *_ = np.linalg.lstsq(A, t, rcond=None)
    rem = t - A @ coef
    print(f"  {nm}: |t|={np.linalg.norm(t):.3e}  α={coef[0]:+.4e}  β={coef[1]:+.4e}"
          f"  |residual|={np.linalg.norm(rem):.3e}  ({np.linalg.norm(rem)/np.linalg.norm(t)*100:.2f}%)")
print()
print("  Euler–Maclaurin prediction: tail_{2s}(i) = (zᵢ+N+1)^{1-2s}/(2s-1) + (zᵢ+N+1)^{-2s}/2 + …")
t_em = (z+N+1)**(1-2*s)/(2*s-1) + 0.5*(z+N+1)**(-2*s)
print(f"  |tail − EM₂| = {np.linalg.norm(t2-t_em):.3e}   |EM₂ − its {('{1,z}')} proj| —")
A = np.column_stack([one, zz])
coef, *_ = np.linalg.lstsq(A, t_em, rcond=None)
print(f"    EM₂ residual = {np.linalg.norm(t_em - A@coef):.3e}")
print()
print("  resolvent coupling: M' = [e0;d0]ᵀ·(1−L)⁻¹·U2 — what does S do to 1⃗,z⃗?")
I = np.eye(61)
Sone = np.linalg.solve(I - L, one); Sz = np.linalg.solve(I - L, zz)
print(f"  e0ᵀS1={e0@Sone:+.4f}  d0ᵀS1={d0@Sone:+.4f}   e0ᵀSz={e0@Sz:+.4f}  d0ᵀSz={d0@Sz:+.4f}")
d2, M2 = det2(s, ret_M=True)
print(f"  M' =\n{M2}")
print(f"  det₂ = {d2:+.6f}   ζ(2s) = {complex(mp.zeta(2*s)):+.6f}")
