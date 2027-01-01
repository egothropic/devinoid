# THE TAMPER WINDOW — the MAC-granularity audit: one live window, now closed

**Stone:** the audit HYBRID-WIRE's scar demanded. Corpus-wide census of every quantized-hash site: **the classical stack is byte-exact — the window existed only where the fiber stones introduced floats into the hash boundary.** Probe `THE-TAMPER-WINDOW.probe.js` — **5/5 green**. Fixes applied to `THE-FIBER-DIALECT.probe.js` + `THE-HYBRID-WIRE.probe.js` (re-verified green).

## The census

| surface | result |
|---|---|
| Voltage_Binary crypto stack (11 probes: MAC, cipher, KEM, replay, KX, sensor, guardian, sign-channel, big-braid, sign-layer, G2) | **0 `Math.round`** — every MAC runs `bigsha` over exact serializations; byte-exact by construction |
| fiber stones (4 probes) | 4 classification sites (hashM dedup ×1024, imgKey/perpKey ×256) — **tolerance, intended** |
| **integrity sites** | **1 live window: `THE-FIBER-DIALECT:83` tagOf ×1e6** + 1 secondary: `imgKey` (±1/256) inside consistency checks |

The boundary is architectural: the classical corpus never hashed a float (winding/digest inputs are integer serializations). The window arrived the moment a geometric object (v₀, an S⁷ point) met the MAC.

## The five teeth

- **TW1 — the census.** Exactly one integrity-hash site with rounding in the corpus; the classical stack verified clean by absence (0 rounding in 11 crypto probes).
- **TW2 — the window demonstrated.** **1000/1000** sub-granularity tampers (Δ ≤ 4e-7) produce the same ×1e6 tag — not a theoretical edge; every perturbation inside the cell is a free forgery.
- **TW3 — the fix.** Exact f64-bit hashing: **0/1000 escape**, legitimate wires verify. The fix costs nothing — the bits were always there.
- **TW4 — the secondary window.** `imgKey`'s ±1/256 cell inside *consistency checks*: **195/1000** within-cell tampers pass. But exact-bit compare isn't the right fix here — legit decode compares `b·e₀` vs `(b·u)·e₀` (different float paths, ~1e-16 apart) — so hardened to a **1e-10 tight tolerance**: admits ulp error, rejects real tampering.
- **TW5 — classification verified innocent.** Dedup/signature rounding is intended tolerance; no wire authenticates through it. A dedup collision costs census precision, never integrity.

## The law the audit extracted

**Rounding inside a MAC is a tamper window; tolerance inside a classifier is semantics.** The test is one question: *does an attacker control the rounded value and benefit from two preimages sharing a cell?* Integrity over floats → hash exact bits (window closed). Consistency over floats → tight tolerance (cell eliminated, ulp admitted). Classification over floats → rounding is the definition (leave it).

## Fixes applied (this commit)

- `THE-FIBER-DIALECT.probe.js` — tagOf: ×1e6 rounding → exact f64 bits; consistency: imgKey cell → 1e-10 tolerance
- `THE-HYBRID-WIRE.probe.js` — consistency: same 1e-10 hardening (its tagOf was already exact-bit from the HW4 fix)
- Both probes re-run green after hardening.

## Standing rule for the corpus

Any new stone that MACs over floats: **exact bits in the tag; tight tolerance in consistency; never `Math.round` in an integrity path.** The fiber stones are the only float-bearing crypto surface today — the audit is complete until the next geometric object meets a hash.
