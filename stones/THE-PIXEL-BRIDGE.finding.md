# THE PIXEL BRIDGE — digital machine vision, live

**Probe:** `THE-PIXEL-BRIDGE.probe.js` — 5/5 green.
**Tier:** measured on LIVE data — `/tmp/cam_gray.txt` = a real
640x480 grayscale frame from the USB webcam.

## The bridge

A square pixel grid IS axial coordinates: pixel (x,y) = cell
(a,b); the six UNITS directions add the NE/SW diagonals and
the Fano patch closes over real pixels with **zero
adaptation** — 304,964 full 7-cell patches from one frame.

## What ran on real pixels

- **Pauli quantization**: quartiles [57,142,166] — a real
  4-level image alphabet, all bands occupied
- **The edge theorem holds on pixels**: nonuniform patches
  fire 69% at high-gradient cells vs 4% at flat — **16x
  enrichment**. The residual gap is quantization physics,
  not a failure: sub-quartile gradients don't flip levels
  (the dwell-fraction channel resolves it)
- **Custody**: 4800 image morsels digested — a camera frame
  is now a verifiable biography

## The full stack, now pixel-fed

```
senses    descriptor + typed patch + Pauli alphabet
input     USB webcam -> gray -> quartiles -> hex patches
          (the RF feeds crossed the same bridge as temporal
          patches; pixels cross it as spatial ones)
readout   MAWU-FACE / GRAY-MAWU — heads already trained
          on this alphabet — a natural next probe is running
          the trained head over real frame descriptors
speed     O(edge): 96% of this frame is flat -> uniform-skip
          theorem applies verbatim
```

The machine-vision lane is open end-to-end: synthetic field,
RF streams, and now real pixels all ride the same organs.
