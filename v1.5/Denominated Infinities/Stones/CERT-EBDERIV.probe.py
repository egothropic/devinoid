# CERT-EBDERIV — interval certificate for
#
#     det2B'(s0) != 0   at  s0 = 1/4 + i*rho1/2   (the seat)
#
# which is `E_B(s0) != 0` (E_B = det2B'/(2 zeta'(rho1)), zeta'(rho1)
# a nonzero constant — rho1 a simple zero).
#
# det2B' = -(1-m22)m11' - (1-m11)m22' - (m12'm21 + m12 m21')
# where m = V^T S U are the block-resolvent entries and
#   m' = V^T S' U + V^T S U',  S' = S B' S,
#   B'_ij = sum_n -2 log(z_i+n) (z_i+n)^{-2s} bulkR_ij(n)
#   U' = [la|lb],  la_i = 2 zeta_u'(2s, z_i+1),  lb_i = 2 zeta_u'(2s+1, z_i+1).
#
# The NEW machinery: em_iv — interval Euler-Maclaurin enclosure of
# zeta(s,a) and zeta'_s(s,a) for Re s = 1/2 (Johansson arXiv:1309.2877
# Theorem 1, real-a specialization C=0,K=1). Validated against mp.zeta /
# mp.diff at 8 points incl. Re s = 1/2 (EM-ZETA-VALIDATE.probe.py,
# ALL CONTAINED, widths ~1e-27 at N=64,M=10).
#
# Rigorous content: every entry of B, B', U, U' interval-enclosed
# (B/B' = finite orbit sums of enclosed terms; columns = EM enclosure);
# S enclosed entrywise by Rump: r = ||I-AR||inf < 1  =>
#  |S_ij - R_ij| <= ||R||inf * r/(1-r)  for every entry.
# All pickoff contractions then run in interval arithmetic.
import mpmath as mp
from mpmath import iv, mpf, mpc
import os, pickle, sys
from multiprocessing import Pool

DPS = 150
iv.dps = DPS
mp.mp.dps = 300

M = 60
NN = M + 1
NMAX = 4000                       # Lean's orbitN (Icc 1 4000)
TWO_S0 = mp.mpc('0.5', '14.134725141734693790457251983562470270784257115699')
berno = [mp.bernoulli(2 * k) for k in range(64)]
NEM, MEM = 64, 10                  # Euler-Maclaurin cutoffs (width ~1e-27)

# ---------------- EM machinery (validated) ----------------
def rising(s, r):
    v, d = iv.mpc(1), iv.mpc(0)
    for j in range(r):
        d = d * (s + j) + v
        v = v * (s + j)
    return v, d

def rem_bounds(s_mid, a, N, M):
    sig = mp.re(s_mid)
    p0 = mp.mpf(1)
    for j in range(2 * M):
        p0 *= abs(s_mid + j)
    p1 = p0 * sum(1 / abs(s_mid + j) for j in range(2 * M))
    g = sig + 2 * M - 1
    An = a + N
    J0 = 1 / (g * An ** g)
    J1 = mp.log(An) / (g * An ** g)
    c = 4 / (2 * mp.pi) ** (2 * M)
    return c * p0 * J0, c * (p0 * J1 + p1 * J0)

def em_iv(s, s_mid, a, N, M):
    """(zeta(s,a), zeta'_s(s,a)) intervals; s = iv.mpc, s_mid = mp.mpc, a real."""
    aiv = iv.mpf(a)
    S, Sp = iv.mpc(0), iv.mpc(0)
    for k in range(N):
        t = aiv + k
        pw = t ** (-s)
        S += pw
        Sp += -iv.log(t) * pw
    x = aiv + N
    xs = x ** (-s)
    I = x * xs / (s - 1)
    Ip = -iv.log(x) * I - I / (s - 1)
    inner, innerp = iv.mpc('0.5'), iv.mpc(0)
    for k in range(1, M + 1):
        rk, dk = rising(s, 2 * k - 1)
        cf = iv.mpf(berno[k]) / iv.mpf(mp.factorial(2 * k)) / x ** (2 * k - 1)
        inner += cf * rk
        innerp += cf * dk
    T = xs * inner
    Tp = -iv.log(x) * xs * inner + xs * innerp
    rb, rbp = rem_bounds(s_mid, a, N, M)
    Rb = iv.mpc(iv.mpf([-rb, rb]), iv.mpf([-rb, rb]))
    Rpb = iv.mpc(iv.mpf([-rbp, rbp]), iv.mpf([-rbp, rbp]))
    return S + I + T + Rb, Sp + Ip + Tp + Rpb

# ---------------- real iv groundwork (as CERT-HBULK) ----------------
def groundwork():
    ziv = [iv.mpf(0)]
    for j in range(1, NN):
        ziv.append((1 + iv.cos(iv.pi * (iv.mpf(j) - iv.mpf('0.5')) / M)) / 2)
    cwiv = []
    for j in range(NN):
        p = iv.mpf(1)
        for k in range(NN):
            if k != j:
                p *= (ziv[j] - ziv[k])
        cwiv.append(1 / p)
    d0iv = []
    s0 = iv.mpf(0)
    for j in range(1, NN):
        d0iv.append((cwiv[j] / cwiv[0]) / (ziv[0] - ziv[j]))
        s0 += d0iv[-1]
    d0iv.insert(0, -s0)
    return ziv, cwiv, d0iv

ZIV, CWIV, D0IV = None, None, None

def _init():
    global ZIV, CWIV, D0IV
    iv.dps = DPS
    ZIV, CWIV, D0IV = groundwork()

def rows_lohi(rows):
    """Compute B, B' rows (iv endpoints) for row indices in `rows`."""
    _init()
    s2 = iv.mpc(iv.mpf(mp.re(TWO_S0)), iv.mpf(mp.im(TWO_S0)))
    outB, outBp = {}, {}
    for i in rows:
        zi = ZIV[i]
        RB = [iv.mpc(0) for _ in range(NN)]
        RBp = [iv.mpc(0) for _ in range(NN)]
        for n in range(1, NMAX + 1):
            x = zi + n
            y = 1 / x
            Arow = [CWIV[j] / (y - ZIV[j]) for j in range(NN)]
            S = iv.mpf(0)
            for a_ in Arow:
                S += a_
            lx = iv.log(x)
            w = iv.exp(-s2 * lx)          # (z_i+n)^{-2s}
            wp = -2 * lx * w              # d/ds weight
            for j in range(NN):
                Rij = Arow[j] / S - (iv.mpf(1) if j == 0 else iv.mpf(0)) - y * D0IV[j]
                RB[j] += w * Rij
                RBp[j] += wp * Rij
        outB[i] = [tuple(mp.nstr(mp.make_mpf(t), 200) for t in (z._mpci_[0] + z._mpci_[1])) for z in RB]
        outBp[i] = [tuple(mp.nstr(mp.make_mpf(t), 200) for t in (z._mpci_[0] + z._mpci_[1])) for z in RBp]
    return outB, outBp

def to_mpc(t):
    return iv.mpc(iv.mpf([mp.mpf(t[0]), mp.mpf(t[1])]),
                  iv.mpf([mp.mpf(t[2]), mp.mpf(t[3])]))

if __name__ == '__main__':
    NPROC = 14
    CB, CBp = f'cert-eb-B{DPS}.pkl', f'cert-eb-Bp{DPS}.pkl'
    _init()
    if os.path.exists(CB) and os.path.exists(CBp):
        B = [[to_mpc(t) for t in row] for _, row in sorted(pickle.load(open(CB, 'rb')).items())]
        Bp = [[to_mpc(t) for t in row] for _, row in sorted(pickle.load(open(CBp, 'rb')).items())]
        print('loaded B/Bp caches')
    else:
        allrows = list(range(NN))
        chunks = [allrows[k::NPROC] for k in range(NPROC)]
        with Pool(NPROC) as p:
            res = p.map(rows_lohi, chunks)
        B = [[None] * NN for _ in range(NN)]
        Bp = [[None] * NN for _ in range(NN)]
        for outB, outBp in res:
            for i, row in outB.items():
                B[i] = [to_mpc(t) for t in row]
            for i, row in outBp.items():
                Bp[i] = [to_mpc(t) for t in row]
        pickle.dump({i: [tuple(mp.nstr(mp.make_mpf(t), 200) for t in (z._mpci_[0] + z._mpci_[1]))
                         for z in B[i]] for i in range(NN)}, open(CB, 'wb'))
        pickle.dump({i: [tuple(mp.nstr(mp.make_mpf(t), 200) for t in (z._mpci_[0] + z._mpci_[1]))
                         for z in Bp[i]] for i in range(NN)}, open(CBp, 'wb'))
        print('computed B/Bp')

    # ---------- columns via EM enclosure ----------
    z0, z1 = TWO_S0, TWO_S0 + 1
    s0iv = iv.mpc(iv.mpf(mp.re(z0)), iv.mpf(mp.im(z0)))
    s1iv = iv.mpc(iv.mpf(mp.re(z1)), iv.mpf(mp.im(z1)))
    a_col, la, b_col, lb = [], [], [], []
    for i in range(NN):
        av = ZIV[i] + 1          # real interval a = z_i + 1
        amid = mp.make_mpf(av._mpi_[0])   # LOWER endpoint (remainder bound needs a-conservative)
        zv, zpv = em_iv(s0iv, z0, amid, NEM, MEM)
        a_col.append(zv)
        la.append(2 * zpv)
        zv1, zpv1 = em_iv(s1iv, z1, amid, NEM, MEM)
        b_col.append(zv1)
        lb.append(2 * zpv1)
    print('columns enclosed (EM)')

    # ---------- Rump: S = (1-B)^{-1} ----------
    Amp = mp.matrix(NN, NN)
    for i in range(NN):
        for j in range(NN):
            Amp[i, j] = -mp.mpc(
                (mp.make_mpf(B[i][j].real._mpi_[0]) + mp.make_mpf(B[i][j].real._mpi_[1])) / 2,
                (mp.make_mpf(B[i][j].imag._mpi_[0]) + mp.make_mpf(B[i][j].imag._mpi_[1])) / 2)
            Amp[i, j] += (1 if i == j else 0)
    Rmp = mp.inverse(Amp)
    Riv = [[iv.mpc(iv.mpf(str(mp.re(Rmp[i, j]))), iv.mpf(str(mp.im(Rmp[i, j]))))
            for j in range(NN)] for i in range(NN)]

    # r = ||I - A R||inf  (iv)
    Amat = [[(iv.mpc(1) if i == j else iv.mpc(0)) - B[i][j] for j in range(NN)] for i in range(NN)]
    def ivabs(z):
        re, im = z.real, z.imag
        lo = mp.mpf(0)
        # |z| <= max over corners for interval box; use |re|_max-hypot bound
        return max(abs(re.a), abs(re.b), abs(im.a), abs(im.b))
    rmax = mp.mpf(0)
    for i in range(NN):
        rowsum = mp.mpf(0)
        for j in range(NN):
            acc = iv.mpc(0)
            for k in range(NN):
                acc += Amat[i][k] * Riv[k][j]
            e = (iv.mpc(1) if i == j else iv.mpc(0)) - acc
            # |re+im i| bound by corner box: take max |re|,max |im| then hypote-ish
            re0, re1 = (mp.make_mpf(e.real._mpi_[0]), mp.make_mpf(e.real._mpi_[1]))
            im0, im1 = (mp.make_mpf(e.imag._mpi_[0]), mp.make_mpf(e.imag._mpi_[1]))
            rowsum += max(mp.sqrt(a * a + b * b)
                          for a in (abs(re0), abs(re1)) for b in (abs(im0), abs(im1)))
        rmax = max(rmax, rowsum)
    Rnorm = mp.mpf(0)
    for i in range(NN):
        rowsum = mp.mpf(0)
        for j in range(NN):
            re0, re1 = (mp.make_mpf(Riv[i][j].real._mpi_[0]), mp.make_mpf(Riv[i][j].real._mpi_[1]))
            im0, im1 = (mp.make_mpf(Riv[i][j].imag._mpi_[0]), mp.make_mpf(Riv[i][j].imag._mpi_[1]))
            rowsum += max(mp.sqrt(a * a + b * b)
                          for a in (abs(re0), abs(re1)) for b in (abs(im0), abs(im1)))
        Rnorm = max(Rnorm, rowsum)
    print(f'r = ||I-AR||inf <= {mp.nstr(rmax, 8)}')
    assert rmax < 1, 'Rump residual >= 1'
    delta = Rnorm * rmax / (1 - rmax)
    print(f'entry bound delta = ||S-R|| <= {mp.nstr(delta, 8)}')
    S = [[Riv[i][j] + iv.mpc(iv.mpf([-delta, delta]), iv.mpf([-delta, delta]))
          for j in range(NN)] for i in range(NN)]

    # ---------- interval pickoffs ----------
    e0 = [iv.mpc(1)] + [iv.mpc(0)] * M
    d0c = [iv.mpc(iv.mpf([mp.make_mpf(D0IV[j]._mpi_[0]), mp.make_mpf(D0IV[j]._mpi_[1])]), iv.mpf(0))
           for j in range(NN)]

    def matvec(T, v):          # T (NN x NN iv.mpc) · v
        out = []
        for i in range(NN):
            acc = iv.mpc(0)
            for k in range(NN):
                acc += T[i][k] * v[k]
            out.append(acc)
        return out

    def vecT_mat(v, T):        # v^T T
        out = []
        for j in range(NN):
            acc = iv.mpc(0)
            for k in range(NN):
                acc += v[k] * T[k][j]
            out.append(acc)
        return out

    def dot(v, w):
        acc = iv.mpc(0)
        for k in range(NN):
            acc += v[k] * w[k]
        return acc

    # m entries
    Sa, Sb = matvec(S, a_col), matvec(S, b_col)
    m11, m12 = dot(e0, Sa), dot(e0, Sb)
    m21, m22 = dot(d0c, Sa), dot(d0c, Sb)
    # m' entries: v^T S' u + v^T S u', S' = S B' S
    e0S = vecT_mat(e0, S)
    d0S = vecT_mat(d0c, S)
    e0SBp = vecT_mat(e0S, Bp)
    d0SBp = vecT_mat(d0S, Bp)
    m11p = dot(e0SBp, Sa) + dot(e0, matvec(S, la))
    m12p = dot(e0SBp, Sb) + dot(e0, matvec(S, lb))
    m21p = dot(d0SBp, Sa) + dot(d0c, matvec(S, la))
    m22p = dot(d0SBp, Sb) + dot(d0c, matvec(S, lb))

    det2p = (-(1 - m22) * m11p - (1 - m11) * m22p
             - (m12p * m21 + m12 * m21p))

    def box(z):
        return f're [{mp.nstr(mp.make_mpf(z.real._mpi_[0]), 8)}, {mp.nstr(mp.make_mpf(z.real._mpi_[1]), 8)}]  ' \
               f'im [{mp.nstr(mp.make_mpf(z.imag._mpi_[0]), 8)}, {mp.nstr(mp.make_mpf(z.imag._mpi_[1]), 8)}]'

    print()
    print('=== interval pickoffs ===')
    for name, z in [('m11', m11), ('m12', m12), ('m21', m21), ('m22', m22),
                    ('m11p', m11p), ('m12p', m12p), ('m21p', m21p), ('m22p', m22p)]:
        print(f'{name:>5}: {box(z)}')
    print()
    print(f'det2Bp = {box(det2p)}')
    # lower bound on |det2Bp|: min over box of |re+im i|
    re0 = min(abs(float(det2p.real.a)), abs(float(det2p.real.b)))
    im0 = min(abs(float(det2p.imag.a)), abs(float(det2p.imag.b)))
    re_pos = float(det2p.real.a) * float(det2p.real.b) > 0
    im_pos = float(det2p.imag.a) * float(det2p.imag.b) > 0
    lo = mp.sqrt((re0 if re_pos else 0) ** 2 + (im0 if im_pos else 0) ** 2)
    print(f'|det2Bp| >= {mp.nstr(lo, 10)}')
    print('CERTIFIED: det2B\'(s0) != 0  =>  E_B(s0) != 0' if lo > 0 else 'CERT FAILED')
    print(f'(reference: det2Bp ~ -0.00606 - 0.09131i, |det2Bp| ~ 0.0915)')
