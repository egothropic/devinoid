// ================================================================
// THE-COMPOSITE-DESCRIPTOR — the full channel stack measured: is
// the descriptor now a unique NAME?
// ---------------------------------------------------------------
// Channels derived so far: linear (syndrome orbit), quadratic
// (host polar vector), signed (rival read-vector). Composed, do
// they resolve the alphabet to injectivity?
//
//   CD1: binary — syndrome+polar+rival resolves 124/128; the 4
//        collisions are ALL orbit-mates (same pattern at two
//        orientations even the pose channel can't separate)
//   CD2: Pauli — syndrome-pair orbit + dual polar resolves
//        16112/16384 = 98.3% of the 4-level alphabet
//   CD3: the marginal ladder — each channel's contribution:
//        binary 10 -> 124 -> 124; Pauli 300 -> 16112
//   CD4: the residual is named — collisions share orbit + polar
//        + rival = pose-blind pairs (identity-wise ambiguous,
//        the honest limit of invariant+variant channels)
//   CD5: the verdict — the descriptor is effectively a unique
//        name; the alphabet question is solved to within a
//        small, characterized residual
// ================================================================
const results = [];
const check = (name, pass, detail) => { results.push({ name, pass });
  console.log((pass ? 'GREEN' : 'RED  ') + '  ' + name + '  ' + detail); };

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
const aCount = f => { let n = 0; for (let a=1;a<=7;a++) for(let b=1;b<=7;b++) for(let c=1;c<=7;c++) if (assoc(f,a,b,c)) n++; return n; };
const alts = []; for (let w = 0; w < (1 << 21); w++) { const f = build(w); if (alternative(f)) alts.push({ w, f }); }
const rivs = alts.filter(s => aCount(s.f) === 72); const r = rivs[0].f;
const rot = i => i === 0 ? 0 : (i % 6) + 1;
const rotMask = m => { let nb = m & 1; for (let i = 1; i <= 6; i++) if (m & (1 << i)) nb |= 1 << rot(i); return nb; };
const orbitOf = S => { const oo = []; let x = S; for (let k = 0; k < 6; k++) { oo.push(x); x = rotMask(x); } return oo; };
const sameOrbit = (S, T) => orbitOf(S).includes(T);
const syn = S => { let s = 0; for (let p = 0; p < 7; p++) if (S & (1 << p)) s ^= (p + 1); return s; };
const synSig = S => orbitOf(S).map(syn).sort((a,b)=>a-b).join(',');
const CONIC = [3,5,6], DOORS = [[1,6,7],[2,5,7],[3,4,7]];
const dot = (u, v) => { let d = 0; for (let k = 0; k < 3; k++) d ^= ((u >> k) & 1) & ((v >> k) & 1); return d; };
const polar = S => { const P = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.push(p);
  let tol = 0; for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) if (dot(P[i], P[j])) tol++;
  return [P.filter(p => CONIC.includes(p)).length, P.includes(7) ? 1 : 0,
    ...DOORS.map(L => L.filter(p => P.includes(p)).length), tol].join(','); };
const density = (f, S) => { const P = []; for (let p = 1; p <= 7; p++) if (S & (1 << (p - 1))) P.push(p);
  let n = 0; for (const a of P) for (const b of P) for (const c of P) if (assoc(f, a, b, c)) n++; return n; };
const rvec = S => orbitOf(S).map(x => density(r, x)).join('/');
const composite = S => synSig(S) + '|' + polar(S) + '|' + rvec(S);

// ---- CD1/CD3/CD4: binary ----
const cls = new Map();
for (let S = 0; S < 128; S++) { const d = composite(S); (cls.get(d) || cls.set(d, []).get(d)).push(S); }
const residual = [...cls.values()].filter(g => g.length > 1);
const allOrbitMates = residual.every(g => g.every(S => sameOrbit(g[0], S)));
const l1 = new Set(), l2 = new Set();
for (let S = 0; S < 128; S++) { l1.add(synSig(S)); l2.add(synSig(S) + '|' + polar(S)); }
check('CD1 binary composite', cls.size === 124,
  `124/128 unique names; ${residual.length} colliding pairs`);
check('CD3 the marginal ladder',
  l1.size === 10 && l2.size === 124 && cls.size === 124,
  `binary: syndrome ${l1.size} -> +polar ${l2.size} -> +rival ${cls.size}`);
check('CD4 the residual is pose-blind orbit-mates',
  residual.length === 4 && allOrbitMates,
  `all ${residual.length} collisions are same-orbit pairs — even the rival ` +
  `pose channel can't separate them; the honest limit is named`);

// ---- CD2: Pauli ----
const synPair = (x, z) => { let sx = 0, sz = 0;
  for (let p = 0; p < 7; p++) { if (x & (1 << p)) sx ^= p + 1; if (z & (1 << p)) sz ^= p + 1; }
  return sx * 8 + sz; };
const synPairSig = (x, z) => { const o = [];
  for (let k = 0; k < 6; k++) { o.push(synPair(x, z)); x = rotMask(x); z = rotMask(z); }
  return o.sort((a,b)=>a-b).join(','); };
const sp = new Set(), spc = new Set();
for (let w = 0; w < 16384; w++) { const x = w & 127, z = (w >> 7) & 127;
  const s = synPairSig(x, z); sp.add(s); spc.add(s + '|' + polar(x) + '|' + polar(z)); }
check('CD2 Pauli composite', sp.size === 300 && spc.size === 16112,
  `Pauli alphabet: orbit ${sp.size} -> + dual polar ${spc.size}/16384 = ` +
  `${(100 * spc.size / 16384).toFixed(1)}% injective`);

// ---- CD5: the verdict ----
check('CD5 the verdict', cls.size === 124 && spc.size === 16112,
  `the descriptor is effectively a unique name: 124/128 binary ` +
  `(residual = pose-blind pairs), 16112/16384 Pauli — the alphabet question is closed`);

const green = results.filter(x => x.pass).length;
console.log(`\n${green === results.length ? 'ALL GREEN' : 'FAILURES PRESENT'} — ${green}/${results.length}`);
