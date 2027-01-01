# THE-ADELIC-CLAUSE.probe.py — probe the adelic object phi directly
# phi(s) = Lam(2s-1)/Lam(2s),  Lam(w) = pi^{-w/2} Gamma(w/2) zeta(w)
# Seats = poles of phi at s = rho/2 (Re = 1/4). Pairing phi(1-s)=1/phi(s)
# exact. The adelic clause, in contour form: phi's poles sit ONLY on
# Re = 1/4. Argument-principle counts, box by box — the operator's
# singleton measurement cross-checked against Lambda itself.
import mpmath as mp
mp.mp.dps = 50

def Lam(w):
    return mp.power(mp.pi, -w / 2) * mp.gamma(w / 2) * mp.zeta(w)

def phi(s):
    return Lam(2 * s - 1) / Lam(2 * s)

def dlogphi(s, h=None):
    if h is None:
        h = mp.mpf('1e-6') * max(1, abs(s))
    return (phi(s + h) - phi(s - h)) / (2 * h * phi(s))

def box_count(sig_lo, sig_hi, t_lo, t_hi, n=200):
    """Argument principle: (1/2pi i) oint phi'/phi ds = zeros - poles."""
    edges = []
    for k in range(n):  # bottom: left -> right
        edges.append(sig_lo + (sig_hi - sig_lo) * k / n + 1j * t_lo)
    for k in range(n):  # right: bottom -> top
        edges.append(sig_hi + 1j * (t_lo + (t_hi - t_lo) * k / n))
    for k in range(n):  # top: right -> left
        edges.append(sig_hi - (sig_hi - sig_lo) * k / n + 1j * t_hi)
    for k in range(n):  # left: top -> bottom
        edges.append(sig_lo + 1j * (t_hi - (t_hi - t_lo) * k / n))
    total = mp.mpc(0)
    for k in range(len(edges)):
        s0, s1 = edges[k], edges[(k + 1) % len(edges)]
        total += dlogphi(0.5 * (s0 + s1)) * (s1 - s0)
    return total / (2 * mp.pi * 1j)

g = [float(mp.zetazero(k).imag) / 2.0 for k in range(1, 6)]
print('seats:', [round(x, 4) for x in g])

print('\n=== pole counts: boxes ON the line (sigma 0.15-0.35) ===')
for i, t in enumerate(g):
    c = box_count(0.15, 0.35, t - 0.3, t + 0.3)
    print(f'seat {i+1} (t={t:.4f}):  count = {c:.6f}')

print('\n=== off-line boxes: between-seat and off-axis ===')
for (a, b, t1, t2, lab) in [
    (0.15, 0.35, (g[0] + g[1]) / 2 - 0.3, (g[0] + g[1]) / 2 + 0.3, 'between seats 1-2'),
    (0.30, 0.45, g[0] - 0.3, g[0] + 0.3, 'right of line, seat 1 height'),
    (0.05, 0.20, g[1] - 0.3, g[1] + 0.3, 'left of line, seat 2 height'),
    (0.15, 0.35, g[0] - 0.3, g[3] + 0.3, 'tall box: seats 1-4'),
]:
    c = box_count(a, b, t1, t2)
    print(f'{lab:34s} sigma [{a},{b}] t [{t1:.2f},{t2:.2f}]:  count = {c:.6f}')

print('\n=== unitary axis check: |phi| on Re s = 1/2 ===')
for t in [5.0, g[0], 8.0, g[2], 12.0]:
    print(f'|phi(0.5+{t:.3f}i)| = {abs(phi(0.5 + 1j*t)):.10f}')

print('\n=== pairing check: phi(1-s)*phi(s) ===')
for s in [0.3 + 7j, 0.4 + 10.5j, 0.2 + 8j]:
    print(f's={s}: phi(s)*phi(1-s) = {phi(s)*phi(1-s):.10f}')

print('\n=== σ-localization: shrinking windows around each pole ===')
for i, t in enumerate(g[:4]):
    for (a, b) in [(0.20, 0.30), (0.23, 0.27), (0.248, 0.252), (0.249, 0.251), (0.15, 0.23), (0.27, 0.35)]:
        c = box_count(a, b, t - 0.15, t + 0.15, n=80)
        print(f'seat {i+1}: sigma [{a:.3f},{b:.3f}] -> count {c:.6f}')
    print()
