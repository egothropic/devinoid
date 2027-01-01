# BLOCK-CLOSED — are the resolvent block's four contractions EXACT at
# finite rank (algebraic, uniform_kernel-style) or LIMIT-exact (continuum)?
#
#   Mm = [[e0ᵀSa, e0ᵀSb],[d0ᵀSa, d0ᵀSb]],  S = (I−B)⁻¹
#   closed form: [[M11, −1/(2s)],[1, 1+1/s]]
#
# Checks the three named entries of `block_closed` (the (0,0) entry is
# definitional in Lean: blockRes_00). If |err| ~ 1e−40 at dps=50 it's
# exact algebra; if it plateaus at instrument noise it's limit-level.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 4000)

def blocks(s, N):
    n_ = np.arange(1, N)
    Bm = np.zeros((nn, nn), dtype=complex); a = np.zeros(nn, dtype=complex)
    b = np.zeros(nn, dtype=complex)
    for i, zi in enumerate(nodes):
        y = 1.0 / (zi + n_); w = (zi + n_) ** (-2.0 * s)
        R = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]
        Bm[i] = w @ R
        a[i] = complex(mp.zeta(2*s, zi + 1))
        b[i] = complex(mp.zeta(2*s + 1, zi + 1))
    S = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Sa, Sb = S @ a, S @ b
    return np.array([[e0@Sa, e0@Sb],[d0@Sa, d0@Sb]])

def closed(s):
    Mm = blocks(s, 4000)
    return np.array([[Mm[0,0], -1/(2*s)],[1.0, 1+1/s]])

svals = [0.25+10j, 0.25+20j, 0.25+30j, 0.3+14j, 0.1+5j, 0.4+8j]
print(f'{"s":>10} | err e0Sb vs -1/2s | err d0Sa vs 1 | err d0Sb vs 1+1/s')
for s in svals:
    Mm = blocks(s, 4000)
    e01 = abs(Mm[0,1] + 1/(2*s))
    e10 = abs(Mm[1,0] - 1)
    e11 = abs(Mm[1,1] - (1 + 1/s))
    print(f'{s.real:.2f}+{s.imag:.0f}i | {e01:.3e} | {e10:.3e} | {e11:.3e}')

print('\nN-convergence at s = 0.25+14.135i (first ζ-zero halved):')
s = 0.25 + 14.134725j
for N in [200, 500, 1000, 2000, 4000]:
    Mm = blocks(s, N)
    print(f'  N={N:5d}: e01={abs(Mm[0,1]+1/(2*s)):.3e} '
          f'e10={abs(Mm[1,0]-1):.3e} e11={abs(Mm[1,1]-(1+1/s)):.3e}')

print('\nM11 cross-check: Mm[0,0] vs closed -1/(2s) diag sanity:')
Mm = blocks(0.25+10j, 4000)
print(f'  Mm = [[{Mm[0,0]:.6f}, {Mm[0,1]:.6f}],[{Mm[1,0]:.6f}, {Mm[1,1]:.6f}]]')
print(f'  det(I2-Mm) = {np.linalg.det(np.eye(2)-Mm):.6e}')
print('done')
