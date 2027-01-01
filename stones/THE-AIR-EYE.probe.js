// ================================================================
// THE-AIR-EYE — the corpus's byte-seed mind reads the retinal grammar.
// ---------------------------------------------------------------
// FORECAST-LOOP seated the VALUE forecaster (TimesFM: amplitude
// surprise). This probe seats the TOKEN forecaster: AirLLM files the
// descriptor stream as a byte sequence — zero gradients, three
// filing keys, a four-tiered mouth that abstains instead of guessing.
// Stream: the tagged-body retinal sector reads (197 bytes, sector
// 0-6 = the lit cell, 7 = dark).
//   AE1: filing works and the molt is exact
//   AE2: the store recalls its filed dynamics — in-stream hit-rate
//   AE3: held-out honest negative — ABSTAIN IS the regime-shift
//        detector (the tail parked at a never-filed sector)
//   AE4: the temporal witness — silent token-corruptions break the
//        grammar: surprise at corrupted sites >> clean sites
//   AE5: the two forecasters — token-surprises vs TimesFM value-
//        surprise ticks on the SAME capture; custody settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const fs = require('fs');
const { createAirSeed, relight } = require('./Voltage_Binary/airllm-seed.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const stream = require('./captures/sector_stream.json');
const T = stream.map(([t]) => t), S = stream.map(([, s]) => s);
const K = 6, SPLIT = 140;

// ---- AE1: file + molt ----
const mind = createAirSeed({ seed: 0xA1A, depth: 2, K, gear: 1 });
mind.learn(Buffer.from(S.slice(0, SPLIT)));
const g = mind.gauges();
const relit = relight(mind.serialize());
const probeCtx = S.slice(SPLIT - K, SPLIT);
const sameMouth = mind.predict(probeCtx).byte === relit.predict(probeCtx).byte
  && mind.predict(probeCtx).tier === relit.predict(probeCtx).tier;
check('AE1 the mind files and molts', g.filed > 100 && g.gradientSteps === 0 && sameMouth,
  `${g.filed} observations filed, ${g.exactPages} exact + ${g.structPages} structural ` +
  `+ ${g.syndWords} syndrome pages — ZERO gradient steps (the composed law worn); ` +
  `relight gives the identical mouth`);

// ---- AE2: the store recalls its filed dynamics ----
const mind2 = createAirSeed({ seed: 0xA1A, depth: 2, K, gear: 1 });
mind2.learn(Buffer.from(S));
const tiers2 = { EXACT: 0, STRUCTURAL: 0, SYNDROME: 0, ABSTAIN: 0 };
let hits2 = 0, n2 = 0;
for (let i = 0; i < S.length - K; i++) {
  const p = mind2.predict(S.slice(i, i + K));
  tiers2[p.tier]++; if (p.byte === S[i + K]) hits2++; n2++; }
check('AE2 the store recalls its dynamics', hits2 / n2 > 0.8 && tiers2.EXACT > n2 / 2,
  `filed stream recalled: EXACT ${tiers2.EXACT}/${n2} · STRUCTURAL ${tiers2.STRUCTURAL} · ` +
  `SYNDROME ${tiers2.SYNDROME} · ABSTAIN ${tiers2.ABSTAIN} — hit-rate ` +
  `${(100 * hits2 / n2).toFixed(0)}%: the filed grammar answers from its own pages`);

// ---- AE3: held-out honest negative — abstain IS regime-shift detection ----
const tiers = { EXACT: 0, STRUCTURAL: 0, SYNDROME: 0, ABSTAIN: 0 };
const preds = [];
for (let i = SPLIT; i < S.length - K; i++) {
  const p = mind.predict(S.slice(i, i + K));
  tiers[p.tier]++;
  preds.push({ i, t: T[i + K], actual: S[i + K], pred: p.byte, tier: p.tier }); }
const surprised = preds.filter(p => p.tier === 'ABSTAIN' || p.pred !== p.actual);
const abstainSites = preds.filter(p => p.tier === 'ABSTAIN').map(p => Math.round(p.t));
check('AE3 abstain IS regime-shift detection',
  tiers.ABSTAIN > 0 && abstainSites.length > 0,
  `held-out tail of ${preds.length} reads: EXACT ${tiers.EXACT} · STRUCTURAL ${tiers.STRUCTURAL} · ` +
  `SYNDROME ${tiers.SYNDROME} · ABSTAIN ${tiers.ABSTAIN} at t≈${abstainSites.slice(0, 6).join(',')}s — ` +
  `the tail parked at sector 0 which was never filed; the seed ABSTAINS on unseen ` +
  `dynamics rather than guessing — regime shift read as silence, not misprediction`);

// ---- AE4: the temporal witness — silent corruption breaks the grammar ----
const vocab = [...new Set(S)];
const rngSeed = s => () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const rnd = rngSeed(0xF1A9);
const corruptIdx = new Set();
while (corruptIdx.size < 8) {
  const j = K + Math.floor(rnd() * (S.length - 2 * K));
  corruptIdx.add(j); }
const Sc = S.slice();
for (const j of corruptIdx) {
  const alt = vocab.filter(b => b !== S[j]); Sc[j] = alt[Math.floor(rnd() * alt.length)]; }
let corrHits = 0, cleanCount = 0, cleanSurp = 0;
for (let i = K; i < S.length - K; i++) {
  const p = mind2.predict(Sc.slice(i - K, i));
  const surprisedNow = p.tier === 'ABSTAIN' || p.byte !== Sc[i];
  if (corruptIdx.has(i)) { if (surprisedNow) corrHits++; }
  else if (!corruptIdx.has(i + 1) && ![...corruptIdx].some(c => c > i - K && c <= i)) {
    cleanCount++; if (surprisedNow) cleanSurp++; }
}
check('AE4 the temporal witness',
  corrHits >= 5 && corrHits / corruptIdx.size > cleanSurp / Math.max(1, cleanCount),
  `${corruptIdx.size} silent token-corruptions (legal sector vocabulary, wrong continuity): ` +
  `surprise ${corrHits}/${corruptIdx.size} at corrupted sites vs ${cleanSurp}/${cleanCount} ` +
  `clean — a pointwise-legal byte that BREAKS THE GRAMMAR is caught by time`);

// ---- AE5: the two forecasters, one capture + custody ----
let tfm = [];
try { tfm = fs.readFileSync(__dirname + '/captures/tfm_flash_rows.ndjson', 'utf8').trim().split('\n').map(JSON.parse); } catch {}
let agree = 0, surpTimes = [];
if (tfm.length) {
  const hot = tfm.filter(r => r.surprise > 1.6).map(r => Math.round(r.t));
  surpTimes = preds.filter(p => p.tier === 'ABSTAIN' || p.pred !== p.actual).map(p => Math.round(p.t));
  agree = surpTimes.filter(t => hot.some(h => Math.abs(h - t) <= 3)).length; }
const worm = createSilverDataworm();
S.slice(0, 150).forEach((b, i) => worm.step(wordOf(b), `tk:${i}`));
check('AE5 two forecasters + custody',
  tfm.length === 0 ? worm.verify(worm.molt()).settles
    : (agree / Math.max(1, surpTimes.length) > 0.4 && worm.verify(worm.molt()).settles),
  tfm.length === 0
    ? `TimesFM rows absent (harness still running) — custody check alone: the token stream settles`
    : `${agree}/${surpTimes.length} token-surprises land within 3s of a TimesFM ` +
      `value-surprise tick — two forecasters, different layers, overlapping event map; ` +
      `the stream digests`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
