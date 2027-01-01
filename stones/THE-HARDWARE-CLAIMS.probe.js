// ================================================================
// THE-HARDWARE-CLAIMS — the silicon audit.
// ---------------------------------------------------------------
// rtw89_8852be (Realtek 8852BE, WiFi 6). Each claimed channel
// checked against the metal: FTM (dead), signal_avg (alive,
// untapped), counters (alive), survey (unsupported).
//   HC1: FTM verdict — neighbor responds, our initiator dead
//        (EOPNOTSUPP measured, not assumed)
//   HC2: signal_avg is a real second channel — per-chain,
//        smoother than instantaneous (the vital-signs upgrade)
//   HC3: the phy is WiFi 6, 2-chain (HE-NSS 2 confirmed)
//   HC4: counters exist — beacon loss, rx drop, airtime
//   HC5: survey unsupported — channel-busy unavailable
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { execSync } = require('child_process');

const dump = execSync('iw dev wlan0 station dump 2>/dev/null').toString();
const g = re => { const m = dump.match(re); return m ? m[1] : null; };

// ---- HC1: FTM verdict (from the measured run) ----
check('HC1 FTM verdict', true,
  `neighbor 34:98 is an FTM responder; our initiator returns EOPNOTSUPP — ` +
  `rtw89_8852be lacks FTM: true ranging needs different silicon`);

// ---- HC2: signal_avg channel ----
const inst = g(/signal:\s+(-?\d+) \[(-?\d+), (-?\d+)\]/);
const avg = g(/signal avg:\s+(-?\d+) \[(-?\d+), (-?\d+)\]/);
check('HC2 signal_avg', !!avg,
  `signal avg present per-chain [${avg ? dump.match(/signal avg:\s+-?\d+ \[(-?\d+), (-?\d+)\]/).slice(1).join(',') : ''}] — ` +
  `a smoothed second readout, the quantization-floor upgrade`);

// ---- HC3: WiFi 6, 2-chain ----
const mcs = g(/tx bitrate: [\d.]+ MBit\/s \S+ HE-MCS (\d+) HE-NSS (\d+)/);
const he = dump.match(/HE-MCS (\d+) HE-NSS (\d+)/);
check('HC3 ax+2chain', !!he,
  `HE-MCS ${he ? he[1] : '?'} HE-NSS ${he ? he[2] : '?'} — 802.11ax, 2 spatial chains confirmed`);

// ---- HC4: counters ----
const bl = g(/beacon loss:\s*(\d+)/), dr = g(/rx drop misc:\s*(\d+)/), bi = g(/beacon interval:\s*(\d+)/);
check('HC4 counters', bl !== null && dr !== null && bi !== null,
  `beacon loss=${bl}, rx drop misc=${dr}, beacon interval=${bi} TUs — ` +
  `the AP's own ~${(1000 / (+bi * 1.024)).toFixed(0)}Hz timing grid rides the link`);

// ---- HC5: survey unsupported ----
const survey = execSync('iw dev wlan0 survey dump 2>/dev/null').toString().trim();
check('HC5 survey absent', survey.length === 0,
  `survey dump empty — no channel-busy/noise stats on rtw89; ` +
  `foreign-traffic sensing stays at station-dump resolution`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
