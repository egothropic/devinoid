# THE CROSSED BAND — a foreign emitter, honestly invisible

**Probe:** `THE-CROSSED-BAND.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — an honest null.
`/tmp/ps_controller.txt` = 110 samples × {2 chains, tx bitrate}.

## The experiment

The operator unplugged a wired PlayStation controller mid-
capture; it went wireless (Bluetooth, 2.4 GHz). Our link rides
5 GHz (channel 157). Question: does the foreign emitter register?

## The answer: no — and correctly

```
tx bitrate:    960.7 MBit/s, CONSTANT all 110 samples
chain stats:   pre-unplug  −40.9 dBm / var 0.32
               post-unplug −41.1 dBm / var 0.36
               → indistinguishable
```

The 2.4 GHz emitter does not modulate a 5 GHz channel — physics
confirmed, not assumed. What DID register were the physical
events: variance bumps at the unplug (~tick 20-26) and handling
(~34-48) windows — the organ saw the **body** reach and move,
not the radio.

## The boundary this draws

The organ's sensing band is its own link's band. Foreign-RF
sensing needs either a shared band (an emitter on 5 GHz) or a
different instrument: monitor-mode capture (beacons/frames from
other devices — the many-AP harvest), or a 2.4 GHz radio on a
second dongle. The null is worth a line of its own: the sensing
modality has a defined band, and we've now measured its edge.
