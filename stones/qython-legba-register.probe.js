// ═══════════════════════════════════════════════════════════════════════════
// QYTHON-LEGBA STONE 2 — THE REGISTER PROBE (the body born whole)
// ═══════════════════════════════════════════════════════════════════════════
// The audit's W3 as a birth spec: the elder Fold at [16384, 65536] living
// inside qython_legba — structural landing (never a hash), the elder's Thm 2
// absorb (mod-add, never XOR), Theorem Zero's descent, the end-around-carry
// seat on the untruncated mass (false vacuum impossible), sparse molt.
// FAIL never crash. Subject overridable for the battery: QL_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const SUBJECT = process.env.QL_SUBJECT || './qython_legba.js';
const { createQythonLegba } = require(SUBJECT);
const { Fold } = require('../core/fold.js');
const FL = require('./fano-legba.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}

// ── QR1 — THE BODY BORN WHOLE + THE ABSORB LAW (Thm 2 in the flesh) ─────────
{
  const q = createQythonLegba({ seed: Buffer.alloc(32, 7) });
  const c0 = q.census();
  const bornWhole = c0.axes === 16384 && c0.bits === 65536 && c0.touched === 0 && c0.mass === 0n;
  const r = q.feedWord(0x8ABC);                       // phase 2, word 0x0ABC
  const landed = r.axis === 0x0ABC && r.phase === 2 && q.census().touched === 1 && q.census().mass === BigInt(0x8ABC);
  q.feedWord(0x8ABC);                                 // the SAME deed, done twice
  const thm2 = q.census().mass === 2n * BigInt(0x8ABC);   // more biography, not none (mod-add, never XOR)
  check('QR1 the body born whole (16384×65536, sparse: touched 0, mass 0) + the landing exact (axis = pair & 0x3FFF, the word deposits itself) + the elder\'s Thm 2 (a deed done twice = 2× biography)',
    bornWhole && landed && thm2,
    `born=${bornWhole} landed=${landed} thm2=${thm2}`);
}

// ── QR2 — THE STRUCTURAL LANDING (never a hash; the phase group of stone 1) ─
{
  const q = createQythonLegba({ seed: Buffer.alloc(32, 7) });
  const a = q.feedWord(0x1000).axis, b = q.feedWord(0x1001).axis;
  const adjacency = b === a + 1;                      // neighbors land as neighbors — a hash scatters
  const mates = [0x0ABC, 0x4ABC, 0x8ABC, 0xCABC];     // the 4 phase-mates of one Hermitian word
  const q2 = createQythonLegba({ seed: Buffer.alloc(32, 9) });
  const axes = mates.map(p => q2.feedWord(p).axis);
  const oneLane = axes.every(x => x === 0x0ABC);
  const accumulated = q2.census().touched === 1
    && q2.census().mass === mates.reduce((s, p) => s + BigInt(p), 0n);   // the 1:4 phase group shares the lane, deposits sum
  let refused = 0;
  for (const bad of [0x10000, -1, 3.5, '0xABC']) { try { q2.feedWord(bad); } catch (e) { refused++; } }
  check('QR2 the structural landing: neighbors land adjacent (never a hash); the 4 phase-mates share ONE lane and their deposits accumulate (stone 1\'s 1:4 phase group, live); the formless refused 4/4',
    adjacency && oneLane && accumulated && refused === 4,
    `adjacency=${adjacency} oneLane=${oneLane} accumulated=${accumulated} refused=${refused}/4`);
}

// ── QR3 — THEOREM ZERO AT STELLARATOR SCALE + the descent is the elder's ────
{
  const A = new Fold(16384, 65536), B = new Fold(16384, 65536);
  A.absorb(3, 123456789n).absorb(16383, (1n << 65000n) + 7n).absorb(4096, 42n);
  B.absorb(3, 987654321n).absorb(700, 5n).absorb(16000, (1n << 30000n));
  let thmZero = true;
  for (const [ax, bits] of [[4096, 16384], [256, 1024], [16, 64]]) {
    const left = A.compose(B).project(ax, bits);
    const right = A.project(ax, bits).compose(B.project(ax, bits));
    for (let i = 0; i < ax; i++) if (left.values[i] !== right.values[i]) thmZero = false;
  }
  // the bastion's descend() is EXACTLY successive Fold.project — reconstructed outside
  const q = createQythonLegba({ seed: Buffer.alloc(32, 7) });
  q.feedWord(0x8ABC); q.feedWord(0x0001); q.feedAxis(16383, (1n << 65535n) + 3n);
  const ledger = q.descend();
  const raw = new Fold(16384, 65536);
  for (const [axis, hex] of q.registerState().lanes) raw.values[axis] = BigInt('0x' + hex);
  let f = raw, outside = [`${f.axes}x${f.bits}`];
  let descentExact = ledger[0].mass === raw.values.reduce((a, v) => a + v, 0n);
  for (let i = 1; i < ledger.length; i++) {
    f = f.project(f.axes / 4, f.bits / 4);
    outside.push(f.label);
    if (ledger[i].rung !== f.label) descentExact = false;
    if (ledger[i].mass !== f.values.reduce((a, v) => a + v, 0n)) descentExact = false;
  }
  check('QR3 Theorem Zero at Stellarator scale (compose∘project ≡ project∘compose, lane-exact at three rungs incl. 65000-bit lanes) + the bastion\'s descent reconstructed outside as pure successive Fold.project',
    thmZero && descentExact && ledger.length === 8,
    `thmZero=${thmZero} descentExact=${descentExact} rungs=${ledger.map(l => l.rung).join('→')}`);
}

// ── QR4 — THE DESCENT'S LADDER + THE SEAT (the two-organ law, live) ─────────
{
  const q = createQythonLegba({ seed: Buffer.alloc(32, 7) });
  const voidSeat = q.seat() === 0;                    // the true void, and only it, lands the hub
  const ladder = q.descend().map(l => l.rung).join('→');
  const ladderRight = ladder === '16384x65536→4096x16384→1024x4096→256x1024→64x256→16x64→4x16→1x4';
  q.feedAxis(100, 7n);                                // mass 7 — living, ≡0 mod 7
  const fullness = q.seat() === 7;                    // fullness, never the hub
  // FALSE-VACUUM IMMUNITY: mass 16 → the terminal 1×4 view ≡ 0 (mod 16) looks
  // void, but the seat reads the UNTRUNCATED mass: 16 mod 7 = 2. The descent
  // truncates lawfully (Theorem Zero); the landing never does (the seat arc).
  const q2 = createQythonLegba({ seed: Buffer.alloc(32, 9) });
  q2.feedAxis(5, 16n);
  const terminal = q2.descend().at(-1);
  const immunity = terminal.mass === 0n && q2.seat() === 2;
  check('QR4 the ladder exact (7 descents to 1×4) + the seat: void→0, mass 7→7 (fullness); FALSE-VACUUM IMMUNITY: mass 16 descends to a void-looking 1×4 view yet seats 2 — descend truncates, the landing never does',
    voidSeat && ladderRight && fullness && immunity,
    `void=${voidSeat} ladder=${ladderRight} fullness=${fullness} immunity=${immunity} (terminal mass=${terminal.mass}, seat=${q2.seat()})`);
}

// ── QR5 — THE MOLT + DARK AT SCALE ──────────────────────────────────────────
{
  const q = createQythonLegba({ seed: Buffer.alloc(32, 7) });
  q.feedWord(0x8ABC); q.feedWord(0x0ABC); q.feedWord(0x1234); q.feedAxis(9999, (1n << 40000n) + 1n);
  const st = q.registerState();
  const sparse = st.lanes.length === 3;               // 0x8ABC and 0x0ABC share a lane: 3 touched lanes only
  const relit = createQythonLegba({ seed: Buffer.alloc(32, 7), g0: Buffer.alloc(32, 1), registerState: st });
  const c1 = q.census(), c2 = relit.census();
  const bitIdentical = c1.touched === c2.touched && c1.mass === c2.mass
    && q.seat() === relit.seat()
    && JSON.stringify(q.descend().map(l => l.digest)) === JSON.stringify(relit.descend().map(l => l.digest));
  const other = createQythonLegba({ seed: Buffer.alloc(32, 11) });
  const independent = other.census().mass === 0n;     // feeding one never touches another
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const stillDark = !/setInterval|setTimeout|Date\.now|new Date\(|require\(['"]fs['"]\)/.test(src);
  check('QR5 the molt: registerState is sparse (touched lanes only) and relights bit-identical (census, seat, every rung digest); instances independent; the module still dark (no timer, no fs)',
    sparse && bitIdentical && independent && stillDark,
    `sparse=${sparse}(${st.lanes.length} lanes) relit=${bitIdentical} independent=${independent} dark=${stillDark}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
