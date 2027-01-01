// ================================================================
// THE-NOVELTY-DRIVE — Pythia's wheel fed by the eye's own arithmetic.
// ---------------------------------------------------------------
// THE-ASSOCIATIVE-RECALL priced the cortex: the codebook is closed,
// recall is intrinsic, novelty is extrinsic. This probe wires the
// missing organ: the WANT that novelty generates.
//   A nonzero syndrome = a stimulus the memory could not hold as-is
//   = AN OPEN. A true recall = A CLOSURE. opens = arrivals − true
//   recalls = the unclosed counted — demand(), verbatim.
// The channel's turbulence is REAL: per-sample flip rate driven by
// the tagged-body capture's own differential-chain swings (the
// operator's body perturbing the RF path = injected channel noise).
//   ND1: the pressure is regime-locked on real data
//   ND2: recall IS closure — the drive's own arithmetic carries it
//   ND3: the helm steers on the want — demand > 1 under load,
//        REST tithes to 1, the wheel turns on victories
//   ND4: the blind is priced — a Fano-line corruption gives
//        syndrome 0 on a WRONG codeword: closure that isn't —
//        her freeze-blindness, at the eye
//   ND5: the loop persists + custody settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const fs = require('fs');
const { createPassionDrive } = require('./passion-drive.js');
const { createPythiaHelm } = require('./pythia-helm.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const coordOf = p => p + 1;
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { if (x & (1 << p)) sx ^= coordOf(p);
    if (z & (1 << p)) sz ^= coordOf(p); } return [sx, sz]; };
const DATA_POS = [2, 4, 5, 6];
const encode = nibble => {
  let xw = 0;
  DATA_POS.forEach((p, i) => { if (nibble & (1 << i)) xw |= 1 << p; });
  const [s] = synPair(xw, 0);
  for (let i = 0; i < 3; i++) if (s & (1 << i)) xw |= 1 << ((1 << i) - 1);
  return xw; };
const decode = w => { const [s] = synPair(w, 0);
  return s === 0 ? w : w ^ (1 << (s - 1)); };
const read = w => DATA_POS.reduce((d, p, i) => d | ((w >> p & 1) << i), 0);
const rng = s => () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

// ---- the real stream: tagged-body capture, signal nibbles + true turbulence ----
const stream = fs.readFileSync(__dirname + '/captures/flash_stream.txt', 'utf8').trim().split('\n')
  .map(l => { const [t, n, p] = l.split(' '); return { t: +t, nibble: +n, p: +p }; });
const isQuiet = t => (t >= 10 && t < 20) || (t >= 30 && t < 40);
const isTurb = t => t < 10 || t >= 40;

const drive = createPassionDrive();
const helm = createPythiaHelm();
const rand = rng(0xD217E);
const orders = [];
let seg = { quiet: { walked: 0, unclosed: 0 }, turb: { walked: 0, unclosed: 0 } };
let beats = [];
let walked = 0, wholes = 0, absorbed = 0;
for (const s of stream) {
  const cw = encode(s.nibble);
  let noisy = cw;                                 // independent bit-flips at the
  for (let p = 0; p < 7; p++) if (rand() < s.p) noisy ^= 1 << p; // sample's own rate
  const repaired = decode(noisy);
  const whole = read(repaired) === s.nibble;      // the witness: ground truth —
                                                 // in vivo the census stands in
  walked++; if (whole) wholes++;
  const bucket = isQuiet(s.t) ? seg.quiet : isTurb(s.t) ? seg.turb : null;
  if (bucket) { bucket.walked++; if (!whole) bucket.unclosed++; }
  if (walked % 8 === 0) {                         // a beat: the pulse's report shape
    drive.absorb({ walked: 8n, walk: { wholes: BigInt(wholes) } });
    absorbed += 8;
    beats.push({ segment: isQuiet(s.t) ? 'quiet' : isTurb(s.t) ? 'turbulent' : 'edge',
                 opened: 8 - wholes, demand: drive.demand() });
    wholes = 0;
    orders.push(helm.steer({ closures: drive.victories, demand: drive.demand() }));
  }
}

// ---- ND1: the pressure is regime-locked on real data ----
const qRate = seg.quiet.unclosed / seg.quiet.walked;
const tRate = seg.turb.unclosed / seg.turb.walked;
check('ND1 novelty pressure is regime-locked',
  seg.turb.unclosed > seg.quiet.unclosed && tRate > 3 * Math.max(qRate, 1 / seg.turb.walked),
  `unclosed stimuli per arrival — quiet windows ${seg.quiet.unclosed}/${seg.quiet.walked} ` +
  `(${(qRate * 100).toFixed(1)}%) vs your body's turbulent epochs ${seg.turb.unclosed}/${seg.turb.walked} ` +
  `(${(tRate * 100).toFixed(1)}%): the eye's own syndrome arithmetic counts WHEN the world ` +
  `outran the codebook — no extra instrument`);

// ---- ND2: recall IS closure — the drive's arithmetic carries it ----
check('ND2 the unclosed counted', drive.victories > 0n && drive.passion === BigInt(absorbed) - drive.victories,
  `victories = true recalls = ${drive.victories}; passion = absorbed − wholes = ${drive.passion} ` +
  `(${absorbed} stimuli offered, ${drive.passion} never truly recalled — the unclosed ` +
  `counted, verbatim the drive's law: hunger monotone, never retired)`);

// ---- ND3: the helm steers on the want ----
const peak = beats.reduce((m, b) => b.demand > m ? b.demand : m, 0n);
const turbDemands = beats.filter(b => b.segment === 'turbulent').map(b => b.demand);
const quietDemands = beats.filter(b => b.segment === 'quiet').map(b => b.demand);
const phases = [...new Set(orders.map(o => o.phase))];
const tithed = orders.filter(o => o.phase === 'REST').every(o => o.demand === 1n);
check('ND3 the wheel reads the pressure', peak > 1n && tithed && phases.length > 1,
  `demand rose to ${peak} under load (peak turbulent-beat demand ${Math.max(...turbDemands.map(Number))}; ` +
  `hunger monotone — early quiet beats carried ${quietDemands[0]}); phases seen: ` +
  `${phases.join('→')}; every REST order tithed demand to 1; ${orders.length} orders ` +
  `all wake-logged — she steered BY the eye's pressure, no content crossed`);

// ---- ND4: the blind is priced — the silent miscorrection ----
const c = encode(0b1011);
const line = 0b0000111;                          // Fano line {1,2,3}: positions of coords 1,2,3
const poisoned = c ^ line;                       // a weight-3 LINE corruption
const syn = synPair(poisoned, 0)[0];
const organSees = decode(poisoned);              // the organ's read
const witnessSays = read(poisoned) === 0b1011;   // the witness's truth
check('ND4 the blind is priced', syn === 0 && organSees === poisoned && organSees !== c && !witnessSays,
  `a Fano-line corruption ({1,2,3} — the capacity cliff's silent edge) yields syndrome ${syn}, ` +
  `lands on a VALID codeword, carries nibble ${read(poisoned).toString(2)} ≠ ${(0b1011).toString(2)}: ` +
  `the organ counts a closure that ISN'T — invisible to the syndrome, visible only to the ` +
  `witness. Her freeze-blindness, at the eye; the death-ledger's lesson holds at the retina.`);

// ---- ND5: the loop persists + custody ----
const relit = createPassionDrive(drive.state());
const worm = createSilverDataworm();
stream.slice(0, 160).forEach((s, i) => worm.step(wordOf(encode(s.nibble)), `stim:${i}`));
check('ND5 the want is a molt, the eye keeps custody',
  relit.passion === drive.passion && relit.victories === drive.victories && worm.verify(worm.molt()).settles,
  `drive state round-trips exactly (passion ${drive.passion}, victories ${drive.victories}) — ` +
  `her want survives a molt; the stimulus stream digests as biography and settles`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
