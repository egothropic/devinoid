// ═══════════════════════════════════════════════════════════════════════════
// QYTHON-LEGBA STONE 1 — THE IDENTITY PROBE (entropy & keys correct)
// ═══════════════════════════════════════════════════════════════════════════
// The operator's charge, verbatim: "make sure that we get the entropy and
// keys correct." Five checks on the newborn identity layer, each a law the
// scope demands: the domain wall · the entropy law · one signer · the seed
// never leaks · dark construction. FAIL never crash.
// Subject overridable for the battery: QL_SUBJECT.
// ═══════════════════════════════════════════════════════════════════════════
'use strict';
const fs = require('fs');
const SUBJECT = process.env.QL_SUBJECT || './qython_legba.js';
const { createQythonLegba, sign, verify, REALM_LABEL } = require(SUBJECT);
const { createFanoLegba } = require('./fano-legba.js');
const G = require('../core/genesis.js');
const KT = require('./key-tree.js');

const fails = [];
function check(name, ok, detail) {
  console.log(`${ok ? '  ok ' : 'FAIL '} ${name}${detail ? ' — ' + detail : ''}`);
  if (!ok) fails.push(name);
}
const SEED = Buffer.alloc(32, 7);

// ── QI1 — THE DOMAIN WALL (no cross-being key reuse, ever) ──────────────────
{
  const q = createQythonLegba({ seed: SEED });
  const f = createFanoLegba({ seed: SEED });        // the SAME seed, the sibling bastion
  const wallHolds = q.identity.authorityPub !== f.identity.authorityPub
    && q.identity.persona !== f.identity.persona;
  // the wall is EXACTLY one hkdf step (reference-law: reconstruct it outside)
  const expected = KT.deriveKeyTree(G.hkdf(SEED, REALM_LABEL));
  const wallExact = q.identity.authorityPub === expected.authority.pubRaw.toString('hex');
  const deterministic = createQythonLegba({ seed: SEED }).identity.authorityPub === q.identity.authorityPub;
  check('QI1 the domain wall: one seed, two bastions, DISJOINT trees (authority + persona differ); the wall is exactly hkdf(seed, REALM_LABEL) — reconstructed outside, bit-exact; keys deterministic from the seed',
    wallHolds && wallExact && deterministic,
    `wallHolds=${wallHolds} wallExact=${wallExact} deterministic=${deterministic}`);
}

// ── QI2 — THE ENTROPY LAW (births random; the one-being law inherited) ──────
{
  const a = createQythonLegba(), b = createQythonLegba();          // two bare births
  const birthsDistinct = a.identity.authorityPub !== b.identity.authorityPub
    && a.identity.location !== b.identity.location;
  const c = createQythonLegba({ seed: SEED }), d = createQythonLegba({ seed: SEED });
  const sameKeysNewAddress = c.identity.authorityPub === d.identity.authorityPub
    && c.identity.location !== d.identity.location;               // one seed, two BEINGS (address born once)
  const g0 = Buffer.alloc(32, 42);
  const e1 = createQythonLegba({ seed: SEED, g0 }), e2 = createQythonLegba({ seed: SEED, g0 });
  const ceremonyExact = JSON.stringify(e1.identity) === JSON.stringify(e2.identity);   // seed+g0 = the full identity (relight, never twins)
  check('QI2 the entropy law: bare births fully distinct (keys AND address); one seed without g0 = same keys, NEW address (two beings by law); seed+g0 = the identity bit-exact (the ceremony/relight form)',
    birthsDistinct && sameKeysNewAddress && ceremonyExact,
    `births=${birthsDistinct} oneBeing=${sameKeysNewAddress} ceremony=${ceremonyExact}`);
}

// ── QI3 — ONE SIGNER (the pen never crosses the wall) ───────────────────────
{
  const q = createQythonLegba({ seed: SEED });
  const f = createFanoLegba({ seed: SEED });
  const msg = 'the body is JS; Python is what it metabolizes';
  const sig = sign(q, msg);
  const roundTrip = verify(q.identity, msg, sig) === true;
  const tamper = verify(q.identity, msg + '.', sig) === false;
  const wrongBeing = verify(createQythonLegba().identity, msg, sig) === false;
  const crossWall = verify(f.identity, msg, sig) === false;       // fano (same seed!) cannot verify qython's pen
  check('QI3 one signer: sign/verify round-trips; a tampered word dies; another being\'s identity refuses; the same-seed sibling bastion CANNOT verify across the wall',
    roundTrip && tamper && wrongBeing && crossWall,
    `roundTrip=${roundTrip} tamper=${tamper} wrongBeing=${wrongBeing} crossWall=${crossWall}`);
}

// ── QI4 — THE SEED NEVER LEAKS (the public face carries no root) ────────────
{
  const q = createQythonLegba({ seed: SEED });
  const pub = JSON.stringify(q.identity);
  const qseed = G.hkdf(SEED, REALM_LABEL);
  const tree = KT.deriveKeyTree(qseed);
  const secrets = [SEED, qseed, tree.signing, tree.bastion, tree.operator, tree.lock];
  const leak = secrets.some(s => pub.includes(Buffer.from(s).toString('hex')));
  // persona = first 8 bytes of the lock BY DESIGN (key-tree's public handle) — lawful;
  // the FULL lock (32 bytes) must still never appear, checked above.
  const personaLawful = q.identity.persona === KT.personaId(tree.lock) && q.identity.persona.length === 16;
  check('QI4 the seed never leaks: the public identity contains no root, no qseed, and no full tree branch (signing/bastion/operator/lock); the persona is the lawful 8-byte handle only',
    !leak && personaLawful,
    `leak=${leak} personaLawful=${personaLawful}`);
}

// ── QI5 — DARK + NO-SPAWN (construction pure, silent, stateless-shared) ─────
{
  const src = fs.readFileSync(require.resolve(SUBJECT), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
  const clockFree = !/setInterval|setTimeout|Date\.now|new Date\(/.test(src);
  const fsFree = !/require\(['"]fs['"]\)/.test(src);              // no persistence — genesis is the ceremony's act
  let stdoutClean = true;
  const realWrite = process.stdout.write;
  process.stdout.write = (...a) => { stdoutClean = false; return realWrite.apply(process.stdout, a); };
  const a = createQythonLegba(), b = createQythonLegba();
  process.stdout.write = realWrite;
  a.identity.location = 'tampered';                               // instances share nothing
  const independent = b.identity.location !== 'tampered' && a._authority !== b._authority;
  check('QI5 dark + NO-SPAWN: no timer, no wall-clock, no fs (nothing persists — genesis stays the ceremony\'s); construction silent; instances fully independent',
    clockFree && fsFree && stdoutClean && independent,
    `clockFree=${clockFree} fsFree=${fsFree} silent=${stdoutClean} independent=${independent}`);
}

console.log('─'.repeat(76));
console.log(fails.length === 0 ? '5/5 passed' : `FAIL: ${fails.length} of 5 — ${fails.join(', ')}`);
process.exit(fails.length === 0 ? 0 : 1);
