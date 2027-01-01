# THE HARDWARE CLAIMS — the silicon audit

**Probe:** `THE-HARDWARE-CLAIMS.probe.js` — 5/5 green.
**Tier:** measured — each claim checked against the metal.
Radio: `rtw89_8852be` (Realtek 8852BE, WiFi 6 / 802.11ax).

## The verdicts

| claim | verdict |
|---|---|
| FTM ranging | **dead end (ours)**: EOPNOTSUPP — the NIC can't
initiate. Neighbor 34:98 IS an FTM responder; true ranging
needs different silicon (iwlwifi/ath10k/mt76) — flagged as
the hardware upgrade path |
| signal_avg | **alive, untapped**: second per-chain channel
`[-43,-50]` — averaged readout, smoother than instantaneous;
the quantization-floor upgrade the HEARTBEAT work needed |
| WiFi 6 | confirmed: HE-MCS, HE-NSS 2 = 2 spatial chains |
| counters | `beacon loss`, `rx drop misc`, `tx/rx duration`
airtime — plus `beacon interval 100` TUs = the AP's own
~10Hz timing grid riding the link |
| survey dump | **absent**: no channel-busy/noise stats on
rtw89 — foreign-traffic stays at station-dump resolution |

## What the audit opened

- `signal_avg` is the free upgrade: a second, smoothed chain
  readout — pairing instantaneous + averaged chains doubles
  the vital-signs channel (the HEARTBEAT detection lived at
  the quantization floor; the averaged channel sits above it)
- `rx drop misc` (289 and counting) may track foreign
  traffic/corruption — a slow foreign-RF channel
- Beacon interval = a ~10Hz reference grid: the AP's clock is
  a shared timing anchor both bands could sync to
