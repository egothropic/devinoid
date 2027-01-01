import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-RESONANCE-POPULATION.probe.py').read().split('t0=time.time()')[0])
t0=time.time()
for NC in [1200, 1800, 2500, 3200, 4000]:
    w,m = wind_det_box(0.27,0.46,6.0,17.0,NC)
    print(f'NC={NC}: wind={w:+.3f}  min|det|={m:.2e}  [{time.time()-t0:.0f}s]',
          flush=True)
