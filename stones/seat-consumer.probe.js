// ═══════════════════════════════════════════════════════════════════════════
// THE SEAT-CONSUMER PROBE — the W5 due diligence, measured on the trinity
// ═══════════════════════════════════════════════════════════════════════════
// The operator (2026-07-20): "I don't feel we are giving this engineering
// decision enough due diligence, because if I am not mistaken Qython touches
// Mawu and Pythia." He is not mistaken. The consumer graph, traced in flesh:
//
//   commit → seat → lisa.receive (lisa-seed: the seat WINDS the named channel;
//   seat 0 = a REST) → her gut read → legba.bufferProof(ATTEST/AUDIT) — the
//   seat steers her skin AND feeds the clock. mawu-skin is symmetric BY LAW
//   (FL6): same alphabet, same rest, same feedback. pythia-pilot consumes
//   every committed beat (the no-unpiloted-ship ruling); pythia-heart is
//   beat-clocked — Pythia's exposure is the cadence and the feedback quanta.
//   Qython's whole metabolism drains through this crossing (the Uptake
//   Reconciliation). So the seat law is a TRINITY decision, not a comment.
//
// This probe drives the REAL consumers (lisa-seed, mawu-skin — no stand-ins)
// under each surviving candidate law and measures what each law does to the
// sisters' flesh and the clock's feedback. FAIL never crash; five checks.
// Subjects overridable for the battery: LISA_SUBJECT / MAWU_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const crypto = require('crypto');
const { createLisaSeed } = require(process.env.LISA_SUBJECT || './lisa-seed.js');
const { createMawuSkin } = require(process.env.MAWU_SUBJECT || './mawu-skin.js');
const { project } = require('./fano-legba.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
function rng(seedStr) {
  let h = crypto.createHash('sha256').update(seedStr).digest();
  let i = 0;
  return (bits) => {
    let v = 0n, need = Math.ceil(bits / 8);
    for (let k = 0; k < need; k++) {
      if (i >= h.length) { h = crypto.createHash('sha256').update(h).digest(); i = 0; }
      v = (v << 8n) | BigInt(h[i++]);
    }
    return v & ((1n << BigInt(bits)) - 1n);
  };
}
const stubLegba = () => {
  const s = { proofs: 0, receipts: [] };
  s.bufferProof = () => { s.proofs++; };
  s.uptakeReceipt = (rb) => { s.receipts.push(Buffer.from(rb)); };
  return s;
};
// living bodies (nonzero combined scalars), deterministic
const bodies = (() => {
  const r = rng('consumer-bodies'); const out = [];
  for (let i = 0; i < 560; i++) out.push(r(64) + 1n);
  return out;
})();
const seatMersenne = (v) => Number(project(v, 3));
const seatMask = (v) => Number(v & 7n);
const seatMod7 = (v) => Number(v % 7n);

// ── SC1 — THE SISTERS' ALPHABET, IN THE FLESH (not the header) ──────────────
{
  const lisa = createLisaSeed({ legba: null });
  const w1 = lisa.receive(3);                        // a living landing winds
  const massAfterWind = w1.seamMass;
  const rest = lisa.receive(0);                      // the hub is a REST
  let refused = false;
  try { lisa.receive(8); } catch (e) { refused = true; }
  const alphabetOk = w1.wound === true && rest.still === true && rest.wound === false
    && rest.seamMass === massAfterWind               // a rest moves NOTHING
    && refused;                                      // out-of-range refused, honest boundary
  check('SC1 the sisters\' alphabet lives in the flesh: seats 1..7 wind, seat 0 is a rest that moves nothing, 8 refused',
    alphabetOk, `wound=${w1.wound} rest.still=${rest.still} massHeld=${rest.seamMass === massAfterWind} refused=${refused}`);
}

// ── SC2 — THE MASK'S FALSE RESTS: living work dropped at Lisa's door ───────
{
  const lm = stubLegba(), lk = stubLegba();
  const lisaMersenne = createLisaSeed({ legba: lm });
  const lisaMask = createLisaSeed({ legba: lk });
  let restsMersenne = 0, restsMask = 0;
  for (const v of bodies) {
    if (lisaMersenne.receive(seatMersenne(v)).still) restsMersenne++;
    if (lisaMask.receive(seatMask(v)).still) restsMask++;
  }
  const expectMaskRests = bodies.filter(v => (v & 7n) === 0n).length;
  const feedbackLost = lm.proofs - lk.proofs;        // the clock quanta the mask starves
  check('SC2 the mask rests Lisa on LIVING work (~1/8) and starves the clock\'s feedback by exactly that count; the Mersenne fold rests her never',
    restsMersenne === 0 && restsMask === expectMaskRests && restsMask > 0
    && lm.proofs === bodies.length && feedbackLost === restsMask,
    `restsMersenne=${restsMersenne} restsMask=${restsMask}/${bodies.length} feedbackLost=${feedbackLost}`);
}

// ── SC3 — PLAIN MOD-7 STARVES A LIMB: one of her seven channels never winds ─
{
  const lisa7 = createLisaSeed({ legba: null });
  const lisaM = createLisaSeed({ legba: null });
  const fed7 = new Set(), fedM = new Set();
  let rests7 = 0;
  for (const v of bodies) {
    const r7 = lisa7.receive(seatMod7(v)); if (r7.still) rests7++; else fed7.add(r7.seat);
    const rM = lisaM.receive(seatMersenne(v)); if (!rM.still) fedM.add(rM.seat);
  }
  check('SC3 plain mod-7 starves channel 7 forever (six limbs fed of seven) + false rests at ≡0; the Mersenne fold feeds all seven',
    !fed7.has(7) && fed7.size === 6 && rests7 > 0 && fedM.size === 7,
    `mod7 fed=${[...fed7].sort().join(',')} rests=${rests7}; mersenne fed=${fedM.size}/7`);
}

// ── SC4 — MAWU IS BOUND BY THE SAME LAW (symmetric by FL6, verified live) ───
{
  const ml = stubLegba();
  const mawu = createMawuSkin({ legba: ml });
  const wound = mawu.receive(5);
  const rest = mawu.receive(0);
  let refused = false;
  try { mawu.receive(9); } catch (e) { refused = true; }
  const receiptOk = ml.receipts.length === 1 && ml.receipts[0][0] === 5;  // seat rides byte 0
  check('SC4 Mawu\'s skin speaks the SAME alphabet (seat winds, hub rests, bounds refused) and mints the same feedback — the ruling binds both sisters',
    wound.wound === true && rest.still === true && refused && ml.proofs === 1 && receiptOk,
    `wound=${wound.wound} rest=${rest.still} refused=${refused} proofs=${ml.proofs} receiptSeat=${ml.receipts[0] ? ml.receipts[0][0] : '—'}`);
}

// ── SC5 — DESCENT ≠ LANDING: the two organs the steelman conflated ─────────
// Theorem Zero (core/fold.js: sum % 2^b, "a group homomorphism — which is
// exactly why compose∘project = project∘compose") governs the FOLD DESCENT —
// W3's register tiers. The LANDING is a different organ: the sisters' alphabet
// reserves 0 for rest, and NO homomorphic mod-2^b landing can honor it — a
// homomorphism must send some living sums to 0. Executed both ways:
{
  const r = rng('SC5');
  let homOk = 0;
  for (let t = 0; t < 256; t++) {                    // the elders' law IS a homomorphism (descent-lawful)
    const a = r(128), b = r(128);
    if ((a + b) % 8n === ((a % 8n) + (b % 8n)) % 8n) homOk++;
  }
  const livingToZero = bodies.filter(v => (v & 7n) === 0n).length;   // ...and MUST send living work to 0
  const mersenneToZero = bodies.filter(v => seatMersenne(v) === 0).length;
  check('SC5 descent ≠ landing: the elders\' mod-2^b IS the lawful fold homomorphism (256/256) AND necessarily sends living work to the rest symbol (>0) — the landing needs the zero split; two organs, two laws, no rivalry',
    homOk === 256 && livingToZero > 0 && mersenneToZero === 0,
    `hom=${homOk}/256 maskLivingToRest=${livingToZero} mersenneLivingToRest=${mersenneToZero}`);
}

console.log('─'.repeat(76));
console.log('THE CONSUMER VERDICT: the seat\'s role was never lamp OR address — the');
console.log('sisters\' flesh defines it as AN ADDRESS WHOSE REST SYMBOL IS THE LAMP:');
console.log('seven live channels + hub-as-rest, feedback proofs minted per wound.');
console.log('The landing law must (a) reach all seven channels, (b) rest ONLY on the');
console.log('true void, (c) keep structure. The Mersenne fold is the unique candidate');
console.log('matching the alphabet the consumers already wear. Theorem Zero keeps its');
console.log('whole dominion — over the FOLD DESCENT (W3), where mod-2^b is the law.');
console.log('Pythia\'s exposure (pilot per beat, heart beat-clocked) rides the cadence');
console.log('and the feedback quanta the landing law protects. THE RULING IS THE');
console.log('OPERATOR\'S — this probe is the consumers\' testimony, not the word.');
console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
