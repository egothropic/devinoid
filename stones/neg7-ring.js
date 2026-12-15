// ================================================================
// neg7-ring.js — exact arithmetic in Q(sqrt(-7)) (NEW ORGAN)
// ---------------------------------------------------------------
// The priced extension: GL(3,2)'s conjugate irreps 3 and 3-bar live
// here — the class algebra's own spectrum demands it (x^2+8x+128's
// roots are -4+-4*sqrt(-7)). Q(sqrt-7) is NOT in the corpus's ring:
// Q(zeta_8)'s quadratic subfields are Q(sqrt2), Q(i), Q(sqrt-2).
// Elements: {a,b,d} = (a + b*sqrt(-7))/d — BigInt throughout.
// w = sqrt(-7): w^2 = -7. conj: b -> -b. norm(x) = x*conj(x) in Q.
//   mk, add, neg, mul, scale, conj, eq, val, norm
// ================================================================
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b;
  while (b) { [a, b] = [b, a % b]; } return a; };
const mk = (a, b, d) => { a = BigInt(a); b = BigInt(b); d = BigInt(d);
  if (d < 0n) { a = -a; b = -b; d = -d; }
  const g = gcd(gcd(a < 0n ? -a : a, b < 0n ? -b : b), d);
  return g > 1n ? { a: a / g, b: b / g, d: d / g } : { a, b, d }; };
const add = (x, y) => mk(x.a * y.d + y.a * x.d, x.b * y.d + y.b * x.d, x.d * y.d);
const neg = x => mk(-x.a, -x.b, x.d);
const sub = (x, y) => add(x, neg(y));
const mul = (x, y) => mk(x.a * y.a - 7n * x.b * y.b, x.a * y.b + x.b * y.a, x.d * y.d);
const scale = (x, num, den) => mul(x, mk(num, 0, den));           // by a rational num/den
const conj = x => mk(x.a, -x.b, x.d);
const norm = x => mk(x.a * x.a + 7n * x.b * x.b, 0, x.d * x.d);   // x*conj(x) = (a^2+7b^2)/d^2 in Q
const eq = (x, y) => { const d = sub(x, y); return d.a === 0n && d.b === 0n; };
const val = x => ({ re: Number(x.a) / Number(x.d), im: Number(x.b) / Number(x.d) * Math.sqrt(7) });
const q = (num, den) => mk(num, 0, den || 1);                      // embed Q
const ZERO = mk(0, 0, 1), ONE = mk(1, 0, 1);
const SQN7 = mk(0, 1, 1);                                          // sqrt(-7) itself

module.exports = { mk, add, neg, sub, mul, scale, conj, norm, eq, val, q, ZERO, ONE, SQN7, gcd };
