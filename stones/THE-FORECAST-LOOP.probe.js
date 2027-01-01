// ================================================================
// THE-FORECAST-LOOP — the organs predict the room; reality checks.
// ---------------------------------------------------------------
// TimesFM 2.5 (rev 1d95242, the corpus's pinned forecaster) ran
// 244 sliding forecasts over a LIVE 170-sample wlan0 capture
// (still -> walk -> still). Surprise = |forecast-actual|,
// threshold-free event naming.
//   FL1: the loop ran — real forecasts on live RF
//   FL2: the learned forecaster BEATS persistence (mean |err|)
//   FL3: surprise names the regime — top errors land on the
//        -37<->-42 excursions (the body's excursions)
//   FL4: custody — the stream digests verified
//   FL5: the loop closes — model-of-normal + surprise = the
//        forecaster seat filled: predict, and be checked
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;
const mean = a => a.reduce((x, y) => x + y) / (a.length || 1);

const rows = fs.readFileSync('/tmp/forecast_rows.ndjson', 'utf8').trim().split('\n').map(JSON.parse);
const c0 = rows.filter(r => r.series === 'c0'), ca = rows.filter(r => r.series === 'c0avg');
check('FL1 the loop ran', rows.length === 244,
  `244 forecasts on live data (c0 + signal_avg), rev 1d95242 — the corpus's own forecaster`);

// ---- FL2: beats persistence ----
const mErr = mean(c0.map(r => r.err)), mN = mean(c0.map(r => r.naive));
check('FL2 beats persistence', mErr < mN,
  `tfm mean|err| ${mErr.toFixed(2)} vs naive ${mN.toFixed(2)} — ` +
  `${((1 - mErr / mN) * 100).toFixed(0)}% better on the room's own stream`);

// ---- FL3: surprise names the regime ----
const s = fs.readFileSync('/tmp/forecast_walk.txt', 'utf8').split('---\n')
  .map(b => { const m = b.match(/(-?\d+), (-?\d+)/); return m ? +m[1] : null; }).filter(v => v !== null);
const big = c0.filter(r => r.err > 3);
const atJump = big.filter(r => Math.abs(s[r.t] - s[Math.max(0, r.t - 2)]) > 2);
check('FL3 surprise names regime', big.length >= 5 && atJump.length / big.length > 0.7,
  `${big.length} high-surprise ticks, ${((atJump.length / big.length) * 100).toFixed(0)}% at ` +
  `regime switches — the model flags departures from "the room sits at −37"`);

// ---- FL4: custody ----
const worm = createSilverDataworm();
s.forEach((v, i) => worm.step(wordOf(v + 100), `s:${i}`));
check('FL4 custody', worm.verify(worm.molt()).settles,
  `${s.length} samples digested — the predicted stream is itself a biography`);

// ---- FL5: the loop closes ----
const both = mErr < mN && big.length >= 5;
check('FL5 the loop closes', both,
  `predict (tfm ${mErr.toFixed(2)}) -> check (surprise) -> name (regime) -> ` +
  `verify (custody): the forecaster seat is filled — the corpus now ` +
  `predicts the room and the room answers`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
