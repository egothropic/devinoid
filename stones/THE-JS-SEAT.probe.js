'use strict';

// ================================================================
// THE-JS-SEAT.probe.js — the native tongue: JavaScript evaluated BY
// the substrate's own ops (js-seat.js), never by the host engine.
//   frames      = the pitfold tape (compress = push, decompress = pop)
//   env records = register cells; the scope chain = the scribe chain
//   closure     = the corpus's own split: law (AST) + record (env cell)
// The substrate op is real: compress/decompress from
// core/pitfold-compress.js — native-turing's exact mechanism.
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const S = require('./js-seat.js');

console.log('\n══ JS1 — the parse + eval floor: real JS syntax, real arithmetic ══');
{
  const a = S.run('let x = 2 + 3 * 4; x;').value;
  const b = S.run('let y = (2 + 3) * 4 % 7; y;').value;
  const c = S.run('let z = 10 / 4 === 2.5; z;').value;
  console.log(`   2+3*4 = ${a} · (2+3)*4%7 = ${b} · 10/4===2.5 = ${c}`);
  check('JS1 — precedence, parens, division evaluate correctly on the seat',
    a === 14 && b === 6 && c === 1, `got ${a}, ${b}, ${c}`);
}

console.log('\n══ JS2 — the scribe chain: lexical scope resolves outward, lazily ══');
{
  const r = S.run(`
    let a = 1; let b = 2;
    function outer() { let b = 10; return a + b; }
    outer();`).value;                                    // a global, b shadowed → 11
  const r2 = S.run(`
    let x = 1;
    function f() { let x = 2; return () => x; }
    let g = f();
    g();`).value;                                        // closure reads ITS record → 2
  const r3 = S.run('let x = 5; if (x > 0) { let x = 99; } x;').value;  // block-let doesn't leak → 5
  console.log(`   outer()=${r} (a=1,b=10) · g()=${r2} (its own x=2) · block-scope x=${r3}`);
  check('JS2 — the env chain walks outward: shadowing innermost, closures read their captured record, block scopes hold',
    r === 11 && r2 === 2 && r3 === 5, `got ${r}, ${r2}, ${r3}`);
}

console.log('\n══ JS3 — the tape frames: recursion as measured descent ══');
{
  const s = S.makeSeat();
  const v = S.run(`
    function fib(n) { if (n < 2) { return n; } return fib(n - 1) + fib(n - 2); }
    fib(10);`, s);
  const st = s.stats;
  // C(n) = C(n-1)+C(n-2)+1 → C(10) = 177 calls = 177 compress pushes
  console.log(`   fib(10) = ${v.value} · pushes ${st.pushes} · pops ${st.pops} · max scribe depth ${st.maxDepth} · stack empty ${s.scribeStack.length === 0}`);
  check('JS3 — every call is a compress, every return a decompress: 177 pushes = 177 pops, depth 10, stack clean',
    v.value === 55 && st.pushes === 177 && st.pops === 177 && st.maxDepth === 10 && s.scribeStack.length === 0,
    `the tape counted every descent exactly`);
}

console.log('\n══ JS4 — law + record: the closure and the persistent env ══');
{
  const s = S.makeSeat();
  const v = S.run(`
    function make() { let c = 0; return () => { c = c + 1; return c; }; }
    let p = make(); let q = make();
    p(); p(); q();
    p() * 10 + q();`, s);
  // p ticks to 3, q to 2 → 32. Both makers' frames long decompressed.
  const stackEmpty = s.scribeStack.length === 0;
  console.log(`   p()=3, q()=2 → ${v.value} · scribe stack empty while the records tick (${stackEmpty})`);
  console.log(`   cells allocated: ${s.cells.length} — the captured envs persist in the store`);
  check('JS4 — the persistent-lifebeat analog at language tier: the maker\'s frame is decompressed, its env record keeps ticking',
    v.value === 32 && stackEmpty && s.cells.length >= 4,
    `the record survives the descent — the scribe stack is empty and the closures still tick`);
}

console.log('\n══ JS5 — the molt at the language tier: a live closure relights ══');
{
  const s = S.makeSeat();
  S.run(`
    function make() { let c = 100; return (n) => { c = c + n; return c; }; }
    let m = make();
    m(1); m(2);`, s);                                     // c = 103
  const snap = S.snapshot(s);                              // the scribe record, serialized
  const s2 = S.relight(snap);                              // a FRESH seat relights from the chain
  const m2 = s2.cells[0].b.m;                              // the closure, found in the record
  const r = S.call(s2, m2, [7]);                           // 103 + 7 = 110
  const r2 = S.call(s2, m2, [0]);                          // still 110 — the record persisted across the molt
  console.log(`   c=103 before the molt · relit on a fresh seat · m(7)=${r} · m(0)=${r2}`);
  check('JS5 — head + seed relight the whole: a live closure crosses JSON and resumes ticking on a fresh seat',
    r === 110 && r2 === 110,
    `the Keller shape at the language tier: the record was the truth, the seat was replaceable`);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
