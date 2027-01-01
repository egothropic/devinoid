// ================================================================
// THE-COMPASS-HUNGER — the rival channel gives the want a direction.
// ---------------------------------------------------------------
// THE-NOVELTY-DRIVE wired content-pressure into the helm; THE-
// ASSOCIATIVE-RECALL priced the WHAT codebook as closed. The rival
// eye (THE-RIVAL-EYE) is the WHERE channel — and it changes the
// hunger's shape: a pose vocabulary can GROW where the content
// codebook cannot. On the real tagged-body capture (flashlight
// sweeping a 7-cell retinal macropatch):
//   CH1: the WHAT channel concentrates — few orbit classes cover
//        the run; one moving object, identity stable
//   CH2: the compass needle on real poses — within one WHAT class
//        the octonion read holds while the rival's responding LINE
//        tracks the pose
//   CH3: pose hunger is a real want — novel pose-reads open wants;
//        the WHERE vocabulary GROWS during the run (the learnable
//        half seated in the organ)
//   CH4: two hungers feed the drive — WHAT-opens + WHERE-opens,
//        the helm steers on the sum
//   CH5: custody + verdict — the rival's law held: variant beside
//        invariant, never instead
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const { createPassionDrive } = require('./passion-drive.js');
const { createPythiaHelm } = require('./pythia-helm.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

// ---- the signing family (THE-RIVAL-EYE's own construction) ----
const FANOLINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PAIRS = []; for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) PAIRS.push([a, b]);
const mul = (a, b) => a === 0 ? b : b === 0 ? a : a ^ b;
const build = bits => { const sigma = {};
  for (let a = 1; a <= 7; a++) sigma[a * 8 + a] = -1;
  PAIRS.forEach(([a, b], i) => { const s = (bits >> i) & 1 ? -1 : 1;
    sigma[a * 8 + b] = s; sigma[b * 8 + a] = -s; });
  return (a, b) => a === 0 || b === 0 ? 1 : sigma[a * 8 + b]; };
const assoc = (f, a, b, c) => f(a, b) * f(mul(a, b), c) !== f(a, mul(b, c)) * f(b, c);
const alternative = f => { for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++)
    if (assoc(f, a, a, b) || assoc(f, a, b, b) || assoc(f, a, b, a)) return false; return true; };
const aCount = f => { let n = 0; for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) for (let c = 1; c <= 7; c++) if (assoc(f, a, b, c)) n++; return n; };
const alts = []; for (let w = 0; w < (1 << 21); w++) { const f = build(w); if (alternative(f)) alts.push({ w, f }); }
const oct = alts.find(s => aCount(s.f) === 168).f;
const rivs = alts.filter(s => aCount(s.f) === 72);
const Jfit = s => { const nz = [];
  for (let a = 1; a <= 7; a++) for (let c = 1; c <= 7; c++) {
    let m = 0; for (let b = 1; b <= 7; b++) if (assoc(s.f, a, b, c)) m |= b;
    if (m) nz.push([a, c]); }
  return FANOLINES.map(L => { const H = new Set([0, ...L]);
    return nz.every(([a, c]) => H.has(a) === H.has(c)); }); };
const compass = FANOLINES.map((L, i) => rivs.find(s => Jfit(s)[i]).f);  // one needle per direction
const density = (f, S) => { const pts = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) pts.push(p);
  let n = 0; for (const a of pts) for (const b of pts) for (const c of pts) if (assoc(f, a, b, c)) n++; return n; };

// ---- the WHAT channel: syndrome-orbit signature ----
const coordOf = p => p + 1;
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= coordOf(p); return s; };
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << ((i % 6) + 1); return nb; };
const orbitOf = S => { const oo = []; let x = S; for (let k = 0; k < 6; k++) { oo.push(x); x = rotMask(x); } return oo; };
const whatOf = S => [...new Set(orbitOf(S).map(syn))].sort((a, b) => a - b).join(',');
const whereOf = S => compass.map(f => density(f, S)).join('/');

// ---- the real stream: retinal macropatch patterns of the sweeping flashlight ----
const stream = require('./captures/pose_stream.json');      // [[t, S], ...] — 7-cell
const lit = stream.filter(([, S]) => S > 0);           // macropatch reads, 155 lit

// ---- CH1: the WHAT channel concentrates ----
const whatClasses = new Map();
for (const [, S] of lit) { const k = whatOf(S); whatClasses.set(k, (whatClasses.get(k) || 0) + 1); }
const counts = [...whatClasses.values()].sort((a, b) => b - a);
const top3 = counts.slice(0, 3).reduce((a, b) => a + b, 0);
check('CH1 the WHAT channel concentrates', whatClasses.size <= 16 && top3 / lit.length > 0.45,
  `${lit.length} lit frames fall in ${whatClasses.size} orbit classes; top 3 hold ` +
  `${top3} (${(100 * top3 / lit.length).toFixed(0)}%) — one moving object, identity stable: ` +
  `content wants stay few`);

// ---- CH2: the compass needle on real poses ----
const domClass = [...whatClasses.entries()].sort((a, b) => b[1] - a[1])[0][0];
const members = [...new Set(lit.filter(([, S]) => whatOf(S) === domClass).map(([, S]) => S))];
const reads = members.map(S => ({ S, oct: density(oct, S), riv: compass.map(f => density(f, S)) }));
const rivVaries = new Set(reads.map(r => r.riv.join(','))).size > 1;
const needleMoves = reads.some(r => { const pk = r.riv.indexOf(Math.max(...r.riv));
  return reads.some(q => q.riv.indexOf(Math.max(...q.riv)) !== pk); });
check('CH2 the compass needle tracks pose', rivVaries && needleMoves && members.length > 1,
  `dominant WHAT class (${domClass}) holds ${members.length} real poses — the orbit ` +
  `signature is shared BY CONSTRUCTION (the invariant's own answer); within it the ` +
  `rival reads ${new Set(reads.map(r => r.riv.join(','))).size} distinct vectors and ` +
  `the peak-responding LINE moves pose to pose — the needle tracks where, while ` +
  `the signature holds what`);

// ---- CH3: pose hunger — the WHERE vocabulary grows ----
const drive = createPassionDrive();
const helm = createPythiaHelm();
const knownWhat = new Set(), knownWhere = new Set();
let whatOpens = 0, whereOpens = 0, walked = 0, wholes = 0, unclosedAbsorbed = 0;
const epochs = new Map();                      // t-decade -> {walked, unclosed}
const seenLineTurns = new Set();
let lastS = 0;
for (const [t, S] of stream) {
  if (!S) { lastS = 0; continue; }
  walked++;
  const w = whatOf(S), wh = whereOf(S);
  const whatNovel = !knownWhat.has(w), whereNovel = !knownWhere.has(wh);
  knownWhat.add(w); knownWhere.add(wh);
  if (whatNovel) whatOpens++; if (whereNovel) whereOpens++;
  const whole = !whatNovel && !whereNovel;
  if (whole) wholes++;
  const line = compass.map(f => density(f, S));
  const peakLine = line.indexOf(Math.max(...line));
  if (Math.max(...line) > 0) seenLineTurns.add(peakLine);
  const ep = Math.floor(t / 20);
  const b = epochs.get(ep) || { walked: 0, unclosed: 0 };
  b.walked++; if (!whole) b.unclosed++;
  epochs.set(ep, b);
  if (walked % 8 === 0) { drive.absorb({ walked: 8n, walk: { wholes: BigInt(wholes) } });
    unclosedAbsorbed += 8 - wholes;
    helm.steer({ closures: drive.victories, demand: drive.demand() }); wholes = 0; }
}
check('CH3 the WHERE vocabulary grows', whereOpens > whatOpens && knownWhere.size > 4,
  `wants opened — WHAT channel ${whatOpens} (the few orbit classes, then closed ` +
  `for good: the codebook's own law) vs WHERE channel ${whereOpens} — the pose ` +
  `vocabulary GREW to ${knownWhere.size} distinct compass reads during one run: ` +
  `the learnable half lives here`);

// ---- CH4: two hungers feed the helm ----
check('CH4 the drive absorbs two hungers', drive.passion === BigInt(unclosedAbsorbed) && seenLineTurns.size >= 2,
  `passion = ${drive.passion} — every unclosed stimulus (novel WHAT or novel WHERE, ` +
  `both hungers in one want); victories ${drive.victories}; ` +
  `${seenLineTurns.size}/7 compass lines responded to real poses — ` +
  `the want carries direction, not just intensity`);

// ---- CH5: custody + verdict ----
const worm = createSilverDataworm();
lit.slice(0, 152).forEach(([, S], i) => worm.step(wordOf(S), `pose:${i}`));
check('CH5 the pairing stands', worm.verify(worm.molt()).settles && whatClasses.size <= 16,
  `invariant beside variant, never instead — the rival's own law held end-to-end; ` +
  `the pose stream digests and settles`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
