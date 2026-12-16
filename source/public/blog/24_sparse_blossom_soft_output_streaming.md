# Sparse Blossom Parity ($d=3..99$), Correlated Matching, and Soft-Output Post-Selection

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
DOIs: [White Paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [78-Page Test Results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184)  
Tags: Sparse Blossom, PyMatching, correlated matching, soft output, streaming QEC

## Abstract

For graphlike surface codes under circuit-level noise, `PyMatching 2.4.0` is the community gold standard. In **QECTOR Mega v5.0.0**, `SparseBlossomDecoder`, `DemDecoder` (with correlated matching), `SoftOutputDecoder`, and `StreamingDecoder` were tested head-to-head against PyMatching 2.4.0 across distances $d=3$ through $d=99$ (up to 970,200 detectors). Here are the exact r6 results, both where QECTOR Mega leads and where PyMatching remains faster.

## 1. Exact Matching Parity & Latency (`d=3..99`)

Across all **98 circuit-noise points** ($d=3..99$, up to 970,200 detectors):

- **Shot-for-shot LER parity:** 98/98 points match PyMatching 2.4.0. Eleven discordant shots observed in follow-up sweeps were all verified to have complementary gap `0` (exact equal-weight matching ties).
- **Single-shot median latency:** `1.08–8.94×` lower than PyMatching (median **1.58×**); p99.9 latency **1.15–2.43×** faster.
- **Batch & multithreaded scaling:** 1-thread batch throughput `0.88–1.84×` (median `1.31×`); 8-thread scaling `3.4–4.6×` (`0.99–1.53×` vs 8 PyMatching processes) using **1/6 to 1/3 the PSS memory**.
- **Documented tradeoff:** DEM graph build time is `5.5–8.4×` slower at $d \ge 59$ and build peak memory is `4.1–4.4×` higher at $d=21..51$. Amortize decoder construction across shot batches.

## 2. Correlated Matching

Enabling `enable_correlations=True` on `DemDecoder.from_dem_str(...)` cuts logical failures by **5.2× to 15.4×** relative to plain matching at $p=0.5\%$, $d=15..21$. Compared against PyMatching-correlated, QECTOR Mega ties statistically for $d \ge 5$ ($|z| \le 1.41$), beats it at $d=3$, and achieves `0.75–1.90×` throughput (median **1.38×**).

## 3. Complementary-Gap Soft Output (and Its Calibration Limit)

`SoftOutputDecoder` computes the complementary gap alongside each MWPM prediction. At $d=11$, $p=0.3\%$, discarding the least-confident **1%** of shots reduces LER from $2.5 \times 10^{-4}$ to $5 \times 10^{-6}$ (a 50× drop).

**Calibration caveat:** Above ~3 nats, raw complementary-gap probability formulas overstate confidence (`1.4–7.6×` higher observed error rate than predicted between 4 and 14 nats). Treat the gap as an effective ranking score for post-selection, or fit an empirical calibration curve on your circuit.

## 4. Windowed Streaming vs Full 3D Matching

`StreamingDecoder` stays within `-6` to `+13` logical failures per 10,000 shots of full space-time PyMatching (15/16 tested rows $|z| < 2$; 16th row $z = 2.2$).

`StreamingDecoder` belongs to the gated `streaming_realtime` capability, so it needs a licence token.

## 5. Try the Soft Output Yourself

`SoftOutputDecoder` is in the Community core. This example decodes 20,000 shots of a distance-5 memory, then discards the 1% of shots with the smallest complementary gap:

```python
import numpy as np
import stim
import qector_mega as qm

circuit = stim.Circuit.generated(
    "surface_code:rotated_memory_z",
    distance=5,
    rounds=5,
    after_clifford_depolarization=0.005,
)
dem = circuit.detector_error_model(decompose_errors=True)
sampler = circuit.compile_detector_sampler(seed=42)
dets, obs = sampler.sample(20_000, separate_observables=True)

soft = qm.SoftOutputDecoder.from_dem_str(str(dem))
pred = np.empty(len(dets), dtype=np.uint8)
gap = np.empty(len(dets))
for i, shot in enumerate(dets.astype(np.uint8)):
    p, g = soft.decode_with_gap(shot)
    pred[i], gap[i] = p[0], g[0]

wrong = pred != obs[:, 0]
keep = gap > np.quantile(gap, 0.01)  # drop the least confident 1 %
print("all shots:       ", int(wrong.sum()), "/", len(wrong))
print("after discarding:", int(wrong[keep].sum()), "/", int(keep.sum()))
```

With `qector-mega` 5.0.0 and `stim` 1.16.0 this prints:

```text
all shots:        85 / 20000
after discarding: 35 / 19799
```

Here 201 discarded shots contained 50 of the 85 logical failures. This small circuit is far from the $d = 11$, $p = 0.3\%$ point of the release report, so the size of the effect differs, but the ranking behaves the same way: failures concentrate in the low-gap tail. For sweeps over many circuits, pass `custom_decoders=qector_decoders()` from `qector_mega.sinter_plugin` to Sinter, as in step 5 of the [tutorial](/getting-started/).

## Reference

Complete tables and confidence intervals are published in the [78-Page Release Test Results Report (`doi:10.5281/zenodo.25176184`)](https://doi.org/10.5281/zenodo.25176184).
