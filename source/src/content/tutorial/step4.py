import numpy as np
import qector_mega as qm

# Non-graphlike checks (weight > 2 per qubit) route to BPOSDDecoder or BpLsdDecoder.
# Core Community tier includes OSD/LSD orders 0..4 with overflow-free tabulated phi(x).
checks, n_qubits = qm.py_generate_triangular_color_code_4_8_8_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

decoder = qm.BPOSDDecoder(checks, n_qubits=n_qubits, error_rate=0.02, osd_order=4, osd_method="osd_cs")

rng = np.random.default_rng(1)
error = (rng.random(n_qubits) < 0.02).astype(np.uint8)
syndrome = (H @ error) % 2
correction = np.asarray(decoder.decode(syndrome), dtype=np.uint8)
assert np.array_equal((H @ correction) % 2, syndrome)
print(f"H shape={H.shape}, weight={int(correction.sum())}, syndrome faithful")
