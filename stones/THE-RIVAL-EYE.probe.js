// ================================================================
// THE-RIVAL-EYE — the sibling channel: the same skeleton read
// through the rival signing, and the what/where split it buys
// ---------------------------------------------------------------
// The vision stack's descriptors ride the octonion signing — the
// invariant channel: orbit signatures answer WHAT (identity,
// rotation-blind by design). The rival signing shares the same
// skeleton (7 Q8, same Fano incidence) and diverges only above
// it — and its defect is DIRECTIONAL: the semi-linear associator
// is confined to cosets of a privileged hyperplane. That makes
// the rival the POSE channel: orientation-sensitive where the
// octonion is orientation-blind.
//
//   RE1: the rival read discriminates inside octonion classes —
//        associator-density classes split into rival subclasses
//        (O=48 -> rival {16,20,32}; O=6 -> {2,6}; O=18 -> {6,10})
//        — two signings, one patch, finer read
//   RE2: the rival read is pose-sensitive — rotated copies of one
//        pattern read differently (0 0 0 6 6 6): the DOF the
//        invariant channel throws away, recovered
//   RE3: the joint census — (syndrome-orbit signature, rival
//        read-vector) resolves the binary alphabet 10 -> 40 classes
//   RE4: the direction atlas — each rival confines its J to
//        cosets of exactly ONE line, and the 112 rivals cover
//        all 7 lines uniformly (16 each): the family is a
//        complete directional compass, not a single axis
//   RE5: the verdict — sibling division of labor on one skeleton:
//        octonion = identity channel (invariant); rival = pose
//        channel (variant); the pairing P(a,b,c)=b.J(a,c) is a
//        context-keyed probe — outer pair keys, middle slot reads
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

// ---- the signing family (as THE-COCYCLE-SPACE) ----
const FANOLINES = [[1,2,3],[1,4,5],[1,6,7],[2,4,6],[2,5,7],[3,4,7],[3,5,6]];
const PAIRS = []; for (let a = 1; a <= 7; a++) for (let b = a + 1; b <= 7; b++) PAIRS.push([a, b]);
const mul = (a, b) => a === 0 ? b : b === 0 ? a : a ^ b;
const build = bits => { const sigma = {};
  for (let a = 1; a <= 7; a++) sigma[a * 8 + a] = -1;
  PAIRS.forEach(([a, b], i) => { const s = (bits >> i) & 1 ? -1 : 1;
    sigma[a * 8 + b] = s; sigma[b * 8 + a] = -s; });
  return (a, b) => a === 0 || b === 0 ? 1 : sigma[a * 8 + b]; };
const assoc = (f, a, b, c) => f(a, b) * f(mul(a, b), c) !== f(a, mul(b, c)) * f(b, c);
const alternative = f => { for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++)
    if (assoc(f, a, a, b) || assoc(f, a, b, b) || assoc(f, a, b, a)) return false; return true; };
const aCount = f => { let n = 0; for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) for (let c = 1; c <= 7; c++) if (assoc(f, a, b, c)) n++; return n; };
const alts = []; for (let w = 0; w < (1 << 21); w++) { const f = build(w); if (alternative(f)) alts.push({ w, f }); }
const octs = alts.filter(s => aCount(s.f) === 168), rivs = alts.filter(s => aCount(s.f) === 72);
const o = octs[0].f, r = rivs[0].f;

// ---- the two reads ----
const density = (f, S) => { const pts = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) pts.push(p);
  let n = 0; for (const a of pts) for (const b of pts) for (const c of pts) if (assoc(f, a, b, c)) n++; return n; };
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << rot(i); return nb; };
const orbitOf = S => { const oo = []; let x = S; for (let k = 0; k < 6; k++) { oo.push(x); x = rotMask(x); } return oo; };

// ---- RE1: discrimination inside octonion classes ----
const byO = {};
for (let S = 0; S < 128; S++) { const O = density(o, S); (byO[O] = byO[O] || new Set()).add(density(r, S)); }
const splits = Object.values(byO).filter(s => s.size > 1).length;
check('RE1 finer inside', splits >= 5,
  `${splits} of ${Object.keys(byO).length} octonion-density classes split under the rival read ` +
  `(O=48 -> {${[...byO[48]].sort((a,b)=>a-b)}})`);

// ---- RE2: pose sensitivity ----
const poseCases = [0b0101010, 0b1000011, 0b0010111].map(S => orbitOf(S).map(x => density(r, x)));
const varies = poseCases.map(v => new Set(v).size > 1);
check('RE2 pose channel',
  varies[0] && varies[1] && varies[2],
  `orbit reads vary under rotation: ${poseCases.map(v => '{' + v.join(',') + '}').join(' ')} — pose recovered`);

// ---- RE3: the joint census (descriptor = syndrome-orbit signature) ----
const coordOf = p => p + 1;
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= coordOf(p); return s; };
const synOnly = new Set(), joint = new Set();
for (let S = 0; S < 128; S++) {
  const orb = orbitOf(S);
  const synSig = orb.map(syn).sort((a, b) => a - b).join(',');
  synOnly.add(synSig);
  joint.add(synSig + '::' + orb.map(x => density(r, x)).join('/')); }
check('RE3 joint census',
  synOnly.size === 10 && joint.size === 40,
  `binary alphabet: syndrome-orbit alone ${synOnly.size} classes; ` +
  `joint with rival read-vector ${joint.size} — 4x finer`);

// ---- RE4: the direction atlas — each rival carries ONE privileged line,
//      and the family covers all 7 uniformly (16 signings each) ----
const Jfit = s => { const nz = [];
  for (let a = 1; a <= 7; a++) for (let c = 1; c <= 7; c++) {
    let m = 0; for (let b = 1; b <= 7; b++) if (assoc(s.f, a, b, c)) m |= b;
    if (m) nz.push([a, c]); }
  return FANOLINES.map(L => { const H = new Set([0, ...L]);
    return nz.every(([a, c]) => H.has(a) === H.has(c)); }); };
const perLine = FANOLINES.map(() => 0);
for (const s of rivs) { const fits = Jfit(s);
  if (fits.filter(Boolean).length === 1) perLine[fits.findIndex(Boolean)]++; }
check('RE4 the direction atlas',
  perLine.every(n => n === 16),
  `each rival confines J to cosets of exactly ONE line; the 112 split ` +
  `${perLine.join('+')} = all 7 directions x 16 signings — a complete compass`);

// ---- RE5: the verdict ----
check('RE5 sibling division of labor',
  splits >= 5 && varies.every(Boolean) && joint.size === 40,
  `one skeleton, two signings: octonion reads WHAT (invariant identity), ` +
  `rival reads WHERE (orientation + finer texture); P(a,b,c)=b.J(a,c) is a context-keyed probe`);

const green = results.filter(x => x.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
