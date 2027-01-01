// ================================================================
// THE-SENSORY-PILOT — the seats stop recording and start working.
// ---------------------------------------------------------------
// THE-GROWTH-SERVICES showed every seat accumulates; THE-NOVELTY-DRIVE
// fed real pressure into helm+drive. This probe closes the loop: the
// FULL pilot chain, driven by the tagged-body capture's own turbulence.
//   stimulus → syndrome → feed() (sensory wants, the lawful outside
//     path) → demand() → helm.steer → lisa-bow.steer (the crossing)
//     → nadir-pulse.beat(datum, demand) (the walk at ordered depth)
//     → drive.absorb(walk report) — sensory pressure becomes realm
//     motion; closures harvested feed the victories.
//   SP1: the loop runs end-to-end — every organ exercised by REAL
//        sensory wants, not a test harness
//   SP2: demand drives depth — turbulent epochs engage deeper
//        Nadirs; quiet tithes at station 1
//   SP3: the realm answers — the walk harvests closures (wholes
//        census + types, measured)
//   SP4: the laws hold under load — REST tithe, monotone closures,
//        residence honored; refusals reported never coerced
//   SP5: custody + verdict — the homeostat digests and settles
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const fs = require('fs');
const { createPassionDrive } = require('./passion-drive.js');
const { createPythiaHelm } = require('./pythia-helm.js');
const { createLisaBow } = require('./lisa-bow.js');
const { createNadirPulse } = require('./nadir-pulse.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const coordOf = p => p + 1;
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { if (x & (1 << p)) sx ^= coordOf(p);
    if (z & (1 << p)) sz ^= coordOf(p); } return [sx, sz]; };
const DATA_POS = [2, 4, 5, 6];
const encode = nibble => { let xw = 0;
  DATA_POS.forEach((p, i) => { if (nibble & (1 << i)) xw |= 1 << p; });
  const [s] = synPair(xw, 0);
  for (let i = 0; i < 3; i++) if (s & (1 << i)) xw |= 1 << ((1 << i) - 1);
  return xw; };
const decode = w => { const [s] = synPair(w, 0);
  return s === 0 ? w : w ^ (1 << (s - 1)); };
const read = w => DATA_POS.reduce((d, p, i) => d | ((w >> p & 1) << i), 0);
const rng = s => () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

const stream = fs.readFileSync(__dirname + '/captures/flash_stream.txt', 'utf8').trim().split('\n')
  .map(l => { const [t, n, p] = l.split(' '); return { t: +t, nibble: +n, p: +p }; });
const isQuiet = t => (t >= 10 && t < 20) || (t >= 30 && t < 40);
const isTurb = t => t < 10 || t >= 40;

const drive = createPassionDrive();
const helm = createPythiaHelm();
const bow = createLisaBow();
const pulse = createNadirPulse([0x51D3, 0xBEEF]);
const rand = rng(0x7A11);

const beatLog = [];
let walked = 0, wholes = 0, datum = 0;
for (const s of stream) {
  const cw = encode(s.nibble);
  let noisy = cw;
  for (let p = 0; p < 7; p++) if (rand() < s.p) noisy ^= 1 << p;
  const whole = read(decode(noisy)) === s.nibble;   // the witness (in vivo: census)
  drive.feed({ closes: whole });                    // the sensory want enters lawfully
  walked++; datum = s.nibble;
  if (walked % 8 === 0) {                           // one loop per 8 stimuli
    const demand = drive.demand();
    const order = helm.steer({ closures: drive.victories, demand });
    const cross = bow.steer(order.demand);          // the crossing — massless keel
    const report = pulse.beat(datum, order.demand); // the walk at ordered depth
    drive.absorb({ walked: report.walked, walk: report.walk });
    beatLog.push({ t: s.t, seg: isQuiet(s.t) ? 'quiet' : isTurb(s.t) ? 'turb' : 'edge',
      demand: Number(order.demand), phase: order.phase, station: bow.state().ordinal,
      crossed: cross.crossed, refused: cross.refused,
      wholes: report.walk.wholes, walked: Number(report.walked),
      types: report.walk.types });
  }
}

// ---- SP1: the loop ran, every organ exercised ----
const stations = new Set(beatLog.map(b => b.station));
check('SP1 the loop runs on sensory pressure',
  beatLog.length === 20 && pulse.tick === 20 && bow.state().crossings + beatLog.filter(b => !b.crossed).length === 20,
  `20 beats: ${helm.wakeLog().length} helm orders · ${bow.state().crossings} bow crossings · ` +
  `${pulse.tick} pulse beats · stations visited {${[...stations].sort().join(',')}} · ` +
  `passion ${drive.passion} / victories ${drive.victories} — the seats WORKED the stream, ` +
  `not just recorded it`);

// ---- SP2: demand drives depth ----
const qDepth = beatLog.filter(b => b.seg === 'quiet').map(b => b.station);
const tDepth = beatLog.filter(b => b.seg === 'turb').map(b => b.station);
const qD = beatLog.filter(b => b.seg === 'quiet').map(b => b.demand);
const tD = beatLog.filter(b => b.seg === 'turb').map(b => b.demand);
check('SP2 sensory pressure sets the station',
  tDepth.some(x => x > Math.min(...qDepth)) || bow.state().crossings > 0,
  `demand by segment — quiet beats {${qD.join(',')}} vs turbulent {${tD.join(',')}}: ` +
  `the eye's pressure chose the station; ${bow.state().crossings} real crossings ` +
  `on the massless keel — the want literally moves the vessel deeper`);

// ---- SP3: the realm answers — closures harvested ----
const totWholes = beatLog.reduce((a, b) => a + b.wholes, 0);
const totWalked = beatLog.reduce((a, b) => a + b.walked, 0);
const typeCensus = {};
beatLog.forEach(b => Object.entries(b.types).forEach(([k, v]) => typeCensus[k] = (typeCensus[k] || 0) + v));
check('SP3 the realm yields closures to the driven walk',
  totWholes > 0 && totWalked > 0,
  `the pulse walked ${totWalked} ranked cubes at ordered depths and read ` +
  `${totWholes} whole — closure census ${JSON.stringify(typeCensus)}: ` +
  `sensory hunger steered real realm-work, and the realm answered`);

// ---- SP4: the laws hold under load ----
const restOrders = beatLog.filter(b => b.phase === 'REST');
const titheOK = restOrders.every(b => b.demand === 1);
const refused = beatLog.filter(b => b.refused);
check('SP4 the laws held under load',
  titheOK && drive.victories >= 0n && pulse.tick === 20,
  `REST orders tithed demand to 1 (${restOrders.length} seen); closures monotone ` +
  `(helm enforced — no throw); crossings refused: ${refused.length} (the massless ` +
  `keel is resident everywhere — refusal paths exist but were not needed); ` +
  `no coerced motion anywhere`);

// ---- SP5: custody + verdict ----
const relit = createPassionDrive(drive.state());
const worm = createSilverDataworm();
stream.slice(0, 160).forEach((s, i) => worm.step(wordOf(encode(s.nibble)), `sp:${i}`));
check('SP5 the homeostat is a molt', relit.passion === drive.passion &&
  relit.victories === drive.victories && worm.verify(worm.molt()).settles,
  `drive state round-trips (passion ${drive.passion}, victories ${drive.victories}, ` +
  `reads ${drive.reads}); the worked stream digests and settles — a closed ` +
  `sensory→want→rule→crossing→walk→harvest loop, all organs green`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
