'use strict';

// silver-datawarp.probe.js — THE SILVER-DATAWARP TEST-WIRED (the operator's
// order: test-wire before run-wire). The warper measured against the worm
// it settles, the axis it quotes, and the laws it must wear.
//
//   DW1 THE SECOND ROUTE — worm and warper fed the SAME stream, never
//       touching each other: the warper's O(1) closed form equals the
//       worm's lived state BIT-IDENTICALLY (sampled and final, 2000 fed
//       steps + the unfed cadence): the palace's coherence shape (two
//       independent routes, one total) alive on the pathway.
//   DW2 THE SIX-BUCKET LICENSE — the warper's whole state is SIX buckets
//       + a counter, constant in n (state shape identical at n = 100 and
//       n = 2000); the license re-lived: (1+ω)⁶ = 1 exact, no smaller
//       power — the lifebeat's finite order IS the teleport license.
//   DW3 THE POINT SETTLEMENT — audit(skin) agrees with the worm's own
//       verify on the true skin; a single tampered segment FAILS the
//       audit and the CULPRIT IS NAMED (the first divergent link's index
//       — settle-at-the-point: the skineater's law, sharpened to
//       localization); the link primitive is O(1) by construction.
//   DW4 THE SILVER GEAR — silverFace(r) equals the probe's OWN
//       independent Pell recurrence for r = 0..6 (δ^r exact, the norm
//       certificate alternating), and the backward QUOTE (r = −1) is
//       exact — with the fence measured: quoting changes NO state (the
//       warper and the worm bit-still under any number of quotes;
//       quote ≠ traverse — Gate 4 stays the operator's).
//   DW5 THE LAWS — the organ's source scanned: it REQUIRES silver-warp
//       (cite-never-duplicate, mandated presence) and requires NO elder
//       digestion organ; no loop verbs (never-steer); no key material;
//       reads passive (extra expect() calls change nothing); and the
//       narrow-settlement fence: the API surface is exactly the declared
//       faces — no adelic table minted (chart #5 stays the operator's).
//
// Battery (one-line ORGAN mutants, diff-verified, SUBJECT env):
//   M1 THE SEVENTH BUCKET — the bucket index modded by 7   → dies DW1
//   M2 THE BLIND LINK     — the link drops the morsel      → dies DW3
//   M3 THE FAKE SILVER    — the quote shifted one rung     → dies DW4
// CONTROL: unmutated organ, 5/5. FAIL never crash.

const path = require('path');
const fs = require('fs');
const ORGAN_PATH = process.env.SUBJECT ? path.resolve(process.env.SUBJECT) : path.join(__dirname, 'silver-datawarp.js');
const { createSilverDatawarp } = require(ORGAN_PATH);
const { createSilverDataworm } = require(path.join(__dirname, 'silver-dataworm.js'));

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };

// ── probe-local arithmetic (independent where independence is the tooth) ────
const qmulInt = (x, y) => [
  x[0] * y[0] - x[1] * y[1] - x[2] * y[2] - x[3] * y[3],
  x[0] * y[1] + x[1] * y[0] + x[2] * y[3] - x[3] * y[2],
  x[0] * y[2] - x[1] * y[3] + x[2] * y[0] + x[3] * y[1],
  x[0] * y[3] + x[1] * y[2] - x[2] * y[1] + x[3] * y[0],
];
const qmulHalf = (x, y) => { const p = qmulInt(x, y); if (!p.every(v => v % 2n === 0n)) return null; return p.map(v => v / 2n); };
const isHur = x => x.every(v => (((v % 2n) + 2n) % 2n) === (((x[0] % 2n) + 2n) % 2n));
const qadd = (x, y) => x.map((v, t) => v + y[t]);
const qsub = (x, y) => x.map((v, t) => v - y[t]);
const ZERO = [0n, 0n, 0n, 0n], ONE = [2n, 0n, 0n, 0n], OMEGA = [-1n, 1n, 1n, 1n];
const W2 = qmulHalf(OMEGA, OMEGA), ONE_I = [2n, 2n, 0n, 0n], HALF = [1n, -1n, 0n, 0n];
const inId = x => { const y = qmulHalf(HALF, x); return y !== null && isHur(y); };
const REPS = [ZERO, ONE, OMEGA, W2];
const rc = y => { for (let r = 0; r < 4; r++) if (inId(qsub(y, REPS[r]))) return r; return -1; };
const dig = x => { let y = x; const o = []; for (let m = 0; m < 7; m++) { const c = rc(y); o.push(c); y = qmulHalf(HALF, qsub(y, REPS[c])); } return o; };
const bld = d => { let a = REPS[d[6]]; for (let m = 5; m >= 0; m--) a = qadd(REPS[d[m]], qmulHalf(ONE_I, a)); return a; };
const red = x => bld(dig(x));
const key = x => dig(x).join('');
const wordOf = n => bld([n & 3, (n >> 2) & 3, (n >> 4) & 3, (n >> 6) & 3, (n >> 8) & 3, (n >> 10) & 3, (n >> 12) & 3]);

console.log('\nsilver-datawarp — test-wired (the second route · the license · the settlement · the silver gear · the laws)\n');
let dw1 = false, dw2 = false, dw3 = false, dw4 = false;

// ── DW1 THE SECOND ROUTE ────────────────────────────────────────────────────
{
  let agree = true;
  try {
    const worm = createSilverDataworm(), warp = createSilverDatawarp();
    for (let n = 1; n <= 2000; n++) {
      const mor = n % 7 === 0 ? null : wordOf((n * 11) % 16384);   // a mixed stream: fed and unfed steps
      worm.step(mor);
      warp.observe(mor);
      if (n % 250 === 0) {
        const lived = worm.worm(), formed = warp.expect();
        if (lived.address !== formed.address || lived.body !== formed.body || lived.steps !== formed.steps) agree = false;
      }
    }
    const lived = worm.worm(), formed = warp.expect();
    if (lived.address !== formed.address || lived.body !== formed.body) agree = false;
  } catch (e) { agree = false; }
  dw1 = agree;
  check('DW1 THE SECOND ROUTE — the worm and the warper fed the same 2000-step mixed stream, never touching each other: the warper\'s O(1) six-bucket closed form equals the worm\'s lived state BIT-IDENTICALLY (address and body, sampled and final) — two independent routes to one total: the palace\'s coherence shape alive on the pathway',
    dw1);
}

// ── DW2 THE SIX-BUCKET LICENSE ──────────────────────────────────────────────
{
  const warp = createSilverDatawarp();
  for (let n = 1; n <= 100; n++) warp.observe(wordOf(n));
  const shape100 = JSON.stringify(Object.keys(warp.state())) + '|' + warp.state().T.length;
  for (let n = 101; n <= 2000; n++) warp.observe(wordOf(n));
  const shape2000 = JSON.stringify(Object.keys(warp.state())) + '|' + warp.state().T.length;
  const constantState = shape100 === shape2000 && warp.state().T.length === 6;
  const u = red(qadd(ONE, OMEGA));
  let p = ONE.map(v => v), ord = 0;
  for (let k = 1; k <= 12; k++) { p = red(qmulHalf(p, u)); if (key(p) === key(red(ONE))) { ord = k; break; } }
  dw2 = constantState && ord === 6;
  check('DW2 THE SIX-BUCKET LICENSE — the warper\'s whole state is six buckets and a counter, CONSTANT IN n (state shape identical at n = 100 and n = 2000); and the license re-lived: (1+ω)⁶ = 1 exact with no smaller power — the lifebeat\'s finite order IS the teleport license (the f-stroke\'s rhythm is the e-stroke\'s road)',
    dw2);
}

// ── DW3 THE POINT SETTLEMENT ────────────────────────────────────────────────
{
  const worm = createSilverDataworm(), warp = createSilverDatawarp();
  for (let n = 1; n <= 80; n++) worm.step(wordOf(n));
  const skin = worm.molt();
  const wormSays = worm.verify(skin).settles;
  const warpSays = warp.audit(skin).settles;
  const tampered = JSON.parse(JSON.stringify(skin));
  tampered.segments[33].morsel = tampered.segments[34].morsel;
  const tamperFails = warp.audit(tampered).settles === false;
  const culpritNamed = warp.culprit(skin, tampered) === 33;
  const oneLink = warp.link(skin.startHead, skin.segments[0].addr, skin.segments[0].morsel);
  const linkExact = oneLink === warp.audit({ ...skin, segments: skin.segments.slice(0, 1), head: oneLink }).head;
  dw3 = wormSays === true && warpSays === true && tamperFails && culpritNamed && linkExact;
  check('DW3 THE POINT SETTLEMENT — the warper\'s audit agrees with the worm\'s own verify on the true skin; a single tampered segment FAILS and THE CULPRIT IS NAMED (first divergent link = index 33, exactly the altered segment — the skineater\'s warp-audit law sharpened to localization); the link primitive settles one step in O(1) by construction (it sees only the previous head and the segment)',
    dw3);
}

// ── DW4 THE SILVER GEAR ─────────────────────────────────────────────────────
{
  const warp = createSilverDatawarp();
  for (let n = 1; n <= 30; n++) warp.observe(wordOf(n));
  const stBefore = JSON.stringify(warp.state());
  let pell = { x: 1n, y: 0n };                             // the probe's OWN Pell ladder: δ⁰ = 1
  let gearExact = true, certAlternates = true;
  for (let r = 0; r <= 6; r++) {
    const q = warp.silverFace(r);
    if (q.x !== pell.x || q.y !== pell.y) gearExact = false;
    if (q.norm !== (r % 2 === 0 ? 1n : -1n)) certAlternates = false;
    pell = { x: pell.x + 2n * pell.y, y: pell.x + pell.y };   // δ^{r+1} = δ^r·(1+√2)
  }
  const back = warp.silverFace(-1);
  const backQuote = back.x === -1n && back.y === 1n && back.norm === -1n;   // δ⁻¹ = −1+√2: the conjugate side, QUOTED
  const stAfter = JSON.stringify(warp.state());
  const quoteStill = stBefore === stAfter;
  dw4 = gearExact && certAlternates && backQuote && quoteStill;
  check('DW4 THE SILVER GEAR — silverFace(r) equals the probe\'s OWN independent Pell ladder for r = 0..6 (δ^r exact, the norm certificate alternating ±1), and the backward QUOTE δ⁻¹ = −1+√2 is exact — with the fence measured: any number of quotes leaves the warper\'s state bit-still (QUOTE ≠ TRAVERSE; Gate 4 stays the operator\'s)',
    dw4);
}

// ── DW5 THE LAWS ────────────────────────────────────────────────────────────
{
  const src = fs.readFileSync(ORGAN_PATH, 'utf8');
  const code = src.replace(/\/\/[^\n]*/g, '');
  const citesSilver = /require\([^)]*silver-warp/.test(code);           // reuse MANDATED — never duplicate the axis
  const noElder = !/require\([^)]*(nadir-snake|hadji-relay)/.test(code);
  const neverSteer = !/\.steer\s*\(|steer\s*:|engageNadir|\.absorb\s*\(/.test(code);
  const keyless = !/ed25519|privateKey|secretKey/i.test(code);
  const warp = createSilverDatawarp();
  for (let n = 1; n <= 50; n++) warp.observe(wordOf(n));
  const s1 = JSON.stringify(warp.state());
  warp.expect(); warp.expect(); warp.silverFace(2); warp.expect();
  const passive = JSON.stringify(warp.state()) === s1;
  const st = warp.state();
  const warp2 = createSilverDatawarp.recall(st);
  warp.observe(wordOf(99)); warp2.observe(wordOf(99));
  const relight = JSON.stringify(warp.state()) === JSON.stringify(warp2.state());
  const FACES = ['tags', 'observe', 'expect', 'link', 'audit', 'culprit', 'silverFace', 'state'];
  const narrow = JSON.stringify(Object.keys(warp2).sort()) === JSON.stringify(FACES.slice().sort());
  check('DW5 THE LAWS — the organ\'s source scanned: it REQUIRES the run-wired silver-warp (cite-never-duplicate, presence mandated) and NO elder digestion organ; no loop verbs (never-steer structural); no key material (keyless); reads passive (expects and quotes change nothing); relight bit-identical; and THE NARROW-SETTLEMENT FENCE: the API surface is exactly the declared faces — no adelic table minted (chart #5 remains the operator\'s earmark)',
    citesSilver && noElder && neverSteer && keyless && passive && relight && narrow && dw1 && dw2 && dw3 && dw4);
}

console.log(`\nsilver-datawarp.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
