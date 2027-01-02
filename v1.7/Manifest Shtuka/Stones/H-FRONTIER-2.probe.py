# H-FRONTIER-2 — decompose Z_+'s FE ratio into Vigneras factors.
#
# Bookkeeping (if det(1-L) ~ Z_+/xi(2s-1) and det(1+L) ~ Z_- exactly):
#   h_+ = Z_+(1-s)/Z_+(s) = dm(1-s)/dm(s)/phi_xi       (measured)
#   h_- = Z_-(1-s)/Z_-(s) = dp(1-s)/dp(s)              (NO xi cofactor)
#   H   = h_+ * h_-     = Z_PSL(1-s)/Z_PSL(s)          (full group)
#
# Vigneras (Asterisque 61, 1979): Z* = Z * Z_e2 * Z_e3 * Z_par * Z_inf
# is s<->1-s symmetric, with
#   Z_e2(s) = [1+tan(pi u/2)]^{1/2}      u = s-1/2   (order-2 point i)
#   Z_e3(s) = [1+sqrt3 tan(pi u/2)]^{2/3}             (order-3 point rho)
#   Z_par(s) = zeta(2s-1)                             (the cusp)
#   Z_inf(s) = Barnes-double-gamma / Gamma factor     (signature^1/6)
# =>  Z(1-s)/Z(s) = prod of the exc-factor ratios = e2r*e3r*parr*infr.
# We test H_meas /= e2r*e3r*parr — any leftover is the Barnes piece.
#
# Also: h_- standalone (does Z_- have a SIMPLER FE — the odd channel
# has no zeta channel, maybe parabolic drops out?)

import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 30

NMAX = 1602
ns_all = np.arange(1, NMAX + 1)
MZ = np.arange(256)[None, :]
AZ = (nodes + 1.0)[:, None]
ZA = AZ + MZ
def zeta_h(u):
    s = ZA ** (-u)
    t = AZ[:, 0] + 256.0
    return (s.sum(1) + t ** (1 - u) / (u - 1) + 0.5 * t ** (-u)
            + u / 12.0 * t ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720.0 * t ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240.0 * t ** (-u - 5))
R_max = []
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_all)
    R_max.append(interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :])
R_max = np.stack(R_max)
W_i = nodes[:, None] + ns_all[None, :]
EYE = np.eye(nn)
NC = 1600
def Lm(s):
    w = W_i[:, :NC] ** (-2.0 * s)
    return (np.einsum('in,inj->ij', w, R_max[:, :NC, :])
            + np.outer(zeta_h(2 * s), e0) + np.outer(zeta_h(2 * s + 1), d0))
def dm(s): return np.linalg.det(EYE - Lm(s))
def dp(s): return np.linalg.det(EYE + Lm(s))
def xi(u): return 0.5*u*(u-1)*mp.pi**(-u/2)*mp.gamma(u/2)*mp.zeta(u)

t = lambda u: mp.tan(mp.pi*u/2)
e2r = lambda s: complex(((1+t(s-0.5))/(1-t(s-0.5)))**mp.mpf('0.5'))        # order-2
e3r = lambda s: complex(((1+mp.sqrt(3)*t(s-0.5))/(1-mp.sqrt(3)*t(s-0.5)))**(mp.mpf(2)/3))
parr = lambda s: complex(mp.zeta(2*s-1)/mp.zeta(1-2*s))                   # cusp
hxi  = lambda s: dm(1-s)/dm(s)/complex(xi(2*s-1)/xi(2*s))                 # Z_+ ratio
hmin = lambda s: dp(1-s)/dp(s)                                            # Z_- ratio

print("== H = h_+*h_- (full PSL FE ratio) vs Vigneras exc-factor product ==")
print(f"{'sig':>5} {'h_+':>10} {'h_-':>10} {'H':>10} | {'e2r':>8} {'e3r':>8} "
      f"{'parr':>10} {'prod':>10} {'H/prod':>9}")
for sig in [0.05,0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45,0.55,0.65,0.75,0.85]:
    hp, hm = hxi(sig), hmin(sig)
    a, b, c = e2r(sig), e3r(sig), parr(sig)
    P = a*b*c
    H = hp*hm
    print(f"{sig:5.2f} {hp.real:10.4f} {hm.real:10.4f} {H.real:10.4f} | "
          f"{a.real:8.4f} {b.real:8.4f} {c.real:10.4f} {P.real:10.4f} "
          f"{(H/P).real if abs(P)>0 else float('nan'):9.4f}")

print("\n== residual G(s) = H/(e2r*e3r*parr): smooth? involution G*G(1-s)? ==")
print("(if G is a pure Barnes-gamma ratio it stays mild)")
for sig in [0.1,0.2,0.3,0.4,0.45]:
    G = hxi(sig)*hmin(sig)/(e2r(sig)*e3r(sig)*parr(sig))
    Gm = hxi(1-sig)*hmin(1-sig)/(e2r(1-sig)*e3r(1-sig)*parr(1-sig))
    print(f"s={sig}: G={G:+.4f}   G*G(1-s)={G*Gm:+.4f}")

print("\n== residual vs Barnes-gamma / gamma / 2pi-power shapes ==")
for sig in [0.1,0.2,0.3,0.4]:
    G = hxi(sig)*hmin(sig)/(e2r(sig)*e3r(sig)*parr(sig))
    gr = complex(mp.gamma(sig)/mp.gamma(1-sig))
    g2r = complex(mp.barnesg(1-sig)/mp.barnesg(sig))
    pw = complex((2*mp.pi)**(2*sig-1))
    print(f"s={sig}: G={G:+.4f}  Gam(s)/Gam(1-s)={gr:+.3f}  "
          f"G^(1/2)?={float(G)**.5 if G.real>0 else float('nan'):+.3f}  "
          f"barnesG(1-s)/barnesG(s)={g2r:+.3f}  (2pi)^(2s-1)={pw:+.4f}")

print("\n== h_- alone vs parab-free candidates (odd channel) ==")
for sig in [0.1,0.2,0.3,0.4]:
    hm = hmin(sig)
    print(f"s={sig}: h_-={hm.real:+.4f}   e2r*e3r={ (e2r(sig)*e3r(sig)).real:+.4f}   "
          f"h_-/(e2r*e3r)={hm.real/(e2r(sig)*e3r(sig)).real:+.4f}")
