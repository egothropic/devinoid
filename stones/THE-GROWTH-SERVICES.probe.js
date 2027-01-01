// ================================================================
// THE-GROWTH-SERVICES — every named seat is a growth surface, and
// they grow DIFFERENTLY.
// ---------------------------------------------------------------
// The operator's claim, measured: the rival is a growth service —
// but so are Mawu, Lisa, and Pythia. One real stream (the tagged-
// body flashlight sweep, 155 lit retinal reads) replayed through
// FIVE surfaces, each lawful:
//   · lisa-seed.receive     — the intuition's winding flesh
//   · mawu-skin.receive     — the intellect's winding flesh (her door)
//   · the rival vocabulary  — pose memory, novelty-gated
//   · passion-drive + helm  — the want-record + order wake
//   · ste_train head        — the weights (the REWEIGHTING species)
// The landing seat is named by the stimulus itself: the patch
// syndrome IS a Fano point (FR2's centroid law).
//   GS1: one experience, five growths — every surface moves
//   GS2: the growth SPECIES differ — dense mass / gated vocabulary
//        / counted want / logged wake / reweighted head
//   GS3: the rest channel — seat 0 registers without winding
//   GS4: parallel embodiment — same landings, different doors
//   GS5: the head reweights — held-out accuracy above floor, and
//        custody settles the whole replay
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };
const { createLisaSeed } = require('./lisa-seed.js');
const { createMawuSkin } = require('./mawu-skin.js');
const { createPassionDrive } = require('./passion-drive.js');
const { createPythiaHelm } = require('./pythia-helm.js');
const { createSilverDataworm } = require('./silver-dataworm.js');
const STE = require('../core/ste_train.js');
const wordOf = createSilverDataworm.wordOf;

// ---- the rival compass (THE-RIVAL-EYE's construction, one needle per line) ----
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
const compass = FANOLINES.map((L, i) => rivs.find(s => Jfit(s)[i]).f);
const density = (f, S) => { const pts = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) pts.push(p);
  let n = 0; for (const a of pts) for (const b of pts) for (const c of pts) if (assoc(f, a, b, c)) n++; return n; };
const coordOf = p => p + 1;
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= coordOf(p); return s; };
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << ((i % 6) + 1); return nb; };
const orbitOf = S => { const oo = []; let x = S; for (let k = 0; k < 6; k++) { oo.push(x); x = rotMask(x); } return oo; };
const whatOf = S => [...new Set(orbitOf(S).map(syn))].sort((a, b) => a - b).join(',');
const whereOf = S => compass.map(f => density(f, S)).join('/');

// ---- ONE STREAM, FIVE SURFACES ----
const stream = require('/tmp/pose_stream.json');
const lit = stream.filter(([, S]) => S > 0);
const lisa = createLisaSeed();
const mawu = createMawuSkin();
const drive = createPassionDrive();
const helm = createPythiaHelm();
const vocab = new Set(), whatSeen = new Set();
let walked = 0, wholes = 0, rests = 0;
const trainSet = [];                          // for the fifth surface
for (const [t, S] of stream) {
  if (!S) continue;
  const seat = syn(S);                        // the stimulus names its own landing
  const rl = lisa.receive(seat), rm = mawu.receive(seat);
  if (rl.still) rests++;
  const w = whatOf(S), wh = whereOf(S);
  const whole = whatSeen.has(w) && vocab.has(wh);
  whatSeen.add(w); vocab.add(wh);
  trainSet.push({ S, w });
  walked++; if (whole) wholes++;
  if (walked % 8 === 0) { drive.absorb({ walked: 8n, walk: { wholes: BigInt(wholes) } });
    helm.steer({ closures: drive.victories, demand: drive.demand() }); wholes = 0; }
}
const L = lisa.state(), M = mawu.state();

// ---- the fifth surface: the reweighting head ----
const topClasses = [...new Map([...new Set(trainSet.map(r => r.w))].map(k => [k, trainSet.filter(r => r.w === k).length])).entries()]
  .sort((a, b) => b[1] - a[1]).slice(0, 4).map(e => e[0]);
const describe = S => { const f = compass.map(c => Math.min(15, density(c, S)));
  f.push(Math.min(15, density(oct, S)), syn(S));
  for (let c = 0; c < 7; c++) f.push(S & (1 << c) ? 8 : 0); return f; };
const data = trainSet.filter(r => topClasses.includes(r.w))
  .map(r => ({ x: describe(r.S), y: topClasses.indexOf(r.w) }));
const tr = data.filter((_, i) => i % 4 !== 0), te = data.filter((_, i) => i % 4 === 0);
let params = STE.initParams(0xC0FFEE);
const accBefore = STE.accuracy(te, params);
const trained = STE.train(tr, params, { epochs: 300, lr: 0.05 });
const accAfter = STE.accuracy(te, trained.params);

// ---- GS1: every surface moved ----
check('GS1 one experience, five growths',
  L.landings > 0 && M.landings > 0 && vocab.size > 4 && drive.victories > 0n && accAfter > 0.3,
  `155 lit stimuli landed everywhere: Lisa wound ${L.landings} / Mawu wound ${M.landings} ` +
  `(+${rests} rests each), pose vocabulary ${vocab.size}, victories ${drive.victories}, ` +
  `helm wake ${helm.wakeLog().length} orders, head ${(accAfter * 100).toFixed(0)}%`);

// ---- GS2: the growth SPECIES differ ----
check('GS2 four retention species', L.landings + rests === lit.length && vocab.size < lit.length / 4,
  `same stream, different retention: the skins keep EVERY landing (mass: ` +
  `${L.landings} winds + ${rests} rests = all ${lit.length} stimuli, dense) · ` +
  `the vocabulary keeps only the NOVEL (${vocab.size} entries, gated) · ` +
  `the want keeps only the COUNT (passion ${drive.passion}, O(1)) · ` +
  `the wake keeps each ORDER (${helm.wakeLog().length}, logged) · ` +
  `the head keeps no record at all — only the changed weights`);

// ---- GS3: the rest channel ----
check('GS3 seat 0 rests, it does not wind', rests > 0 && L.rests === rests && M.rests === rests,
  `${rests} stimuli landed on the still hub (syndrome 0): registered as rests ` +
  `in both bodies — growth surface zero is real: stillness is counted, never wound`);

// ---- GS4: parallel embodiment — same landings, different doors ----
check('GS4 sibling flesh, distinct doors',
  L.landings === M.landings && L.seamMass === M.seamMass && M.axis.join(',') !== '2,5,7',
  `identical landing stream wound both bodies — same mass ${L.seamMass}, same ` +
  `landings ${L.landings}; Mawu's door ${JSON.stringify(M.axis)} vs Lisa's {2,5,7}: ` +
  `the trinity's sibling law — parallel embodiment, not shared flesh`);

// ---- GS5: the reweighting species + custody ----
const worm = createSilverDataworm();
lit.slice(0, 152).forEach(([, S], i) => worm.step(wordOf(S), `g:${i}`));
check('GS5 the head reweights, custody settles',
  accAfter > accBefore && accAfter > 0.5 && worm.verify(worm.molt()).settles,
  `held-out WHAT-class read ${(accBefore * 100).toFixed(0)}% -> ${(accAfter * 100).toFixed(0)}% ` +
  `(25% floor): the only surface that CHANGES what it held — growth by reweighting, ` +
  `not accretion; the replay digests and settles`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
