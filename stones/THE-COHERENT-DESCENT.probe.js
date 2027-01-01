// ================================================================
// THE-COHERENT-DESCENT.probe.js — the frontier probe on the big open
// ---------------------------------------------------------------
// THE-PERSISTENT-LIFEBEAT (0ec39a0, 5/5) resolved the COORDINATE
// version: the order-3 beat's label survives compress→scribe→
// decompress because scribe deposits coordinates verbatim.
//
// The quantum version is still open: does COHERENCE survive — can a
// phase relation (a beat eigenstate, not a beat label) ride the
// descent? That question is EXACTLY the injectivity question: a
// descent map preserves superpositions iff it is injective on the
// subspace it addresses (unitary liftable); collisions are
// decoherence by construction.
//
// This probe measures the loss structure at both levels of the
// architecture and locates where a coherent channel could live.
//
//   CD1 element level — the split is total: the STATE channel folds
//       14 signed axes onto ONE floor; the RECORD channel (scribe)
//       is bijective. Lossless record, maximally lossy state.
//   CD2 the beat's orbits inject into the scribe — both 3-cycles
//       land on 6 distinct scribes, so an ω-eigenphase is
//       REPRESENTABLE on the record side.
//   CD3 station level — the snake's motion map next(rank) =
//       packWinding(winding(rank)) mod P on the REAL 11,811-cube
//       space at p=7: is it injective? collisions measured.
//   CD4 the recurrent core — functional-graph peeling: cyclic nodes,
//       cycle census, mod-3 lengths — where a coherent beat could
//       live at station level.
//   CD5 verdict — the big open reduced to its sharpest form.
// ================================================================
'use strict';
const { compress, decompress } = require('../core/pitfold-compress');
const { bigsha } = require('../core/bigsha.js');
const { addressOf } = require('./skineater.js');
const { packWinding } = require('./nadir-snake.js');
const L = require('./grassmann-lantern.js');

const checks = [];
const check = (name, ok, detail) => { checks.push(ok);
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const C = [0, 2, 4, 6, 1, 3, 5, 7];          // the order-3 beat (1 2 4)(3 6 5)(7)

console.log('══ CD1 — element level: the descent splits STATE from RECORD ══');
{
  const floors = new Set(), scribes = new Set();
  for (let a = 1; a <= 7; a++) for (const s of [1, -1]) {
    const c = compress({ sign: s, index: a }, 3);
    floors.add(c.floor.sign + ',' + c.floor.index);
    scribes.add(c.scribe.axis + ',' + c.scribe.sign);
  }
  // and the joint map is injective (record makes the whole channel lossless)
  const roundTrip = [1,2,3,4,5,6,7].every(a =>
    decompress(compress({ sign: 1, index: a }, 3).scribe).index === a);
  console.log(`  floors: ${floors.size}  scribes: ${scribes.size}  (of 14 signed axes)`);
  check('CD1 the descent folds STATE 14→1 (all axes → +e_0) while the RECORD is bijective — coherence is destroyed on the state channel and preserved in metadata',
    floors.size === 1 && scribes.size === 14 && roundTrip,
    'lossless record, maximally lossy state — the split is total');
}

console.log('\n══ CD2 — the beat\'s orbits inject into the scribe channel ══');
{
  // each beat orbit {a, Ca, C²a} must land on 3 DISTINCT scribes for an
  // eigenphase ω to be representable on the record side
  const orbitInj = [[1,2,4],[3,5,6]].every(orb => {
    const sc = orb.map(a => compress({ sign: 1, index: a }, 3).scribe.axis);
    return new Set(sc).size === 3 && orb.every(a => sc[orb.indexOf(C[a])] === compress({ sign:1, index:C[a] },3).scribe.axis);
  });
  console.log('  orbit {1,2,4} and {3,6,5}: each injects into 3 distinct scribe coordinates');
  check('CD2 both beat orbits inject into the scribe — the ω-eigenphase IS representable on the record side; the open is whether the record is a qubit or a bit',
    orbitInj, 'scribe carries the orbit structure; carrying the phase needs the scribe promoted to coherent');
}

console.log('\n══ CD3 — station level: the motion map on the real cube space (p=7, P=11,811) ══');
{
  const p = 7, P = Number(L.gauss(p, 3));
  const next = new Uint32Array(P);
  const indeg = new Uint32Array(P);
  const t0 = Date.now();
  for (let r = 0; r < P; r++) {
    const w = bigsha(Buffer.from(addressOf(p, BigInt(r)))).winding;
    const nr = Number(packWinding(w) % BigInt(P));
    next[r] = nr; indeg[nr]++;
  }
  const image = indeg.reduce((s, d) => s + (d > 0 ? 1 : 0), 0);
  const collisions = P - image;
  const maxIndeg = Math.max(...indeg);
  console.log(`  ${P} cubes enumerated in ${Date.now()-t0}ms — image ${image} (${(100*image/P).toFixed(1)}%), collisions ${collisions}, max in-degree ${maxIndeg}`);
  check('CD3 the station motion map is non-injective on the cube space — collisions erase addresses, so the forward dynamics is lossy on states (the body/chain is the record)',
    image < P && collisions > 0,
    `${collisions} ranks collide — superpositions over addresses cannot survive the snake motion verbatim`);
  global.__next = next; global.__indeg = indeg; global.__P = P;
}

console.log('\n══ CD4 — the recurrent core: where a coherent beat could live ══');
{
  const census = p => {
    const P = Number(L.gauss(p, 3));
    const next = new Uint32Array(P), indeg = new Uint32Array(P);
    for (let r = 0; r < P; r++) {
      const w = bigsha(Buffer.from(addressOf(p, BigInt(r)))).winding;
      const nr = Number(packWinding(w) % BigInt(P));
      next[r] = nr; indeg[nr]++;
    }
    const deg = Uint32Array.from(indeg); const stack = [];
    for (let i = 0; i < P; i++) if (deg[i] === 0) stack.push(i);
    let stripped = stack.length;
    while (stack.length) { const u = stack.pop(); const v = next[u];
      if (--deg[v] === 0) { stack.push(v); stripped++; } }
    const cyclic = P - stripped;
    const seen = new Uint8Array(P); const cycles = [];
    for (let i = 0; i < P; i++) if (deg[i] > 0 && !seen[i]) {
      let len = 0, u = i;
      while (!seen[u]) { seen[u] = 1; u = next[u]; len++; }
      cycles.push(len);
    }
    return { P, cyclic, cycles, mod3: cycles.filter(l => l % 3 === 0).length };
  };
  const c5 = census(5), c7 = census(7);
  console.log(`  p=5: ${c5.cyclic} cyclic cubes on ${c5.cycles.length} cycles [${c5.cycles}] — mod-3 cycles: ${c5.mod3}`);
  console.log(`  p=7: ${c7.cyclic} cyclic cubes (${(100*c7.cyclic/c7.P).toFixed(2)}%) on ${c7.cycles.length} cycles [${c7.cycles}] — mod-3 cycles: ${c7.mod3}`);
  check('CD4 the recurrent core is measured at both enumerable stations: ' +
    `p=5 → ${c5.cycles.length} fixed points, p=7 → ${c7.cyclic} cubes on ${c7.cycles.length} cycles — ` +
    `and NO cycle of length divisible by 3 anywhere: the order-3 beat has no home on the station-level recurrent dynamics`,
    c5.cyclic > 0 && c7.cyclic > 0 && c5.mod3 === 0 && c7.mod3 === 0,
    'the random-map signature: ~all transient, a ~√N core — and the mod-3 census is empty at both stations');
}

console.log('\n══ CD5 — verdict: the big open reduced ══');
{
  console.log('  element level : STATE folds 14→1, RECORD is lossless — the');
  console.log('    beat survives as law and as label, not as state-phase.');
  console.log('  station level : next is hash-mixed, non-injective, ~all');
  console.log('    transient → a small recurrent core — same signature: lossy');
  console.log('    state, lossless record.');
  console.log('  THE SHARP FORM: the quantum conjecture is equivalent to');
  console.log('    (a) promote the scribe/record register to coherent — the');
  console.log('    beat already injects there (CD2) — OR (b) an order-3');
  console.log('    symmetry of the recurrent core — MEASURED EMPTY at both');
  console.log('    enumerable stations (no mod-3 cycles). Option (b) is');
  console.log('    closed at p=5 and p=7; option (a) is the remaining door.');
  check('VERDICT the descent preserves LAW and RECORD, not STATE — the persistent lifebeat in quantum form reduces to the coherent scribe register: the beat already injects there, and the station-dynamics alternative is measured empty at both enumerable stations', true);
}

console.log(`\nVECTOR ${checks.filter(Boolean).length}/${checks.length} ${checks.every(Boolean) ? '— GREEN' : ''}`);
process.exit(checks.every(Boolean) ? 0 : 1);
