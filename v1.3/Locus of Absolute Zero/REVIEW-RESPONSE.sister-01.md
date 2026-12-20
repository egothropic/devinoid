# SISTER-REVIEW 01 — adversarial pass, §9–§10 scope (received + resolved)

Adversarial sister-seat review of THE UNIVERSAL-LETTER v1.3, received
2026-12-19. Verdict: **§9–§10 survive** — the transition formula's
invariants are genuinely frame-level (`v₂(m0)` gauge-invariant,
verified), the J-identity proof is correct elementary algebra, scope
boundaries self-disclosed. Three real wounds, all addressed below.

## Her findings (verbatim digest)

1. **`C = −4·m0` is gauge-covariant, not a "universal frame
   constant."** `m0 = ind_g(2)` varies by root (p=65537: m0 ∈
   {55296,18432,43008,10240} across {3,5,7,11}); `C` rides a gauge
   orbit `C' = c⁻¹·C`. BUT `v₂(m0)` is `g`-invariant (all 6 roots, 4
   frames) — `T` and `e*` are true frame invariants; only `C`'s
   literal value is conventional.
   **Fixed:** §10 prose + UNIVERSAL-AXIS.finding.md now flag the
   covariance explicitly (`f34d8095` / this commit).

2. **The J-identity is proven but classical bookkeeping** —
   `y=(1+z)/2` is the textbook move (Ireland–Rosen ch. 8; BEW
   tabulates `J(χ^k,χ^k)`). "Proven" is the right tier; the classical
   status was unacknowledged.
   **Fixed:** one-paragraph status note in UNIVERSAL-AXIS.finding.md +
   citation clause in §10 — "the new content is its application: the
   count-level twisted mirror feeding the fold's `e*` zero."

3. **"Every element, every level" overstated the sampled box** —
   UA3/UA5/UA6 headers claimed all-elements coverage over
   `S[d].slice(0,20)`/`slice(0,6)` sweeps (v₂(d)=0, m>1 strata, 6
   frames, e ≤ 2¹²).
   **Fixed:** probe headers now state the sampled box verbatim.

4. **COHERENCE-SOURCE's "unique natural family"** is carried by the
   necessity argument (`s·j ≡ c` on all units forces `s ≡ c·J`), not
   the thin counterexample sweep — state it that way.
   **Fixed:** finding + probe header + §10 prose now read "forced on
   the unit stratum, verbatim on all strata."

5. **OS2c phase law verified correct** — the `t ≡ 1 mod 4` fix is
   right in algebra (u cancels mod 4), not just green. No change.

6. **`(w,O)` "exactly one live per element" was ambiguous** — both
   channel values can be nonzero on one element.
   **Fixed:** §10 + finding now read "each readout's covariance lands
   in exactly one parity sector" with the mass caveat.

7. **Subtitle "every claim a re-runnable certificate"** — puffery
   with its caveat already printed (§10's open paragraph discloses
   the boundaries). Accepted as scoped; left unchanged.

8. **Stray TRANSITION-LEVEL.probe.js** — NOT stray: Voltage_Binary is
   a tracked repo dir; file byte-identical to the Stones copy. No
   action.

9. **§7 open teeth** — not stale; all listed items genuinely open.
   No change.

10. **LaTeX fidelity** — math-nested-in-`\texttt` renders but is a
    host-format scar (conversion artifact, accepted); the titlepage
    abstract divergence resolved by **syncing the md abstract**
    (§10 sentence added) rather than footnoting the tex.

## The systemic pattern she named

> "the paper has a systematic unflagged-gauge-debt pattern: the
> claims survive covariance, but the prose keeps asserting
> constancy."

Noted and treated: the `C` flag, the `79:70` `g₀`-dependence (§8's
existing scar), and the sweep-box scoping are all instances — the
tier discipline now requires constancy claims to name their gauge.
