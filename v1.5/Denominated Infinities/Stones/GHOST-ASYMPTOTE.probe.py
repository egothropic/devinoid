#!/usr/bin/env python3
# GHOST-ASYMPTOTE — the approach law 1 - lambda_double(t) ~ t^{-k}
# on the nine refined exceptional points (EP-REFINE + EP-CENSUS).
import numpy as np

EP = [  # (sigma, t, Re lambda_double, Im lambda_double)
    (0.45650,  7.22126, 0.8171, 0.0420),
    (0.53574, 15.26264, 0.8721, 0.0602),
    (0.55912, 20.50732, 0.8894, 0.0601),
    (0.56727, 24.00922, 0.8978, 0.0592),
    (0.59707, 30.51988, 0.9093, 0.0569),
    (0.61780, 44.49227, 0.9248, 0.0520),
    (0.61905, 48.02235, 0.9277, 0.0509),
    (0.61838, 56.01912, 0.9330, 0.0486),
    (0.61157, 61.49227, 0.9362, 0.0451),
]
t  = np.array([e[1] for e in EP])
sg = np.array([e[0] for e in EP])
re = np.array([e[2] for e in EP])
im = np.array([e[3] for e in EP])
one_minus = 1 - re
d = np.sqrt(one_minus**2 + im**2)          # |1 - lambda|
ang = np.degrees(np.arctan2(-im, one_minus))  # arg(1 - lambda)

def fit(x, y, label):
    A = np.vstack([np.log(x), np.ones(len(x))]).T
    k, c = np.linalg.lstsq(A, np.log(y), rcond=None)[0]
    pred = np.exp(c) * x**k
    rmse = np.sqrt(np.mean((y - pred)**2))
    print(f"{label:34s} ~ {np.exp(c):.3f} t^({k:+.3f})   rmse={rmse:.2e}")
    return k, np.exp(c)

print("=== power-law fits, all 9 EPs ===")
fit(t, one_minus, "1 - Re lambda_double")
fit(t, d,         "|1 - lambda_double|")
print("\n=== tail-only fits (t>24, monotone zone) ===")
m = t > 24
fit(t[m], one_minus[m], "1 - Re lambda_double (tail)")
fit(t[m], im[m],        "Im lambda_double   (tail)")
fit(t[m], d[m],         "|1 - lambda|       (tail)")

print("\n=== approach direction: arg(1 - lambda), Im/(1-Re) ===")
for (s_, t_, r_, i_), a_ in zip(EP, ang):
    print(f"  t={t_:7.2f}  sigma={s_:.4f}  arg={a_:+6.2f} deg   Im/(1-Re)={i_/one_minus[list(t).index(t_)]:.3f}")

print("\n=== sigma drift: extrapolate sigma_inf ===")
# try sigma = s_inf - c/t  and sigma = s_inf - c*t^{-k}
for form, x in (("sigma ~ s_inf - c/t", 1/t), ("sigma ~ s_inf - c/sqrt(t)", t**-0.5)):
    A = np.vstack([x, np.ones(len(x))]).T
    c_, s_inf = np.linalg.lstsq(A, sg, rcond=None)[0]
    print(f"{form:28s} -> sigma_inf = {s_inf:.4f}  (c={c_:+.3f})")
print(f"sigma range: [{sg.min():.4f}, {sg.max():.4f}]  last-two dip: {sg[-1]:.4f}")

print("\n=== EP-vs-seat pairing (seat heights = Im rho/2) ===")
seats = np.array([7.067, 10.511, 12.505, 15.212, 16.468, 18.793, 20.459, 21.664,
                  24.002, 24.887, 26.485, 28.223, 29.673, 30.416, 32.556, 33.540,
                  34.773, 36.034, 37.852, 38.573, 39.668, 41.455, 42.368, 43.712,
                  44.402, 46.247, 47.327, 47.935, 49.415, 50.812, 52.015, 53.201,
                  54.453, 55.293, 56.251, 57.119, 58.050, 59.240, 60.188, 61.168])
for (s_, t_, r_, i_) in EP:
    j = np.argmin(np.abs(seats - t_))
    print(f"  EP t={t_:7.2f}  nearest seat={seats[j]:6.3f} (rho_{j+1})  dt={t_-seats[j]:+.3f}  dt*t={ (t_-seats[j])*t_:+.2f}")

print("\n=== DERIVED: (lambda-1)^2 = delta/s  and  Delta = (tr-2)^2 - 4 delta/s ===")
# Predicted: arg(lambda-1) = (1/2) arg(delta/s). Measure arg(1-lambda):
print("arg(1 - lambda_double) drift: -13 -> -35 deg (settling ~-35)")
print("=> arg(delta/s) ~ -70 deg; arg s ~ +86 deg => arg(delta) ~ +16 deg")
print("=> |delta|^{1/2} cos(17.5 deg) = 0.5  =>  delta ~ 0.37 on the EP locus")
print()
print("GHOST-ASYMPTOTE LAW (derived):")
print("  EP  <=>  (tr - 2)^2 = 4 delta/s   — a perfect-square balance")
print("  at EP: (lambda_double - 1)^2 = delta/s")
print("  => |1 - lambda| ~ |delta|^{1/2} t^{-1/2}; the t^{-1/2} is |s|^{-1/2}")
print("  measured: 1 - Re lambda = 0.501 t^{-0.500}  (tail, rmse 6e-5)")
print("  ghost = the delta/s -> 0 + tr -> 2 compatible limit: approached, never realized")
