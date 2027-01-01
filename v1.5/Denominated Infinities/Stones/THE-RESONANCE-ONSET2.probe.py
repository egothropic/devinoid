import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-RESONANCE-POPULATION.probe.py').read().split('t0=time.time()')[0])
t0=time.time()
for np_ in [10, 20, 40]:
    w,m = wind_det_box(0.27,0.46,6.0,17.0,4000,n_per=np_)
    print(f'NC=4000 n_per={np_}: wind={w:+.3f}  min|det|={m:.2e}  [{time.time()-t0:.0f}s]',
          flush=True)
