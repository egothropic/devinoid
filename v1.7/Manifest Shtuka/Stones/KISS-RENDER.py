# KISS-RENDER — render pass on the saved track (/tmp/kiss-track.npy)
# Tight window on the drift spiral (~1.3e-3 span): z(N) and
# pair z(N) converge on Re s = 1/4 — the kiss.
import numpy as np, io, time
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import rcParams
from PIL import Image

d = np.load('/tmp/kiss-track.npy')
RUNGS, zs = d[:, 0], d[:, 1] + 1j * d[:, 2]
seat = zs[-1]
def pair(z): return 0.5 - np.conj(z)
pz = pair(zs)

rcParams.update({'font.family': 'DejaVu Sans', 'text.color': '#c8ccd4',
                 'axes.edgecolor': '#3a3f4a', 'axes.labelcolor': '#c8ccd4',
                 'xtick.color': '#8a8f9a', 'ytick.color': '#8a8f9a'})
BG = '#0b0d12'

fig, ax = plt.subplots(figsize=(6.4, 6.4), dpi=110)
fig.patch.set_facecolor(BG); ax.set_facecolor(BG)

HW = 0.00085                       # Re half-window
HWI = 0.00105                      # Im half-window
ax.set_xlim(0.25 - HW * 1.35, 0.25 + HW * 1.35)
ax.set_ylim(seat.imag - HWI, seat.imag + HWI)
ax.set_xlabel('Re s'); ax.set_ylabel('Im s')
ax.axvline(0.25, color='#4a5064', lw=1.2, zorder=1)
ax.text(0.25 + HW * 0.06, seat.imag + HWI * 0.82, 'Re s = 1/4',
        fontsize=9, color='#7a8094', va='top')
ax.ticklabel_format(useOffset=False)
ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda v, p: f'{v:.4f}'))
ax.yaxis.set_major_formatter(plt.FuncFormatter(lambda v, p: f'{v:.4f}'))

ax.set_title('the seat within its own mirror', fontsize=11,
             color='#e8ebf2', pad=24)
ax.text(0.5, 1.015, 'tracked seat-zero z(N) of $g_N$ and its pair'
        ' $1/2 - \\overline{z(N)}$ — first seat, t ≈ 7.0674',
        transform=ax.transAxes, ha='center', fontsize=8.5, color='#8a8f9a')

seat_dot, = ax.plot([seat.real], [seat.imag], 'o', ms=8, mfc='none',
                    mec='#e8b74a', mew=1.6, zorder=5)
trail_z, = ax.plot([], [], '-', color='#6ea8ff', lw=1.0, alpha=0.55, zorder=3)
trail_p, = ax.plot([], [], '-', color='#ff7d7d', lw=1.0, alpha=0.55, zorder=3)
dot_z, = ax.plot([], [], 'o', ms=6.5, color='#9ec4ff', zorder=6)
dot_p, = ax.plot([], [], 'o', ms=6.5, color='#ffa0a0', zorder=6)
lbl_z = ax.text(0, 0, 'z(N)', fontsize=8.5, color='#9ec4ff')
lbl_p = ax.text(0, 0, 'pair z(N)', fontsize=8.5, color='#ffa0a0')
cnt = ax.text(0.02, 0.02, '', transform=ax.transAxes, fontsize=9,
              color='#a8adba', va='bottom')

frames = []
idx = np.unique(np.concatenate([
    np.round(np.geomspace(1, len(zs), 70) - 1).astype(int),
    np.arange(len(zs) - 1, len(zs))]))
for i in idx:
    trail_z.set_data(zs[:i + 1].real, zs[:i + 1].imag)
    trail_p.set_data(pz[:i + 1].real, pz[:i + 1].imag)
    dot_z.set_data([zs[i].real], [zs[i].imag])
    dot_p.set_data([pz[i].real], [pz[i].imag])
    lbl_z.set_position((zs[i].real + HW * 0.08, zs[i].imag + HWI * 0.1))
    lbl_p.set_position((pz[i].real - HW * 0.55, pz[i].imag - HWI * 0.13))
    cnt.set_text(f'N = {int(RUNGS[i])}')
    buf = io.BytesIO()
    fig.savefig(buf, format='png', facecolor=BG, bbox_inches='tight')
    buf.seek(0)
    frames.append(Image.open(buf).convert('P', palette=Image.ADAPTIVE))

frames += [frames[-1]] * 20
out = '/tmp/the-kiss.gif'
frames[0].save(out, save_all=True, append_images=frames[1:],
               duration=85, loop=0, optimize=True)
print(f'{len(frames)} frames -> {out}')
