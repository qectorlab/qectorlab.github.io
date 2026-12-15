# QECTOR Mega v5.0.0: Type-Enforced Residual Faithfulness Across 6.5 Million Shots

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
DOIs: [White Paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [78-Page Test Results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User Manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)  
Tags: QECTOR Mega v5.0.0, Rust, syndrome faithfulness, QEC architecture, C ABI

## Abstract

A quantum error correction decoder can be fast, parallel, and well-benchmarked, and still silently corrupt a logical experiment if a corner-case shot returns a correction that does not satisfy the syndrome. In **QECTOR Mega v5.0.0** (~272,000 lines of Rust, 65 Python classes, 83 functions, 32-symbol frozen C ABI), residual faithfulness is not a convention checked in tests: it is enforced in the Rust type system. Across 6,500,000 decoded shots spanning 658 decoder-matrix rows in the r6 release gate, zero unfaithful corrections escaped; 37 unresolvable or budget-limited shots raised typed exceptions and were counted as failures.

## 1. Enforcing $H c = s \pmod 2$ at the Rust API boundary

The type system restricts construction of a checked correction. The parity calculation itself runs at decode time, when the syndrome is known. Each checked backend produces an internal `UnverifiedCorrection` value that cannot be converted into a Python-visible `Correction` without passing through a single GF(2) residual gate:

$$
H c \equiv s \pmod 2.
$$

If the residual vector $r = H c \oplus s$ is non-zero, the gate refuses to construct `Correction` and raises a typed subclass of `NativeError(ValueError)` (such as `DecodeError`, `SearchExhaustedError`, `UnreachableError`, or `TimeoutError`). Only three explicitly documented APIs return status flags instead of raising:

- `UltraBeamDecoder.decode(...) -> (correction, faithful)`
- `DenseCudaPredecoder.decode(...) -> (corrections, solved)`
- `MultiBlockTick.tick(...) -> None` for a failed block

## 2. One Compiled Engine, Twelve Offline Capabilities

QECTOR Mega v5.0.0 ships exclusively as 7 prebuilt proprietary wheels (`SPDX: LicenseRef-Qector-Proprietary`) on PyPI and GitHub Releases with published `SHA256SUMS` and CycloneDX SBOMs:

- **5 Linux `manylinux_2_35_x86_64` wheels** (CPython 3.9–3.13, `--features full`, 301-crate SBOM, CUDA + OpenCL + MCP + gRPC + FPGA host)
- **2 `cp39-abi3` wheels** for macOS 11+ ARM64 and Windows x64 (203-crate SBOM, full CPU decoder suite + Sinter/Qiskit + MCP)

35 classes and all 83 functions belong to the keyless Community `core` tier (`SparseBlossomDecoder`, `BlossomDecoder`, `UnionFindDecoder`, `DemDecoder`, `SoftOutputDecoder`, `BPOSDDecoder` and `BpLsdDecoder` orders 0–4, code generators, Sinter and Qiskit adapters). Additional capabilities unlock strictly offline via Ed25519 `QM4..` tokens (`~/.config/qector/license.key`) with zero network calls or telemetry.

## 3. Minimal Runnable Verification

```python
import numpy as np
import qector_mega as qm

checks, n_qubits = qm.py_generate_repetition_code_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for r, qs in enumerate(checks):
    H[r, qs] = 1

s = np.array([0, 1, 0, 0], dtype=np.uint8)
c = qm.SparseBlossomDecoder(checks, n_qubits).decode(s)
assert np.array_equal((H @ c) % 2, s)
print("v" + qm.__version__, "verified:", c)
```

## 4. Explicit Scope Boundaries

The r6 release gate (3,027 Rust unit/proptest tests, 101 integration tests, 25 doc-tests) was measured on a single Intel Xeon 2.00 GHz + NVIDIA Tesla T4 host and has not yet been independently reproduced by a third party. We publish our measured limits alongside our wins: DEM build time is 5.5–8.4× slower than PyMatching at $d \ge 59$, build peak memory is 4.1–4.4× higher at $d=21..51$, and no finite-size-scaling threshold is claimed.

## References

- White Paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- 78-Page Release Test Results Report: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- Signed Provenance & SBOM Archive: [doi:10.5281/zenodo.25180612](https://doi.org/10.5281/zenodo.25180612)
