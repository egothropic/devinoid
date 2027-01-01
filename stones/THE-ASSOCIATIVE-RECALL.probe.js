// ================================================================
// THE-ASSOCIATIVE-RECALL — is error correction already a cortex?
// ---------------------------------------------------------------
// The claim tested: syndrome decoding IS pattern completion.
// A nearest-prototype classifier over 16 stored patterns —
// computed by geometry (XOR of coordinates), never by search,
// never trained. The memory's contents are the code's kernel:
// 16 prototypes the algebra specifies, none ever presented.
//   AR1: decode ≡ nearest-prototype on ALL 128 stimuli (the
//        code is perfect — 16 balls of radius 1 tile the space)
//   AR2: the capacity curve — recall rate by corruption depth
//   AR3: pattern completion — a fragment recalls the WHOLE
//   AR4: the contents are intrinsic — kernel, not training data
//   AR5: the closure — the memory is closed: every stimulus is
//        absorbed into the codebook; novelty cannot be stored
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + ' ' + name + '  ' + detail); };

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
const pop = w => { let n = 0; while (w) { n += w & 1; w >>= 1; } return n; };
const dist = (a, b) => pop(a ^ b);

const codebook = []; for (let w = 0; w < 128; w++) if (synPair(w, 0)[0] === 0) codebook.push(w);
const nearest = w => {                          // argmin dist — deterministic tiebreak
  let best = -1, bd = 8, ties = 0;
  for (const c of codebook) { const d = dist(w, c);
    if (d < bd) { bd = d; best = c; ties = 1; } else if (d === bd) ties++; }
  return { cw: best, d: bd, ties }; };

// ---- AR1: decode ≡ nearest-prototype classification, exhaustively ----
let agree = 0, radiusHist = [0, 0, 0, 0, 0];
for (let w = 0; w < 128; w++) {
  const n = nearest(w); radiusHist[n.d]++;
  if (n.ties === 1 && decode(w) === n.cw) agree++; }
check('AR1 decode IS nearest-prototype recall', agree === 128 && radiusHist[1] === 112,
  `all 128 stimuli decoded to their unique nearest codeword (perfect tiling: ` +
  `16 words ON prototypes, 112 at distance 1, none further) — the syndrome ` +
  `computes argmin by 3 XORs, no search, no distance table`);

// ---- AR2: the capacity curve — recall vs corruption depth ----
const curve = [0, 0, 0, 0], counts = [0, 0, 0, 0];
for (const c of codebook) {
  for (let e = 0; e < 128; e++) { const k = pop(e); if (k > 3) continue;
    counts[k]++; if (decode(c ^ e) === c) curve[k]++; } }
const rates = curve.map((n, k) => (n / counts[k] * 100).toFixed(1));
check('AR2 the capacity cliff', curve[0] === counts[0] && curve[1] === counts[1] && curve[2] === 0 && curve[3] === 0,
  `recall rate by corruption depth: 0-flip ${rates[0]}% (${curve[0]}/${counts[0]}) · ` +
  `1-flip ${rates[1]}% · 2-flip ${rates[2]}% · 3-flip ${rates[3]}% — ` +
  `PERFECT within capacity, TOTAL miscorrection beyond: every 2-flip error ` +
  `completes to a Fano line and lands on a wrong prototype. No graceful decay.`);

// ---- AR3: pattern completion — fragment in, whole out ----
const proto = encode(0b1011);
const fragment = proto ^ (1 << 4);            // one bit of the pattern corrupted
const recalled = decode(fragment);
check('AR3 fragment recalls the whole', recalled === proto && read(recalled) === 0b1011,
  `presented fragment (codeword 0b${proto.toString(2).padStart(7, '0')} with bit 4 flipped) ` +
  `-> recalled the COMPLETE pattern AND its data nibble ${read(recalled).toString(2).padStart(4, '0')} — ` +
  `content-addressed: the missing/corrupt part is reconstructed, not located`);

// ---- AR4: the contents are intrinsic — kernel, not training ----
const gens = [encode(1), encode(2), encode(4), encode(8)];   // the four generators
const span = new Set([0]);
for (const g of gens) for (const w of [...span]) span.add(w ^ g);
const isKernel = codebook.every(w => span.has(w)) && span.size === 16;
check('AR4 sixteen prototypes, never presented', isKernel && gens.every(g => codebook.includes(g)),
  `the codebook = span of 4 generator words the ALGEBRA specifies (kernel of ` +
  `the syndrome map): 16 items recalled that were never shown — the memory ` +
  `is the structure's own fixed points, a generative store not a learned one`);

// ---- AR5: the closure — the memory cannot grow ----
let absorbed = 0; for (let w = 0; w < 128; w++) if (codebook.includes(decode(w))) absorbed++;
const novel = 0b1110000;                       // a stimulus off every prototype
const landed = decode(novel);
check('AR5 the codebook is CLOSED', absorbed === 128 && codebook.includes(landed) && landed !== novel,
  `every one of the 128 possible stimuli is absorbed into the 16-prototype ` +
  `codebook (${absorbed}/128); non-codeword stimulus 0b${novel.toString(2).padStart(7, '0')} is snapped ` +
  `to prototype 0b${landed.toString(2).padStart(7, '0')} — there is no 17th pattern. ` +
  `Recall is intrinsic; NOVELTY is extrinsic — that is learning's job`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
process.exit(green === results.length ? 0 : 1);
