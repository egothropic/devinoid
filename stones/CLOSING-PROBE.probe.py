# CLOSING-PROBE — does max|Im λ_i| admit a gap bound off the seat lattice?
# Object-form confinement: SeatLocus ⊆ FixedSet. The field's zeros are the
# intersection L_land ∩ L_comp. Closing needs three measurable pieces:
#   A. TRANSVERSALITY — det[∇Imλ_land, ∇Imλ_comp] ≠ 0 at seats (isolated zeros)
#   B. THE CONE — max|Im| ~ c·r^a on small circles around seats (local exclusion)
#   C. STRIP FLOOR — min_σ max|Im| mid-way between seats (the off-lattice gap)
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-CARDINAL-ZETA.py').read().split('if __name__')[0])
ns_ = np.arange(1, 1000); N = len(ns_)
R_all = np.zeros((nn, N, nn), dtype=complex)
for i, zi in enumerate(nodes):
    y = 1.0 / (zi + ns_)
    R_all[i] = interp_pts(y) - e0[None, :] - y[:, None] * d0[None, :]

def pair_ev(s):
    W = (nodes[:, None] + ns_[None, :]) ** (-2.0 * s)
    Bm = np.einsum('in,inj->ij', W, R_all)
    a = np.array([complex(mp.zeta(2*s, zi + 1)) for zi in nodes])
    b = np.array([complex(mp.zeta(2*s + 1, zi + 1)) for zi in nodes])
    Res = np.linalg.solve(np.eye(nn) - Bm, np.eye(nn))
    Mm = np.array([[e0@Res@a, e0@Res@b],[d0@Res@a, d0@Res@b]])
    ev = np.linalg.eigvals(Mm)
    hi = ev[np.argmin(abs(ev - 1.0))]
    lo = ev[np.argmax(abs(ev - 1.0))]
    return hi, lo

def field(s):
    hi, lo = pair_ev(s)
    return max(abs(hi.imag), abs(lo.imag))

ZEROS = [14.1347, 21.0220, 25.0109, 30.4249, 32.9351, 37.5862, 40.9187,
         43.3271, 48.0052, 49.7738, 52.9703, 56.4462, 59.3470, 60.8318]
eps = 2e-4
t0 = time.time()

print('=== A. TRANSVERSALITY AT SEATS ===')
print('   J = ∂σIm_land·∂tIm_comp − ∂tIm_land·∂σIm_comp  (nonzero ⟹ isolated)')
Jts = []
for tn in ZEROS:
    s0 = 0.25 + 1j*tn
    def imats(sg, tg):
        h, l = pair_ev(sg + 1j*tg); return h.imag, l.imag
    ih_p, il_p = imats(0.25+eps, tn); ih_m, il_m = imats(0.25-eps, tn)
    ih_tp, il_tp = imats(0.25, tn+eps); ih_tm, il_tm = imats(0.25, tn-eps)
    dsh = (ih_p-ih_m)/(2*eps); dth = (ih_tp-ih_tm)/(2*eps)
    dsl = (il_p-il_m)/(2*eps); dtl = (il_tp-il_tm)/(2*eps)
    J = dsh*dtl - dth*dsl
    Jts.append((tn, J, dsh, dth))
    print(f't={tn:7.4f}  J={J:+10.4f}   (∂σ_land={dsh:+.3f} ∂t_land={dth:+.4f} '
          f'∂σ_comp={dsl:+.3f} ∂t_comp={dtl:+.4f})', flush=True)

print('\n=== B. THE CONE — max|Im| on circles of radius r around seats ===')
print('   fit max|Im| ~ c·r^a ; linear cone (a≈1) ⟹ exclusion radius ~ floor/c')
for tn in ZEROS[:8]:
    for r in [0.01, 0.02, 0.05, 0.10]:
        vals = [field(0.25 + r*np.cos(th) + 1j*(tn + r*np.sin(th)))
                for th in np.linspace(0, 2*np.pi, 12, endpoint=False)]
        print(f't={tn:7.4f}  r={r:.2f}  min-circle={min(vals):.6f}  '
              f'mean={np.mean(vals):.6f}', flush=True)

print('\n=== C. STRIP FLOOR between seats ===')
print('   min over σ∈[0.08,0.42] at mid-heights; also σ-position of the min')
sgs = np.arange(0.08, 0.43, 0.01)
mids = [(ZEROS[i]+ZEROS[i+1])/2 for i in range(len(ZEROS)-1)]
for tm in mids:
    vals = np.array([field(sg + 1j*tm) for sg in sgs])
    k = np.argmin(vals)
    print(f't={tm:7.4f}  floor={vals[k]:.6f} at σ={sgs[k]:.3f}   '
          f'(axis {vals[np.argmin(abs(sgs-0.25))]:.6f})', flush=True)

print(f'\n{time.time()-t0:.0f}s')
