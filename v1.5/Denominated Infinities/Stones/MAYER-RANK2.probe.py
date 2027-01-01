# MAYER-RANK2 — the defect is a rank-2 perturbation of the bare
# Mayer transfer operator:
#
#   B = L − u·e0ᵀ − v·d0ᵀ ,   uᵢ = Σ_n (zᵢ+n)^{-2s}, vᵢ = Σ_n (zᵢ+n)^{-2s-1}
#
# so by Weinstein–Aronszajn
#
#   det(I−B_s) = det(1−L_s) · det₂(I₂ + Vᵀ(1−L_s)⁻¹U),  U=[u v], Vᵀ=[e0; d0]
#
# bulk_ne_zero = (Mayer nonresonance) ∧ (finite 2×2 nondegeneracy).
# This probe: verify the factorization, locate which factor carries the
# near-vanishing, test det(1−L) against the first Maass parameters.
import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
z = nodes; ns = ns_

def BL(s):
    Bm = np.empty((61,61),complex); L = np.empty((61,61),complex)
    u = np.zeros(61,complex); vv = np.zeros(61,complex)
    for i in range(61):
        y = 1.0/(z[i] + ns); wgt = (z[i]+ns)**(-2.0*s)
        C = interp_pts(y)
        Bm[i] = wgt @ (C - e0[None,:] - y[:,None]*d0[None,:])
        L[i]  = wgt @ C
        u[i]  = wgt.sum(); vv[i] = (wgt*y).sum()
    return Bm, L, u, vv

print("=== (1) B = L − rank2, exact at machine level ===")
for s in [0.5, 0.25+10j]:
    Bm, L, u, vv = BL(s)
    rec = L - np.outer(u, e0) - np.outer(vv, d0)
    print(f"  s={s}: ‖B − (L − u e0ᵀ − v d0ᵀ)‖∞ = {np.abs(Bm-rec).max():.2e}")

print("\n=== (2) Weinstein–Aronszajn det factorization ===")
for s in [0.5, 0.25+10j, 0.25+25j, 0.75+30j, 0.5+54j]:
    Bm, L, u, vv = BL(s)
    I = np.eye(61)
    M2 = np.vstack([e0, d0]) @ np.linalg.solve(I - L, np.column_stack([u, vv]))
    detW = np.linalg.det(I - L) * np.linalg.det(np.eye(2) + M2)
    detB = np.linalg.det(I - Bm)
    print(f"  s={str(s):>11}: detB/W-A = {detB/detW:.10f}   "
          f"|det₂|={abs(np.linalg.det(np.eye(2)+M2)):.5f}  |det(1−L)|={abs(np.linalg.det(I-L)):.4f}")

print("\n=== (3) which factor carries the near-vanishing? σ=1/4, t scan ===")
print("   t      |det(I−B)|   |det(1−L)|   |det₂|")
for tt in [0,5,10,15,20,25,30,35,40,45,50,54,60,70]:
    Bm, L, u, vv = BL(0.25+1j*tt)
    I = np.eye(61)
    M2 = np.vstack([e0, d0]) @ np.linalg.solve(I - L, np.column_stack([u, vv]))
    d2 = np.linalg.det(np.eye(2)+M2)
    print(f"  {tt:3.0f}    {abs(np.linalg.det(I-Bm)):11.4f}   "
          f"{abs(np.linalg.det(I-L)):10.4f}   {abs(d2):8.4f}")

print("\n=== (4) det(1−L_s) vs first Maass parameters (σ=1/2) ===")
maass = [9.5337, 12.1730, 13.7798, 15.1983, 17.7386]
for tt in [5,7,9.5337,11,12.173,13.78,15.198,17,17.7386,20,25]:
    Bm, L, u, vv = BL(0.5+1j*tt)
    d = np.linalg.det(np.eye(61)-L)
    tag = " ← Maass" if any(abs(tt-m)<0.05 for m in maass) else ""
    print(f"  t={tt:7.4f}  |det(1−L)| = {abs(d):.4f}{tag}")

print("\n=== (5) det₂(I₂+M) entries — is it structured? s=1/2 ===")
Bm, L, u, vv = BL(0.5)
I = np.eye(61)
M2 = np.vstack([e0, d0]) @ np.linalg.solve(I - L, np.column_stack([u, vv]))
np.set_printoptions(precision=6, suppress=True)
print("  M =", M2)
print("  I+M =", np.eye(2)+M2)
print(f"  det₂ = {np.linalg.det(np.eye(2)+M2):.8f}")
print(f"  entries: u·resolvent·e0 = {M2[0,0]:.6f}  "
      f"u·resolvent·d0 = {M2[1,0]:.6f}  "
      f"v·resolvent·e0 = {M2[0,1]:.6f}  "
      f"v·resolvent·d0 = {M2[1,1]:.6f}")
