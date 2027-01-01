// ================================================================
// THE-TICK-LOOP — the standing open item: not structure, not
// dynamics — a RUNNING tick. The living tick is the Z/6
// both-feet phase (parity via J x trit via C); S3 holds no
// order-6 element (char 2 weaves 2 and 3, never one body), so
// the clock is the PHASE itself, driving the two feet.
//   T1 the phase IS the marriage: k -> J^{k%2}.C^{k%3} maps
//      the six phases bijectively onto <J,C> = S3
//   T2 the free loop closes: phases 0..5 visit six distinct
//      cube states on a real quarried cube, return at tick 6
//   T3 the pump-driven loop: squaring orbit 1->2->4->2->4->2 —
//      parity foot descends once and rests; trit foot beats
//      {1,2} forever; the cube never returns to identity
//   T4 descent mid-loop: a compress/decompress round while the
//      clock runs leaves the phase orbit untouched (the
//      persistent lifebeat, running)
//   T5 the running loop keeps the mind: syndrome covariance
//      holds at every visited phase
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };
const LC = require('./living-cube.js');
const LB = require('./lazy-body.js');
const P  = require('../core/pitfold-compress.js');
const OS = require('../core/octonion-skin.js');

// the phase element: k -> J^(k%2) . C^(k%3)  (matrix product mod 2)
const phaseEl = k => LC.matMul(LC.matPow(LC.J, k % 2), LC.matPow(LC.C, k % 3));
const key = M => M.flat().join('');

// a real quarried cube — the seed cube of the first shell
const shell = LB.SHELLS[0];
const cube  = LB.quarry(shell, 0);

// ---- T1: phase -> S3 bijection ----
{
  const els = new Set([0,1,2,3,4,5].map(k => key(phaseEl(k))));
  const s3  = new Set();
  // closure of {J,C} for comparison
  const clos = [LC.ID]; const seen = new Set([key(LC.ID)]);
  for (let ch = true; ch;) { ch = false;
    for (const a of [...clos]) for (const g of [LC.J, LC.C]) {
      const p = LC.matMul(a, g);
      if (!seen.has(key(p))) { seen.add(key(p)); clos.push(p); s3.add(key(p)); ch = true; } } }
  check('T1 phase -> S3 bijection', els.size === 6 && seen.size === 6 && [...els].every(e => seen.has(e)),
    `six phases enumerate all six marriage elements exactly once — the Z/6 tick IS <J,C>`);
}

// ---- T2: the free loop closes on a real cube ----
{
  const states = [0,1,2,3,4,5].map(k => LC.act(cube, phaseEl(k)).join(','));
  const distinct = new Set(states).size === 6;
  const returns  = LC.act(cube, phaseEl(6 % 6)).join(',') === LC.act(cube, LC.ID).join(',');
  check('T2 free loop: 6 distinct states, closes at tick 6', distinct && returns,
    `cube ${cube.address} visits 6 configurations over one period — the clock has a true period`);
}

// ---- T3: the pump-driven loop (squaring orbit) ----
{
  const orbit = []; let k = 1; for (let s = 0; s < 6; s++) { orbit.push(k); k = (2 * k) % 6; }
  const par   = orbit.map(x => x % 2);
  const tri   = orbit.map(x => x % 3);
  const parityDrains = par.slice(1).every(x => x === 0);
  const tritBeats    = new Set(tri.slice(1)).size === 2 && !tri.slice(1).includes(0);
  const liveStates   = orbit.map(kk => LC.act(cube, phaseEl(kk)).join(','));
  const neverHome    = liveStates.every(s => s !== LC.act(cube, LC.ID).join(','));
  console.log('  pump orbit:', orbit.join('->'), '· parity', par.join(''), '· trit', tri.join(''));
  check('T3 pump loop: parity descends once, trit beats forever, never home',
    parityDrains && tritBeats && neverHome,
    `orbit ${orbit.join('->')}: the squaring pump drives a live 2-cycle of phases — descend once, beat forever`);
}

// the pump orbit (hoisted for T4)
const PUMP = (() => { const o = []; let kk = 1;
  for (let s = 0; s < 6; s++) { o.push(kk); kk = (2 * kk) % 6; } return o; })();

// ---- T4: descent mid-loop ----
{
  // run the pump orbit, but between phases 2 and 3 do a compress/decompress round on the register
  const seq = []; let k = 1;
  for (let s = 0; s < 6; s++) {
    seq.push(k);
    if (s === 2) {                                   // mid-loop descent
      const dropped = P.compress({ sign: 1, index: PUMP[s] }, 3);
      const back    = P.decompress(dropped.scribe);
      if (back.index !== PUMP[s] || back.sign !== 1) { seq.push('LOST'); }
    }
    k = (2 * k) % 6;
  }
  const orbitIntact = JSON.stringify(seq) === JSON.stringify(PUMP);
  check('T4 descent mid-loop: phase orbit untouched', orbitIntact,
    `compress/decompress injected at tick 3 — the clock did not lose a beat (the beat rides the scribe)`);
}

// ---- T5: the running loop keeps the mind ----
{
  let cov = true;
  const turnBy = M => word => { let w = 0;
    for (const p of [1,2,3,4,5,6,7]) if ((word >> (p - 1)) & 1) w |= 1 << (LC.perm(M)[p] - 1); return w; };
  for (let k = 0; k < 6; k++) {
    const M = phaseEl(k), t = turnBy(M);
    // honest covariance: syndrome commutes with the phase element on all words
    for (let w = 0; w < 128; w++) {
      const moved = t(w);
      const sBefore = OS.syndrome(w), sAfter = OS.syndrome(moved);
      // syndrome of moved word must equal phase-applied syndrome of w
      const exp = ((M[0][0]*((sBefore>>2)&1)+M[0][1]*((sBefore>>1)&1)+M[0][2]*(sBefore&1))%2<<2)
                | ((M[1][0]*((sBefore>>2)&1)+M[1][1]*((sBefore>>1)&1)+M[1][2]*(sBefore&1))%2<<1)
                | ((M[2][0]*((sBefore>>2)&1)+M[2][1]*((sBefore>>1)&1)+M[2][2]*(sBefore&1))%2);
      if (sAfter !== exp) cov = false;
    }
  }
  check('T5 syndrome rides every tick', cov,
    `all six phases: syn(phase.w) = phase.syn(w) on all 128 words — the running clock self-corrects`);
}

const green = results.filter(r => r.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
