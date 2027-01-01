// ================================================================
// THE-DIGESTED-FIELD — the dataworm digests the image plane;
// the datawarp is its index (visual memory, walking anatomy)
// ---------------------------------------------------------------
// The operator's additions: silver-dataworm + silver-datawarp to
// the vision stack. The worm eats the field cell-by-cell into a
// custody-chained biography (the image as a walk); the warp
// observes the same feed and teleports O(1) — random access into
// the digested memory, and settlement that NAMES the corrupted
// segment.
//
//   DV1: the field digests — 61 cells fed in scan order (rings
//        outward) as patch-word morsels; the biography keeps
//        every morsel; the molted skin settles custody-intact
//   DV2: the meters file the image — the ledger's rung census
//        and the biography's class census = whole-image
//        statistics, filed passively (the decay shape)
//   DV3: the teleport — the warp's closed form equals the worm's
//        lived state bit-identically after the same feed —
//        O(1) random access without walking
//   DV4: the localization — one altered segment in the skin;
//        the warp's audit ladder diverges at EXACTLY that index —
//        a corrupted pixel named, not just detected
//   DV5: the stack composed — the skin's custody head deposits
//        into the wish palace as a signed crossing and audit
//        still agrees: field -> worm (digest) -> wish (bank) ->
//        warp (index) — the visual memory's full anatomy
// ================================================================
const { createSilverDataworm } = require('./silver-dataworm.js');
const { createSilverDatawarp } = require('./silver-datawarp.js');
const { createShockleysWish, Q } = require('./Voltage_Binary/shockleys-wish.js');
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

// ---- the field (THE-EISENSTEIN-FIELD machinery) ----
const UNITS = [[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const N = (a,b) => a*a + a*b + b*b;
const key = (a,b) => a+','+b;
const dist = (a,b) => (Math.abs(a)+Math.abs(b)+Math.abs(a+b))/2;
const R = 4;
const cells = [];
for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++)
  if (dist(a,b) <= R) cells.push([a,b]);
const inField = new Set(cells.map(([a,b])=>key(a,b)));
const img = new Set();
cells.forEach(([a,b]) => { if (N(a,b) > 0 && N(a,b) <= 9) img.add(key(a,b)); });
const patch = (a,b) => { let bits = img.has(key(a,b)) ? 1 : 0;
  UNITS.forEach(([da,db], i) => { if (img.has(key(a+da,b+db))) bits |= 1 << (i+1); });
  return bits; };
// scan order: rings outward (hex-distance, then a fixed angle order)
const ang = ([a,b]) => Math.atan2(b * Math.sqrt(3) / 2, a + b / 2);
const scan = cells.slice().sort((p, q) => dist(...p) - dist(...q) || ang(p) - ang(q));

// ---- DV1: the worm digests the field ----
const worm = createSilverDataworm();
const warp = createSilverDatawarp();
const wordOf = createSilverDataworm.wordOf;
let refusals = 0;
scan.forEach(([a,b]) => {
  const morsel = wordOf(patch(a,b));
  const r = worm.step(morsel, key(a,b));           // stamp = the cell's own address
  if (r.refused) refusals++;
  warp.observe(morsel);
});
const skin = worm.molt();
const v = worm.verify(skin);
check('DV1 the field digests',
  refusals === 0 && skin.segments.length === 61 && v.settles &&
  skin.segments.every(s => s.morsel && s.stamp),
  `${skin.segments.length} cells digested in scan order; every morsel kept with ` +
  `its cell-stamp; the molted skin settles custody-intact`);

// ---- DV2: the meters file the image ----
const ledger = worm.ledger();
const rungTotal = ledger.slice(0, 7).reduce((x, y) => x + y, 0);
const classes = {};
skin.segments.forEach(s => { classes[s.cls] = (classes[s.cls] || 0) + 1; });
check('DV2 passive meters',
  rungTotal + ledger[7] === 61 && Object.keys(classes).length >= 2 &&
  ledger[0] >= ledger[6],
  `rung census ${JSON.stringify(ledger)} sums to the walk; ` +
  `beat classes ${JSON.stringify(classes)} — the image's statistics filed passively`);

// ---- DV3: the teleport ----
const ex = warp.expect();
const wst = worm.worm();
check('DV3 the teleport',
  ex.address === wst.address && ex.body === wst.body && ex.steps === wst.steps && ex.steps === 61,
  `warp.expect() == worm state bit-identically at step ${ex.steps} — ` +
  `O(1) random access, no walk`);

// ---- DV4: the localization ----
const TAMPER_IDX = 33;
const tskin = { ...skin, segments: skin.segments.map((s, i) =>
  i === TAMPER_IDX ? { ...s, morsel: s.morsel === '0000000' ? '0000001' : '0000000' } : s) };
const aud = warp.audit(tskin);
// find first divergence: compare ladder against the genuine skin's replay
const good = warp.audit(skin);
const firstDiv = aud.ladder.findIndex((h, i) => h !== good.ladder[i]);
check('DV4 the localization',
  !aud.settles && good.settles && firstDiv === TAMPER_IDX,
  `tampered skin fails settlement; the audit ladder diverges at segment ` +
  `${firstDiv} — the corrupted pixel NAMED, not just detected`);

// ---- DV5: the stack composed ----
const wish = createShockleysWish();
// the skin's custody head as the memory: head-key -> number -> shed -> three deposits
const headNum = skin.head.split('').reduce((w, d, i) => w + BigInt(d) * (4n ** BigInt(i)), 1n);
const shed = w => { let x = w, a = 0n, b = 0n;
  while (x % 2n === 0n) { x /= 2n; a++; }
  while (x % 3n === 0n) { x /= 3n; b++; }
  return { a, b, m: x }; };
const { a, b, m } = shed(headNum);
wish.deposit(0, Q(m)); wish.deposit(1, Q(2n ** a)); wish.deposit(2, Q(3n ** b));
const bankAudit = wish.audit();
const headBack = wish.log().slice(-3).map(e => /^deposit:\d:(\d+)\/\d+$/.exec(e)[1])
  .reduce((w, d) => w * BigInt(d), 1n);
check('DV5 the stack composed',
  bankAudit.agree && headBack === headNum,
  `the skin's custody head deposited as a signed crossing; bank audit agrees; ` +
  `field -> worm -> wish -> warp: the visual memory's full anatomy`);

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
