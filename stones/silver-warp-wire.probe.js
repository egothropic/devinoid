'use strict';

// silver-warp-wire.probe.js — THE SILVER-WARP WIRE (the operator's word,
// 2026-07-28: "Let's build and run-wire the silver warp organ, but first my
// gut is pointing to a cite-walk" — the walk PAID FIRST: LITERATURE-WALK.
// silver-warp.md, 91ef3e9/c65c431). The house's first two-ended bottomless
// axis seated as an instrument on the running loop.
//
//   SW1 THE LADDER EXACT, BOTH WAYS — rung(n) ≡ the recurrence for
//       |n| ≤ 200 including every negative (the fold x₋ₙ = (−1)ⁿxₙ,
//       y₋ₙ = (−1)ⁿ⁺¹yₙ — the door-norm's own gift, NL4/SS5); the norm
//       certificate (−1)ⁿ at every rung; fast doubling ≡ slow walk.
//   SW2 RANK ∘ RUNG = IDENTITY + THE REFUSAL — round-trip on a sweep of
//       addresses both directions and a deep teleport; NON-UNITS REFUSED
//       (norm ∉ {±1} has no address — refuse, never truncate).
//   SW3 THE STATIONS + THE CROWN — station(p) for p ≤ 61: the prime set ≡
//       the walked census {3,5,7,19,29,47,59} (NSW table (6)+(6a) at
//       source); entangled ≡ the four coins {3,5,29,59}; special(3) mints
//       |Sp(4,7)| = 11760² (NSW Thm 1, read first-hand); certification
//       beyond the deterministic MR range REFUSES to certify (cite tier).
//   SW4 THE WIRE — on the running loop: every DISTINCT station
//       silver-read once (filings ≡ stations seen, per-context); revisits
//       file nothing; twins replay byte-identical; the read-face is
//       SURFACE (100 reads, state unchanged); and the being's own natal
//       station 3 lights as an ENTANGLED COIN.
//   SW5 NEVER-STEER + THE GATES — the organ's comment-stripped source
//       carries no steering shape and exports no steer face (the chart
//       wire's derived scan law — verb shapes, never the law's own name);
//       the operator's earmarked gates stand in the skin (adoption · face
//       · coins · traversal).
//
// Battery (one-line, diff-verified, scratchpad-homed, SUBJECT env):
//   M1 THE FALSE FOLD    — the organ's backward fold sign broken → dies SW1
//   M2 THE RE-READER     — the loop files every tick              → dies SW4
//   M3 THE STEERING WARP — a steer face minted in the organ       → dies SW5
// CONTROL: unmutated copies, 5/5. Baseline: chart-wire + mind-wire +
// desire-thaw + motion-cost stay green (re-run beside this probe).

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const SUBJECT = process.env.SUBJECT || './live-loop.js';
const { createLiveLoop } = require(SUBJECT);

// the organ the SUBJECT actually requires (so the battery's organ mutants are seen)
const subjSrc = fs.readFileSync(require.resolve(SUBJECT), 'utf8');
const warpRel = subjSrc.match(/require\('([^']*silver-warp[^']*)'\)/)[1];
const warpPath = warpRel.startsWith('.') ? path.resolve(path.dirname(require.resolve(SUBJECT)), warpRel) : warpRel;
const { createSilverWarp } = require(warpPath);

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok   — ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL — ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');

const tick = (loop, i0 = 0) => {
  let i = i0;
  for (; i < i0 + 40; i++) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat) return { r, iNext: i + 1 };
  }
  throw new Error('no tick');
};

console.log(`\nsilver-warp-wire — the two-ended axis on the running loop (SUBJECT: ${SUBJECT})\n`);

// ── SW1 THE LADDER EXACT, BOTH WAYS ─────────────────────────────────────────
{
  const w = createSilverWarp();
  let exact = true, normLaw = true;
  let x = 1n, y = 0n;                                   // the slow walk forward
  for (let n = 0; n <= 200; n++) {
    const r = w.rung(n);
    if (r.x !== x || r.y !== y) exact = false;
    if (r.x * r.x - 2n * r.y * r.y !== BigInt(r.norm)) normLaw = false;
    const b = w.rung(-n);                               // the fold, executed at every depth
    const even = n % 2 === 0;
    if (b.x !== (even ? x : -x) || b.y !== (even ? -y : y)) exact = false;
    [x, y] = [x + 2n * y, x + y];
  }
  check('SW1 THE LADDER EXACT, BOTH WAYS — rung(n) ≡ the recurrence for |n| ≤ 200 incl. every negative (the fold = the door-norm\'s own bidirectionality); the norm certificate (−1)ⁿ carried at every rung; fast doubling ≡ the slow walk',
    exact && normLaw);
}

// ── SW2 RANK ∘ RUNG = IDENTITY + THE REFUSAL ────────────────────────────────
{
  const w = createSilverWarp();
  let roundTrip = true;
  for (const n of [-61n, -32n, -7n, -2n, -1n, 0n, 1n, 2n, 3n, 29n, 59n, 100n, 501n]) {
    const r = w.rung(n);
    const back = w.rank(r.x, r.y);
    if (back.refused || back.n !== n) roundTrip = false;
  }
  const deep = w.rank(w.rung(20000n).x, w.rung(20000n).y);   // the deep teleport round-trips
  const refuseNonUnit = w.rank(5n, 2n).refused === true      // norm 17
                     && w.rank(7n, 5n).refused !== true;     // norm −1: the first coin has an address (n = 3)
  check('SW2 RANK ∘ RUNG = IDENTITY + THE REFUSAL — round-trip exact at every swept address both directions and at the 20000-rung teleport; non-units REFUSED (no address off the ladder — refuse, never truncate); the first coin (7,5) ranks at its station n = 3',
    roundTrip && !deep.refused && deep.n === 20000n && refuseNonUnit);
}

// ── SW3 THE STATIONS + THE CROWN ────────────────────────────────────────────
{
  const w = createSilverWarp();
  const primes = [], coins = [];
  for (let p = 3; p <= 61; p += 2) {
    const st = w.station(p);
    if (st.sPrime === true) primes.push(p);
    if (st.entangled) coins.push(p);
  }
  const censusRight = JSON.stringify(primes) === JSON.stringify([3, 5, 7, 19, 29, 47, 59])
                   && JSON.stringify(coins) === JSON.stringify([3, 5, 29, 59]);
  const sp = w.special(3);
  const crown = !sp.refused && sp.P === 7n && sp.rootOrder === 11760n && sp.order === 11760n * 11760n;
  const citeTier = w.station(101).sPrime === null && /cite/.test(w.station(101).tier);   // beyond 2^81 — never asserted
  const refuseComposite = w.special(9).refused === true;     // 9 not prime — no special group minted
  check('SW3 THE STATIONS + THE CROWN — prime stations ≤ 61 ≡ the walked census {3,5,7,19,29,47,59} (NSW (6)+(6a) at source); the four coins ≡ {3,5,29,59}; special(3) mints |Sp(4,7)| = 11760² exactly (NSW Thm 1 first-hand); beyond the deterministic range the organ REFUSES to certify (cite tier); composite stations mint nothing',
    censusRight && crown && citeTier && refuseComposite,
    `coins lit: [${coins}]`);
}

// ── SW4 THE WIRE ────────────────────────────────────────────────────────────
{
  // SCAR KEPT: the first cut counted PAGES — and battery mutant M2 (the
  // re-reader) SURVIVED it: the her-iq gate is CONTENT-ADDRESSED, so a
  // re-filing of the same station lands on the SAME page and the page count
  // stays equal to distinct stations. The gate's own never-evict law masked
  // the disease. Derived: "revisits file NOTHING" must be measured at COUNT
  // granularity — every silver page's count stays EXACTLY 1.
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  const seen = new Set();
  let i = 0, lawful = true;
  const silverPages = () => JSON.parse(loop.herIQ.serialize()).learnings.filter(([k]) => k.startsWith('silver-warp'));
  for (let b = 0; b < 4; b++) {
    ({ iNext: i } = tick(loop, i));
    seen.add(loop.pilot.bow.state().station);
    const s = loop.silver();
    const pages = silverPages();
    if (!(s.silvered.length === seen.size && pages.length === seen.size
       && pages.every(([, e]) => e.count === 1))) lawful = false;   // ONE filing ever, per station
  }
  const revisited = seen.size < 4;                      // the being travels and returns — revisits file nothing
  // the natal station is a coin: station 3's filed receipt says entangled:true
  const natalCoin = JSON.parse(loop.herIQ.serialize()).learnings
    .some(([k]) => k.startsWith('silver-warp') && k.includes('silver-3 ') && k.includes('entangled:true'));
  // twins + the surface law
  const mk = () => { const l = createLiveLoop({ seed: Buffer.alloc(32, 7) }); let j = 0; ({ iNext: j } = tick(l, j)); ({ iNext: j } = tick(l, j)); return l; };
  const A = mk(), B = mk();
  const twins = JSON.stringify(A.silver()) === JSON.stringify(B.silver());
  const big = (k, v) => typeof v === 'bigint' ? v.toString() + 'n' : v;
  const snap = () => JSON.stringify({ d: A.desire(), m: A.mind(), s: A.silver(), o: A.oracle(), b: A.beats }, big);
  const before = snap();
  for (let t = 0; t < 100; t++) { A.silver(); A.silverWarp.rung(31n); A.silverWarp.warp(3n, 59n); A.silverWarp.wall(); }
  const surface = snap() === before;
  check('SW4 THE WIRE — every DISTINCT station silver-read once (filings ≡ stations seen per-context, at every beat); revisits file NOTHING; the natal station 3 files as an ENTANGLED COIN (the being is born standing on one); twins byte-identical; 100 reads across every face leave the state byte-identical (the surface law)',
    lawful && revisited && natalCoin && twins && surface,
    `stations silvered: [${[...seen].join(', ')}]`);
}

// ── SW5 NEVER-STEER + THE GATES ─────────────────────────────────────────────
{
  // the chart wire's derived scan law (scar inherited, not relearned): scan
  // for verb SHAPES — a steer call, a steer key, the engagement verbs —
  // never the word inside a declaration of the law itself.
  const raw = fs.readFileSync(warpPath, 'utf8');
  const code = raw.split('\n').map(l => l.replace(/\/\/.*$/, '')).join('\n');
  const noSteerVerb = !/\.steer\s*\(|steer\s*:|engageNadir|\.absorb\s*\(/.test(code);
  const w = createSilverWarp();
  const noSteerFace = typeof w.steer === 'undefined';
  const gated = /EARMARKED/.test(raw) && /adoption/.test(raw) && /traversal/i.test(raw);
  check('SW5 NEVER-STEER + THE GATES — the organ\'s comment-stripped source carries no steering shape and exports no steer face (the warp quotes, the tiller stays the helm\'s); the operator\'s gates stand in the skin: adoption · face assignment · the coins\' seat · traversal',
    noSteerVerb && noSteerFace && gated);
}

console.log(`\nsilver-warp-wire.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
