# QECTOR Mega v5.0.0 Reference

Version: 5.0.0 (2026-12-15, build r6 `e409dda`)  
Package: `qector-mega==5.0.0` (`import qector_mega`)  
White Paper: [10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)  
User Manual (52 pp.): [10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)  
Release Test Results (78 pp.): [10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)  
Provenance & SBOM: [10.5281/zenodo.25180612](https://doi.org/10.5281/zenodo.25180612)

## Install

```bash
pip install qector-mega==5.0.0
```

7 closed-source prebuilt wheels (Linux `manylinux_2_35_x86_64` cp39–cp313 `--features full`, macOS 11+ arm64 `cp39-abi3`, Windows x64 `cp39-abi3`) with `SHA256SUMS` at https://github.com/GuillaumeLessard/qector-mega/releases/tag/v5.0.0.

## Residual Faithfulness Contract

Every decoder enforces `H @ correction == syndrome (mod 2)` inside the Rust type system (`UnverifiedCorrection -> Correction`). Input syndromes must be `np.ndarray` with `dtype=np.uint8` (NumPy >= 1.24). Native failures raise typed subclasses of `NativeError(ValueError)`.

## Direct Licensing

Commercial, academic, evaluation, GPU, streaming, and 32-symbol frozen C ABI OEM licences use offline Ed25519 `QM4..` tokens (`~/.config/qector/license.key`). Contact `admin@qector.store`.
