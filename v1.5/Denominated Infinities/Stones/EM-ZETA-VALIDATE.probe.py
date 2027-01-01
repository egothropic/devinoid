# EM-ZETA-VALIDATE — validate interval Euler-Maclaurin enclosure for
# Hurwitz zeta and its s-derivative at Re(s) <= 1/2 (divergent-series regime).
#
# Formula (Johansson arXiv:1309.2877, eq (5)-(9), Theorem 1):
#   zeta(s,a) = S + I + T + R
#     S = sum_{k=0}^{N-1} (a+k)^{-s}
#     I = (a+N)^{1-s}/(s-1)
#     T = (a+N)^{-s} * ( 1/2 + sum_{k=1}^{M} B_{2k}/(2k)! * (s)_{2k-1}
#                                / (a+N)^{2k-1} )
#     R = -int_N^inf B~_{2M}(t)/(2M)! * (s)_{2M}/(a+t)^{s+2M} dt
# For REAL a (beta=0 => C=0, K=1), Theorem 1 gives, with sigma = Re s,
# sigma+2M > 1, a+N > 1:
#   |R|  <= 4|(s)_{2M}|/(2pi)^{2M} * J0
#   |R'| <= 4/(2pi)^{2M} * (p0*J1 + p1*J0)        [d/ds]
# where J0 = 1/((sigma+2M-1)*(N+a)^{sigma+2M-1})
#       J1 = log(N+a)/((sigma+2M-1)*(N+a)^{sigma+2M-1})
#       p0 = prod_{j=0}^{2M-1} |s+j|,  p1 = p0 * sum_j 1/|s+j|
# The derivative formula differentiates S, I, T termwise; (s)_r and its
# s-derivative are tracked by the pair recurrence.
import mpmath as mp
from mpmath import iv, mpf, mpc

DPS = 60
mp.mp.dps = DPS + 20
iv.dps = DPS

berno = [mp.bernoulli(2 * k) for k in range(64)]


def rising(s, r):
    """(s)_r and d/ds (s)_r as a pair, in iv."""
    v = iv.mpc(1)
    d = iv.mpc(0)
    for j in range(r):
        d = d * (s + j) + v
        v = v * (s + j)
    return v, d


def em_zeta_iv(s, a, N, M):
    """Interval enclosure of zeta(s,a) for real a>0, a+N>1, Re(s)+2M>1."""
    aiv = iv.mpf(a)
    S = iv.mpc(0)
    for k in range(N):
        S += (aiv + k) ** (-s)
    x = aiv + N
    I = x ** (1 - s) / (s - 1)
    inner = iv.mpc('0.5')
    for k in range(1, M + 1):
        rk, _ = rising(s, 2 * k - 1)
        inner += iv.mpf(berno[k]) / iv.mpf(mp.factorial(2 * k)) * rk / x ** (2 * k - 1)
    T = x ** (-s) * inner
    # remainder bound (Theorem 1, real a)
    r2M, _ = rising(s, 2 * M)
    sig = s.a.real if hasattr(s, 'a') else s.real  # s is iv.mpc
    sigma = float(mp.re(mp.mpc(str(s.a.midpoint.real), str(s.a.midpoint.imag)))) \
        if False else None
    # sigma as float for the bound arithmetic (bound itself in iv below)
    smid = mp.mpc(float(s.a.midpoint.a.real if hasattr(s.a.midpoint, 'a') else 0), 0)
    return S, I, T, r2M  # placeholder


# --- clean rewrite below; above was a sketch. Final API: ---


def _mid(z):
    return mp.mpc(float(mp.mpf(str(z.real.a)) + 0), float(mp.mpf(str(z.imag.a)) + 0)) \
        if False else mp.mpc(str(z.a.midpoint), str(z.b.midpoint))


def rem_bounds(s_mid, a, N, M):
    """Rigorous (|R|, |R'|) bounds at s_mid (mp complex), real a."""
    sig = mp.re(s_mid)
    p0 = mp.mpf(1)
    p1sum = mp.mpf(0)
    for j in range(2 * M):
        p0 *= abs(s_mid + j)
    for j in range(2 * M):
        p1sum += 1 / abs(s_mid + j)
    p1 = p0 * p1sum
    g = sig + 2 * M - 1
    An = a + N
    J0 = 1 / (g * An ** g)
    J1 = mp.log(An) / (g * An ** g)
    c = 4 / (2 * mp.pi) ** (2 * M)
    return c * p0 * J0, c * (p0 * J1 + p1 * J0)


def em_iv(s, a, N, M):
    """Returns (zeta_iv, zeta'_iv) — interval enclosures of zeta(s,a), zeta'(s,a).
    s: iv.mpc point (exact complex), a: real float/mpf."""
    aiv = iv.mpf(a)
    S = iv.mpc(0)
    Sp = iv.mpc(0)
    for k in range(N):
        t = aiv + k
        pw = t ** (-s)
        S += pw
        Sp += -iv.log(t) * pw
    x = aiv + N
    xs = x ** (-s)
    I = x * xs / (s - 1)                      # x^{1-s}/(s-1)
    Ip = -iv.log(x) * I - I / (s - 1)         # d/ds
    inner = iv.mpc('0.5')
    innerp = iv.mpc(0)
    for k in range(1, M + 1):
        rk, dk = rising(s, 2 * k - 1)
        cf = iv.mpf(berno[k]) / iv.mpf(mp.factorial(2 * k)) / x ** (2 * k - 1)
        inner += cf * rk
        innerp += cf * dk
    T = xs * inner
    Tp = -iv.log(x) * xs * inner + xs * innerp
    s_mid = mp.mpc(mp.mpf(float(s.real.a)), mp.mpf(float(s.imag.a)))
    rb, rbp = rem_bounds(s_mid, a, N, M)
    Rball = iv.mpc(iv.mpf([-rb, rb]), iv.mpf([-rb, rb]))
    Rpball = iv.mpc(iv.mpf([-rbp, rbp]), iv.mpf([-rbp, rbp]))
    return (S + I + T + Rball), (Sp + Ip + Tp + Rpball)


# ---------- validation ----------
print(f'dps={DPS}  validating em_iv against mp.zeta / mp.diff')
print(f'{"s":>28} {"a":>6} {"N":>4} {"M":>3}  zeta-width     contains?   zp-width    contains?')
ok = True
for (s, a, N, M) in [
    (mp.mpc(0.5, 14.134725141734695), 1.0, 64, 10),      # rho_1
    (mp.mpc(0.5, 14.134725141734695), 1.5, 64, 10),
    (mp.mpc(0.5, 14.134725141734695), 1.0003, 64, 10),
    (mp.mpc(1.5, 14.134725141734695), 1.7, 64, 10),      # b-col regime
    (mp.mpc(0.5, 21.022), 1.0, 64, 10),                  # rho_2
    (mp.mpc(0.3, 5.0), 1.2, 64, 10),                     # left edge
    (mp.mpc(0.5, 14.134725141734695), 1.0, 32, 8),       # tighter params
    (mp.mpc(0.5, 14.134725141734695), 1.0, 128, 14),     # looser params
]:
    zt = mp.zeta(s, a)
    zpt = mp.diff(lambda t: mp.zeta(t, a), s)
    siv = iv.mpc(iv.mpf(mp.re(s)), iv.mpf(mp.im(s)))
    ziv_, zpiv = em_iv(siv, a, N, M)
    def w(z):
        return max(float(mp.fabs(z.real.b - z.real.a)), float(mp.fabs(z.imag.b - z.imag.a)))
    c1 = (zt.real in ziv_.real) and (zt.imag in ziv_.imag)
    c2 = (zpt.real in zpiv.real) and (zpt.imag in zpiv.imag)
    ok &= c1 and c2
    print(f'{mp.nstr(s, 18):>28} {a:>6} {N:>4} {M:>3}  {w(ziv_):.2e}   {str(c1):>5}      {w(zpiv):.2e}   {str(c2):>5}')

print()
print('ALL CONTAINED' if ok else 'CONTAINMENT FAILURE — DO NOT USE')
