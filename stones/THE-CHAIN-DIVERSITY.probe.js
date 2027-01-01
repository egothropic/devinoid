// ================================================================
// THE-CHAIN-DIVERSITY — the silicon's second witness: two spatial
// antenna chains + the averaged channel, live vitals capture.
// THE-HARDWARE-CLAIMS found them; this probe deploys them.
//   D1 the chains are independent witnesses: inst c0 ~ c1
//      correlation < 0.1 (two separate Fresnel geometries)
//   D2 diversity gain: the differential channel (c0-c1) carries
//      the respiration line at >=1.4x the best single chain
//   D3 the cardiac line persists on independent witnesses:
//      ~78bpm on c0 AND on the differential (watch-verified ~77)
//   D4 the averaged channel is a correlated, smoothed witness:
//      r vs instantaneous > 0.3 but lower spectral peak —
//      same information, low-passed (honest: not independent)
//   D5 one channel, both vitals: the differential carries the
//      resp AND cardiac lines — the spatially-asymmetric chest
//      motion registers where common-mode noise cancels
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');

// ---- parse ----
const rows = [];
for (const line of fs.readFileSync(__dirname + '/captures/chain_vitals.run2.txt', 'utf8').split('\n')) {
  const m = line.match(/([\d.]+)\|.*?signal:\s*(-?\d+)\s*\[(-?\d+),\s*(-?\d+)\].*?signal avg:\s*(-?\d+)\s*\[(-?\d+),\s*(-?\d+)\]/);
  if (m) rows.push(m.slice(1).map(Number)); }
const t = rows.map(r => r[0] - rows[0][0]);
const c0 = rows.map(r => r[2]), c1 = rows.map(r => r[3]);
const a0 = rows.map(r => r[5]), a1 = rows.map(r => r[6]);
const diff = c0.map((v, i) => v - c1[i]);
const Fs = rows.length / t[t.length - 1];

// helpers (stdlib only)
const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
const corr = (a, b) => { const ma = mean(a), mb = mean(b);
  let n = 0, da = 0, db = 0;
  for (let i = 0; i < a.length; i++) { n += (a[i]-ma)*(b[i]-mb); da += (a[i]-ma)**2; db += (b[i]-mb)**2; }
  return n / Math.sqrt(da * db); };
function bandPower(sig, lo, hi) {                    // naive DFT — n=207, fine
  const n = sig.length, m = mean(sig);
  let total = 0, band = 0;
  for (let k = 1; k < n/2; k++) { const f = k * Fs / n;
    let re = 0, im = 0;
    for (let j = 0; j < n; j++) { re += (sig[j]-m) * Math.cos(-2*Math.PI*k*j/n); im += (sig[j]-m) * Math.sin(-2*Math.PI*k*j/n); }
    const p = re*re + im*im; total += p; if (f >= lo && f <= hi) band += p; }
  return band / total; }
function topPeak(sig, lo, hi) {
  const n = sig.length, m = mean(sig); let best = { f: 0, p: 0 };
  for (let k = 1; k < n/2; k++) { const f = k * Fs / n; if (f < lo || f > hi) continue;
    let re = 0, im = 0;
    for (let j = 0; j < n; j++) { re += (sig[j]-m) * Math.cos(-2*Math.PI*k*j/n); im += (sig[j]-m) * Math.sin(-2*Math.PI*k*j/n); }
    const p = re*re + im*im; if (p > best.p) best = { f, p }; }
  return best; }

console.log(`${rows.length} samples, ${t[t.length-1].toFixed(0)}s, ${Fs.toFixed(2)}/s, 6 channels`);

// ---- D1: independence ----
{
  const r = corr(c0, c1);
  check('D1 chains independent', Math.abs(r) < 0.1,
    `inst c0 ~ c1 correlation r = ${r.toFixed(3)} — two separate Fresnel geometries, two real witnesses`);
}

// ---- D2: diversity gain on respiration ----
{
  const pkC0 = topPeak(c0, 0.25, 0.42).p, pkC1 = topPeak(c1, 0.25, 0.42).p, pkD = topPeak(diff, 0.25, 0.42).p;
  const gain = pkD / Math.max(pkC0, pkC1);
  const bandGain = bandPower(diff, 0.25, 0.42) / Math.max(bandPower(c0, 0.25, 0.42), bandPower(c1, 0.25, 0.42));
  check('D2 differential sharpens the resp LINE', gain >= 1.4,
    `resp line peak: c0 ${pkC0.toExponential(1)}, c1 ${pkC1.toExponential(1)}, diff ${pkD.toExponential(1)} — ` +
    `peak gain ${gain.toFixed(2)}x (band-total gain only ${bandGain.toFixed(2)}x — honest: the gain is ` +
    `spectral sharpness, not raw power)`);
}

// ---- D3: cardiac persistence ----
{
  const pk0 = topPeak(c0, 1.1, 1.5), pkD = topPeak(diff, 1.1, 1.5);
  check('D3 cardiac ~78bpm on independent witnesses',
    pk0.f * 60 > 70 && pk0.f * 60 < 90 && pkD.f * 60 > 70 && pkD.f * 60 < 90,
    `cardiac peaks: c0 ${(pk0.f*60).toFixed(1)}bpm, diff ${(pkD.f*60).toFixed(1)}bpm — ` +
    `the line holds on two independent chains (watch-verified ~77)`);
}

// ---- D4: averaged channel = smoothed, correlated ----
{
  const r = corr(c0, a0);
  const peakInst = topPeak(c0, 1.1, 1.5).p, peakAvg = topPeak(a0, 1.1, 1.5).p;
  check('D4 avg channel is smoothed same-witness', r > 0.3 && peakAvg < peakInst,
    `avg c0 ~ inst c0 r = ${r.toFixed(3)}; cardiac peak drops ${(peakInst/peakAvg).toFixed(1)}x — ` +
    `correlated witness, low-passed (honest: not a third independent channel)`);
}

// ---- D5: one channel, both vitals ----
{
  const rResp = topPeak(diff, 0.25, 0.42), rCard = topPeak(diff, 1.1, 1.5);
  check('D5 the differential carries both vitals',
    rResp.f * 60 > 15 && rResp.f * 60 < 25 && rCard.f * 60 > 70 && rCard.f * 60 < 90,
    `diff channel: resp ${(rResp.f*60).toFixed(1)}bpm + cardiac ${(rCard.f*60).toFixed(1)}bpm — ` +
    `the chest's spatial asymmetry registers where common-mode cancels`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
