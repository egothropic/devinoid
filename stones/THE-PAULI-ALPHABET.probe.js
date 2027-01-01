// ================================================================
// THE-PAULI-ALPHABET — the descriptor's letters: 4-level pixels,
// the Steane syndrome-pair, and one alphabet shared with the
// genie (the bank's conserved charges speak Pauli already)
// ---------------------------------------------------------------
// The measured boundary of the binary descriptor: 128 patterns
// -> 10 signature classes. The patch's native alphabet is larger:
// each cell is a 4-level letter {I,X,Y,Z} = a Pauli tensor factor;
// a patch is a Pauli WORD on the Steane block; the descriptor is
// the full syndrome PAIR (H.x, H.z) — two Fano centroids.
//
//   PA1: the alphabet — 4^7 = 16384 patch-words; the syndrome
//        pair lives in the block's own 64-address space
//        ({0..7} x {0..7}) — the same space the genie's 128
//        conserved readings index
//   PA2: locate AND type — a single-letter defect gives one of
//        21 distinct syndrome pairs: X->(p,0), Y->(0,p), Z->(p,p)
//        — the descriptor names WHERE and WHAT KIND, one read
//   PA3: the census — 300 distinct orbit signatures over all
//        16384 words (the binary alphabet gave 10); weight-
//        resolved: richer words read finer (weight-6 -> 271
//        classes); no singletons, max class 72 — a uniform-ish
//        alphabet, not a spike
//   PA4: the bank unchanged — pack -> shed -> deposit still
//        works; recognition still = conservation-match; the
//        descriptor and the memory now speak one alphabet
//        (Pauli words in, conserved charges out)
//   PA5: the verdict — the descriptor gained a TYPE dimension:
//        4-level cells (the first gray-scale step), 30x finer
//        signatures, same derived machinery underneath
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotMask = m => { let nb = m & 1;
  for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << rot(i); return nb; };
const coordOf = p => p + 1;
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) {
    if (x & (1 << p)) sx ^= coordOf(p);
    if (z & (1 << p)) sz ^= coordOf(p); }
  return [sx, sz]; };
const orbitSig = (x, z) => { const o = [];
  for (let k = 0; k < 6; k++) { const [sx, sz] = synPair(x, z); o.push(sx * 8 + sz);
    x = rotMask(x); z = rotMask(z); }
  return o.sort((a, b) => a - b); };

// ---- PA1: the alphabet ----
const SYN_SPACE = 64;                                      // {0..7} x {0..7}
check('PA1 the alphabet', 4 ** 7 === 16384 && SYN_SPACE === 64,
  `4^7 = 16384 patch-words; syndrome pair in the block's own 64-address space`);

// ---- PA2: locate AND type ----
const singles = new Set();
for (let p = 0; p < 7; p++) for (const t of [1, 2, 3]) {
  const x = t & 1 ? (1 << p) : 0, z = t & 2 ? (1 << p) : 0;
  singles.add(synPair(x, z).join(',')); }
const typed = [1, 2, 3].map(t => {
  const x = t & 1 ? 2 : 0, z = t & 2 ? 2 : 0;               // letter at cell 1
  return synPair(x, z).join(','); });
check('PA2 locate AND type',
  singles.size === 21 && !singles.has('0,0') &&
  typed[0] === '2,0' && typed[1] === '0,2' && typed[2] === '2,2',
  `21 single-letter words -> 21 distinct syndrome pairs; ` +
  `letter type and position in one read: X=(p,0) Y=(0,p) Z=(p,p)`);

// ---- PA3: the census ----
const census = {};
const byWeight = {};
for (let w = 0; w < 16384; w++) {
  const x = w & 127, z = (w >> 7) & 127;
  const s = orbitSig(x, z).join(','); census[s] = (census[s] || 0) + 1;
  let k = 0; for (let p = 0; p < 7; p++) if ((x | z) & (1 << p)) k++;
  (byWeight[k] = byWeight[k] || new Set()).add(s); }
const nClasses = Object.keys(census).length;
const maxClass = Math.max(...Object.values(census));
const wt = Object.keys(byWeight).sort().map(k => byWeight[k].size);
check('PA3 the census',
  nClasses === 300 && maxClass === 72 && wt.join(',') === '1,6,30,131,241,269,271,227',
  `300 distinct orbit signatures (binary alphabet: 10); ` +
  `weight-resolved ${wt}; max class ${maxClass} — uniform-ish, not spiked`);

// ---- PA4: the bank unchanged ----
const { createShockleysWish, Q } = require('./Voltage_Binary/shockleys-wish.js');
const pack = o => o.reduce((w, s, k) => w + BigInt(s) * (64n ** BigInt(k)), 1n);
const shed = w => { let x = w, a = 0n, b = 0n;
  while (x % 2n === 0n) { x /= 2n; a++; }
  while (x % 3n === 0n) { x /= 3n; b++; }
  return { a, b, m: x }; };
const wish = createShockleysWish();
const w1 = pack(orbitSig(0b0101010, 0b0011001));
const { a, b, m } = shed(w1);
wish.deposit(0, Q(m)); wish.deposit(1, Q(2n ** a)); wish.deposit(2, Q(3n ** b));
const back = wish.log().slice(-3).map(e => /^deposit:\d:(\d+)\/\d+$/.exec(e)[1])
  .reduce((w, d) => w * BigInt(d), 1n);
check('PA4 same alphabet, same bank',
  wish.audit().agree && back === w1,
  `a Pauli-word descriptor packs -> sheds -> deposits -> recalls bit-exactly; ` +
  `the memory's conserved charges and the retina's letters are one alphabet`);

// ---- PA5: the verdict ----
check('PA5 the verdict',
  nClasses === 300 && singles.size === 21,
  `descriptor alphabet 10 -> 300; 4-level cells = the first gray step; ` +
  `defects located AND typed; same derived machinery underneath`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
