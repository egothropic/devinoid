# REVIEW-FLAGS — the examiner's two cheap falsifiers, run.
#
# (A) kappa out-of-window: the rational form kappa(u) = c·u(1−u²)/(1−u²/3)
#     was fit on |u| <= ~0.3. On the imaginary axis u = iy it predicts
#         K_rat(y) = 3c·y(1+y²)/(3+y²),  c = −0.22320
#     Compare measured K(y) to y = 2.5 — an out-of-sample test, not a refit.
#     Phase tracked continuously from y=0 (K(0)=0) via unwrap.
# (B) The untested odd-Maass heights (BSV): 12.173, 14.358, 16.644, 18.181,
#     19.943 — scan r±0.08 for the local |det(1+L)| minimum (the discretized
#     seat sits at a truncation-offset position; the dip, not the exact BSV
#     ordinate, is the datum). Controls: 9.5337 odd, 13.7798 even.

import numpy as np, mpmath as mp
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])

NMAX = 1602
ns_all = np.arange(1, NMAX+1); MZ = np.arange(256)[None,:]
AZ = (nodes+1.0)[:,None]; ZA = AZ+MZ

def zeta_h(u):
    s = ZA**(-u); t = AZ[:,0]+256.0
    return (s.sum(1)+t**(1-u)/(u-1)+0.5*t**(-u)
            +u/12.0*t**(-u-1)-u*(u+1)*(u+2)/720.0*t**(-u-3)
            +u*(u+1)*(u+2)*(u+3)*(u+4)/30240.0*t**(-u-5))

R_max = []
for zi in nodes:
    y = 1.0/(zi+ns_all)
    R_max.append(interp_pts(y)-e0[None,:]-y[:,None]*d0[None,:])
R_max = np.stack(R_max); Wi = nodes[:,None]+ns_all[None,:]

_cache = {}
def eigs(s):
    key = complex(s)
    if key not in _cache:
        w = Wi[:,:1600]**(-2.0*s)
        L = (np.einsum('in,inj->ij', w, R_max[:,:1600,:])
             +np.outer(zeta_h(2*s), e0)+np.outer(zeta_h(2*s+1), d0))
        _cache[key] = np.linalg.eigvals(L)
    return _cache[key]

def ghost(s): return min(eigs(s), key=lambda x: abs(x-0.68))

def hm_phase(y):
    """h_-(s) = det(1+L(1-s))/det(1+L(s)), ghost-corrected, over the tangent.
    (Odd sheet: prod(1+lambda); the ghost factor is (1+lam1).)"""
    sg = 0.5+1j*y; sm = 0.5-1j*y
    dps = np.prod(1+eigs(sg)); dpl = np.prod(1+eigs(sm))
    hm = (dpl/(1+ghost(sm)))/(dps/(1+ghost(sg)))
    return hm/complex(mp.tan(mp.pi*sg/2))

if __name__ == '__main__':
    c = -0.22320
    print("== A. kappa out-of-window (imaginary axis) ==")
    ys = np.arange(0.02, 2.51, 0.02)
    ph = np.array([hm_phase(y) for y in ys])
    K = np.unwrap(np.angle(ph))          # K(0)=0 tracked continuously
    Kr = 3*c*ys*(1+ys**2)/(3+ys**2)
    print("   measured K(y) vs rational prediction 3c·y(1+y²)/(3+y²)")
    print("   (fit used |u|<=0.3; y>0.4 is out-of-sample)")
    print(f"   {'y':>5} {'K_meas':>10} {'K_rat':>10} {'resid':>10}")
    for i in range(0, len(ys), 10):
        print(f"   {ys[i]:5.2f} {K[i]:10.5f} {Kr[i]:10.5f} {K[i]-Kr[i]:+10.5f}")
    resid = K-Kr
    print(f"   resid std y<=0.3: {resid[ys<=0.3].std():.2e}   "
          f"y in [0.5,1.0]: {resid[(ys>=0.5)&(ys<=1.0)].std():.2e}")

    print("\n   coefficient-level check: rational predicts c9,c11")
    for k_ord, pred in [(9, -2*c/81), (11, -2*c/243)]:
        print(f"   c{k_ord}_rat = {pred:+.6f}")

    print("\n== B. odd-Maass heights — local-minimum scan ==")
    print(f"   {'r_BSV':>8} {'sector':>6} {'r_min':>8} {'|det(1+L)|min':>13} "
          f"{'|det(1−L)| at r_min':>19} {'offset':>9}")
    for r, sec in [(9.5337,'odd*'), (12.173,'odd'), (14.358,'odd'),
                   (16.644,'odd'), (18.181,'odd'), (19.943,'odd'),
                   (13.7798,'even*'), (17.7386,'even*')]:
        rr = np.arange(r-0.25, r+0.2501, 0.005)
        tgt = (lambda s: np.prod(1+eigs(s))) if sec.startswith('odd') \
              else (lambda s: np.prod(1-eigs(s)))
        oth = (lambda s: np.prod(1-eigs(s))) if sec.startswith('odd') \
              else (lambda s: np.prod(1+eigs(s)))
        vs = np.array([abs(tgt(0.5+1j*x)) for x in rr])
        i = vs.argmin()
        print(f"   {r:8.4f} {sec:>6} {rr[i]:8.4f} {vs[i]:13.4e} "
              f"{abs(oth(0.5+1j*rr[i])):19.4e} {rr[i]-r:+9.4f}")
    print("   (* = previously tested controls)")
    print("   eigenvalue signature at each dip (should be ~ -1 for odd,"
          " ~ +1 for even):")
    for r, sec in [(12.173,'odd'), (14.358,'odd'), (16.644,'odd'),
                   (18.181,'odd'), (19.943,'odd')]:
        w = eigs(0.5+1j*r)
        near = min(w, key=lambda x: abs(x+1 if sec=='odd' else x-1))
        print(f"   {r:8.4f} {sec:>5}: nearest eig {near:.6f}  "
              f"dist-to-({'+1' if sec=='even' else '-1'}) "
              f"{abs(near+1 if sec=='odd' else near-1):.4f}")
