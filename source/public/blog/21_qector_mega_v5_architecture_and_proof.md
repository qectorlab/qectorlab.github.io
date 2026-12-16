# How QECTOR Mega makes an unfaithful answer impossible to return

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

A decoder receives a syndrome $s$: the list of checks that fired. It answers with a correction $c$: the list of qubits to flip. The least you can ask of that answer is that it explains the syndrome, which means

$$
H c \equiv s \pmod 2,
$$

where $H$ is the parity-check matrix of the code. A correction with this property is called *faithful*.

Most decoders are faithful by construction on the inputs they were designed for. The trouble is at the edges: a search that runs out of budget, a belief-propagation run that does not converge, a GPU kernel that rounds differently. If such a case returns a wrong correction without saying so, the experiment built on it is quietly wrong.

QECTOR Mega v5.0.0 takes a different approach. Faithfulness is not a property each decoder is trusted to have. It is checked once, in one place, for every decoder.

## 1. One gate for every decoder

Inside the Rust engine, a decoding algorithm cannot produce the value that Python receives. It produces an `UnverifiedCorrection`. The only way to turn that into a `Correction` is to pass it through a single function, the *residual gate*, which computes $H c$ and compares it with $s$.

- If they agree, the gate builds the `Correction` and the decoder returns it.
- If they disagree, no `Correction` exists to return. The call raises a typed exception instead.

Because the type system forbids building a `Correction` any other way, a new decoder added to the engine cannot skip the check by accident. The rule holds for all of them at once.

Three classes are documented exceptions: they report failure with a flag rather than by raising. Read the flag before you use the result.

- `UltraBeamDecoder.decode` returns `(correction, faithful)`.
- `DenseCudaPredecoder` returns `(corrections, solved)`.
- `MultiBlockTick.tick` returns `None` for a block that failed.

## 2. See it work

This script decodes one syndrome and checks the answer, then gives a decoder a syndrome that no correction can explain.

```python
import numpy as np
import qector_mega as qm

checks, n_qubits = qm.py_generate_repetition_code_checks(5)
H = np.zeros((len(checks), n_qubits), dtype=np.uint8)
for row, qubits in enumerate(checks):
    H[row, qubits] = 1

syndrome = np.array([0, 1, 0, 0], dtype=np.uint8)
correction = qm.SparseBlossomDecoder(checks, n_qubits).decode(syndrome)

print("correction:", correction)
print("reproduces the syndrome:", np.array_equal((H @ correction) % 2, syndrome))

# A syndrome no correction can explain is refused, not answered.
H_bad = [[0, 1], [0, 1]]                      # two identical checks
try:
    qm.BPOSDDecoder(H_bad, n_qubits=2, error_rate=0.05).decode(np.array([1, 0], dtype=np.uint8))
except qm.NativeError as exc:
    print(type(exc).__name__ + ":", exc)
```

With `qector-mega` 5.0.0 this prints:

```text
correction: [1 1 0 0 0]
reproduces the syndrome: True
UnreachableError: H c == s is inconsistent for the given syndrome (backend=bp_osd, residual_weight=1)
```

The two checks in the second part are identical, so they can never disagree. A syndrome in which one fired and the other did not has no explanation, and the engine says so.

## 3. What the release tests showed

The release tests decoded 6.5 million shots across 658 combinations of decoder and workload.

- **0** unfaithful corrections were returned.
- **37** decodes ended in a typed refusal instead of an answer.

The study recorded those refusals separately and counted them as failures. [Handling every decoder error](/blog/30HandlingDecoderErrors/) lists each refusal type and what a pipeline should do with it, and [how the release was tested](/blog/10BenchmarksArchitecture/) explains how these counts were produced.

## 4. What faithfulness does not tell you

A faithful correction clears the syndrome. It can still be wrong about the encoded information. If the correction and the real error differ by a logical operator, every check is satisfied and the logical qubit has flipped. That is a *logical error*, and no check on the syndrome can detect it.

So faithfulness is a floor. It rules out one kind of silent failure. How often a decoder makes logical errors is a separate question, answered by counting them over many shots. [A decoder can satisfy every check and still lose the logical bit](/blog/25SyndromeAudit/) works through an example by hand.

Consider the difference between a refused call and a returned zero vector. For a nonzero syndrome, a zero vector cannot explain the observation. For a zero syndrome it is a perfectly valid candidate. A caller that converts every exception into zeros erases this distinction and can reintroduce an invalid answer after the engine has already rejected it.

For an audit, store the status separately from the correction. Count how many requests produced an answer, how many of those answers passed an independent parity check and how many requests ended without one. These counts let a reader reconstruct the denominator for each claim.

## 5. Limits of the evidence

- Every figure comes from one host: an Intel Xeon at 2.00 GHz with one NVIDIA Tesla T4.
- No outside group has reproduced the measurements yet.
- The proofs concern the algorithms as described. The Rust code itself is tested, not formally verified.
- Building a decoder from a large detector error model is slower than in PyMatching: 5.5 to 8.4 times at $d \ge 59$, with 4.1 to 4.4 times the peak memory at $d = 21$ to $51$.
- No threshold value is claimed for any decoder.

## References

- White paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Release test results, 78 pages: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- Signed provenance and bills of materials: [doi:10.5281/zenodo.25180612](https://doi.org/10.5281/zenodo.25180612)
