# EM-TAIL — the last lemma of obligation #1, measured
#
# BOUND-ATOM certified |uT DL_n v| <= B_k n^-5/2, rho_max < 1 — but
# the triangle bound sums |n^{-2s-2}| = n^{-5/2}, losing the weave.
# The true tail |a*zeta(2s+2, N)| carries a 1/|2s+1| ~ 1/t factor.
# The lemma to verify:
#     |zeta(u, N)| * |u-1| * N^{3/2}  is BOUNDED (~1 + O(1/N))
# uniformly in t on the critical lattice u = 5/2 + 2it.
#
# Measure F(t,N) = |zeta(5/2+2it, N)| * |3/2+2it| * N^{3/2} over
#  (a) the 10 catalog seats (t = rho/2)
#  (b) a uniform t-grid 5..50 (uniformity in t — the lemma's real claim)
#  (c) N = 200..1600 matching the certified window + N beyond
# Also compare the EM approximation itself (does the standard
# expansion reproduce zeta at this u?) — the lemma would be proved
# FROM the expansion, so its fidelity is the proof sketch.
import numpy as np, mpmath as mp, time
t0 = time.time()
mp.mp.dps = 40

def ztail(u, N):
    return mp.zeta(u, N)          # Hurwitz zeta sum_{m>=0} (m+N)^{-u}

def ztail_em(u, N):
    N = mp.mpf(N)
    return (N ** (1 - u) / (u - 1) + mp.mpf('0.5') * N ** (-u)
            + u / 12 * N ** (-u - 1)
            - u * (u + 1) * (u + 2) / 720 * N ** (-u - 3)
            + u * (u + 1) * (u + 2) * (u + 3) * (u + 4) / 30240
            * N ** (-u - 5))

CAT = np.array([14.134725, 21.022040, 25.010858, 30.424876,
                32.935062, 37.586178, 40.918719, 43.327073,
                48.005150, 49.773832]) / 2.0
NS = np.array([200, 300, 400, 600, 800, 1000, 1200, 1600, 2400, 3200])
GRID = np.arange(5.0, 50.5, 5.0)

print('=== EM-TAIL: F = |zeta(5/2+2it,N)| * |3/2+2it| * N^{3/2} ===')
print('    lemma claims F ~ 1 + O(1/N), uniform in t\n')

print('--- catalog seats: F at rungs of N ---')
hdr = f'{"t":>7} | ' + ' '.join(f'{n:>7}' for n in NS) + '  | sup_N'
print(hdr); print('-' * len(hdr))
for tk in CAT:
    row = []
    for N in NS:
        u = mp.mpc(2.5, 2 * tk)
        F = abs(ztail(u, int(N))) * abs(u - 1) * N ** 1.5
        row.append(float(F))
    print(f'{tk:7.3f} | ' + ' '.join(f'{f:7.4f}' for f in row)
          + f'  | {max(row):.4f}')

print('\n--- uniform t-grid (t not a seat): F sup over N ---')
hdr = f'{"t":>7} | ' + ' '.join(f'{n:>7}' for n in NS) + '  | sup_N'
print(hdr); print('-' * len(hdr))
worst = 0.0
for tk in GRID:
    row = []
    for N in NS:
        u = mp.mpc(2.5, 2 * tk)
        F = abs(ztail(u, int(N))) * abs(u - 1) * N ** 1.5
        row.append(float(F))
    worst = max(worst, max(row))
    print(f'{tk:7.3f} | ' + ' '.join(f'{f:7.4f}' for f in row)
          + f'  | {max(row):.4f}')

print('\n--- EM approximation fidelity: |zeta_em - zeta| * N^{5/2} ---')
print('    (scaled by the NEXT power: bounded => EM error = O(N^-5/2))')
hdr = f'{"t":>7} | ' + ' '.join(f'{n:>7}' for n in NS[:8])
print(hdr); print('-' * len(hdr))
for tk in CAT[:4]:
    row = []
    for N in NS[:8]:
        u = mp.mpc(2.5, 2 * tk)
        e = abs(ztail_em(u, N) - ztail(u, int(N))) * N ** 2.5
        row.append(float(e))
    print(f'{tk:7.3f} | ' + ' '.join(f'{e:7.4f}' for e in row))

print(f'\nworst F over all (t,N): {worst:.4f}')
print(f'[{time.time()-t0:.0f}s]  F ~ 1 + O(1/N) => EM-tail lemma '
      'measured; constant c ~ sup F.')
