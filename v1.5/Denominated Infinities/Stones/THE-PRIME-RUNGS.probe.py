# THE-PRIME-RUNGS.probe.py — the factorial ladder's rungs are prime-indexed
# v_p(n!) = sum_k floor(n/p^k)  (Legendre = (n - s_p(n))/(p-1))
# verified: (a) prime p first appears at rung n=p; (b) v_p(n!)/n -> 1/(p-1).
def vp(n, p):
    s, k = 0, p
    while k <= n:
        s += n // k
        k *= p
    return s

primes = [2, 3, 5, 7, 11, 13]
print('rung n |  v2   v3   v5   v7  v11  v13   <- depth-vector of n!')
for n in [1, 2, 3, 4, 5, 7, 10, 11, 13, 20, 50, 100]:
    print(f'{n:6d} | ' + ' '.join(f'{vp(n,p):4d}' for p in primes))

print('entry rung of p = first n with v_p>0:',
      all(min(n for n in range(1, 300) if vp(n, p)) == p for p in primes))
for p in [2, 3, 5, 7]:
    print(f'p={p}: v_p(n!)/n -> {vp(10**4, p)/10**4:.4f}   (limit 1/(p-1) = {1/(p-1):.4f})')

# the entropy bit: v_p(n!) = exact carry-count when counting 0->n in base p
def carries_counting(n, p):
    d, c = [0] * 16, 0
    for _ in range(n):
        i = 0
        while True:
            d[i] += 1
            if d[i] == p:
                d[i] = 0; c += 1; i += 1
            else:
                break
    return c

ok = all(carries_counting(n, p) == vp(n, p)
         for n in [10, 50, 100, 200] for p in [2, 3, 5])
print('v_p(n!) == carry count (12 points):', ok)
