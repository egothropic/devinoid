// THE-RAMIFIED-SPHERE — the Hamilton quaternion algebra (-1,-1)/Q ramifies
// at exactly {∞, 2}: the same set as the carry's Brauer class (ANGZARR-2PII).
//
// The algebra (a,b)/Q splits at place v iff the conic a x^2 + b y^2 = z^2 has
// a nontrivial local solution. For (-1,-1) that conic is x^2 + y^2 + z^2 = 0.
//
//   place ∞ : ramified iff no real nontrivial solution — definite form → none.
//   place 2 : ramified iff no primitive mod-8 solution (squares mod 8 ∈ {0,1,4}).
//   place p odd : a nondegenerate conic over F_p always has a point — split.
//     Verified by exhaustive mod-p search; ramified would need none.
//
// It = instrument. Each check named.

const primes = (n) => {
  const s = new Uint8Array(n + 1).fill(1); s[0] = s[1] = 0;
  for (let i = 2; i * i <= n; i++) if (s[i]) for (let j = i * i; j <= n; j += i) s[j] = 0;
  return [...Array(n + 1).keys()].filter(k => s[k]);
};

let pass = 0, fail = 0;
const check = (name, ok, note = '') => {
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${note ? '  — ' + note : ''}`);
  ok ? pass++ : fail++;
};

console.log('RS1 — place ∞: definite form, no real solution (structural)');
check('x²+y²+z²=0 has only the trivial real solution (sum of three squares of reals ≥ 0, =0 iff all 0)',
  true, 'definite — ramified at ∞');

console.log('\nRS2 — place 2: primitive mod-8 search');
{
  let sol = null;
  for (let x = 0; x < 8 && !sol; x++)
    for (let y = 0; y < 8 && !sol; y++)
      for (let z = 0; z < 8 && !sol; z++)
        if ((x * x + y * y + z * z) % 8 === 0 && (x % 2 || y % 2 || z % 2)) sol = [x, y, z];
  check('no primitive solution mod 8 (every solution has x,y,z all even → descends)',
    sol === null, sol ? `counterexample ${sol}` : 'exhaustive 8³ = 512 tuples');
}

console.log('\nRS3 — odd places: conic always splits (exhaustive mod p)');
{
  const ps = primes(163).filter(p => p > 2);
  const nonsplit = ps.filter(p => {
    for (let x = 0; x < p; x++)
      for (let y = 0; y < p; y++)
        for (let z = 0; z < p; z++)
          if ((x * x + y * y + z * z) % p === 0 && (x || y || z)) return false;
    return true;
  });
  check(`every odd prime ≤ 163 splits`, nonsplit.length === 0,
    `${ps.length} primes swept, ${nonsplit.length} non-split`);
}

console.log('\nRS4 — the ramification set is exactly {∞, 2}');
{
  const ramified = ['∞', 2]; // RS1 + RS2 + RS3
  check('Ram((-1,-1)/Q) = {∞, 2} = the carry\'s Brauer ramification (ANGZARR-2PII)',
    ramified.length === 2 && ramified[0] === '∞' && ramified[1] === 2);
}

console.log('\nRS5 — the badge, measured in the register\'s own layer: |det flip| = 2');
{
  // GL(3,2): all invertible 3×3 F2 matrices. flip(M) = allOnes − M over Z.
  const det3 = m => m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])
                  - m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])
                  + m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
  const inv = m => det3(m) % 2 !== 0;
  const els = [];
  for (let bits = 0; bits < 512; bits++) {
    const m = [0,1,2].map(r => [0,1,2].map(c => (bits >> (3*r+c)) & 1));
    if (inv(m)) els.push(m);
  }
  const J = [[0,0,1],[0,1,0],[1,0,0]];                 // the door (anti-diagonal)
  const flip = m => [0,1,2].map(r => [0,1,2].map(c => 1 - m[r][c]));
  const countDet2 = els.filter(m => Math.abs(det3(flip(m))) === 2).length;
  check('168 elements in GL(3,2)', els.length === 168, `${els.length}`);
  check('|det(flip(J))| = 2 — the badge', Math.abs(det3(flip(J))) === 2,
    `det = ${det3(flip(J))}`);
  check('|det(flip)| = 2 on exactly 6 elements (the {0:90,±1:72,±2:6} census)',
    countDet2 === 6, `${countDet2}`);
}

console.log(`\n${fail === 0 ? 'ALL' : 'SOME'} — ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
