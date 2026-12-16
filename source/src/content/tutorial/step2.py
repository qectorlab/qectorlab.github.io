import numpy as np
import qector_mega as qm

# Distance-5 repetition code: 5 data qubits, 4 parity checks.
checks, n_qubits = qm.py_generate_repetition_code_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

error = np.array([0, 0, 1, 0, 0], dtype=np.uint8)
syndrome = (H @ error) % 2  # uint8 numpy array required

decoders = (
    qm.UnionFindDecoder(checks, n_qubits),
    qm.SparseBlossomDecoder(checks, n_qubits),
)
for dec in decoders:
    corr = np.asarray(dec.decode(syndrome), dtype=np.uint8)
    # The engine has already enforced H·c = s (mod 2); confirm it here.
    assert np.array_equal((H @ corr) % 2, syndrome)
    print(type(dec).__name__, corr)
