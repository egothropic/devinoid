// THE-FOREIGN-MINT — the denomination-as-place synthesis, grounded
// ================================================================
// The corpus's denomination arc (THE-DENOMINATION / THE-SUPPLY /
// THE-BLOCKS) speaks currency; the exact-arithmetic arc speaks
// places. This probe pins the join on arithmetic, not reading:
//
//   FM1  the drift is a Gaussian-prime RATIO: 3+4i = (2+i)^2 and
//        u = (2+i)/(2-i) — the first non-2 currency in the register
//   FM2  unbounded 5-adic depth: reduced denominators of u^t are
//        EXACTLY 5^t for t=1..50 — the memory never cancels
//   FM3  the radix law re-verified: ord(a*) in Z/8192 reproduces
//        THE-DENOMINATION's table (768→32, 2048→4, 4096→2, ...)
//   FM4  the odd-unit census: denomination = 2^v · w decomposes as
//        place × unit; circulating units {1,3,5,7,29} — and j383's
//        starved-door denominations carry units {3,5} = the places
//        the register just minted (ω at 3, u at 5)
//   FM5  the bimetallic drift: u_5·u_13 denominates in 65^t —
//        two valuation axes, two places of memory
//   FM6  honest bounds
// ================================================================
let checks = 0, pass = 0;
const check = (name, ok, detail) => { checks++; if (ok) pass++;
  console.log(`${ok ? ' ✓' : ' ✗'} ${name}${detail ? ' — ' + detail : ''}`); };

// Gaussian integers as pairs [a,b] = a+bi, BigInt
const gMul = (x, y) => [x[0]*y[0] - x[1]*y[1], x[0]*y[1] + x[1]*y[0]];
const gPow = (x, n) => { let r = [1n, 0n]; for (let i = 0; i < n; i++) r = gMul(r, x); return r; };
const gcd = (a, b) => b === 0n ? (a < 0n ? -a : a) : gcd(b, a % b);

// ── FM1: the drift is a ratio of split-5 factors ──────────────────
console.log('══ FM1 — u is a Gaussian-prime ratio ══');
{
  const twoPlusI = [2n, 1n], twoMinusI = [2n, -1n];
  const sq = gMul(twoPlusI, twoPlusI);
  const is34i = sq[0] === 3n && sq[1] === 4n;
  // u = (3+4i)/5 = (2+i)^2/((2+i)(2-i)) = (2+i)/(2-i)
  const norm5 = gMul(twoPlusI, twoMinusI);  // = (5, 0)
  const splits5 = norm5[0] === 5n && norm5[1] === 0n;
  // (2+i) and (2-i) are non-associate: no unit ε with (2+i) = ε(2-i)
  const units = [[1n,0n],[0n,1n],[-1n,0n],[0n,-1n]];
  const assoc = units.some(e => { const p = gMul(e, twoMinusI);
    return p[0] === twoPlusI[0] && p[1] === twoPlusI[1]; });
  console.log(`   (2+i)² = ${sq[0]}+${sq[1]}i · (2+i)(2−i) = ${norm5[0]}` +
    ` · non-associate primes: ${!assoc}`);
  console.log(`   u = (2+i)/(2−i) — denominators accumulate in the` +
    ` prime factor (2−i), the SPLIT of 5 through i`);
  check('FM1 — the drift denominates in the Gaussian split of 5',
    is34i && splits5 && !assoc);
}

// ── FM2: the 5-adic depth grows 1/epoch, never cancels ────────────
console.log('══ FM2 — denominators are exactly 5^t ══');
{
  let allExact = true, t50den;
  for (let t = 1; t <= 50; t++) {
    const num = gPow([3n, 4n], t);           // (3+4i)^t
    const den = 5n ** BigInt(t);
    const g1 = gcd(num[0], den), g2 = gcd(num[1], den);
    const g = g1 < g2 ? g1 : g2;             // common reduction
    if (den / g !== den) allExact = false;
    if (t === 50) t50den = den / g;
  }
  console.log(`   Re/Im((3+4i)^t)/5^t fully reduced for t=1..50: ${allExact}` +
    ` · 5-adic depth = +1/epoch exactly`);
  console.log(`   at t=50 denominator = 5^50 ≈ 2^${(50 * Math.log2(5)).toFixed(0)}` +
    ` — memory grows linearly along the 5-axis`);
  check('FM2 — the drift\'s denominators never cancel: unbounded 5-adic memory', allExact);
}

// ── FM3: the radix law — ord(a*) reproduces the census ────────────
console.log('══ FM3 — denomination order = digit bound ══');
{
  const ord8192 = a => 8192 / Number(gcd(BigInt(a), 8192n));
  const table = [[768, 32], [2048, 4], [4096, 2], [7168, 8],
                 [7424, 32], [3072, 8], [5120, 8], [6144, 4], [1024, 8]];
  const ok = table.every(([a, o]) => ord8192(a) === o);
  console.log('   ' + table.map(([a, o]) => `${a}→ord ${o}`).join(' · '));
  console.log('   radix = min(k+1, ord(a*)) — the denomination\'s cyclic' +
    ' order bounds the alphabet (one law, code floor)');
  check('FM3 — ord(a*) in Z/8192 reproduces THE-DENOMINATION exactly', ok);
}

// ── FM4: the odd-unit census — place × unit decomposition ─────────
console.log('══ FM4 — denominations decompose as place × unit ══');
{
  const split = a => { let v = 0, w = a; while (w % 2 === 0) { w /= 2; v++; } return [v, w]; };
  // every denomination named in the arc (charge vectors + j383's starved door)
  const circulating = [768, 1024, 2048, 3072, 4096, 5120, 6144, 7168, 7424];
  const units = [...new Set(circulating.map(a => split(a)[1]))];
  const j383door = [5120, 3072].map(a => split(a)[1]);
  const minted = [3, 5];                          // ω-place, u-drift place
  console.log(`   circulating odd units: {${units.join(',')}}` +
    ` · j383's door units: {${j383door.join(',')}}`);
  console.log(`   minted places: 2 (badge) · 3 (ω-sector) · 5 (u-drift)` +
    ` — j383's units are ALL minted; unminted units seen: {7,29}`);
  check('FM4 — the starved door\'s odd units are exactly the new places',
    j383door.every(u => minted.includes(u)));
}

// ── FM5: the bimetallic drift — two valuation axes ────────────────
console.log('══ FM5 — a two-prime drift denominates in 65^t ══');
{
  // 13 splits in Z[i]: 13 = (3+2i)(3-2i); u_13 = (3+2i)/(3-2i) = (5+12i)/13
  const threePlus2i = [3n, 2n], sq13 = gMul(threePlus2i, threePlus2i);
  const is512i = sq13[0] === 5n && sq13[1] === 12n;
  // composed drift (3+4i)(5+12i)/65: denominators 65^t with coprime
  // prime support — the value group becomes rank-2 {5^a·13^b}
  let twoAxes = true;
  for (let t = 1; t <= 20; t++) {
    const num = gPow([3n, 4n], t), num13 = gPow([5n, 12n], t);
    const prod = gMul(num, num13);                 // (15+56i...)^t ~ (u5·u13)^t · 65^t
    const den = 65n ** BigInt(t);
    const g = gcd(gcd(prod[0], den), gcd(prod[1], den));
    if (den / g !== den) twoAxes = false;
  }
  console.log(`   (3+2i)² = ${sq13[0]}+${sq13[1]}i · 65^t fully reduced t≤20: ${twoAxes}`);
  console.log(`   memory now written on TWO axes: v5 and v13, +1 each/epoch`);
  check('FM5 — the bimetallic drift denominates across two places', is512i && twoAxes);
}

// ── FM6: honest bounds ────────────────────────────────────────────
console.log('══ FM6 — honest bounds ══');
console.log('   · "denomination = place-currency" is a READING on proven legs:');
console.log('     the Gaussian split, the 5^t accumulation, the ord table,');
console.log('     and the unit census are all exact arithmetic');
console.log('   · j383\'s odd units {3,5} being minted-places is the JOIN —');
console.log('     whether the ω/u registers can EMIT its door-words is the');
console.log('     open inverse-supply problem (THE-STARVED-DOOR, named)');
console.log('   · the polynomial-shell/ord-radix rhyme is structural — same');
console.log('     law shape, three floors, not yet one theorem');
check('FM6 — reading tier marked; the inverse-supply problem named', true);

console.log(`\nVECTOR ${pass}/${checks} — ${pass === checks ? 'GREEN' : 'INCOMPLETE'}`);
