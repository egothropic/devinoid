# GAUGE-BLIND — the even-sublattice blindness is a gauge artifact

`node GAUGE-BLIND.probe.js` → **5/5**.

§10's last open edge closed. Question: can *any* `w`-type observable see the
even ideal chain's `±`? Answer: **the sign is real and in the data — the
instrument blinds itself by deriving its coordinate frame from the element
it measures.**

## The mechanism (all verbatim)

**GB1 — the distinction is pure index-orientation.**

```
jv_{−j}[t] = (−1)^j · jv_j[n−t]        2403576/2403576, all frames/levels
```

On evens the `jv`-array for `−j` is literally the `jv`-array for `j` read
backwards — no values differ, only their ORDER. The sign of an even element
lives entirely in which direction the array is read.

**GB2 — σ is mirror-covariant on the sampled lattice.**

```
σ_{n−t}(e−s) = σ_t(s)     verbatim on all ODD t, every level e = 2^k
```

4072 defects across the sweep — **every one at the self-mirror `t = 0`**
(where `σ_0(e−s) = −σ_0(s)`, anti-covariant) — and `t = 0` never enters the
odd-position sample. The canonical weight family is exactly covariant
everywhere it can be evaluated.

**GB3 — the gauge coupling forces blindness.**

```
s(−j) ≡ −s(j)  (mod e)   verbatim      [s = 2mj = 2·m0·j⁻¹-derived shift]
```

So for ANY mirror-covariant weight family `a_t(s)` (covariance =
`a_{n−t}(−s) = a_t(s)` on the sampled lattice):

```
W(−j) = Σ σ_t(−s)·jv_{−j}[t] = Σ σ_{n−t}(−s)·jv_j[t] = Σ σ_t(s)·jv_j[t] = W(j)
```

Every `s`-derived readout is blind *by construction* — verified on the
canonical `w` (0/7176) **and** on a random sweep of arbitrary covariant
weight families (0/360): the theorem is the covariance, not the
coefficients.

**GB4 — the escape.** A *fixed external* shift `s` (coordinate frame not
derived from `j`) separates `(−j, j)` on evens **90.2%** of `(j, e, s)` —
the sign is right there in the ordering. But the separation is
value-generic: only ~9% of separations are exact `−1` — an external frame
sees *a difference*, not a `±`-channel.

## The statement

> On the even sublattice, the `±` of `j` is **pure index-orientation** —
> present in the data's ordering, invisible to every observable whose
> coordinate frame is derived from the measured element (`s = s(j)` with
> `s(−j) = −s(j)`). This is not an information bound: it is the price of
> aiming the instrument's own frame at the element. Any non-covariant probe
> (external `s`, asymmetric fixed weights) reads the sign — but as an
> unstructured value, not a channel: the even sublattice *has* no
> `±`-channel in this observable family, only an orientation.

**Consequence for the census:** the even chain's blindness is not a feature
of the arithmetic — it is a feature of the fold's self-referential gauge.
An observable on an external frame would see the even `±` as an ordinary
value-difference and could in principle be folded into a new instrument —
but it would not participate in the `NEG`-aggregate the way the odd
channel does (the sign would be a magnitude signal, not a register sign).

**Tier:** proven — GB1/GB2/GB3 verbatim identities + the covariance
argument (one reindexing); GB4 measured escape confirming the data is
present.
