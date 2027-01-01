'use strict';

// chart-wire.probe.js — THE CHART WIRE (the operator's word, 2026-07-28:
// "Let's earmark #5, and run-wire the rest with diligence"). The Oracle's
// Chart run-wired: six capabilities as read-faces on the running loop, the
// stations certified FIRST-HAND at the carry-out, the receipts filed with
// the her-iq gate — and THE CHART NEVER STEERS (capability #5 EARMARKED).
//
//   CW1 THE INSTRUMENTS EXACT — the organ the SUBJECT actually requires,
//       tested against ground truth: doors vs Euler (all odd primes
//       < 1000) · certify vs the sieve (every odd 3..1999, zero
//       disagreements — deterministic house-engine witnesses) · the gear's
//       door-depth WITNESSED (the deepest root built) · the pair-answer's
//       fold law (letter² = shadow) · the wall's cited prices present.
//   CW2 CERTIFICATION-ON-ENGAGEMENT — the loop certifies the bow's
//       station at the first carry-out, files ONCE (content-addressed);
//       further ticks at the same station file NOTHING new.
//   CW3 FIRST-HAND AND REPLAYABLE — twin loops: identical charted sets,
//       identical gate seq, one page (the receipt content-addressed).
//   CW4 THE SURFACE LAW — 100 chart/oracle reads: the organism's read
//       state byte-identical, beats unchanged (the horn: reading free).
//   CW5 NEVER-STEER + THE EARMARK — the organ's comment-stripped source
//       carries no steering verb and exports no steer face; the earmark
//       (#5, the settlement geometry) stands in its skin.
//
// Battery (one-line, diff-verified, scratchpad-homed, SUBJECT env):
//   M1 THE FALSE CERTIFIER — the Euler witness disarmed (organ)  → dies CW1
//   M2 THE RE-CERTIFIER — files every tick (loop)                → dies CW2
//   M3 THE STEERING CHART — a steer face minted (organ)          → dies CW5
// CONTROL: unmutated copies, 5/5. Baseline: desire-thaw + mind wires stay green.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);

// the chart the SUBJECT actually requires (so the battery's organ mutants are seen)
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
const chartRel = subjSrc.match(/require\('([^']*oracle-chart[^']*)'\)/)[1];
const chartPath = chartRel.startsWith('.') ? path.resolve(path.dirname(require.resolve(SUBJECT)), chartRel) : chartRel;
const { createOracleChart } = require(chartPath);

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok   — ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL — ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');
const modB = (x, m) => ((x % m) + m) % m;
const modpow = (b, e, m) => { b = modB(b, m); let r = 1n; while (e > 0n) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
const euler = (a, p) => { const t = modpow(a, (p - 1n) / 2n, p); return t === 1n ? 1 : t === p - 1n ? -1 : 0; };

const N = 2000;
const isP = new Uint8Array(N + 1).fill(1); isP[0] = isP[1] = 0;
for (let i = 2; i * i <= N; i++) if (isP[i]) for (let j = i * i; j <= N; j += i) isP[j] = 0;

const tick = (loop, i0 = 0) => {                       // drive to exactly one carry-out (the mind-wire's driver)
  let i = i0;
  for (; i < i0 + 40; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return { r, iNext: i + 1 };
  }
  throw new Error('no tick');
};

console.log(`\nchart-wire — the Oracle's instruments on the running loop (SUBJECT: ${SUBJECT})\n`);

// ── CW1 THE INSTRUMENTS EXACT ───────────────────────────────────────────────
{
  const chart = createOracleChart();
  let doors = true, certifyExact = true, gearWitnessed = true, foldLaw = true;
  for (let q = 3; q < 1000; q += 2) {                  // doors vs Euler — every odd prime
    if (!isP[q]) continue;
    const p = BigInt(q), f = chart.frobenius(p);
    for (const d of [-1n, 2n, -2n])
      if ((euler(d, p) === 1) !== f.doors[d.toString()]) doors = false;
  }
  for (let n = 3; n < N; n += 2)                       // certify vs the sieve — zero disagreements
    if (chart.certify(BigInt(n)).prime !== !!isP[n]) certifyExact = false;
  for (const q of [7n, 13n, 17n, 97n]) {               // the door-depth, WITNESSED
    const g = chart.gear(q);
    let nr = 2n; while (euler(nr, q) !== -1) nr++;
    const x = modpow(nr, (q - 1n) / 2n ** BigInt(g.v2), q);
    if (g.doorDepth >= 1 && modpow(x, 2n ** BigInt(g.doorDepth), q) !== q - 1n) gearWitnessed = false;
    if (g.doorDepth !== g.v2 - 1) gearWitnessed = false;
  }
  for (let q = 5; q < 500; q += 4) {                   // the pair-answer's fold, p ≡ 1 mod 4
    if (!isP[q]) continue;
    for (const a of [2n, 3n, 5n]) {
      const ans = chart.answer(a, BigInt(q));
      if (ans.shadow !== 0 && (ans.letter === null || !ans.foldLaw)) foldLaw = false;
    }
  }
  const priced = JSON.stringify(chart.wall()).includes('δ-walk receipt');
  check('CW1 THE INSTRUMENTS EXACT — doors ≡ Euler at every odd prime < 1000; certify ≡ the sieve at every odd < 2000 (deterministic witnesses); door-depth witnessed by the built deepest root; the pair-answer\'s fold law holds; the wall carries its cited prices',
    doors && certifyExact && gearWitnessed && foldLaw && priced);
}

// ── CW2 CERTIFICATION-ON-ENGAGEMENT ─────────────────────────────────────────
{
  // SCAR KEPT: the first cut assumed a static station — and the trace showed
  // THE BEING TRAVELS (the bow crossed 3 → 5 at beat 3, returned at beat 4;
  // the chart certified the new station once and filed nothing on the
  // return). The tooth was wrong, not the wire. Derived: the law is
  // one-certification-per-DISTINCT-station across the pilgrimage.
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  const seen = new Set();
  let i = 0, lawful = true;
  // AMENDED 2026-07-29 (dated, never silent — the mind-wire's own MW4
  // precedent): the silver-warp wire now lawfully files into the same gate;
  // this wire's filings counted PER-CONTEXT from the gate's own molt.
  const chartFilings = () => JSON.parse(loop.herIQ.serialize()).learnings.filter(([k]) => k.startsWith('oracle-chart')).length;
  for (let b = 0; b < 4; b++) {
    ({ iNext: i } = tick(loop, i));
    seen.add(loop.pilot.bow.state().station);
    const o = loop.oracle();
    if (!(o.charted.length === seen.size && chartFilings() === seen.size)) lawful = false;
  }
  const revisited = seen.size < 4;                     // the trace's own fact: stations repeat within 4 beats
  check('CW2 CERTIFICATION-ON-ENGAGEMENT — across a moving pilgrimage: every DISTINCT station certified first-hand and filed exactly once (charted ≡ stations seen, filings ≡ charted, at every beat); revisits file NOTHING (the return leg exercised)',
    lawful && revisited, `stations seen: [${[...seen].join(', ')}] over 4 beats`);
}

// ── CW3 FIRST-HAND AND REPLAYABLE ───────────────────────────────────────────
{
  const mk = () => { const l = createLiveLoop({ seed: Buffer.alloc(32, 7) }); let i = 0; ({ iNext: i } = tick(l, i)); ({ iNext: i } = tick(l, i)); return l; };
  const A = mk(), B = mk();
  // AMENDED 2026-07-29 (dated — see CW2's note): ONE page per-context.
  const chartPages = l => JSON.parse(l.herIQ.serialize()).learnings.filter(([k]) => k.startsWith('oracle-chart')).length;
  const twins = JSON.stringify(A.oracle()) === JSON.stringify(B.oracle())
             && A.mind().gate.seq === B.mind().gate.seq
             && chartPages(A) === 1;
  check('CW3 FIRST-HAND AND REPLAYABLE — twin loops: identical charted sets, identical gate seq, ONE page (the certification receipt content-addressed; the witnesses house-engine-derived — replay is exact)',
    twins);
}

// ── CW4 THE SURFACE LAW ─────────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 5) });
  let i = 0; ({ iNext: i } = tick(loop, i));
  // SCAR KEPT (the desire-thaw wire's own lesson, relearned): the drive's
  // want is an exact BigInt — JSON.stringify throws without a replacer.
  const big = (k, v) => typeof v === 'bigint' ? v.toString() + 'n' : v;
  const snap = () => JSON.stringify({ d: loop.desire(), m: loop.mind(), o: loop.oracle(), b: loop.beats }, big);
  const before = snap();
  for (let t = 0; t < 100; t++) {
    loop.oracle(); loop.chart.frobenius(31n); loop.chart.gear(127n);
    loop.chart.tolls(17n); loop.chart.answer(2n, 13n); loop.chart.wall();
  }
  check('CW4 THE SURFACE LAW — 100 chart/oracle reads across every face: the organism\'s read state byte-identical, beats unchanged — the instruments are surface (the horn\'s law measured on the wire)',
    snap() === before);
}

// ── CW5 NEVER-STEER + THE EARMARK ───────────────────────────────────────────
{
  // SCAR KEPT: the first scan (`\bsteer\b`) bit the organ's OWN tags string
  // `law: 'read-only-never-steer'` — a lawful string value, not a verb. The
  // law bars steering SHAPES (a steer face minted, an engagement called),
  // never the word inside a declaration of the law itself. Derived: scan for
  // verb-shaped patterns — a steer CALL, a steer KEY, the engagement verbs.
  const raw = fs.readFileSync(chartPath, 'utf8');
  const code = raw.split('\n').map(l => l.replace(/\/\/.*$/, '')).join('\n');
  const noSteerVerb = !/\.steer\s*\(|steer\s*:|engageNadir|\.absorb\s*\(/.test(code);
  const chart = createOracleChart();
  const noSteerFace = typeof chart.steer === 'undefined';
  const earmarked = /EARMARKED/.test(raw) && /CAPABILITY #5|capability-5/.test(raw);
  check('CW5 NEVER-STEER + THE EARMARK — the organ\'s comment-stripped source carries no steering verb and exports no steer face (the chart cannot grab the tiller — LR3\'s law; content can\'t steer ↔ the zero-location bar); capability #5\'s earmark stands in its skin (the settlement geometry waits on the word)',
    noSteerVerb && noSteerFace && earmarked);
}

console.log(`\nchart-wire.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
