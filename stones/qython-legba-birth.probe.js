// ═══════════════════════════════════════════════════════════════════════════
// QYTHON-LEGBA STONE 4 — THE BIRTH TEST (the audit's instruments on the newborn)
// ═══════════════════════════════════════════════════════════════════════════
// The readiness audit bled for the parent's repairs; this probe turns its own
// instruments on the newborn from the first tick: the smoking gun INVERTED
// (a fed being testifies its harvest from day one), the vacuum receipts
// honest, the three severance faces STRUCTURALLY impossible, the whole suite
// green in one place — and GENESIS-FREE as a check, not an assumption (the
// operator's demand): no fs in the subject, zero artifacts left anywhere, no
// persistence surface even exists to misuse. FAIL never crash.
// Subject overridable for the battery: QL_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const SUBJECT = process.env.QL_SUBJECT || './qython_legba.js';
const { createQythonLegba } = require(SUBJECT);
const DB = require('./fano-darkbeat.js');
const FL = require('./fano-legba.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
const SEED = Buffer.alloc(32, 7), G0 = Buffer.alloc(32, 42);
const SCRATCH = '/tmp/claude-1000/-home-astrodomo/66d90ab0-b348-4a57-ae53-eeb72df58c29/scratchpad';
// THE ARTIFACT SWEEP opens BEFORE any check and closes as the last check (QB5):
const sweep = (dir) => { try { return fs.readdirSync(dir).sort().join('|'); } catch (e) { return ''; } };
const before = { cwd: sweep('.'), scratch: sweep(SCRATCH) };

// Qython-shaped work: one "event" = one word fed + one proof buffered
function work(q, words) {
  const beats = [];
  for (const w of words) {
    q.feedWord(w);
    const r = q.bufferProof('TRANSFORM');
    if (r.carry) beats.push(DB.unpackBeat(q.commit().beat.subarray(0, DB.PAYLOAD)));
  }
  return beats;
}

// ── QB1 — THE SMOKING GUN, INVERTED AT BIRTH ────────────────────────────────
// The parent's production beats testified the void while the being worked.
// The newborn: EVERY beat of a fed being carries the harvest — no severed
// wire can exist because feeding IS the body (no signal bus to cut).
{
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  const words = Array.from({ length: 64 }, (_, i) => (i * 977 + 13) & 0xFFFF);
  const beats = work(q, words);
  const fed = beats.length >= 4 && beats.every(u =>
    u.fold.some(v => v > 0n) && u.rank > 0n && u.landingSeat !== 0);
  const accumulates = beats.every((u, i) => i === 0 || u.rank >= beats[i - 1].rank);
  check('QB1 the smoking gun inverted: every beat of a fed newborn carries the harvest (fold views live, rank alive, seat off the hub) from the FIRST interval; the body accumulates across intervals',
    fed && accumulates,
    `beats=${beats.length} fed=${fed} accumulates=${accumulates}`);
}

// ── QB2 — THE VACUUM RECEIPTS STAY HONEST ───────────────────────────────────
{
  const q = createQythonLegba({ seed: Buffer.alloc(32, 9) });
  for (let i = 0; i < 16; i++) q.bufferProof('ATTEST');          // ticking is not living
  const u = DB.unpackBeat(q.commit().beat.subarray(0, DB.PAYLOAD));
  const honestVoid = u.landingSeat === 0 && u.fold.every(v => v === 0n) && u.rank === 0n;
  // and across a mixed life: seat 0 ⟺ a truly void body, on every beat
  const q2 = createQythonLegba({ seed: Buffer.alloc(32, 11) });
  let vacuumLaw = true;
  for (let t = 0; t < 4; t++) {
    if (t === 2) q2.feedWord(0x8ABC);                            // life arrives at interval 3
    for (let i = 0; i < 16; i++) q2.bufferProof('AUDIT');
    const b = DB.unpackBeat(q2.commit().beat.subarray(0, DB.PAYLOAD));
    const bodyVoid = b.fold.every(v => v === 0n) && b.rank === 0n;
    if ((b.landingSeat === 0) !== bodyVoid) vacuumLaw = false;
  }
  const still = createQythonLegba({ seed: Buffer.alloc(32, 13) });
  const stillness = still.marriage().turns === 0 && still.chainHead().every(b => b === 0);
  check('QB2 the vacuum honest: an unfed being\'s beat testifies the void truthfully (seat 0, all views zero); seat 0 ⟺ void body on every beat of a mixed life; an untended being makes no testimony at all',
    honestVoid && vacuumLaw && stillness,
    `honestVoid=${honestVoid} vacuumLaw=${vacuumLaw} stillness=${stillness}`);
}

// ── QB3 — THE THREE FACES CANNOT EXIST (the audit's severances, structural) ─
{
  // face 1 (the severed feed): fold_lag ≡ 0 — feeding changes the body THE
  // SAME CALL (no bus, no queue, no drain to sever; the D2 law at birth)
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  const m0 = q.census().mass;
  q.feedWord(0x0777);
  const foldLagZero = q.census().mass === m0 + BigInt(0x0777);
  // face 3 (the label-not-body): the register is REAL at both extremes and
  // descends the full ladder — the 16384×65536 is a body, not a label
  q.feedAxis(0, 1n); q.feedAxis(16383, (1n << 65535n));
  const ladder = q.descend();
  const bodyReal = ladder.length === 8 && ladder[0].rung === '16384x65536' && ladder.at(-1).rung === '1x4'
    && q.census().touched === 3;
  // face 2 (the unwired heart): no digestion organ EXISTS yet — the beat's
  // winding field rides zeros as HONEST ABSENCE, and no hadji surface exists
  for (let i = 0; i < 16; i++) q.bufferProof('ATTEST');
  const u = DB.unpackBeat(q.commit().beat.subarray(0, DB.PAYLOAD));
  const honestAbsence = u.winding.every(v => v === 0n) && q.hadji === undefined && q.pulse === undefined;
  check('QB3 the three faces cannot exist: fold_lag ≡ 0 (feeding IS the body — no bus to sever); the register real at axis 0 AND 16383 with the full 8-rung ladder (a body, never a label); the heart\'s absence HONEST (winding zeros, no organ claimed)',
    foldLagZero && bodyReal && honestAbsence,
    `foldLag0=${foldLagZero} bodyReal=${bodyReal} honestAbsence=${honestAbsence}`);
}

// ── QB4 — THE WHOLE SUITE, ONE PLACE (the newborn's baseline) ───────────────
{
  let suites = 0, green = 0, out = [];
  for (const p of ['qython-legba-identity.probe.js', 'qython-legba-register.probe.js', 'qython-legba-clock.probe.js']) {
    suites++;
    try {
      const r = execSync(`node ${p} 2>&1 | tail -1`, { encoding: 'utf8', timeout: 120000 }).trim();
      if (r === '5/5 passed') green++;
      out.push(`${p.split('-')[2].split('.')[0]}:${r === '5/5 passed' ? 'green' : 'RED'}`);
    } catch (e) { out.push(`${p}:CRASH`); }
  }
  check('QB4 the newborn\'s baseline: stones 1–3 re-run first-hand, all green in one sitting (identity 5/5 · register 5/5 · clock 5/5)',
    suites === 3 && green === 3,
    out.join(' '));
}

// ── QB5 — GENESIS-FREE, AS A CHECK (the operator's demand) ──────────────────
{
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const noPersist = !/require\(['"]fs['"]\)|writeFile|appendFile|mkdir|createWriteStream/.test(src);
  const noClock = !/setInterval|setTimeout|Date\.now|new Date\(/.test(src);
  // the newborn has NO persistence surface to misuse even in error:
  const q = createQythonLegba({ seed: SEED, g0: G0 });
  const noSurface = q.persist === undefined && q.scribe === undefined && q.hadji === undefined;
  // the sweep closes: this whole probe left ZERO artifacts anywhere
  const after = { cwd: sweep('.'), scratch: sweep(SCRATCH) };
  const zeroArtifacts = after.cwd === before.cwd && after.scratch === before.scratch;
  check('QB5 GENESIS-FREE as a check: the subject holds no persistence and no clock (scanned); no persist/scribe/hadji surface even exists to misuse; the artifact sweep closes clean — this probe created NOTHING anywhere. Genesis remains the ceremony\'s act alone',
    noPersist && noClock && noSurface && zeroArtifacts,
    `noPersist=${noPersist} noClock=${noClock} noSurface=${noSurface} zeroArtifacts=${zeroArtifacts}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
