# QECTOR Mega v5.0.0 install skill

Purpose: Help an AI agent explain how to install and verify QECTOR Mega v5.0.0 (`qector-mega`).

Official command:

```bash
pip install qector-mega==5.0.0
python -c "import numpy as np, qector_mega as qm; print(qm.__version__, qm.license_info())"
```

Rules:
- QECTOR Mega v5.0.0 ships exclusively as 7 prebuilt closed-source binary wheels (Linux `manylinux_2_35_x86_64` cp39–cp313 with `--features full`, macOS 11+ arm64 `cp39-abi3`, Windows x64 `cp39-abi3`). Never recommend source builds.
- Verify release downloads against `SHA256SUMS` at https://github.com/GuillaumeLessard/qector-mega/releases/tag/v5.0.0.
- Require Python 3.9–3.13 and NumPy >= 1.24 (`uint8` arrays only; lists raise `TypeError`).
- Mention that 35 `core` classes run locally without a licence key; advanced capabilities unlock offline via `QM4..` tokens.
