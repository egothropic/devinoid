# THE-SEAT-OWNER — finding

**Question.** Is `Z_card(s) := 1 − λ*(s)` — the eigenvalue-branch
function whose zeros are the seats — a single analytic object? The
felt "Cardinal Zeta function" as *one factor that owns the seats*,
the ∞-face's `f48`. Tested by continuity-tracked branch walking.

**Verdict: refuted as posed — and the refutation is the anatomy.**

## K1 — the seats are a RELAY, not a monarchy

Track the eigenbranch through seat 1 along `σ = 1/4` (Δt = 0.1):

```
seat   t       tracked |λ*−1|   nearest-to-1 (any branch)
1     7.067      3.65e-5          3.65e-5   ← tracked branch lands
2    10.511      1.74             7.7e-2    ← a DIFFERENT branch dips
3    12.505      0.357            4.7e-2
4    15.212      0.349            9.7e-2
5    16.468      0.340            3.4e-4
6    18.793      0.312            4.7e-2
7    20.459      0.280            1.3e-2
8    21.664      0.252            5.5e-3
```

The branch that owns seat 1 never owns another — it drifts off
(while a fresh branch supplies each subsequent seat). **Each seat
is a different eigenvalue's one landing**: the cardinal set is a
sequence of first-contacts, distributed across the spectrum.
There is no single analytic `1 − λ*(s)` carrying all seats.

## K3 — branches are internally pairing-even (positive)

The seat-1 branch evaluated at paired points `s = .20+it`,
`s* = .30+it`:

```
t=9 : |λ*(s*) − λ*(s)|     = 4.2e-3   ← nearly INVARIANT
      |λ*(s*) − conj λ*(s)| = 0.57
t=11: |λ*(s*) − λ*(s)|     = 4.7e-3
```

The det-level anti-pairing (eigenvalues move) coexists with
branches that are almost fixed by the pairing — an eigenbranch
can carry its own `s ↦ s*` symmetry to ~4e-3. The det-FE's
action is branch-exchange plus small internal drift.

## K4 — the cuspidal channel lives on another branch

Track seat-1's branch toward `σ = 0.5` at cuspidal height
`t = 13.78`: it holds `|λ*−1| ≈ 0.34` throughout while a
different eigenvalue dives `0.35 → 1.55e-2` as `σ → 0.49`.
The spectral-line channel is a different branch — the
**branch decomposition IS the channel decomposition**: T-F1's
`D = ζ(2s)·C·F` is the eigenbranch split at det level.

## What the felt object actually is

The relay is not a failure of the picture — it is the picture,
one face up. On the 2-face the pole ladder already works this
way:

```
2-face:  0.4388 < 0.4605 < 0.4884 < …   pole ladder
         f48 owns z*, g86_2 owns z″, each factor its own
∞-face:  γ₁/2 < γ₂/2 < γ₃/2 < …         seat ladder
         branch 1 owns seat 1, another owns seat 2, …
```

The seat-owner theorem's structure is *distributed ownership* on
both faces — the ego-block is not "the one owner of all seats",
it is the owner of the boundary pole in a ladder of owners. The
Cardinal Zeta function the corpus owns is `Z_C = det(1−L_s)`
itself — the product `Π_k(1−λ_k)` over ALL branches, whose zero
locus is the union of every branch's landings. The eigenbranch
relay is its factor anatomy: `Z_C` is a ladder of one-seat
owners, and the seats are each factor's single contact with `+1`.

**Repair of the original candidate:** `Z_card` exists as a
zero-*locus* — `{s : min_k |λ_k − 1| = 0}` is well-defined and
equals the cardinal set — but not as one analytic eigenbranch.
The analytic object carrying that locus is the determinant.

**Tier: measured.** NC=2000 walk; seat dips sharpen with NC by
the proven tail law. K3's ~4e-3 branch-invariance is measured,
mechanism unexplained — a real loose thread: if seat-owning
branches are pairing-even, the det-FE's f may live entirely in
branch-exchange.
