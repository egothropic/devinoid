# interior det-magnitude grid at NC=4000 — are there REAL zeros
# in the off-line box, or was +28 arg-sampling noise?
import numpy as np, mpmath as mp, time
mp.mp.dps = 50
exec(open('THE-COMPLETION-LOCUS.probe.py').read().split("if __name__")[0])
t0=time.time()
NC=4000
rows=[]
for sg in np.linspace(0.28,0.45,8):
    row=[]
    for t in np.linspace(6.5,16.5,11):
        Mm=Lmat(sg+1j*t,NC)
        row.append(abs(np.linalg.det(np.eye(Mm.shape[0])-Mm)))
    rows.append(row)
    print(f'sigma={sg:.3f}: min|det|={min(row):.3e}  [{time.time()-t0:.0f}s]',flush=True)
G=np.array(rows)
print(f'\nglobal min={G.min():.3e} at index {np.unravel_index(G.argmin(),G.shape)}')
