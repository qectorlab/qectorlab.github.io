# Why belief propagation breaks at 38.12, and how to avoid it

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184)

Two libraries implement the same algorithm, belief propagation followed by OSD. Run on the same shots of the same code, they should fail the same shots. On the `[[144,12,12]]` gross code they did not: QECTOR Mega failed fewer shots than `ldpc 2.4.1` in 12 comparisons out of 12.

The cause is not a cleverer algorithm. It is one line of floating-point arithmetic. If belief propagation and OSD are new to you, read [BP-OSD for qLDPC codes](/blog/05BpOsdQldpc/) first.

## 1. The formula that loses information

Belief propagation passes messages between checks and qubits. Each message is a number $x$ that says how confident the sender is: large and positive means "almost certainly no error here". The textbook rule for the message a check sends is

$$
m = 2 \tanh^{-1}\!\left(\prod_i \tanh\!\left(\frac{x_i}{2}\right)\right),
$$

a product over the messages $x_i$ the check received from its other qubits.

Now look at what a computer does with $\tanh(x/2)$ when $x$ is large. The true value is just below 1. A 64-bit floating-point number has 53 bits of precision, so once the gap to 1 is smaller than $2^{-54}$, the result is rounded to exactly `1.0`. That happens for every

$$
x > \ln(2^{55} - 1) \approx 38.12.
$$

From there the damage follows in three steps:

1. Every confident input gives $\tanh(x/2) = 1.0$, so the product is exactly `1.0`.
2. $\tanh^{-1}(1.0)$ is $+\infty$.
3. The next step subtracts two such messages. $\infty - \infty$ is "not a number", and it spreads through the graph.

A message of 38 is not exotic. On a code like the gross code, where each check touches six qubits, confident messages pass that value within a few iterations.

## 2. The same rule, written so that it cannot saturate

The rule can be rewritten with the function

$$
\phi(x) = -\ln \tanh\!\left(\frac{x}{2}\right).
$$

It has a convenient property: applying it twice gives back $x$. With it, the check rule becomes a sum instead of a product:

$$
2 \tanh^{-1}\!\left(\prod_i \tanh\!\left(\frac{x_i}{2}\right)\right) = \phi\!\left(\sum_i \phi(x_i)\right).
$$

The two sides are mathematically equal. Numerically they behave very differently. For large $x$, $\phi(x) \approx 2e^{-x}$: a tiny number, but one that a computer represents accurately. A sum of tiny numbers stays accurate. Nothing approaches 1 from below, so nothing rounds to 1.

QECTOR Mega evaluates the rule in this form, with $\phi$ read from a table:

- the interpolation error is at most $4 \times 10^{-7}$;
- $\phi(x)$ is taken as 0 from $x = 25$ on;
- outputs are capped at $10^6$.

Every message therefore stays finite. A check whose inputs are all very confident sends a very confident, finite message.

## 3. What it changed

On the gross code at physical error rates of 5 %, 6 % and 7 %, with 20,000 shots per point and both libraries decoding the same shots:

- QECTOR Mega failed fewer shots than `ldpc 2.4.1` in **12 of 12** comparisons. The paired test statistic ranged from $z = -3.30$ to $z = -8.00$.
- A second, independent run gave 12 of 12 again, with $z = -4.13$ to $z = -8.43$.

A direct probe shows the mechanism. On 3,000 shots at 6 %, belief propagation alone converged on 2,589 shots in QECTOR Mega and 2,577 in `ldpc`. On the 16 shots where only QECTOR Mega converged, the final values in `ldpc` were infinite or "not a number" on 11.

The finding was reported to the `ldpc` project as issue `quantumgizmos/ldpc#126`.

Speed is a separate comparison: on surface codes up to $d = 9$, BP-OSD ran 2.0 to 2.5 times faster than `ldpc` at order 0, and 2.5 to 5.3 times faster with the order-4 combination sweep.

## 4. Try it on the gross code

The package has no generator for the gross code, so this example builds its X-type check matrix directly. The `[[144,12,12]]` code of Bravyi et al. (2024) is the bivariate bicycle code with $\ell = 12$, $m = 6$, $A = x^3 + y + y^2$ and $B = y^3 + x + x^2$, where $x$ and $y$ are cyclic shifts of sizes 12 and 6.

```python
import numpy as np
import qector_mega as qm

l, m = 12, 6
x = np.kron(np.roll(np.eye(l, dtype=int), 1, axis=1), np.eye(m, dtype=int))
y = np.kron(np.eye(l, dtype=int), np.roll(np.eye(m, dtype=int), 1, axis=1))
power = np.linalg.matrix_power
A = (power(x, 3) + y + power(y, 2)) % 2
B = (power(y, 3) + x + power(x, 2)) % 2
H = np.hstack([A, B]).astype(np.uint8)  # 72 X-type checks on 144 qubits
checks = [np.flatnonzero(row).tolist() for row in H]

# Orders 0 to 4 need no licence key; orders 5 to 8 use qldpc_advanced.
dec = qm.BPOSDDecoder(
    checks, n_qubits=144, error_rate=0.05, osd_order=4, osd_method="osd_cs"
)

rng = np.random.default_rng(7)
error = (rng.random(144) < 0.05).astype(np.uint8)
syndrome = (H @ error) % 2
corr = np.asarray(dec.decode(syndrome), dtype=np.uint8)
assert np.array_equal((H @ corr) % 2, syndrome)
print("error weight", int(error.sum()), "| correction weight", int(corr.sum()))
```

With `qector-mega` 5.0.0 this prints:

```text
error weight 10 | correction weight 10
```

Each row of `H` has weight 6. Together with the Z-type matrix $H_Z = [B^{\mathsf T} \mid A^{\mathsf T}]$ the two matrices commute, and both have rank 66 over GF(2), which leaves $144 - 2 \cdot 66 = 12$ logical qubits. The assertion checks that this one correction reproduces its syndrome. It says nothing about the logical error rate: for that, count logical failures over many shots, on the same shots for both decoders, as the release report does.

## 5. Limits

- The lead was measured on three qLDPC codes at error rates of 2 to 7 % under code-capacity noise. Where messages stay small, as on the surface-code points, the two libraries agree.
- Every figure comes from one host, and no outside group has reproduced the comparison yet.
- "Fewer failures on the same shots" is a paired result. [How to compare two decoders on the same 2,000 shots](/blog/26PairedDecoderBenchmarks/) shows how such a test is built and read.
- The example above decodes one error. It demonstrates the API, not a failure rate.
- No threshold value is claimed for any decoder.

## References

- Tables of every paired comparison: [release test results, doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- The proof of the threshold at 38.12 and of the $\phi$ identity: [white paper, doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
