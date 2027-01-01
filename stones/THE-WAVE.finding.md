# THE WAVE — one moving body in a two-occupant room

**Probe:** `THE-WAVE.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — two real occupants.
`/tmp/wave_two.txt` = 90 samples × 2 chains, live `wlan0`.

## The experiment

Two people seated still (~5 s); one waves several times; both
still again. The organs resolved all three states:

```
ticks  0-7    {2 still}           variance 0.25 — the QUIETEST
                                   baseline ever measured
ticks  8-34   {1 moving,1 still}  variance peak 8.5 — 34x
                                   contrast, best yet
ticks 74-89   {2 still}           variance 0.24 — returns to the
                                   same dead-quiet baseline
```

## The physics found

**Occupancy quiets the channel.** Two still bodies give variance
0.25 — an order of magnitude *quieter* than the single-occupant
baselines (~3+). Bodies are absorbers: more of them damps the
multipath field's fluctuation — consistent with the earlier
chain-gap observation (two occupants → chains correlate
tighter). The paradox this buys: **more occupants make events
MORE detectable** — a quiet floor amplifies contrast (34× here
vs ~3× on earlier captures).

**Return-to-state is recognition.** Post-event the room settles
to its same two-occupant quiet — the stack reads *state*, not
just *events*: {2 still} is recognized twice, before and after.

Honest scope: one waving event, one room, matched against our own
prior captures — the occupancy-quieting effect is measured in-
house, single-session, not yet cross-validated.
