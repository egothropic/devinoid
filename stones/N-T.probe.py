# N(T) — the seat family's accumulation law at i-infinity.
# |Z_C(1/4+it)| dips = seats. Count N(T) = #seats with t<=T,
# compare to zeta's own count N_zeta(2T) (seats at gamma_n/2).
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 801)
t0 = time.time()
ts = np.arange(5.0, 60.0, 0.05)
vals = np.array([abs(cardinal_zeta(0.25 + 1j * t)) for t in ts])
np.save('N-T.vals.npy', np.array([ts, vals]))
print(f'scan done [{time.time()-t0:.0f}s]')
# local minima deeper than half of local median
seats = []
for k in range(2, len(ts) - 2):
    if vals[k] < vals[k-1] and vals[k] <= vals[k+1] and vals[k] < 0.35 * np.median(vals[max(0,k-20):k+21]):
        seats.append(ts[k])
# dedupe (keep deepest in 0.3 window)
seats_d = []
for s in seats:
    if not seats_d or s - seats_d[-1] > 0.3:
        seats_d.append(s)
print(f'\n{len(seats_d)} seats detected:')
print(' '.join(f'{s:.2f}' for s in seats_d))
print('\nvs zeta halves gamma_n/2:')
zs = [float(mp.zetazero(n).imag) / 2 for n in range(1, len(seats_d) + 6)]
print(' '.join(f'{z:.2f}' for z in zs if z < 60))
# N(T) comparison
print('\nN(T): measured seats vs N_zeta(2T) (count of gamma_n/2 <= T):')
gams = np.array([float(mp.zetazero(n).imag) / 2 for n in range(1, 200)])
for T in (10, 15, 20, 25, 30, 40, 50, 60):
    n_seat = sum(1 for s in seats_d if s <= T)
    n_zeta = int((gams <= T).sum())
    asym = (2 * T) / (2 * np.pi) * np.log((2 * T) / (2 * np.pi * np.e)) if T > 5 else 0
    print(f'  T={T:4.0f}: seats={n_seat:3d}  zeta-halves={n_zeta:3d}  (T/pi)ln(T/pi*e)~{asym:.1f}')
print(f'done [{time.time()-t0:.0f}s]')
