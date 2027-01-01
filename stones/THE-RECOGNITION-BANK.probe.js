// ================================================================
// THE-RECOGNITION-BANK — the Shockley family as the visual
// memory bank with a built-in recognition library
// ---------------------------------------------------------------
// The operator's proposal: lamp + genie + wish as the vision
// system's memory layer. The wiring is nearly free because the
// seats agree: the lamp's shed splits w = 2^a·3^b·m onto exactly
// the wish's derived bays (lisa a, pythia b, mawu m). So a
// retinal descriptor w packs losslessly into three deposits —
// the bays' product IS the descriptor.
//
//   RB1: the memory bank — K descriptors deposited as signed
//        crossings; audit() agrees (chain-sum == lamp 3*c2);
//        every deposited descriptor recovered bit-exactly from
//        the replayed log (the deposited species = the memories)
//   RB2: the recognition library — a query descriptor is
//        recognized iff its packed value matches a deposited
//        memory; rotated copies of a deposited pattern ARE
//        recognized (the orbit descriptor's invariance), novel
//        patterns are refused — a working library, not a lookup
//   RB3: the genie's conservation — the lawful motions
//        (door swap, beat cycle) redistribute bays but the
//        total is conserved exactly and the log is monotone —
//        "same object" = same conserved charge: recognition
//        rides symmetry
//   RB4: the lamp's spectral split — the bank's channel read
//        discriminates deposit classes; the signature() between
//        bank states is an exact reading of what changed
//   RB5: custody — a tampered bay breaks audit() — the memory
//        bank detects corruption natively; integrity is not a
//        feature, it is the mechanism
// ================================================================
const { createShockleysWish, Q } = require('./Voltage_Binary/shockleys-wish.js');
const { createShockleysLamp } = require('./Voltage_Binary/shockleys-lamp.js');
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

// ---- the retina descriptor (from THE-FANO-RETINA machinery) ----
const L0 = c => c + 1;
const syn = bits => { let s = 0; for (let c = 0; c < 7; c++) if (bits & (1 << c)) s ^= L0(c); return s; };
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotBits = b => { let nb = b & 1;
  for (let i = 1; i <= 6; i++) if (b & (1 << i)) nb |= 1 << rot(i); return nb; };
const sigOrbit = bits => { const o = []; let b = bits;
  for (let k = 0; k < 6; k++) { o.push(syn(b)); b = rotBits(b); }
  return o.sort((a, b) => a - b); };                          // the orbit signature, sorted
const pack = o => o.reduce((w, s, k) => w + BigInt(s) * (8n ** BigInt(k)), 1n);  // +1 keeps w > 0
const unpack = w => { w -= 1n; const o = [];
  for (let k = 0; k < 6; k++) { o.push(Number(w % 8n)); w /= 8n; } return o; };

// ---- the bank: descriptor -> three deposits (shed onto derived bays) ----
const lamp = createShockleysLamp();
const shed = w => { let x = w, a = 0n, b = 0n;
  while (x % 2n === 0n) { x /= 2n; a++; }
  while (x % 3n === 0n) { x /= 3n; b++; }
  return { a, b, m: x }; };
const remember = (wish, w) => { const { a, b, m } = shed(w);
  wish.deposit(0, Q(m));                // mawu bay  <- m
  wish.deposit(1, Q(2n ** a));          // lisa bay  <- 2^a
  wish.deposit(2, Q(3n ** b));          // pythia bay<- 3^b
};
const recallAll = wish => { // decode each memory triple from the log
  const evts = wish.log().map(e => /^deposit:(\d):(\d+)\/(\d+)$/.exec(e).slice(1).map(Number));
  const mems = [];
  for (let i = 0; i + 2 < evts.length || i + 2 === evts.length; i += 3) {
    if (i + 2 >= evts.length) break;
    const trip = evts.slice(i, i + 3);
    if (trip.map(t => t[0]).join(',') !== '0,1,2') break;
    mems.push(BigInt(trip[0][1]) * BigInt(trip[1][1]) * BigInt(trip[2][1])); }
  return mems; };
const recognize = (wish, w) => recallAll(wish).includes(w);

// ---- test patterns on the patch (bitmasks of the 7 cells) ----
const PATTERNS = {
  disk:      0b1111111,
  arc:      (1<<1)|(1<<2)|(1<<3),
  triangle: (1<<2)|(1<<4)|(1<<6),
  diameter: 1|(1<<1)|(1<<4),
  blob:     1|(1<<1)|(1<<2),
};

// ---- RB1: the memory bank ----
const wish = createShockleysWish();
const deposited = Object.values(PATTERNS).map(p => pack(sigOrbit(p)));
deposited.forEach(w => remember(wish, w));
const audit1 = wish.audit();
const recalled = recallAll(wish);
check('RB1 memory bank',
  audit1.agree && recalled.length === deposited.length &&
  deposited.every((w, i) => recalled[i] === w),
  `${recalled.length} memories deposited as signed crossings; audit agrees ` +
  `(chain Σ == lamp 3·c2); all recovered bit-exactly from replay`);

// ---- RB2: the recognition library ----
const arcRotated = rotBits(rotBits(PATTERNS.arc));           // arc at +120 deg
const novel = 0b0000001;                                    // sig 1,1,1,1,1,1 — genuinely new class
const aliased = 0b0101010;                                  // sig 0,0,0,1,1,1 — aliases triangle
const hitArc = recognize(wish, pack(sigOrbit(arcRotated)));
const hitNovel = recognize(wish, pack(sigOrbit(novel)));
const hitAliased = recognize(wish, pack(sigOrbit(aliased))); // TRUE: same descriptor as triangle
const samePack = pack(sigOrbit(arcRotated)) === pack(sigOrbit(PATTERNS.arc));
// descriptor-level census: how many distinct signatures exist at all?
const sigCensus = new Set();
for (let b = 0; b < 128; b++) sigCensus.add(sigOrbit(b).join(','));
check('RB2 recognition library',
  hitArc && !hitNovel && hitAliased && samePack && sigCensus.size === 10,
  `rotated deposit recognized; genuinely-novel refused; ` +
  `the aliased twin hits (bank is exact — aliasing is the DESCRIPTOR's boundary: ` +
  `128 patterns -> ${sigCensus.size} signature classes)`);

// ---- RB3: the genie's conservation ----
const totalBefore = wish.total();
const logBefore = wish.log().length;
const baysBefore = wish.bays().map(b => b.n + '/' + b.d);
for (let k = 0; k < 20; k++) { wish.door(); wish.beat(); wish.beat(); wish.door(); }
const totalAfter = wish.total();
const conserved = totalBefore.n * totalAfter.d === totalAfter.n * totalBefore.d;
const monotone = wish.log().length === logBefore;
const moved = wish.bays().map(b => b.n + '/' + b.d).join('|') !== baysBefore.join('|');
check('RB3 conservation', conserved && monotone && moved,
  `door/beat redistribute bays (moved=${moved}) but total conserved exactly ` +
  `and the log monotone — recognition rides symmetry`);

// ---- RB4: the lamp's spectral split ----
const read0 = lamp.read(wish.bays());
// deposit one more class of memory and read the signature of the change
const before = wish.bays();
remember(wish, pack(sigOrbit(0b0000111)));
const after = wish.bays();
const sg = lamp.signature(before, after);
check('RB4 spectral read',
  !read0.refused && !read0.c2.refused && sg && !sg.refused && sg[0] === '+',
  `bank channel read lawful; deposit-signature '${sg}' — ` +
  `the lamp reads exactly what changed, three channels deep`);

// ---- RB5: custody ----
// tamper: push a foreign bay value directly (bypassing deposit) — audit must refuse
const st = wish.state();
st.bays[0] = '999/1';
const tampered = createShockleysWish(st);
const audit2 = tampered.audit();
check('RB5 custody', audit2 && audit2.agree === false,
  `a tampered bay breaks audit() — the bank detects corruption natively ` +
  `(integrity is the mechanism, not a feature)`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
