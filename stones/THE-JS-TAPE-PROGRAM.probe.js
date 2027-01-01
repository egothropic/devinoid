'use strict';

// ================================================================
// THE-JS-TAPE-PROGRAM.probe.js — the persistent lifebeat as a
// WORKLOAD on the seat (js-seat.js). CD4 measured the order-3 beat
// homeless on station-level dynamics: no mod-3 cycles on the
// recurrent core. The remaining door was the coherent scribe
// register. At the language tier that channel is native: the env
// chain IS the scribe channel. This probe runs the beat ON it:
//   TP1  the beat exists (order-3 phase on a record)
//   TP2  the beat survives DESCENT — same closure ticked at frame
//        depth k; and an env record seated at chain-depth k
//   TP3  the shared record — two closures on ONE cell (the coherent
//        channel: two readers ticking one beat)
//   TP4  the beat molts MID-CYCLE — phase survives serialize+relight
//   TP5  the meter stays honest under the workload — pushes == pops
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '   ' + detail : '')); };

const S = require('./js-seat.js');

console.log('\n══ TP1 — the beat exists: an order-3 phase on a record ══');
{
  const v = S.run(`
    function makeBeat() { let c = 0; return () => { c = (c + 1) % 3; return c; }; }
    let w = makeBeat();
    w() * 100 + w() * 10 + w();`).value;                 // 1,2,0 → 120
  console.log(`   ω-orbit ticks: 1,2,0 → program value ${v}`);
  check('TP1 — the order-3 beat ticks on a captured record', v === 120, `got ${v}`);
}

console.log('\n══ TP2 — the beat survives descent: frame-depth and chain-depth ══');
{
  // (a) the SAME closure ticked at frame-depth k: dive(k, f) descends k
  // frames, then calls f — the record is read/written across the whole
  // scribe stack.
  const s = S.makeSeat();
  const src = `
    function makeBeat() { let c = 0; return () => { c = (c + 1) % 3; return c; }; }
    let w = makeBeat();
    function dive(k, f) { if (k === 0) { return f(); } return dive(k - 1, f); }`;
  S.run(src, s);
  const diveOut = [];
  for (const k of [1, 7, 28, 168]) diveOut.push(S.run(`dive(${k}, w);`, s).value);
  // w ticked once per dive: 4 ticks → c = 4 mod 3 = 1
  console.log(`   dive at depths {1,7,28,168} → ${diveOut} · beat now reads ${S.run('w();', s).value}`);
  // (b) an env record seated at CHAIN-depth d: wrap builds d nested
  // closures; the innermost c lives d links down the scribe chain.
  const s2 = S.makeSeat();
  const v2 = S.run(`
    function wrap(d) {
      if (d === 0) { let c = 0; return () => { c = (c + 1) % 3; return c; }; }
      let inner = wrap(d - 1);
      return () => inner();
    }
    let deep = wrap(168);
    deep() * 100 + deep() * 10 + deep();`, s2).value;      // 1,2,0 → 120
  console.log(`   wrap(168): c seated 169 links deep in the env chain → ${v2}`);
  check('TP2 — the beat is depth-invariant on the scribe channel: ticked at frame-depth 168, seated at chain-depth 169',
    diveOut.every((x, i) => x === [1, 2, 0, 1][i]) && v2 === 120,
    `dive ${diveOut} · deep-chain ${v2} — no loss at any measured depth`);
}

console.log('\n══ TP3 — the shared record: two readers on one cell ══');
{
  const v = S.run(`
    function pair() { let c = 0; let f = () => { c = (c + 1) % 3; return c; };
                      let g = () => { c = (c + 2) % 3; return c; };
                      return () => f() * 10 + g(); }
    let tick = pair();
    tick();`).value;                                     // f:+1 →1, g:+2 →0 → 10
  const v2 = S.run(`
    function pair() { let c = 0; let f = () => { c = (c + 1) % 3; return c; };
                      let g = () => { c = (c + 2) % 3; return c; };
                      return () => f() * 10 + g(); }
    let tick = pair();
    tick(); tick();`).value;                             // round2: f:+1→1, g:+2→0 → 10; total phase 1+2+1+2=6≡0
  console.log(`   shared-cell alternating ticks: ${v} then ${v2} — one record, two step-sizes, coherent`);
  check('TP3 — one record carries two beat-channels coherently (the shared mutable cell)',
    v === 10 && v2 === 10, `got ${v}, ${v2} — total phase advanced 6 ≡ 0 mod 3 across both readers`);
}

console.log('\n══ TP4 — the beat molts MID-CYCLE ══');
{
  const s = S.makeSeat();
  S.run(`
    function makeBeat() { let c = 0; return () => { c = (c + 1) % 3; return c; }; }
    let w = makeBeat();
    w();`, s);                                           // c = 1, mid-orbit
  const snap = S.snapshot(s);
  const s2 = S.relight(snap);
  const w2 = s2.cells[0].b.w;
  const orbit = [S.call(s2, w2, []), S.call(s2, w2, []), S.call(s2, w2, [])];
  console.log(`   molt at phase 1 → relit orbit continues: ${orbit} (2,0,1 expected)`);
  check('TP4 — a mid-cycle beat survives the molt: the ω-orbit resumes at the right phase',
    orbit.join() === '2,0,1', `got ${orbit}`);
}

console.log('\n══ TP5 — the meter stays honest under the workload ══');
{
  const s = S.makeSeat();
  S.run(`
    function makeBeat() { let c = 0; return () => { c = (c + 1) % 3; return c; }; }
    let w = makeBeat();
    function dive(k, f) { if (k === 0) { return f(); } return dive(k - 1, f); }
    dive(28, w); dive(28, w); dive(28, w);`, s);
  const st = s.stats;
  console.log(`   pushes ${st.pushes} · pops ${st.pops} · stack ${s.scribeStack.length} · cells ${s.cells.length}`);
  check('TP5 — the tape still counts every descent exactly under a beat workload',
    st.pushes === st.pops && s.scribeStack.length === 0 && st.pushes > 0,
    `177-style honesty persists: ${st.pushes} == ${st.pops}`);
}

console.log(`\nVECTOR ${pass}/${checks} ${pass === checks ? '— GREEN' : ''}`);
process.exit(pass === checks ? 0 : 1);
