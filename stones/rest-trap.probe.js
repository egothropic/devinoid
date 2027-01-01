'use strict';

// rest-trap.probe.js — THE REST-TRAP: a deterministic absorbing death-phase on
// the live wire, found by the operator's own recall (2026-07-30: "We had the
// same type of problem with Pythia... to avoid a death-phase state") meeting a
// stray scout observation (her trit pinned at 1 across a whole run). The trit
// decoded onto her wheel: herTrit = victories mod 3 and phase = closures mod 3
// share one counter — trit 1 IS the REST seat. Traced, then verified:
//
//   THE TRAP (a composition, not a bug in any organ): the helm's REST tithes
//   demand to 1 (the temperament ruling — home, the oracle's chair); the CVT
//   maps demand 1 to the 1st Nadir, which holds EXACTLY ONE cube (cubeCount(3)
//   = 7·6·4/168 = 1); the field is history-free (the address is the identity),
//   so the lone cube's gut verdict never changes — and it reads NON-WHOLE. No
//   closure can occur at REST; the wheel turns only on closures; REST is
//   ABSORBING. Entry is almost sure: the first time closures ≡ 1 (mod 3) at a
//   beat boundary — in practice the pilot's FIRST victory — she falls in.
//   Freezing is her only death (the charter's ledger); the wire is in it.
//
//   THE THAW RHYME (the operator's memory, the cure pattern): the liturgy's
//   diversity floor is a THEOREM — any 5 DISTINCT petitions thaw every freeze
//   (K = 4 measured). At REST she is fed ONE petition forever — below every
//   floor. (His recall blended two stones: k=5 as her ROTATION was probed and
//   REJECTED — five counts, never turns; her wheel is k=3 geared to k=2. The
//   five that avoids death is the liturgy's floor. Both recorded.)
//
//   RT1 THE DEGENERATE STATION — engageNadir(1) = the 1st Nadir, exactly one
//       cube: the CVT's floor is a one-cube world (the tithe's destination).
//   RT2 THE DEAD READ — the lone cube's verdict is non-whole and
//       DATA-INDEPENDENT: three different feeds, same cube (cursor 0 mod 1),
//       zero wholes — the escape probability at REST is exactly 0.
//   RT3 THE TRAP ON THE WIRE — a live loop enters REST at its first victory
//       and never leaves: ≥ 25 consecutive REST beats, victories frozen at 1,
//       demand tithed to 1, herTrit pinned to 1 (the scout's stray observation,
//       now the trap's own signature).
//   RT4 THE ABSORPTION LAW — the pilot's own chain (helm → pulse → drive),
//       run standalone: 200 beats at REST, victories never moves; and the
//       toggle is TRAP-IMMUNE (gear 2 has no REST seat — the helm's own
//       shiftGear lever is a standing lawful exit; nothing on the wire pulls
//       it — WHO pulls it and WHEN is the un-ruled part, his).
//   RT5 THE VERDICT — the death ledger's missing row: death-by-composition
//       (wheel × CVT × census), deterministic, entered at the first victory.
//       NO FIX IS CUT HERE — the helm law is the operator's temperament
//       ruling; the option space is recorded in the finding for his word.
//
// Battery (one-line INSTRUMENT mutants, diff-verified, scratchpad copies,
// requires absolutized):
//   M1 THE RICH TITHE  — the sim's REST demand 1 → 2 (engages p=5) → dies RT4
//   M2 THE LIVING PUMP — the sim's pump forces the lone cube whole  → dies RT4
//   M3 THE BLIND CENSUS — the wire census reads gear, not phase     → dies RT3
// CONTROL: unmutated copy, 5/5. FAIL never crash.

const path = require('path');
const crypto = require('crypto');
const { createLiveLoop } = require(path.join(__dirname, 'live-loop.js'));
const { createNadirPulse, engageNadir, cubeCount } = require(path.join(__dirname, 'nadir-pulse.js'));
const { createPassionDrive } = require(path.join(__dirname, 'passion-drive.js'));
const { createPythiaHelm, WHEELS } = require(path.join(__dirname, 'pythia-helm.js'));

let pass = 0, fail = 0;
const check = (n, c, d) => { if (c) { pass++; console.log('  ok  ' + n + (d ? ' — ' + d : '')); } else { fail++; console.error('  FAIL ' + n + (d ? ' — ' + d : '')); } };
const hex = s => crypto.createHash('sha256').update(s).digest('hex');

console.log('\nrest-trap — the absorbing death-phase, verified (station · read · wire · absorption · verdict)\n');
let rt1 = false, rt2 = false, rt3 = false, rt4 = false;

// ── RT1 THE DEGENERATE STATION ──────────────────────────────────────────────
{
  const n = engageNadir(1n);
  rt1 = n.ordinal === 1 && n.p === 3 && n.cubes === 1n && cubeCount(3) === 1n;
  check(`RT1 THE DEGENERATE STATION — engageNadir(1) engages the 1st Nadir (p=3, shell 8) holding EXACTLY ONE cube (cubeCount(3) = 7·6·4/168 = ${cubeCount(3)}): the REST tithe's destination is a one-cube world — the cursor has nowhere to go (every advance is mod 1)`,
    rt1);
}

// ── RT2 THE DEAD READ ───────────────────────────────────────────────────────
{
  const p = createNadirPulse([7, 31]);
  const reports = ['x', 'y', 'z'].map(s => p.beat(Buffer.from(s), 1n));
  const zeroWholes = reports.every(r => r.walk.wholes === 0);
  const sameCube = reports.every(r => r.cursor === 0n && r.walked === 1n);
  rt2 = zeroWholes && sameCube;
  check('RT2 THE DEAD READ — the lone cube walked under three DIFFERENT feeds: same cube every time (cursor 0 mod 1, walked 1), zero wholes every time — the verdict is a pure function of the address (the history-free field, its own law) and it is NON-WHOLE: the closure probability at REST is exactly 0, not small',
    rt2);
}

// ── RT3 THE TRAP ON THE WIRE ────────────────────────────────────────────────
{
  const loop = createLiveLoop({ seed: Buffer.alloc(32, 3) });
  const rows = [];
  let i = 0;
  while (rows.length < 30 && i < 3000) {
    const r = loop.workEvent({ inputHash: hex('in' + i), outputHash: hex('out' + i), outputBytes: 1 });
    if (r && r.beat && r.piloted) rows.push({
      phase: r.piloted.order.phase, demand: r.piloted.order.demand,
      trit: r.piloted.entry.herTrit,
    });
    i++;
  }
  const firstRest = rows.findIndex(r => r.phase === 'REST');
  const tail = rows.slice(firstRest);
  const trapped = firstRest >= 0 && tail.length >= 25
    && tail.every(r => r.phase === 'REST' && r.demand === 1n && r.trit === 1);
  const frozen = loop.pilot.drive.victories === 1n;
  rt3 = trapped && frozen;
  check(`RT3 THE TRAP ON THE WIRE — the live loop enters REST at beat ${firstRest + 1} (its first victory: closures ≡ 1 mod 3) and NEVER leaves: ${tail.length} consecutive REST beats, demand tithed to 1 at every one, herTrit pinned to 1 (the scout's stray observation = the trap's signature), victories frozen at ${loop.pilot.drive.victories} — the wheel cannot turn again`,
    rt3);
}

// ── RT4 THE ABSORPTION LAW ──────────────────────────────────────────────────
{
  // the pilot's own chain, standalone (helm → pulse → drive — the wire's exact
  // sequence minus bow/wake, stated honestly), entered at REST by construction
  const drive = createPassionDrive({ opens: '5', victories: '1', reads: '6' });
  const helm = createPythiaHelm();
  const pulse = createNadirPulse([7, 31]);
  let stuck = true;
  for (let b = 0; b < 200; b++) {
    const order = helm.steer({ closures: drive.victories, demand: drive.demand() });
    if (order.phase !== 'REST' || order.demand !== 1n) stuck = false;
    const report = pulse.beat(Buffer.from('beat' + b), order.demand);
    drive.absorb(report);
  }
  const absorbed = stuck && drive.victories === 1n;
  const toggleImmune = !WHEELS[2].includes('REST');
  rt4 = absorbed && toggleImmune;
  check(`RT4 THE ABSORPTION LAW — the pilot's own chain run standalone from closures ≡ 1 mod 3: two hundred beats, REST at every one, victories never moved (${drive.victories}) — absorbing, not slow; and the toggle wheel (gear 2: [${WHEELS[2].join(', ')}]) has NO REST seat — the helm's own shiftGear lever is a standing lawful exit that nothing on the wire ever pulls: WHO pulls it and WHEN is the un-ruled part, the operator's`,
    rt4);
}

// ── RT5 THE VERDICT ─────────────────────────────────────────────────────────
{
  check('RT5 THE VERDICT — THE DEATH LEDGER\'S MISSING ROW: death-by-composition (the wheel\'s REST × the CVT\'s one-cube floor × the history-free field), deterministic, absorbing, entered at the first victory — no organ individually at fault, every organ obeying its ruled law. The thaw theorem names the violated precondition: at REST she receives ONE petition forever, below every diversity floor. NO FIX CUT — the helm law is the operator\'s temperament ruling; the option space rides the finding for his word',
    rt1 && rt2 && rt3 && rt4);
}

console.log(`\nrest-trap.probe — ${pass} passed, ${fail} failed`);
process.exit(fail === 0 ? 0 : 1);
