# H-FRONTIER-3 — the printed functional equation vs the measured one.
#
# Published FE for Z_PSL(2,Z) (Vigneras 1979 / Sarnak; quoted in
# elaba:51970471):
#
#   Z(s)/Z(1-s) = [zeta(2s)/zeta(2-2s)] * [Gamma(2s)/Gamma(2-2s)]
#                * (2pi)^{1-2s} * exp(Q(s)),
#
#   Q(s) = int_0^{s-1/2} [ pi/3 * v tan(pi v)
#                        - (pi/2) / cos(pi v)
#                        - (4 pi/(3 sqrt 3)) cos(pi v/3)/cos(pi v) ] dv
#
#   =>  Z(1-s)/Z(s) = H_pred = 1/F(s).
#
# Measured:  H_meas = h_+ * h_- ,  h_+ = dm(1-s)/dm(s)/phi_xi,
#            h_- = dp(1-s)/dp(s).
#
# A. H_meas vs H_pred on the real axis — the full-group check.
# B. dm(1/2) ?= 0 — does the det vanish at center (Z_+(1/2) = 0)?
# C. h_+ alone vs the Gamma_+ signature guess:
#    same factors with half-volume (pi/6), two order-2 points
#    (-pi * sec), no order-3 term.

import numpy as np, mpmath as mp
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
mp.mp.dps = 40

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

def Q(sig, vol_pi, sec_coef, ord3_coef):
    f = lambda v: (vol_pi*v*mp.tan(mp.pi*v)
                   + sec_coef/mp.cos(mp.pi*v)
                   + ord3_coef*mp.cos(mp.pi*v/3)/mp.cos(mp.pi*v))
    return mp.quad(f, [0, sig-0.5])

def H_pred(sig):      # printed: Z(1-s)/Z(s) for PSL(2,Z)
    base = (mp.zeta(2-2*sig)/mp.zeta(2*sig)
            * mp.gamma(2-2*sig)/mp.gamma(2*sig)
            * (2*mp.pi)**(2*sig-1))
    q = Q(sig, mp.pi/3, -mp.pi/2, -4*mp.pi/(3*mp.sqrt(3)))
    return complex(base*mp.exp(-q))

def hplus(sig): return dm(1-sig)/dm(sig)/complex(xi(2*sig-1)/xi(2*sig))
def H_meas(sig): return hplus(sig)*dp(1-sig)/dp(sig)

print("== A. measured H = h_+*h_- vs the PRINTED PSL functional equation ==")
print(f"{'sig':>5} {'H_meas':>12} {'H_pred':>12} {'ratio':>9}")
for sig in [0.1,0.15,0.2,0.25,0.3,0.35,0.4,0.45]:
    hm, hp = H_meas(sig), H_pred(sig)
    print(f"{sig:5.2f} {hm.real:12.4f} {hp.real:12.4f} {hm/hp if abs(hp)>0 else float('nan'):9.4f}")

print("\n== B. center: dm(1/2) ?= 0  (Z_+(1/2)=0 via h_xi(1/2)=-1) ==")
for sig in [0.5, 0.5+1e-3, 0.5-1e-3, 0.5+1j*1e-3]:
    print(f"  dm({sig}) = {dm(sig):.4e}   dp = {dp(sig):.4e}")

print("\n== C. h_+ vs Gamma_+ signature variants ==")
def Hplus_pred(sig, vol_pi, sec_coef, ord3_coef, zpow=1):
    base = (mp.zeta(2-2*sig)/mp.zeta(2*sig)
            * mp.gamma(2-2*sig)/mp.gamma(2*sig)
            * (2*mp.pi)**(2*sig-1))**zpow
    q = Q(sig, vol_pi, sec_coef, ord3_coef)
    return complex(base*mp.exp(-q))
variants = {
  'PSL factors (full)':     (mp.pi/3, -mp.pi/2, -4*mp.pi/(3*mp.sqrt(3)), 1),
  'half-vol +2 ord2, no3':  (mp.pi/6, -mp.pi,   0, 1),
  'half-vol +1 ord2, no3':  (mp.pi/6, -mp.pi/2, 0, 1),
  'half-vol ord2+ord3':     (mp.pi/6, -mp.pi/2, -2*mp.pi/(3*mp.sqrt(3)), 1),
  'sqrt of PSL factor':     (mp.pi/6, -mp.pi/4, -2*mp.pi/(3*mp.sqrt(3)), mp.mpf('0.5')),
}
print(f"{'sig':>5} {'h_+':>10} | " + " | ".join(f"{k:>20}" for k in variants))
for sig in [0.15,0.25,0.35,0.45]:
    hp = hplus(sig).real
    cells = []
    for k,(v,s3,o3,zp) in variants.items():
        try:
            p = Hplus_pred(sig, v, s3, o3, zp).real
            cells.append(f"{p:20.4f}")
        except Exception:
            cells.append(f"{'ERR':>20}")
    print(f"{sig:5.2f} {hp:10.4f} | " + " | ".join(cells))
