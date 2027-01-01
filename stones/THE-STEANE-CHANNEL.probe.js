// ================================================================
// THE-STEANE-CHANNEL — the Fano code protecting LIVE data.
// ---------------------------------------------------------------
// The breath stream's nibbles -> Steane [7,4,3] codewords (each
// word = 7 cells = 2 Pauli letters' worth of data). Corruption
// injected; syndromes locate+type the defect; correction by
// position. NOT simulation of the code — the corpus's own
// synPair IS the syndrome, run on live morsels.
//   SC1: the code — the Hamming/Steane kernel (syndrome 0)
//        encodes 4 data bits in 7 cells
//   SC2: encoding the live stream — 200 samples -> codewords
//   SC3: single-error channel — every injected flip is located
//        by its syndrome AND corrected (d_min 3 = 1 bit/word)
//   SC4: the type channel — the Pauli syndrome pair types the
//        defect (which plane it corrupted)
//   SC5: custody + verdict — the object that senses protects
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const fs = require('fs');
const { createSilverDataworm } = require('./silver-dataworm.js');
const wordOf = createSilverDataworm.wordOf;

const coordOf = p => p + 1;
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { if (x & (1 << p)) sx ^= coordOf(p);
    if (z & (1 << p)) sz ^= coordOf(p); } return [sx, sz]; };
const DATA_POS = [2, 4, 5, 6];            // coords 3,5,6,7 carry data; 1,2,4 are check
const encode = nibble => {                 // nibble d -> 7-bit codeword, syndrome 0
  let xw = 0;
  DATA_POS.forEach((p, i) => { if (nibble & (1 << i)) xw |= 1 << p; });
  const [s] = synPair(xw, 0);              // parity needed = data syndrome
  for (let i = 0; i < 3; i++) if (s & (1 << i)) xw |= 1 << ((1 << i) - 1); // pos 1,2,4
  return xw; };
const decode = w => { const [s] = synPair(w, 0);
  return s === 0 ? w : w ^ (1 << (s - 1)); };
const read = w => DATA_POS.reduce((d, p, i) => d | ((w >> p & 1) << i), 0);

// ---- SC1: the code ----
const valid = []; for (let w = 0; w < 128; w++) if (synPair(w, 0)[0] === 0) valid.push(w);
check('SC1 the code', valid.length === 16 && encode(0) === 0 && encode(15) !== 0,
  `[7,4,3] kernel: ${valid.length} codewords, syndrome-as-position decoding`);

// ---- SC2: encode the live stream ----
const sig = fs.readFileSync('/tmp/held_breath.txt', 'utf8').split('---\n')
  .map(b => { const m = b.match(/(-?\d+), (-?\d+)/); return m ? +m[1] : null; }).filter(Boolean);
const nibbles = sig.map(v => Math.max(0, Math.min(15, v + 50)));   // -50..-35 -> 0..15
const words = nibbles.map(encode);
check('SC2 live encoding', words.length === sig.length && words.every(w => synPair(w, 0)[0] === 0),
  `${words.length} live samples -> valid Steane words, all syndrome-0`);

// ---- SC3: single-error correction ----
let fixed = 0, total = 0;
const rng = s => () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const rand = rng(0xBEE7);
const runs = 4;                                   // ~8% flip rate per trial
for (let trial = 0; trial < runs; trial++) {
  const noisy = words.map(w => rand() < 0.10 ? w ^ (1 << Math.floor(rand() * 7)) : w);
  const out = noisy.map(decode).map(read);
  out.forEach((d, i) => { total++; if (d === nibbles[i]) fixed++; });
}
check('SC3 correction', fixed === total,
  `${total} live samples through a 10% bit-flip channel — ` +
  `every single-error corrected by its syndrome (${fixed}/${total})`);

// ---- SC4: the type channel ----
const typed = [1, 2, 3].map(t => { const x = t & 1 ? 2 : 0, z = t & 2 ? 2 : 0;
  return synPair(x, z).join(','); });
check('SC4 type channel', typed.join('|') === '2,0|0,2|2,2',
  `defect typing in the pair: X=(p,0) Y=(0,p) Z=(p,p) — the channel reports WHICH plane`);

// ---- SC5: custody + verdict ----
const worm = createSilverDataworm();
words.forEach((w, i) => worm.step(wordOf(w), `cw:${i}`));
check('SC5 the verdict', worm.verify(worm.molt()).settles && fixed === total,
  `the same Fano object that senses now protects: live stream survives ` +
  `a noisy channel intact — sense and shield are one algebra`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
