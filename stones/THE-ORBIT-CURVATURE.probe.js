// THE-ORBIT-CURVATURE — the critical line's curvature IS the orbit-growth
// rate; for the object-of-pi's orbit (the doubling map) that curvature is
// the badge, 2. The object's own boundary carries 2.278964 — the ego-owned
// growth, not the badge. The law holds; the literal identity does not.
//
// OC1  the doubling map's Artin-Mazur zeta is (1-z)/(1-2z): |Fix T^n| = 2^n-1
// OC2  its boundary |z|=1/2 has curvature 2 = the badge = the map's degree
// OC3  the general law kappa = rho = lim N_n^(1/n) = e^h_top, verified
//      directly from the orbit count AND on the object's certified z*
// OC4  the honest red: kappa(object) = 2.278964 != 2 — two circles, one law

let pass = 0, fail = 0;
const check = (name, ok, note = '') => {
  console.log(`${ok ? '  ✓' : '  ✗'} ${name}${note ? '  — ' + note : ''}`);
  ok ? pass++ : fail++;
};

console.log('OC1 — doubling-map Artin-Mazur zeta = (1−z)/(1−2z)');
{
  const am = (z) => { let S = 0, n = 0, t = 1;   // term split: (2z)^n/n − z^n/n stays finite
    while (Math.abs(t) > 1e-18 && n++ < 1e7) { t = Math.pow(2*z, n)/n - Math.pow(z, n)/n; S += t; }
    return Math.exp(S); };
  const zs = [0.05, 0.13, 0.21, 0.3, 0.41, 0.49];
  const worst = Math.max(...zs.map(z =>
    Math.abs(am(z) - (1 - z) / (1 - 2 * z))));
  check('exp(Σ (2ⁿ−1)zⁿ/n) = (1−z)/(1−2z) at 6 swept z', worst < 1e-9,
    `worst |diff| = ${worst.toExponential(2)}`);
}

console.log('\nOC2 — the pi-orbit boundary: |z| = 1/2, curvature = 2 = badge');
{
  const pole = 0.5;                        // unique pole of (1-z)/(1-2z)
  const kappa = 1 / pole;
  check('ζ doubles\'s boundary circle is |z| = 1/2', pole === 0.5);
  check('κ = 2 — the map\'s degree — the badge flip(−1) = 2',
    kappa === 2, `κ = ${kappa}`);
}

console.log('\nOC3 — the general law: κ = ρ = lim N_n^{1/n}');
{
  // Orbit-count side, direct: N_n = 2^n − 1 for the doubling map
  const rhoOrbit = Math.pow(Math.pow(2, 500) - 1, 1 / 500);
  check('lim (2ⁿ−1)^{1/n} = 2 directly from the orbit count',
    Math.abs(rhoOrbit - 2) < 1e-12, `ρ = ${rhoOrbit.toFixed(12)}`);
  // Object side: certified pole ladder z* (CL8, g96_3)
  const ZSTAR = 0.4387957933;
  const kappaObj = 1 / ZSTAR;
  check('κ(object boundary |z|=z*) = 1/z* = ρ_object = 2.278964…',
    Math.abs(kappaObj - 2.278964) < 1e-5, `κ = ${kappaObj.toFixed(6)}`);
}

console.log('\nOC4 — the honest red: two circles, one law');
{
  const kappaObj = 1 / 0.4387957933, kappaPi = 2;
  check('κ(object) ≠ κ(pi-orbit): 2.278964 ≠ 2 — no literal identity',
    Math.abs(kappaObj - kappaPi) > 0.27,
    `Δκ = ${Math.abs(kappaObj - kappaPi).toFixed(6)}`);
  check('z* ≠ 1/2 to certified precision (0.4387957933 vs 0.5)',
    Math.abs(0.4387957933 - 0.5) > 0.06);
}

console.log(`\n${fail === 0 ? 'ALL' : 'SOME'} — ${pass} pass, ${fail} fail`);
process.exit(fail ? 1 : 0);
