# Eliminating 4,743 GPU Discordances: f64 CUDA BP-OSD Parity on Tesla T4

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
DOIs: [78-Page Test Results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [White Paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874)  
Tags: CUDA, GPU parity, BP-OSD, f64, Tesla T4, numerical determinism

## Abstract

In release candidate **r5**, `CUDABpOsdDecoder` ran belief propagation in `f32` on an NVIDIA Tesla T4. Every correction satisfied $H c = s \pmod 2$, yet across 3.4 million same-seed shots it disagreed with the CPU `f64` decoder on **4,743 shots**. In **r6** (the shipped **QECTOR Mega v5.0.0** build), we rewrote the CUDA BP-OSD kernel to IEEE-754 `f64`, uploaded the exact CPU $\phi(x)$ lookup tables to device memory, and disabled fused multiply-add (FMA) contraction. The result: **0 discordant shots across 3,400,000 same-seed shots**, at an explicitly documented 2.4–4.3× latency cost relative to r5 `f32`.

## 1. Why `f32` Diverged Even Under Identical Algebra

Belief propagation feeds soft posterior magnitudes $|\gamma_q|$ into OSD column sorting. When two qubits have nearly tied posteriors, a 1-ULP rounding difference in `f32`, or an FMA instruction rounding `a * b + c` once instead of twice, swaps their position in the OSD pivot order. The resulting correction is still syndrome-faithful ($H c = s$), but selects a different basis representative and occasionally a different logical coset.

For scientific reproducibility and hardware-in-the-loop auditing, "probably close to CPU" is not good enough. Teams need to know whether switching from CPU to GPU changes the decoded distribution.

## 2. The r6 `f64` Kernel Architecture

Three concrete changes closed the parity gap completely:

1. **Full `f64` message storage and accumulation** matching the Rust CPU reference.
2. **Uploaded CPU $\phi(x)$ tables** so both host and device interpolate identical table entries.
3. **No FMA contraction** in CUDA compilation so arithmetic rounding order matches host IEEE-754 operations.

## 3. Measured Tesla T4 r6 Results

- **CUDA BP-OSD parity:** `0 / 3,400,000` discordant shots vs CPU `f64` (down from `4,743` in r5 `f32`).
- **CUDA BP-OSD throughput (PCIe transfers included):** `1.9–7.8×` vs 1 CPU thread and `0.54–2.17×` vs 8 CPU threads (2.4–4.3× slower than r5 `f32`, an explicit accuracy-over-speed trade).
- **CUDA Union-Find (`CUDABatchDecoder`):** Bit-identical to CPU Union-Find (`1.1–1.6×` at $L=9$, `0.69–0.95×` at $L=31$).
- **Release gate:** 14/14 GPU verification checks PASS, 110/110 licensed smoke tests PASS, 263×2 Rust GPU unit tests PASS.

## 4. Platform Availability

GPU decoders (`CUDABatchDecoder`, `CUDABpOsdDecoder`, `DenseCudaPredecoder`, `OpenCLBatchDecoder`) ship precompiled inside the 5 Linux `manylinux_2_35_x86_64` (`--features full`) wheels and unlock offline via the `gpu` capability in a `QM4..` licence token.

## Reference

See Section 6 and Appendix D of the [78-Page Release Test Results Report (`doi:10.5281/zenodo.25176184`)](https://doi.org/10.5281/zenodo.25176184).
