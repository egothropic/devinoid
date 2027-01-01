# THE TRI-WITNESS — three bands, one event

**Probe:** `THE-TRI-WITNESS.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — simultaneous triple capture.
The operator circled a wireless PS controller ~40s.

## The three witnesses

```
camera    88 frames: sustained ~19k level-changes/frame,
          peak 146k — the circling arm as a broad motion
          region
5GHz      120 samples: variance sustained (mean 4.1, peak
          11.6, floor 0.6) — the body on the link path
2.4GHz    22 ad events: 4 emitters swung >=6dB; near ones
          at -34..-46 — the band live through the event
```

One biography per band, all custody-verified — light, link,
and emitters each read the same event from their own physics.

## Honest flags

- The PS controller itself was likely NOT among the
  advertisers (a connected controller doesn't advertise to
  our adapter) — the BLE witness is "the band's emitters
  during the event", not the device specifically
- The camera's broad activation (most of the frame) means
  the circle read as a whole-body sweep, not a small object
- No sub-window alignment this time — the three streams
  share the window, not a synced clock

## The arc's capstone so far

```
bands     light (pixels) . 5GHz link (bodies) . 2.4GHz (emitters)
law       floor -> event -> floor, identical across physics
custody   three verified biographies, one event
```
