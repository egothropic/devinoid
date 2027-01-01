# CERT-HMOMENT — certified interval certificate for `hmoment` at the
# seat s = ρ₁/2 = 0.25 + 7.0673624j:
#
#   the 59×59 minor  M[rows 1..59, cols 2..60]  of momentMat,
#     M_{i,k} = Σ_{n=1}^{4000} (z_i+n)^{-(2s+k)},
#   nonsingular   ⟺   ∀ g (g₀=g₁=0),  momentMat·g = 0 → g = 0.
#
# |det| ≈ 4.71e-1563 — exponentially degenerate: the certificate must
# work past ~1600 digits. Method = Rump verification: entries enclosed
# in complex intervals (iv.mpc), approximate inverse R from mp at
# higher dps, then  ‖I − A·R‖∞ < 1  verified in interval arithmetic —
# the residual is O(1)-scale, the 1e-1563 det is never enclosed.
#
# Modes:
#   rows LO HI        — compute iv rows LO+1..HI → cert-hmoment-rows.pkl shard
#   verify            — assemble all shards, invert, check residual
import mpmath as mp
from mpmath import iv, mpf, mpc
import sys, pickle, os, glob

M = 60
NMAX = 4000
NROWS = 59

def ziv_nodes():
    return [iv.mpf(0)] + [(1 + iv.cos(
        iv.pi * (iv.mpf(j) - iv.mpf('0.5')) / M)) / 2 for j in range(1, M + 1)]

SIV = None
def setup(ivd):
    global SIV
    iv.dps = ivd
    SIV = iv.mpc(iv.mpf(mpf('0.25')), iv.mpf(mpf('7.0673624')))

def row_iv(i):
    """Row i (node index) entries for k = 2..60 — interval-enclosed."""
    acc = [iv.mpc(0) for _ in range(59)]
    z = ziv_nodes()[i]
    for n in range(1, NMAX + 1):
        x = z + n
        v = iv.exp(-2 * SIV * iv.log(x))
        pinv = 1 / x
        pk = pinv * pinv
        for kk in range(59):
            acc[kk] += v * pk
            pk *= pinv
    return acc

def ser(a):
    return (float('inf'),) if not hasattr(a, 'real') else \
        ((a.real.a, a.real.b), (a.imag.a, a.imag.b))

if __name__ == '__main__':
    mode = sys.argv[1]
    if mode == 'rows':
        ivd = int(sys.argv[2]); setup(ivd)
        lo, hi = int(sys.argv[3]), int(sys.argv[4])
        rows = {}
        for i in range(lo, hi + 1):
            r = row_iv(i)
            rows[i] = [((a.real.a, a.real.b), (a.imag.a, a.imag.b))
                       for a in r]
            print(f'row {i} done', flush=True)
        with open(f'cert-hmoment-rows-{ivd}-{lo}-{hi}.pkl', 'wb') as f:
            pickle.dump(rows, f)
    elif mode == 'verify':
        ivd = int(sys.argv[2]); mpd = int(sys.argv[3])
        setup(ivd); mp.mp.dps = mpd
        allrows = {}
        for fn in glob.glob(f'cert-hmoment-rows-{ivd}-*.pkl'):
            with open(fn, 'rb') as f:
                allrows.update(pickle.load(f))
        missing = [i for i in range(1, NROWS + 1) if i not in allrows]
        assert not missing, f'missing rows {missing}'
        Aiv = [[iv.mpc(iv.mpf([re[0], re[1]]), iv.mpf([im[0], im[1]]))
                for (re, im) in allrows[i]] for i in range(1, NROWS + 1)]
        Amp = mp.matrix([[mpc((mpf(Aiv[i][j].real.a) +
                               mpf(Aiv[i][j].real.b)) / 2,
                              (mpf(Aiv[i][j].imag.a) +
                               mpf(Aiv[i][j].imag.b)) / 2)
                          for j in range(59)] for i in range(59)])
        Rmp = mp.inverse(Amp)
        Riv = [[iv.mpc(iv.mpf(Rmp[i, j].real), iv.mpf(Rmp[i, j].imag))
                for j in range(59)] for i in range(59)]
        worst = iv.mpf(0)
        for i in range(59):
            srow = iv.mpf(0)
            for j in range(59):
                acc = iv.mpc(0)
                for k in range(59):
                    acc += Aiv[i][k] * Riv[k][j]
                e = (iv.mpc(1) if i == j else iv.mpc(0)) - acc
                srow += abs(e)
            if srow.b > worst.b:
                worst = srow
            if i % 10 == 0:
                print(f'row {i}: cum-residual ≤ {mp.nstr(srow.b, 6)}', flush=True)
        print(f'iv.dps={ivd}  mp.dps={mpd}')
        print(f'‖I − A·R‖∞ ≤ {mp.nstr(worst.b, 10)}')
        print('CERTIFIED: hmoment at s = ρ₁/2' if worst.b < 1
              else 'CERT FAILED — raise precision')
