import numpy as np
import qector_mega as qm

# A qubit that sits in more than two checks makes the code non-graphlike:
# use BPOSDDecoder or BpLsdDecoder. Orders 0-4 are in the Community core.
checks, n_qubits = qm.py_generate_triangular_color_code_4_8_8_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qs in enumerate(checks):
    H[row, qs] = 1

decoder = qm.BPOSDDecoder(
    checks,
    n_qubits=n_qubits,
    error_rate=0.02,
    osd_order=4,
    osd_method="osd_cs",
)

error = np.zeros(n_qubits, dtype=np.uint8)
error[[2, 9]] = 1  # two data-qubit flips
syndrome = (H @ error) % 2
correction = np.asarray(decoder.decode(syndrome), dtype=np.uint8)
assert np.array_equal((H @ correction) % 2, syndrome)
print(f"H shape={H.shape}, syndrome weight={int(syndrome.sum())}, "
      f"correction weight={int(correction.sum())}, syndrome faithful")
