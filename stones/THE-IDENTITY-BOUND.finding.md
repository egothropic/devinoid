# THE IDENTITY BOUND — who sits at the computer: failed blind test

**Probe:** live protocol, three captures (A: operator /
B: person 2 / X: blind). **Result: WRONG CALL — X was the
operator, called as person 2.** Tier: honest negative.

## The protocol and the failure

Signatures built on three channels: chain loading
(c1/c0 variance ratio), vital pair (resp, cardiac), and
the BLE constellation. Calibration:

```
A (operator)  load 4.34 . card 77.9 . resp ~19
B (person 2)  load 1.33 . card ~67.8 cluster . resp ~16-22
X (blind)     load 0.94 . card ~65 dominant . resp ~15
              -> called PERSON 2 — WRONG: was the operator
```

## The postmortem — what the features actually measure

```
chain offset   A: 7.59 . B: 2.11 . X: 3.18
```

The chain offset — the feature that drove both the
loading ratio and the wrong call — tracks POSITION and
POSTURE relative to the antenna paths, not identity.
X clustered with B because the operator sat differently,
not because the occupant differed. The cardiac line
varies session to session (~65-78 range); the ~65
cluster attributed to person 2 may have been the
operator's varying rate all along.

## The honest negatives, filed

- **Chain loading / offset discriminates posture, not
  person.** Session-to-session position variance exceeds
  person-to-person variance at this fidelity.
- **The vital pair is not a stable biometric here.**
  Resp and cardiac rates drift within a person across
  minutes; 60s windows overlap between people.
- **The BLE constellation is room infrastructure.**
  The −32dBm device did not move with the seat swap —
  desk-bound emitters carry no identity.
- Confirms the standing limit ("recognition fails across
  events") on the hardest case: person discrimination.

## What would actually discriminate (unbuilt)

- **person-carried emitters**: a phone/wearable's BLE
  advert tracks the BODY, not the desk — the only
  identity channel observed (none carried a phone in
  these runs)
- **repeated calibration**: n>=3 sessions per person,
  multi-feature, controlling position — position
  confound must be averaged out, not assumed out
- **gait dynamics**: walk-by signatures are the
  literature's working WiFi biometric — needs longer,
  structured captures and a proper pipeline
- **typing cadence**: keystroke dynamics need /dev/input
  access (user not in input group — permission wall)

## The discipline note

The call was made on the honest evidence and filed as
wrong the same turn. The channels measure *bodies in
space* excellently; *who* the body is needs either an
identity-bearing channel or enough repetitions to
average the position confound away.
