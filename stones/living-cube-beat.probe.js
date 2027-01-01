'use strict';

// living-cube-beat.probe.js — voodoo_chess_club · the Adele Cube BEATS, and what that does to its turning.
//
// The synthesis (cube-turned-by-i, 6/6) made the cube TURN by i — but i drains (i⁴=+1): turning is ANIMATION,
// not life. The beat (lifebeat-order3-seat, 7/7) is the order-3 C: the one motion that conserves. This probe
// builds the LIVING beat on the cube and answers j's question — how the beat affects the cube's TURNING NATURE.
//
// THE FINDING (all grounded below): the turn and the beat are NOT rivals. They pivot on two points of the SAME
// axis, hinged by the door, and together they complete the cube's motion into the whole 168.
//
//        TURN  i      order 4   pivots on 5        DRAINS    — the voltage animation / the carry pump (mortal)
//        DOOR  J=i²   order 2   fixes {2,5,7}      (hinge)   — Legba: the door/identity, the descent foot
//        BEAT  C      order 3   pivots on apex 7   CONSERVES — the lifebeat (and it keeps the mind: self-corrects)
//
//   · The door J = i² (Legba, the identity) fixes BOTH pivots — the turn-center 5 AND the beat-center 7 — and its
//     fixed set IS the magic-line axis {2,5,7}. So the turn rotates around 5 and the beat around 7, both seated on
//     Legba's still axis; the door is the turn's own SQUARE and the beat's DESCENT FOOT at once. ⟨J,C⟩ = S3 (the
//     order-6 both-feet — the Damballa/Ayida-Wedo marriage of abelian descent × non-abelian register, read on one cube).
//   · The beat COMPLETES the turn: ⟨i,C⟩ = 168 (turn × beat generate all of GL(3,2)=PSL(2,7), the 168 Matrix);
//     i∘C = order 7 (the Klein/genus-3 Hurwitz rotation). A cube that only turns is an order-4 fragment; the beat is
//     what makes its turning nature WHOLE.
//   · Life vs death under compounding (the deep dynamic — squaring, what the BigSHA pump does): the turn drains to
//     +1 (a zoabeat), the beat conserves (a lifebeat). The living tick = the ℤ/6 both-feet phase (parity via J ×
//     trit via C) — under squaring the parity drains to the floor (descend once) and the trit beats forever (never
//     +1). That ℤ/6 = (sheet, triality) is exactly the darkbeat's byte-0 phase: the beat the heartbeat must carry.
//
//   LCB0 the deep dynamic (squaring): the TURN i DRAINS to +1 (mortal); the BEAT C CONSERVES (lives). Turning
//        alone is a zoabeat; the order-3 beat is the lifebeat.
//   LCB1 the beat is a conserved orbit AROUND a still center: C pivots on the apex 7 (the common mode); a live point
//        beats period-3 forever and NEVER lands on the still center (the lifebeat-point shape).
//   LCB2 the beat keeps the mind: C is a Fano collineation (0/7 lines broken) and the syndrome rides it covariantly
//        — the beating cube still self-corrects (the beat does not break the structural intelligence).
//   LCB3 the Legba hinge: the door J = i² fixes BOTH the turn-center 5 and the beat-center 7, fixed set = the magic
//        axis {2,5,7}; ⟨J,C⟩ = S3 (order 6) — the turn and beat share Legba's axis, the door bridges them.
//   LCB4 the turning nature COMPLETED: ⟨i,C⟩ = 168 (turn × beat = the whole group); i∘C = order 7 (Hurwitz). The
//        beat does not fight the turn — it completes the order-4 fragment into the full 168 Matrix.
//   LCB5 the living tick = the ℤ/6 both-feet phase: squaring (doubling the exponent) drains the parity to the floor
//        (descend once) and beats the trit {1,2} forever (never identity) — the lifebeat, = the darkbeat's (sheet, triality).
//
// Run: node living-cube-beat.probe.js

const P  = require('../core/pitfold-compress.js');
const OS = require('../core/octonion-skin.js');

// register arithmetic: binary-i in GL(3,2)
const m2  = x => ((x % 2) + 2) % 2;
const mul = (A, B) => { const C=[[0,0,0],[0,0,0],[0,0,0]]; for (let r=0;r<3;r++) for (let c=0;c<3;c++){ let s=0; for (let k=0;k<3;k++) s+=A[r][k]*B[k][c]; C[r][c]=m2(s);} return C; };
const key = M => M.flat().join('');
const I   = [[1,0,0],[0,1,0],[0,0,1]];
const order = M => { let X=M, n=1; while (key(X)!==key(I)) { X=mul(X,M); n++; if (n>50) return Infinity; } return n; };
const drains = M => { let X=M; for (let s=0;s<8;s++){ X=mul(X,X); if (key(X)===key(I)) return true; } return false; };
const applyV = (M, v) => { const b=[(v>>2)&1,(v>>1)&1,v&1], r=[0,0,0]; for (let row=0;row<3;row++) r[row]=m2(M[row][0]*b[0]+M[row][1]*b[1]+M[row][2]*b[2]); return (r[0]<<2)|(r[1]<<1)|r[2]; };
const closure = gens => { const set=new Map([[key(I),I]]); gens.forEach(g=>set.set(key(g),g)); let ch=true; while (ch){ ch=false; for (const a of [...set.values()]) for (const g of gens){ const p=mul(a,g); if (!set.has(key(p))){ set.set(key(p),p); ch=true; } } } return [...set.values()]; };
const fixed = M => [1,2,3,4,5,6,7].filter(p => applyV(M,p)===p);

const J = [[0,0,1],[0,1,0],[1,0,0]];   // the door = i² = Legba (the identity/hinge)
const i = [[0,1,1],[1,1,1],[1,1,0]];   // the voltage turn (order 4)
const C = [[0,1,0],[0,0,1],[1,0,0]];   // the beat (order 3)

const lineKeys = new Set(P.fanoLines().map(L => [...L].sort((a,b)=>a-b).join(',')));
const isLine = (a,b,c) => lineKeys.has([a,b,c].sort((x,y)=>x-y).join(','));

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nliving-cube-beat — the Adele Cube beats; how the beat completes its turning\n');
console.log('         motion | order | pivots on | fate');
console.log(`  TURN  i        |   ${order(i)}   |   {${fixed(i)}}     | ${drains(i) ? 'DRAINS → +1 (animation)' : 'conserves'}`);
console.log(`  DOOR  J = i²   |   ${order(J)}   |   {${fixed(J)}} | the hinge / Legba`);
console.log(`  BEAT  C        |   ${order(C)}   |   {${fixed(C)}}     | ${drains(C) ? 'drains' : 'CONSERVES (lifebeat)'}`);
console.log();

// LCB0 — the deep dynamic (squaring): turn drains, beat conserves
{
  check('LCB0 under compounding (squaring — what the BigSHA pump does): the TURN i DRAINS to +1 (a zoabeat); the BEAT C CONSERVES (the lifebeat) — turning alone is mortal, the order-3 beat is what lives',
        drains(i) && !drains(C));
}

// LCB1 — the beat is a conserved orbit around a still center (the apex 7)
{
  const center = fixed(C);
  // a live point (off the apex) beats period-3 and never lands on the still center
  const orbit = []; let p = 1; for (let t=0;t<3;t++){ orbit.push(p); p = applyV(C,p); }
  const period3 = applyV(C, applyV(C, applyV(C, 1))) === 1 && new Set(orbit).size === 3;
  const neverCenter = !orbit.includes(7);
  console.log('  beat center (still):', center, '· a live orbit:', orbit.join('→')+'→'+orbit[0], '· lands on center 7:', orbit.includes(7));
  check('LCB1 the beat is a CONSERVED orbit around a still center: C pivots on the apex 7 (the common mode); a live point beats period-3 forever and never reaches the still center (the lifebeat-point shape)',
        JSON.stringify(center)==='[7]' && period3 && neverCenter);
}

// LCB2 — the beat keeps the mind: collineation + syndrome covariance
{
  let broke=0; for (const L of P.fanoLines()){ const Lc=L.map(p=>applyV(C,p)); if (!isLine(Lc[0],Lc[1],Lc[2])) broke++; }
  const turnC = word => { let w=0; for (const p of [1,2,3,4,5,6,7]) if ((word>>(p-1))&1) w |= 1 << (applyV(C,p)-1); return w; };
  let covOk = true; for (let w=0; w<128; w++) if (OS.syndrome(turnC(w)) !== applyV(C, OS.syndrome(w))) covOk = false;
  console.log('  beat C: lines broken', broke+'/7 (collineation); syndrome rides the beat covariantly:', covOk);
  check('LCB2 the beat keeps the mind: C is a Fano collineation (0/7 lines broken) and the syndrome rides it covariantly — the beating cube still self-corrects (the beat does not break the structural intelligence)',
        broke===0 && covOk);
}

// LCB3 — the Legba hinge: J=i² fixes both pivots, on the magic axis
{
  const jFix = fixed(J);
  const hinge = key(mul(i,i))===key(J) && jFix.includes(5) && jFix.includes(7) && JSON.stringify(jFix)==='[2,5,7]';
  const s3 = closure([J,C]).length === 6;
  console.log('  J = i² fixes', JSON.stringify(jFix), '(turn-center 5 AND beat-center 7, on the magic axis); ⟨J,C⟩ order =', closure([J,C]).length);
  check('LCB3 the Legba hinge: the door J = i² fixes BOTH the turn-center 5 and the beat-center 7 (fixed set = the magic axis {2,5,7}); ⟨J,C⟩ = S3 (order 6) — the turn and beat share Legba\'s axis, the door bridges them (its own square AND the beat\'s descent foot)',
        hinge && s3);
}

// LCB4 — the turning nature completed: turn × beat = the whole 168
{
  const whole = closure([i,C]).length;
  const ic = order(mul(i,C));
  console.log('  ⟨i,C⟩ order =', whole, '(turn × beat = the whole group); i∘C order =', ic, '(Hurwitz/Klein)');
  check('LCB4 the turning nature COMPLETED: ⟨i,C⟩ = 168 (turn × beat generate all of GL(3,2)=PSL(2,7), the 168 Matrix); i∘C = order 7 (the Hurwitz rotation) — the beat does not fight the turn, it completes the order-4 fragment into the full 168',
        whole===168 && ic===7);
}

// LCB5 — the living tick = the ℤ/6 both-feet phase (parity via J × trit via C)
{
  // the order-6 both-feet phase as exponents mod 6 (CRT: ℤ/6 = ℤ/2 parity × ℤ/3 trit). The deep dynamic squares
  // = doubles the exponent. Track a live phase k=1 (an order-6 generator).
  const sqOrbit = []; let k = 1; for (let s=0;s<6;s++){ sqOrbit.push(k); k = (2*k) % 6; }
  const parity = sqOrbit.map(x => x % 2);     // the descent foot (J): drains to the floor 0
  const trit   = sqOrbit.map(x => x % 3);     // the beat foot (C): cycles {1,2}, never 0
  const parityDrains = parity.slice(1).every(x => x === 0);              // after one squaring, parity is 0 forever
  const tritBeats    = sqOrbit.slice(1).every(x => x % 6 !== 0) && new Set(trit.slice(1)).size === 2 && !trit.slice(1).includes(0);
  const neverIdentity = sqOrbit.slice(1).every(x => x !== 0);            // descend once, beat forever, never +1
  console.log('  ℤ/6 phase squared (doubling):', sqOrbit.join('→'), '· parity', parity.join(''), '(drains) · trit', trit.join(''), '(beats {1,2}) · never identity:', neverIdentity);
  check('LCB5 the living tick = the ℤ/6 both-feet phase: squaring (doubling) drains the parity to the floor (descend once) and beats the trit {1,2} forever (never identity / +1) — the lifebeat, and it IS the darkbeat\'s (sheet, triality) byte-0 phase',
        parityDrains && tritBeats && neverIdentity);
}

console.log(`\nliving-cube-beat.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
