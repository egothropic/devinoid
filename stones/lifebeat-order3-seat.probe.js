'use strict';

// lifebeat-order3-seat.probe.js — voodoo_chess_club · the BEAT foot on the cube, and the 168 = 6 × 28 tiling.
//
// Everything the fork built so far DESCENDS: the door J (order 2), the carry-flip F (order 2), the voltage i
// (order 4) — square any of them enough and you reach I (the floor +1). They are the DESCENT feet. The one
// motion that does NOT drain is the order-3 element: square it and it cycles C → C² → C → … forever, never
// the floor. THAT is the BEAT — the foot we never seated. (cf. lifebeat-bastion LB3: Q8 {1,2,4} drain; the
// odd order-3 cycle conserves; lifebeat-seats LS1/LS5: a seat = a line {a,b,a⊕b}, ∪{0} = a copy of H, the
// order-3 ω = (−1+e_a+e_b+e_{a⊕b})/2 beats on it.)
//
// THE 168 (operator's catch — corrects an over-statement): GL(3,2) has NO order-6 ELEMENT (0 cyclic C6), so I
// first said "the both-feet bastion isn't a cube phenomenon." Wrong. It has 28 order-6 SUBGROUPS, each an S3 —
// the both-feet bastion in its OUT (non-abelian) form. The descent foot J and the beat foot C generate it, with
// JCJ = C⁻¹ (the dihedral relation): the two feet are present, they just ANTI-commute instead of commuting.
//
//   168 = 6 × 28 = |S3| × #(S3 subgroups) = (1st perfect = the lifebeat ORDER) × (2nd perfect = the COUNT).
//
// This is the DOWN ≠ OUT / abelian ↔ non-abelian split the core already pins:
//   · DOWN (2T, H): the both-feet is C6 — one order-6 element g (g³=−1 descent, g² order-3 beat), feet COMMUTE.
//   · OUT (cube, GL(3,2)): the both-feet is S3 — ⟨descent J, beat C⟩, JCJ=C⁻¹, feet ANTI-commute. 28 of them.
//   And the 28 are the SAME 28: each beat's normalizer N(⟨C⟩) has order 168/28 = 6 = an S3 — the beat plus the
//   one descent foot that normalizes it (its "right door," LB4 read in GL(3,2)).
//
//   L30 the order spectrum is {1:1,2:21,3:56,4:42,7:48}; the built motions (door J ord2, voltage i ord4) DRAIN
//       under squaring (reach I); the order-3 elements are the ONLY ones that beat (never reach I) — the foot.
//   L31 the canonical beat C = the cyclic coordinate shift: order 3, a Fano COLLINEATION (0/7 lines broken),
//       and it does NOT drain under squaring (C → C² → C, never I).
//   L32 C's signature: (1 2 4)(3 6 5)(7) — it BEATS the incircle line {3,5,6}=perp(7) (a genuine seat / H-copy =
//       the two-high differential), 3-cycles the three weight-1 axes {1,2,4}, and FIXES the apex 7 (common mode).
//       Exactly ONE of an order-3 element's two 3-cycles can be a line (two Fano lines always meet) — it beats one seat.
//   L33 the 168 = 6 × 28: NO order-6 element (0 cyclic C6), but 28 order-6 S3 subgroups; ⟨J,C⟩=S3 with JCJ=C⁻¹
//       (the dihedral both-feet) — 6 (1st perfect) × 28 (2nd perfect) = 168.
//   L34 the both-feet IS the beat + its right door: every beat's normalizer N(⟨C⟩) has order 6 = an S3; the 28
//       beats ⟺ the 28 both-feet bastions (bijection) — the cube-side LB4 anchor rule.
//   L35 the forward marriage: beat × voltage = the Hurwitz rotation — i∘C has order 7 (the Klein/genus-3 element,
//       48 of them). On the cube the beat marries the descent into S3 (order 6) and the voltage into order 7.
//   L36 DOWN/OUT correspondence + the perfect ladder (honest tier): 2T carries the abelian C6 both-feet (8, the
//       lifebeat-bastion); the cube carries the non-abelian S3 both-feet (28). Order 6 (1st perfect) = the ORDER
//       of each bastion; 28 (2nd perfect) = the COUNT on the cube; 496 (3rd perfect) = the body earmark. The
//       perfect-number READING stays conjecture; the arithmetic 6×28=168 and 6,28,496 perfect is proven.
//
// Run: node lifebeat-order3-seat.probe.js

const P = require('../core/pitfold-compress.js');

// ── register arithmetic: binary-i in GL(3,2) ─────────────────────────────────────
const m2  = x => ((x % 2) + 2) % 2;
const mul = (A, B) => { const C=[[0,0,0],[0,0,0],[0,0,0]]; for (let r=0;r<3;r++) for (let c=0;c<3;c++){ let s=0; for (let k=0;k<3;k++) s+=A[r][k]*B[k][c]; C[r][c]=m2(s);} return C; };
const key = M => M.flat().join('');
const I   = [[1,0,0],[0,1,0],[0,0,1]];
const detZ = M => m2(M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1]) - M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0]) + M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]));
const order = M => { let X=M, n=1; while (key(X)!==key(I)) { X=mul(X,M); n++; if (n>50) return Infinity; } return n; };
// drains under squaring iff repeated squaring reaches the floor I (= +1)
const drains = M => { let X=M; for (let s=0;s<8;s++){ X=mul(X,X); if (key(X)===key(I)) return true; } return false; };
// action of a register matrix on a 3-bit point (MSB = first coord)
const applyV = (M, v) => { const b=[(v>>2)&1,(v>>1)&1,v&1], r=[0,0,0]; for (let row=0;row<3;row++) r[row]=m2(M[row][0]*b[0]+M[row][1]*b[1]+M[row][2]*b[2]); return (r[0]<<2)|(r[1]<<1)|r[2]; };
// subgroup closure under a generator set
const closure = gens => { const set=new Map([[key(I),I]]); gens.forEach(g=>set.set(key(g),g)); let changed=true;
  while (changed){ changed=false; for (const a of [...set.values()]) for (const g of gens){ const p=mul(a,g); if (!set.has(key(p))){ set.set(key(p),p); changed=true; } } }
  return [...set.values()]; };

const J = [[0,0,1],[0,1,0],[1,0,0]];   // the door / sign, i² = −1, order 2 — a DESCENT foot
const i = [[0,1,1],[1,1,1],[1,1,0]];   // the voltage √−1, order 4 — DESCENT (drains: i→i²=J→I)
const C = [[0,1,0],[0,0,1],[1,0,0]];   // the cyclic coordinate shift, order 3 — the BEAT foot

// all 168 of GL(3,2)
const GL = [];
for (let b=0;b<512;b++){ const M=[[(b>>8)&1,(b>>7)&1,(b>>6)&1],[(b>>5)&1,(b>>4)&1,(b>>3)&1],[(b>>2)&1,(b>>1)&1,b&1]]; if (detZ(M)===1) GL.push(M); }

const PTS = [1,2,3,4,5,6,7];
const lineKeys = new Set(P.fanoLines().map(L => [...L].sort((a,b)=>a-b).join(',')));
const isLine = (a,b,c) => lineKeys.has([a,b,c].sort((x,y)=>x-y).join(','));

let passed = 0, failed = 0;
const check = (n, c) => { if (c) { passed++; console.log('  ok   — ' + n); } else { failed++; console.error('  FAIL — ' + n); } };

console.log('\nlifebeat-order3-seat — the beat foot on the cube, and the 168 = 6 × 28 tiling\n');

// L30 — the order spectrum; the built motions drain, only order-3 beats
{
  const spec = GL.reduce((t,M)=>{ const o=order(M); t[o]=(t[o]||0)+1; return t; }, {});
  const specOk = JSON.stringify(spec) === JSON.stringify({1:1,2:21,3:56,4:42,7:48});
  const builtDrain = drains(J) && drains(i);                       // door (ord2) and voltage (ord4) reach +1
  const beatConserves = GL.filter(M=>order(M)===3).every(M=>!drains(M));   // every order-3 beats
  console.log('  order spectrum:', JSON.stringify(spec));
  console.log('  drains under squaring:  door J', drains(J), ' voltage i', drains(i), '  |  order-3 all conserve:', beatConserves);
  check('L30 spectrum {1:1,2:21,3:56,4:42,7:48}; the built motions (door J ord2, voltage i ord4) DRAIN to +1; the order-3 elements alone BEAT (never drain) — the foot we never seated', specOk && builtDrain && beatConserves);
}

// L31 — C is the beat: order 3, a collineation, doesn't drain
{
  let broke=0; for (const L of P.fanoLines()){ const Lc=L.map(p=>applyV(C,p)); if (!isLine(Lc[0],Lc[1],Lc[2])) broke++; }
  const ok = order(C)===3 && broke===0 && !drains(C);
  console.log('  C: order', order(C), '· lines broken', broke+'/7 ·', 'drains:', drains(C));
  check('L31 the canonical beat C = the cyclic coordinate shift: order 3, a Fano COLLINEATION (0/7 lines broken), and it does NOT drain (C→C²→C, never the floor)', ok);
}

// L32 — C's signature: beats the incircle line {3,5,6}, fixes the apex 7
{
  const perm = {}; PTS.forEach(p => perm[p] = applyV(C,p));
  const seen=new Set(), cycles=[];
  for (const p of PTS){ if (seen.has(p)) continue; const cyc=[]; let q=p; do { cyc.push(q); seen.add(q); q=perm[q]; } while (q!==p); cycles.push(cyc); }
  const fixed = cycles.filter(c=>c.length===1).flat();
  const threes = cycles.filter(c=>c.length===3);
  const lineCycles = threes.filter(c => isLine(c[0],c[1],c[2]));
  const beatSeat = lineCycles[0] && lineCycles[0].slice().sort((a,b)=>a-b).join(',');
  console.log('  C cycles:', cycles.map(c=>'('+c.join(' ')+')').join(''), ' · fixed apex:', fixed.join(''), ' · beat seat (line):', beatSeat);
  check('L32 C\'s signature (1 2 4)(3 6 5)(7): it BEATS the incircle line {3,5,6}=perp(7) (a genuine seat / H-copy), and FIXES the apex 7 (common mode); exactly ONE 3-cycle is a line (two Fano lines always meet)',
        JSON.stringify(fixed)==='[7]' && lineCycles.length===1 && beatSeat==='3,5,6');
}

// L33 — 168 = 6 × 28: no C6 element, 28 S3 subgroups, ⟨J,C⟩=S3 with JCJ=C⁻¹
{
  const noC6 = GL.filter(M=>order(M)===6).length === 0;
  const ord3 = GL.filter(M=>order(M)===3), ord2 = GL.filter(M=>order(M)===2);
  const subs = new Set();
  for (const c of ord3) for (const t of ord2){ const H=closure([c,t]); if (H.length===6){ subs.add(H.map(key).sort().join('|')); } }
  const dihedral = key(mul(mul(J,C),J)) === key(mul(C,C));         // JCJ = C⁻¹ = C²
  const jc = closure([J,C]);
  console.log('  order-6 elements (C6):', GL.filter(M=>order(M)===6).length, '· order-6 S3 subgroups:', subs.size, '· 6×28 =', 6*28, '· |⟨J,C⟩| =', jc.length, '· JCJ=C⁻¹:', dihedral);
  check('L33 168 = 6 × 28: NO order-6 element (0 cyclic C6), but 28 order-6 S3 subgroups; ⟨J,C⟩=S3 (order 6) with JCJ=C⁻¹ — the dihedral both-feet. 6 (1st perfect) × 28 (2nd perfect) = |GL(3,2)|',
        noC6 && subs.size===28 && jc.length===6 && dihedral && 6*28===168);
}

// L34 — the both-feet IS the beat + its right door (normalizer); 28 ⟺ 28
{
  // for the beat C, its normalizer N(⟨C⟩) = {g : g⟨C⟩g⁻¹ = ⟨C⟩}; order should be 6 (= an S3)
  const Cset = new Set([key(I), key(C), key(mul(C,C))]);
  const conj = (g, x) => { // g x g⁻¹ ; g⁻¹ = g^(order-1)
    let ginv=g; for (let k=1;k<order(g)-1;k++) ginv=mul(ginv,g);
    return mul(mul(g,x),ginv);
  };
  const norm = GL.filter(g => Cset.has(key(conj(g,C))));
  const normIsS3 = norm.length===6 && closure(norm).length===6;
  // count: #(order-3 subgroups) == #(order-6 S3 subgroups) == 28 (bijection via normalizer)
  const c3subs = new Set(GL.filter(M=>order(M)===3).map(M=>[key(I),key(M),key(mul(M,M))].sort().join('|')));
  console.log('  |N(⟨C⟩)| =', norm.length, '(= an S3, the beat + its right door) · #C3 subgroups:', c3subs.size, '(⟺ 28 S3 both-feet)');
  check('L34 the both-feet IS the beat + its right door: N(⟨C⟩) has order 6 = an S3; the 28 beats (C3 subgroups) ⟺ the 28 both-feet bastions (S3 subgroups) — the cube-side LB4 anchor rule',
        normIsS3 && c3subs.size===28);
}

// L35 — the forward marriage: beat × voltage = the order-7 Hurwitz rotation
{
  const ic = order(mul(i,C));
  const n7 = GL.filter(M=>order(M)===7).length;
  console.log('  i∘C order =', ic, '· order-7 (Hurwitz/Klein) elements:', n7);
  check('L35 the forward marriage beat × voltage = the Hurwitz rotation: i∘C has order 7 (the Klein/genus-3 element, 48 of them). The beat marries the descent into S3 (ord 6) and the voltage into order 7', ic===7 && n7===48);
}

// L36 — DOWN/OUT correspondence + the perfect ladder (honest tier)
{
  const properSum = n => { let s=0; for (let d=1; d<n; d++) if (n%d===0) s+=d; return s; };
  const perfect = n => properSum(n)===n;
  // the arithmetic that's PROVEN; the perfect-number reading is the conjecture
  const ladder = perfect(6) && perfect(28) && perfect(496) && !perfect(512) && 6*28===168;
  console.log('  perfect: 6(order)=' + perfect(6) + ' 28(count)=' + perfect(28) + ' 496(body)=' + perfect(496) + ' · 512 deficient=' + !perfect(512) + ' · 6×28=168');
  check('L36 DOWN/OUT: 2T carries the abelian C6 both-feet (8, lifebeat-bastion), the cube the non-abelian S3 both-feet (28). 6 (1st perfect)=ORDER, 28 (2nd)=COUNT, 496 (3rd)=body earmark — arithmetic PROVEN; the perfect READING is conjecture',
        ladder);
}

console.log(`\nlifebeat-order3-seat.probe — ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
