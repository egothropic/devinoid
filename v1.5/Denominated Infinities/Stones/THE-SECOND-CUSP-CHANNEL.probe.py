# THE-SECOND-CUSP-CHANNEL — the +1 sheet's own zeta family.
# det(1+L_s) carries zeta(2s+1) (banked: pole at s=0, |s*det|->1.44).
# zeta(2s+1) zeros sit at s=(rho-1)/2: Re s = -1/4 — the second
# cusp's OWN seat family, on the mirror line, inside validity
# (Re s > -1/2). Does the +1 sheet dip there? Does it carry its
# own factor-form pairing G+? Is R+ = det(1+L)/zeta(2s+1)
# nonvanishing?
import numpy as np, mpmath as mp, time
mp.mp.dps = 40
exec(open('THE-EXACT-EVENNESS.probe.py').read().split('print("=" * 70)')[0])
M = 60
nodes, nn, cw, D = make_grid(M)
def detp_at(s, NC):          # det(1 + L_s) — the +1 sheet
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) + Mz)
def detm_at(s, NC):
    Mz, _ = build(s, nodes, nn, cw, D, NC)
    return np.linalg.det(np.eye(nn) - Mz)
t0 = time.time()

print('=== 1. +1-sheet dips at s = -1/4 + i*gamma_k/2 ===')
gam = [float(mp.im(mp.zetazero(k))) for k in range(1, 11)]
for NC in [1000, 2500]:
    hits = 0; rows=[]
    for k, g in enumerate(gam, 1):
        t = g/2.0
        d    = abs(detp_at(-0.25 + 1j*t, NC))
        d_lo = abs(detp_at(-0.25 + 1j*(t-0.35), NC))
        d_hi = abs(detp_at(-0.25 + 1j*(t+0.35), NC))
        ratio = d/min(d_lo,d_hi)
        rows.append((k,t,d,ratio))
        if ratio < 0.5: hits += 1
    print(f'NC={NC}: {hits}/{len(rows)} mirror-halves dip <0.5x '
          f'[{time.time()-t0:.0f}s]', flush=True)
    for k,t,d,r in rows:
        print(f'   k={k:2d} t={t:6.3f} |det(1+L)|={d:.3e} ratio={r:.3f}')

print('\n=== 2. +1-sheet pairing factor G+ ===')
for sg, t in [(0.20,10.0),(0.22,18.0),(0.15,20.0)]:
    s = sg+1j*t; ss=(0.5-sg)+1j*t
    G = detp_at(ss,1500)/detp_at(s,1500)
    print(f'  s={s}: G+={G:.4f} |G+|={abs(G):.4f}', flush=True)

print('\n=== 3. R+ = det(1+L)/zeta(2s+1) over box ===')
NC=1500
for sg in [0.05,0.15,0.25,0.35,0.45]:
    row=[]
    for t in np.arange(6.0,22.0,3.5):
        s=sg+1j*t
        row.append(abs(detp_at(s,NC)/complex(mp.zeta(2*s+1))))
    print(f'  sigma={sg:.2f}: ' + ' '.join(f'{x:.3f}' for x in row),
          flush=True)

print('\n=== 4. det(1-L^2) = det(1-L)*det(1+L) spot ===')
for s in [0.20+10j, 0.30+14j]:
    Mz,_ = build(s, nodes, nn, cw, D, 1500)
    d2 = np.linalg.det(np.eye(nn) - Mz@Mz)
    dm = np.linalg.det(np.eye(nn) - Mz)
    dp = np.linalg.det(np.eye(nn) + Mz)
    print(f'  s={s}: d2={d2:.4e}  dm*dp={dm*dp:.4e}  '
          f'ratio={d2/(dm*dp):.6f}')
print(f'done [{time.time()-t0:.0f}s]')
