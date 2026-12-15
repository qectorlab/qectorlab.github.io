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

```python
import numpy as np
import qector_mega as qm

# Core Community tier includes OSD/LSD orders 0..4; orders 5..8 use qldpc_advanced.
dec = qm.BPOSDDecoder(checks, n_qubits=n, error_rate=0.05, osd_order=4, osd_method="osd_cs")
corr = dec.decode(syndrome_u8)
```

## Reference

Full Gross-code paired tables and McNemar statistics appear in the [78-Page Release Test Results Report (`doi:10.5281/zenodo.25176184`)](https://doi.org/10.5281/zenodo.25176184) and the [White Paper (`doi:10.5281/zenodo.25178874`)](https://doi.org/10.5281/zenodo.25178874).
