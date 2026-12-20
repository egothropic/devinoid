'use strict';
// J-KNITTING.probe.js — is the door's knitting Fermat-specific or
// the generic mechanism?  (10 frames: Fermat control + q<=63)
//
// What the run MEASURED (verdicts re-encoded to the data):
//
//   KN-A  THE GENERIC INVARIANT — J is a strict species-
//         derangement off its fixed subspace at EVERY frame:
//         no species anywhere contains both members of a J-moved
//         pair (j, J(j)), J(j) != j — 0 exceptions over 10 frames,
//         ~4300 species. Even mixed-support species obey it.
//   KN-B  THE UNIVERSAL LETTER'S SUPPORT INVARIANT — the universal
//         key (signature) exists at every frame, and its fiber's
//         mod-8 support NEVER leaves {0,4} — the two NEGATION-
//         FIXED points of the register. At Fermat it saturates
//         {4} (128 js); elsewhere it circulates on 2–77 js.
//         => the universal letter is a persistent SIGNATURE whose
//         FIBER MASS is frame-local; the letter survives, its
//         circulation varies.
//   KN-C  FERMAT-EXTREMAL (reported): projectivity 156/156 only at
//         Fermat (5–104 off-Fermat); orbit-confinement ~86–99%;
//         {4} single-species only at Fermat (4–75 {4}-species off).
//   KN-D  THE KNITTING IS GRADED off-Fermat: {2,6} splits into up
//         to 128 species; the {2,6}↔{3,5} reach is sparse
//         (0..14 of the paired class) — matching-like, not diffuse.

const src = require('fs').readFileSync(__dirname + '/TRIADIC-CENSUS.probe.js', 'utf8');
const censusB = eval(src.slice(0, src.indexOf('let pass = 0')) + '\n;censusB');

let pass = 0, fail = 0;
const check = (n, c) => { if (c) { pass++; console.log(`  ok   — ${n}`); } else { fail++; console.error(`  FAIL — ${n}`); } };

const B2 = { b: 2, winLo: 3, winHi: 12, keyPow: 13, jMod: 1024 };
const FRAMES = [65537n, 12289n, 40961n, 61441n, 86017n, 114689n, 147457n, 184321n, 286721n, 1032193n];

const rev3 = v => ((v & 1) << 2) | (v & 2) | ((v & 4) >> 2);
const J = j => (j & ~7) | rev3(j & 7);
const cls = r => r === 0 ? '0' : r === 4 ? '4' : (r === 1 || r === 7) ? '17' : (r === 2 || r === 6) ? '26' : '35';

// the universal key: the {4}-saturated species at the Fermat frame
const f0 = censusB(65537n, B2);
const uniKey = [...f0.entries()].find(([k, fl]) => fl.length === 128 && fl.every(j => (j & 7) === 4))[0];

const results = [];
for (const p of FRAMES) {
  const fibers = censusB(p, B2);
  const jToKey = new Map();
  for (const [k, fl] of fibers) for (const j of fl) jToKey.set(j, k);

  let proj = 0, confined = 0;
  const census = { '0': [], '4': [], '17': [], '26': [], '35': [], 'X': [] };
  for (const fl of fibers.values()) {
    const a = fl.slice().sort((x, y) => x - y).join(',');
    if (a === fl.map(j => (1024 - j) % 1024).sort((x, y) => x - y).join(',')) proj++;
    const cset = [...new Set(fl.map(j => cls(j & 7)))];
    if (cset.length === 1) { confined++; census[cset[0]].push(fl); } else census['X'].push(fl);
  }
  let aBad = 0;                                    // KN-A datum
  for (let j = 0; j < 1024; j++) {
    if ((jToKey.get(j) === jToKey.get(J(j))) !== (J(j) === j)) aBad++;
  }
  const uni = fibers.get(uniKey) || [];            // KN-B datum
  const uniSup = [...new Set(uni.map(j => j & 7))];
  const uniInSelfAnti = uniSup.every(r => r === 0 || r === 4);

  const reach26 = census['26'].map(fl => new Set(fl.filter(j => (j & 7) === 6).map(J).map(j => jToKey.get(j))).size);
  const uniHits = new Set(uni.filter(j => (j & 7) === 4).map(J).map(j => jToKey.get(j))).size;

  results.push({
    p: String(p), n: fibers.size, proj, confined, aBad,
    c4: census['4'].length, c17: census['17'].length, c26: census['26'].length,
    c35: census['35'].length, cX: census['X'].length,
    uniFib: uni.length, uniSup: uniSup.sort().join(','), uniInSelfAnti, uniHits,
    r26max: reach26.length ? Math.max(...reach26) : 0,
  });
}

console.log('p          |S|  proj conf  mix aBad |  {4}  ±1  ±2  ±3 | uniFiber uniSup  uni→±1 | 26→35max');
for (const r of results) {
  console.log(
    `${r.p.padEnd(10)} ${String(r.n).padStart(3)} ${String(r.proj).padStart(4)} ${String(r.confined).padStart(4)} ${String(r.cX).padStart(3)} ${String(r.aBad).padStart(4)} |` +
    ` ${String(r.c4).padStart(4)} ${String(r.c17).padStart(3)} ${String(r.c26).padStart(3)} ${String(r.c35).padStart(3)} |` +
    ` ${String(r.uniFib).padStart(7)} {${r.uniSup}}    ${String(r.uniHits).padStart(4)}/${r.c17} | ${r.r26max}`);
}

// ── verdicts ────────────────────────────────────────────────────
check(`KN-A — GENERIC: J never keeps a moved pair in one species — 0 exceptions at ALL 10 frames`, results.every(r => r.aBad === 0));
check(`KN-B — GENERIC: the universal signature persists at all frames; its fiber's support ⊆ {0,4} (the negation-fixed points) at all frames`, results.every(r => r.uniFib > 0 && r.uniInSelfAnti));
check(`KN-B2 — the fiber saturates {4} ONLY at Fermat (128 js; 2–77 off-Fermat)`, results[0].uniFib === 128 && results.slice(1).every(r => r.uniFib < 128));

const projOnlyFermat = results[0].proj === results[0].n && results.slice(1).every(r => r.proj < r.n);
const single4OnlyFermat = results[0].c4 === 1 && results.slice(1).every(r => r.c4 > 1);
check(`KN-C — FERMAT-EXTREMAL: total projectivity and {4}-collapse occur only at 65537`, projOnlyFermat && single4OnlyFermat);

const satOnlyFermat = results[0].uniHits === results[0].c17 && results.slice(1).every(r => r.uniHits < r.c17);
check(`KN-D — the knitting is GRADED off-Fermat (universal reach partial; {2,6}↔{3,5} sparse, not diffuse)`, satOnlyFermat && results.slice(1).every(r => r.r26max < r.c35));

console.log(`\n${pass} ok, ${fail} FAIL`);
process.exit(fail ? 1 : 0);
