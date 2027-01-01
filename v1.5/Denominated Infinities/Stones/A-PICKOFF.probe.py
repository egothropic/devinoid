# A-PICKOFF — the last open block entry:  d0ᵀSa = 1  ⟺  d0ᵀSA₂ = 0.
#
#   a(x) = ζ(2s, x+1)   (the Hurwitz column)
#   A₂ = a − f₁          (ζ(2s, x+2), the n≥2 tail)
#
# The b-pickoffs fell to telescoping (Sf₁ = h, h(0)=0, h′(0)=1), but
# A₂ is NOT in the (1−T)-image of the rational telescoping family —
# its preimage would need singular boundary data.  So probe what
# d0ᵀSa actually IS:
#
#   (1) the number itself across s, N, M — confirm →1 and measure rate
#   (2) the NEUMANN decomposition  Sa = Σ_{k≥0} Bᵏa, so
#         d0ᵀSa = Σ_k t_k,   t_k := d0·Bᵏa
#       with t₀ = a′(0) = −2s·ζ(2s+1)  (a RIEMANN value).
#       If ρ(B) < 1 in the window the series converges and the
#       pickoff is the explicit moment identity
#         Σ_{k≥1} t_k = 1 + 2s·ζ(2s+1)
#   (3) the DET-route cross-check:  det(I₂−blockRes) =
#       (M11 − 1 + d0Sa/2)/s  ⟹  resid := s·det − (M11−½)
#       should equal (d0Sa − 1)/2  — two independent measurements
#       of the same scalar.
#   (4) the shape of SA₂ on the nodes — hunt for a closed form.
import numpy as np, mpmath as mp
mp.mp.dps = 60
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

def build(s, N=4000):
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex)
    a = np.zeros(nn, dtype=complex); b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    return Bm, S, a, b

def pickoffs(s, N=4000, Kmax=24):
    Bm, S, a, b = build(s, N)
    f1 = (1.0 + nodes) ** (-2.0 * s)
    A2 = a - f1
    Sa = S @ a; Sb = S @ b; SA2 = S @ A2
    M11 = e0 @ Sa
    d0Sa = d0 @ Sa; d0SA2 = d0 @ SA2
    # Neumann terms
    v = a.copy(); terms = []; norms = []
    for k in range(Kmax):
        terms.append(d0 @ v); norms.append(np.abs(v).max())
        v = Bm @ v
    neum = sum(terms)
    # det route:  resid = s·det(I₂−blockRes) − (M11−½) =? (d0Sa−1)/2
    blockRes = np.array([[e0 @ Sa, e0 @ Sb], [d0 @ Sa, d0 @ Sb]])
    det2 = np.linalg.det(np.eye(2) - blockRes)
    resid = s * det2 - (M11 - 0.5)
    print(f's = {s}   N = {N}')
    print(f'  e0Sa (M11) = {M11:.8f}')
    print(f'  d0Sa       = {d0Sa:.8e}   target 1')
    print(f'  d0SA2      = {d0SA2:.8e}   target 0')
    print(f'  det-route (d0Sa−1)/2 = {resid:.3e}   vs direct {(d0Sa-1)/2:.3e}')
    print(f'  Neumann Σt_k (k<{Kmax}) = {neum:.8f}   |t_last| = {abs(terms[-1]):.2e}')
    print(f'  t₀ = {terms[0]:.6f}   −2s·ζ(2s+1) = {-2*s*complex(mp.zeta(2*s+1)):.6f}')
    for k in range(1, 8):
        print(f'    t_{k} = {terms[k]:.10e}   ‖B^{k}a‖ = {norms[k]:.3e}')
    print(f'  tail ‖B^{Kmax}a‖/‖B^{Kmax-1}a‖ = {norms[-1]/norms[-2]:.4f}')
    return d0Sa, terms, SA2

# --- sweep s: real and complex window points incl. the seat s = ρ/2
seat = 0.25 + 7.06736j     # 2s = ρ₁ (first ζ zero)
for s in [0.3, 0.4, 0.25 + 7.06736j, 0.3 + 10j, 0.4 + 14j]:
    pickoffs(s)
    print()

# --- N-scaling of the defect at the seat
print('=== N-scaling at seat s = 0.25 + 7.067j (d0Sa − 1) ===')
for N in [500, 1000, 2000, 4000]:
    d0Sa, _, _ = pickoffs(seat, N=N, Kmax=10)
    print()
print('done')

# --- spectral decomposition:  d0Sa = Σ_j c_j·(d0·v_j)/(1−λ_j)
print('=== spectral decomposition of d0Sa ===')
for s in [0.3, 0.25 + 7.06736j]:
    Bm, S, a, b = build(s)
    lam, V = np.linalg.eig(Bm)          # B = V diag V⁻¹
    Vinv = np.linalg.inv(V)
    c = Vinv @ a                        # coords of a in eigenbasis
    dv = d0 @ V                         # d0 of each eigenvector
    contrib = c * dv / (1.0 - lam)
    order = np.argsort(-np.abs(contrib))
    print(f's = {s}:  d0Sa = {(d0 @ (S @ a)):.8f},  Σcontrib = {contrib.sum():.8f}')
    for k in order[:10]:
        print(f'  λ={lam[k]:.6f}  c={c[k]:.3e}  d0v={dv[k]:.3e}  contrib={contrib[k]:.6e}')
print('done')

# --- SA2 profile + corrected det-route
print('=== SA2 profile & corrected det-route ===')
for s in [0.3, 0.25 + 7.06736j]:
    Bm, S, a, b = build(s)
    f1 = (1.0 + nodes) ** (-2.0 * s)
    A2 = a - f1
    Sa = S @ a; Sb = S @ b; SA2 = S @ A2
    M11 = e0 @ Sa; d0Sa = d0 @ Sa
    eps0 = e0 @ Sb + 1.0 / (2 * s)
    eps1 = d0 @ Sb - 1.0 - 1.0 / s
    blockRes = np.array([[e0 @ Sa, e0 @ Sb], [d0 @ Sa, d0 @ Sb]])
    det2 = np.linalg.det(np.eye(2) - blockRes)
    resid = s * det2 - (M11 - 0.5)
    resid_corr = resid + s * (1 - M11) * eps1 + s * eps0 * d0Sa
    print(f's = {s}')
    print(f'  b-residuals  eps0 = {eps0:.3e}   eps1 = {eps1:.3e}')
    print(f'  resid {resid:.3e} → corrected {resid_corr:.3e}   vs (d0Sa-1)/2 = {(d0Sa-1)/2:.3e}')
    print(f'  e0SA2 = {e0 @ SA2:.8f}   (≈M11={M11:.6f} since e0Sf1≈0)')
    print('  SA2 profile (y, SA2(y), SA2(y)/M11):')
    for j in [0, 5, 15, 30, 45, 60]:
        print(f'    y={nodes[j]:.4f}  {SA2[j]:.8f}   ratio={SA2[j]/M11:.6f}')
print('done')
