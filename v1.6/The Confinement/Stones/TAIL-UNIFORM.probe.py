# TAIL-UNIFORM — the shared kernel of `tracked` and `rate`:
# local-uniform convergence of g_N to the limit object
#
# `tracked` (every critical seat = limit of a truncation family) is
# Hurwitz's theorem applied to g_N -> g, and Hurwitz needs uniform
# convergence on compacts. `rate` needs the same estimate on the
# critical line. ONE quantity serves both:
#
#     r_N(s) = g_1600(s) - g_N(s)   (g_1600 = limit proxy, house conv.)
#     claim: sup_{s in box} |r_N(s)| ~ C(sigma) * N^{-(2 sigma + 1)}
#
# Box: sigma in {0.15..0.60}, t in {5..55} — covers the critical
# line sigma=1/4 (row exponent target 3/2) with margin on both sides.
# Per-sigma fit of sup_t |r_N| gives alpha(sigma); the theorem wants
# alpha(sigma) = 2*sigma+1 — the per-atom decay integrated.
import numpy as np, time
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
t0 = time.time()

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

def g_at(sarr, NC):
    sarr = np.asarray(sarr)
    w = W_i[:, :NC] ** (-2.0 * sarr[:, None, None])
    Bm = np.einsum('min,inj->mij', w, R_max[:, :NC, :])
    S = np.linalg.solve(EYE[None] - Bm, EYE[None].repeat(len(sarr), 0))
    av = np.stack([zeta_h(2 * s) for s in sarr])
    return np.einsum('j,mjk,mk->m', e0, S, av) - 0.5

SIG = np.array([0.15, 0.20, 0.25, 0.30, 0.40, 0.50, 0.60])
TS = np.arange(5.0, 55.0, 1.0)
NCS = np.array([200, 300, 400, 600, 800, 1000, 1200])

BOX = (SIG[:, None] + 1j * TS[None, :]).ravel()

print('=== TAIL-UNIFORM: r_N(s) = g_1600 - g_N on the box ===')
print('    per-sigma: sup_t |r_N|, fit exponent alpha(sigma)')
G_inf = np.zeros(len(BOX), dtype=complex)
CH = 64
for i in range(0, len(BOX), CH):
    G_inf[i:i + CH] = g_at(BOX[i:i + CH], 1600)

# store per-sigma sups
SUP = np.zeros((len(SIG), len(NCS)))
for c, NC in enumerate(NCS):
    gN = np.zeros(len(BOX), dtype=complex)
    for i in range(0, len(BOX), CH):
        gN[i:i + CH] = g_at(BOX[i:i + CH], NC)
    r = np.abs(G_inf - gN).reshape(len(SIG), len(TS))
    SUP[:, c] = r.max(1)

hdr = f'{"sigma":>6} | ' + ' '.join(f'N={n:<5}' for n in NCS) + \
      ' | alpha(fit)  (2s+1)'
print('\n' + hdr); print('-' * len(hdr))
for i, sg in enumerate(SIG):
    al, _ = np.polyfit(np.log(NCS.astype(float)),
                       np.log(SUP[i] + 1e-300), 1)
    print(f'{sg:6.2f} | ' +
          ' '.join(f'{v:8.2e}' for v in SUP[i]) +
          f' | {-al:8.3f}  ({2*sg+1:.2f})')

# the critical row, normalized: sup_t |r_N| * N^{3/2}
i4 = list(SIG).index(0.25)
print(f'\n--- sigma=1/4 row: sup_t |r_N| * N^1.5 (bounded => uniform '
      'conv at the clause rate) ---')
for c, NC in enumerate(NCS):
    print(f'  N={NC:5d}:  {SUP[i4, c] * NC ** 1.5:9.4f}')
print(f'[{time.time()-t0:.0f}s]')
