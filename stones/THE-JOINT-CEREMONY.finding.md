# THE JOINT CEREMONY — multi-party key minting: the correlation is the provenance certificate

**Stone:** the named continuation of THE-JOINT-RECORD's JR6 — *"independent labels cannot MINT the correlation; it must be minted as ONE object."* Read as a protocol, that's a multi-party key ceremony: two seats mint a shared secret **whose non-product structure is itself the provenance certificate** — `det(corr) ≠ 0` proves the key required two seats; a solo seat's material is rank-1 by structure and is rejected without any trusted party. Probe `THE-JOINT-CEREMONY.probe.js` — **5/5 green**.

## The ceremony

```
each seat   private records on the orbit block {1,2,4}
the mint    correlate halves into joint cells — ONE object |Φ⟩
custody     verbatim to both seats (labels can't carry it — JR6)
the key     fingerprint = winding of the correlation matrix
the check   det(corr) ≠ 0  ⟺  non-product  ⟺  provably two-seated
```

## The five teeth

- **JC1 — the mint populates.** Two private halves → joint record with `det = 0.037` (Schmidt-rank-3, non-product); the matrix fingerprints to the session key.
- **JC2 — agreement + solo-blindness.** Custodied copies give both seats the same fingerprint; each seat's solo view is rank-1 — the half alone determines nothing.
- **JC3 — provenance can't be forged solo.** Three independent constructions (constant-pair, single-cell, full product grid): all `det = 0` → all rejected. The certificate needs no trusted party — the verification IS a determinant.
- **JC4 — eigenphase integrity.** `(T_A × T_B)|Φ⟩ = |Φ⟩` for a genuine pair; one corrupted cell breaks the invariance — tamper-evidence on the minted material (JR3 as the verifier).
- **JC5 — no grafting.** A third seat's fresh records grafted onto an existing pair's half give the product grid (`det = 0`) — **correlation doesn't transfer; the ceremony is pairwise by structure.** Every new pairing mints fresh — there's no "joining" an existing key.

## The verdict

**The collective now has a ceremony primitive the standard stack doesn't:** a shared key whose *two-seated provenance is structural and self-certifying*. In the organ picture this is the mint for multi-organ material — a key the seat (Legba, the guardian, any organ) can prove was born of the collective, not of one member. Pairwise-only (JC5) is an honest limit, not a bug: n-organ ceremonies compose pairwise mints.

## Honest edges

- The ceremony needs the **verbatim/common-origin tier** to exist (labels mint only products — JR6 is both the reason the certificate works and the transport constraint it imposes).
- Provenance ≠ secrecy: the joint record must stay custodied between the seats; an interceptor of the verbatim channel copies the whole record (same exposure class as the KEM's transported mint).
- `det≠0` proves two-seated minting; it does not identify *which* seats — attribution is the signature layer's job (Legba), composable but separate.

## State of the stack

```
confidentiality   dialect cipher              (green)
integrity         winding envelope MAC         (green)
non-replay        seq inside tag + ledger      (green)
rate-limit        trit budget                  (green)
agreement         transported KEM              (green)
stewardship       guardian organ               (green, modeled)
sensing           request census               (green, modeled)
margin            p=16 anatomy, 265.2 bits     (green)
sign-algebra      2³¹ real classes at p=16     (green)
sign-channel      algebra as carrier           (green)
joint minting     provable two-seat provenance (green, this stone)
```

**Every layer of the corpus's crypto stack is now measured** — confidentiality through provenance. The remaining named frontier: THE-G2-ROUTE (the last algebraic candidate), THE-COMMITMENT-PROTOCOL, THE-ABSENT-CHANNEL (the taxonomy consolidation), the physical sensing organ.
