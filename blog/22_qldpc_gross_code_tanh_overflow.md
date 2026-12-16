# Why Tabulated $\phi(x)$ Beats $\tanh(x/2)$ on the `[[144,12,12]]` Gross Code

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
DOIs: [White Paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [78-Page Test Results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184)  
Tags: qLDPC, Gross code, BP-OSD, BP-LSD, floating-point stability, ldpc

## Abstract

When benchmarking `BPOSDDecoder` and `BpLsdDecoder` in **QECTOR Mega v5.0.0** against `ldpc 2.4.1` on the `[[144,12,12]]` bivariate bicycle (Gross) code, QECTOR Mega won all **12 out of 12** paired 20,000-shot comparisons at $p \in \{5\%, 6\%, 7\%\}$ (McNemar $z \in [-8.00, -3.30]$, $p \le 0.0013$) and reproduced **12/12** independently ($z \in [-8.43, -4.13]$). Investigating why two implementations of the same sum-product BP algorithm diverged exposed a clean floating-point failure mode in `tanh(x/2)` products, now filed upstream as `quantumgizmos/ldpc#126`.

## 1. The IEEE-754 Binary64 Overflow Threshold

The check-to-variable update in exact sum-product belief propagation can be written in product form:

$$
m_{c \to v} = 2 \operatorname{atanh}\!\left(\prod_{v' \in N(c)\setminus v} \tanh\!\left(\frac{m_{v' \to c}}{2}\right)\right).
$$

In IEEE-754 binary64 (53 bits of significand precision), $\tanh(x/2)$ rounds identically to `1.0` once $1 - \tanh(x/2) < 2^{-54}$, which occurs at:

$$
x > \ln(2^{55} - 1) \approx 38.12.
$$

On high-degree qLDPC Tanner graphs such as the Gross code, confident variable-to-check log-likelihood ratios routinely exceed $38.12$ within a handful of iterations. When every neighbor's $\tanh(m/2)$ rounds to `1.0`, the product is `1.0`, `atanh(1.0)` returns $+\infty$, and subsequent subtraction produces `NaN`, corrupting posterior rankings fed into OSD/LSD.

## 2. The Tabulated $\phi(x)$ Log-Domain Fold

QECTOR Mega v5.0.0 evaluates the check-node rule using Gallager's involutive function:

$$
\phi(x) = -\ln\tanh\!\left(\frac{x}{2}\right) = \ln\coth\!\left(\frac{x}{2}\right), \qquad \phi(\phi(x)) = x.
$$

Instead of multiplying values near `1.0`, check updates sum positive $\phi(|m|)$ values using a calibrated lookup table and apply $\phi$ once at the end. For large $|m|$, $\phi(|m|) \approx 2 e^{-|m|}$ decays smoothly toward zero without ever colliding with a pole at `1.0`, so messages remain strictly finite across every iteration.

## 3. Paired Gross-Code Verification (`r6`)

Across 20,000 identical-seed shots per point at $p \in \{0.05, 0.06, 0.07\}$ on `[[144,12,12]]`:

- **Primary r6 run:** 12/12 paired wins for QECTOR Mega (`BPOSDDecoder` and `BpLsdDecoder`) over `ldpc 2.4.1`, McNemar $z = -3.30$ to $-8.00$ ($p \le 0.0013$).
- **Independent replication:** 12/12 paired wins, McNemar $z = -4.13$ to $-8.43$.
- **Surface-code throughput ($d \le 9$):** 2.0–2.5× faster at OSD-0 and 2.5–5.3× faster at OSD-CS4 than `ldpc 2.4.1`.

## 4. Usage in `qector_mega` 5.0.0

The package has no generator for the Gross code, so this example builds its X-type check matrix directly. The `[[144,12,12]]` code of Bravyi et al. (2024) is the bivariate bicycle code with $\ell = 12$, $m = 6$, $A = x^3 + y + y^2$ and $B = y^3 + x + x^2$, where $x$ and $y$ are cyclic shifts of sizes 12 and 6.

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

# Orders 0..4 are in the Community core; orders 5..8 use qldpc_advanced.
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

Each row of `H` has weight 6. Together with the Z-type matrix $H_Z = [B^{\mathsf T} \mid A^{\mathsf T}]$ the two matrices commute, and both have rank 66 over GF(2), which leaves $144 - 2 \cdot 66 = 12$ logical qubits. The assertion checks residual faithfulness for this one shot. It says nothing about the logical error rate: for that, score logical observables over many paired shots, as the release report does.

## Reference

Full Gross-code paired tables and McNemar statistics appear in the [78-Page Release Test Results Report (`doi:10.5281/zenodo.25176184`)](https://doi.org/10.5281/zenodo.25176184) and the [White Paper (`doi:10.5281/zenodo.25178874`)](https://doi.org/10.5281/zenodo.25178874).
