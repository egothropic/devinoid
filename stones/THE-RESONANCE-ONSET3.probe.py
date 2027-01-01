# small-box winding convergence at NC=4000 — if real zeros
# exist, fine sampling gives stable integers per box
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-RESONANCE-POPULATION.probe.py').read().split('t0=time.time()')[0])
t0=time.time()
NC=4000
for (x0,x1,y0,y1) in [(0.30,0.40,8.0,10.0),(0.30,0.40,10.0,12.0),
                     (0.30,0.40,12.0,14.0),(0.28,0.44,7.0,9.0)]:
    for np_ in [15, 30]:
        w,m = wind_det_box(x0,x1,y0,y1,NC,n_per=np_)
        print(f'box[{x0},{x1}]x[{y0},{y1}] n={np_}: '
              f'wind={w:+.3f} min={m:.1e} [{time.time()-t0:.0f}s]',flush=True)
