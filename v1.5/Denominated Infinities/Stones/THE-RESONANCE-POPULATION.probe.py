# THE-RESONANCE-POPULATION — is the +28 strip population
# depth-dependent? Same det(1-L), same box [0.27,0.46]x[6,17]
# (excludes BOTH named lines), escalating NC. If winding grows
# with NC, the strip is populated by truncation artifacts and
# the +8 census counts the stable sector only.
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split("if __name__")[0])

def wind_det_box(x0,x1,y0,y1,NC,n_per=10):
    ts = []
    for x,y in [(x0,y) for y in np.linspace(y0,y1,n_per)] + \
               [(x,y1) for x in np.linspace(x0,x1,n_per)] + \
               [(x1,y) for y in np.linspace(y1,y0,n_per)] + \
               [(x,y0) for x in np.linspace(x1,x0,n_per)]:
        ts.append(x+1j*y)
    fs=[]
    for s in ts:
        Mm = Lmat(s, NC)
        fs.append(np.linalg.det(np.eye(Mm.shape[0])-Mm))
    fs=np.array(fs)
    darg = np.angle(fs[1:]*np.conj(fs[:-1]))
    return darg.sum()/(2*np.pi), np.min(np.abs(fs))

t0=time.time()
for NC in [250, 500, 900]:
    w,m = wind_det_box(0.27,0.46,6.0,17.0,NC)
    print(f'NC={NC}: wind={w:+.3f}  min|det|={m:.2e}  [{time.time()-t0:.0f}s]',
          flush=True)
