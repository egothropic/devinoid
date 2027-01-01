# THE LAYERED RETINA — one event, three renderings

**Probe:** `THE-LAYERED-RETINA.probe.js` — 5/5 green.
**Live capture:** `/tmp/layer_*` — concurrent WiFi (164
samples), BLE (9 emitters), camera (148 frames), ~60s,
still→move→still protocol.

## The construction

Any modality renders to a raster; the retina reads any
raster. Three renders of one event:

```
WiFi    144x164 — 6 chain-rows x time, intensity = RSSI
BLE     180x60  — 9 device-rows x time, intensity = RSSI
camera  480x640 — residual-vs-baseline state map
```

Each quantized to the Pauli alphabet, each yielding Fano
patches and descriptor activity — the organs eat three
foods with one jaw.

## The signatures — measured, and honestly different

```
WiFi    ONSET-SHARP: retinal activity maxes at the motion
        window's first tick (1.00 @ ~20s) — an onset
        detector
BLE     DISPERSED: peaks at ~25s and ~40s — emitters
        respond to the moving body over a lagged,
        smeared window (the RF room re-equilibrating)
camera  CUMULATIVE: residual-vs-baseline rises
        monotonically — a STATE-CHANGE map (the scene
        ends different from how it began; not a
        motion-rate meter)
```

## What the layering teaches

The three renderings don't say the same thing — they say
the same event in three grammars: onset (RF micro-flicker),
dispersion (emitter re-equilibration), accumulation
(persistent scene change). The retina doesn't flatten them
into one answer; it reads each in its own grammar — which
is exactly what a sense organ should do.

## The honest boundary

- The renders' temporal alignment is by shared capture
  window, not hardware sync (BLE events are sparse —
  ~43 events over 60s).
- The camera's cumulative signature means "motion rate"
  claims need the motion-map render instead; the state-
  change render answers a different question.
- Small images: BLE render is 9 devices x 60 cols —
  lawful but thin; the descriptor still works (its
  patches are 7-cell local, size-agnostic).
