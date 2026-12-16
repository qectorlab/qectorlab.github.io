# Why a color code needs more than ordinary matching

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874)

A qubit in the interior of a triangular color code can sit on three faces. A single X error there can flip three Z checks at once. If an ordinary matching decoder expects an edge with at most two endpoints, how should it represent this one event?

We can keep the original check matrix and use a decoder that accepts columns of weight three. The small example below also lets us test every possible location of one error. This makes it possible to see whether a returned correction actually protects the encoded bit.

## Read the geometry through the checks

A color code places a check of each Pauli type on the support of a face. In a 4.8.8 tiling an interior vertex meets a square and two octagons. Boundaries change the local pattern. Counting how many Z checks include each qubit gives a useful description of the problem seen by an X-error decoder.

The weight of a row counts how many qubits one check reads. The weight of a column counts how many checks a single flip can change. These two counts answer different questions. A large check can still belong to a graph-like decoding problem if each column has at most two ones. Conversely three small checks sharing a single qubit can already create a column that ordinary matching cannot represent directly.

Run the blocks together with NumPy and QECTOR Mega 5.0.0. The triangular code factory and the BP-OSD orders used here need no key.

```python
import numpy as np
import qector_mega as qm

code = qm.LogicalCode.triangular_color_488(5)
code.verify()
n = code.n_qubits
checks = code.hz_checks
H = np.zeros((len(checks), n), dtype=np.uint8)
for i, support in enumerate(checks):
    H[i, support] = 1
degree = H.sum(axis=0).astype(int)
print("matrix", H.shape)
print("columns by degree", np.bincount(degree))
j = int(np.argmax(degree))
print("example qubit", j, "fires", np.flatnonzero(H[:, j]).tolist())
```

```text
matrix (8, 17)
columns by degree [0 3 9 5]
example qubit 6 fires [0, 2, 5]
```

The histogram begins at degree zero. Its entries should sum to the number of data qubits. The final line reads one column directly. All the listed checks respond to the same physical flip, which needs just one variable in the binary system.

## What the decoder sees

Belief propagation sends estimates between the qubit variables and their checks. Each check uses the measured parity and the messages from the other qubits in its row. A qubit shared by three checks can receive evidence from all three. There is no need to split it into three independent physical faults.

The estimates can become inconsistent on a graph with short loops. Ordered-statistics decoding uses a reliability ranking to organize a search for assignments that solve the parity equations. The [BP-OSD example](/blog/05BpOsdQldpc/) shows how a change in a candidate assignment forces changes in the pivot variables.

To test the decoder, start from the identity matrix. Row j represents a flip at qubit j. The corresponding row of the syndrome batch is the transpose of column j of H. Both descriptions give the same array, which provides an inexpensive orientation check.

```python
errors = np.eye(n, dtype=np.uint8)
syndromes = errors @ H.T % 2
print("matches columns", np.array_equal(syndromes, H.T))
print("distinct inputs", len(np.unique(syndromes, axis=0)))
print("logical Z support", code.logical_z)
```

```text
matches columns True
distinct inputs 17
logical Z support [0, 1, 2, 4, 5]
```

The generator gives us the support of a logical Z operator. We need that extra information because the syndrome alone cannot distinguish a product of stabilizers from a logical X action. A stabilizer acts trivially on the encoded state.

## Score the answers in three ways

First check that the correction reproduces the measured syndrome. Then count how often the correction differs from the exact physical pattern. Finally measure the parity of the residual on the logical Z support. The last count is the logical failure count for this single encoded qubit with X errors.

```python
for order in (0, 4):
    dec = qm.BPOSDDecoder(checks, n, error_rate=0.02, osd_order=order)
    c = dec.batch_decode(syndromes)
    residual = c ^ errors
    bad = np.any(residual @ H.T % 2, axis=1)
    changed = np.any(residual, axis=1)
    logical = residual[:, code.logical_z].sum(axis=1) % 2
    print("order", order, "bad checks", int(bad.sum()),
          "changed", int(changed.sum()), "logical", int(logical.sum()))
    print("logical failure positions", np.flatnonzero(logical).tolist())
```

```text
order 0 bad checks 0 changed 0 logical 0
logical failure positions []
order 4 bad checks 0 changed 0 logical 0
logical failure positions []
```

The probability supplied to the constructor is a prior used by the decoder. Our input list contains exactly one error per row by design. Consequently the fraction of failed rows describes a uniform choice among single-error locations. It cannot be read as the logical error rate at two percent independent noise.

## Extend the test without changing the question

For a second test, enumerate unordered pairs of distinct qubits. There are 17 times 16 divided by two, or 136 such pairs for this block. Keep all pairs, including ones that give the same syndrome. Removing duplicate syndromes would change how often a physical explanation contributes to the result.

A code of distance five can in principle correct every error of weight at most two. That statement concerns the existence of a suitable recovery. A practical algorithm can make a different choice. If a test finds a logical failure, preserve the input support, the correction, the check ordering and the logical operator before changing decoder settings.

For the algebra behind the construction see [how to validate a code](/blog/36ValidateACode/). For a smaller example of the same distinction between checks and logical action, see the [seven-qubit code](/blog/11SteaneWorkedDecode/).

## Run the two-error check

The following continuation groups results by physical input. The combinations iterator supplies each pair exactly once. The syndrome test is deliberately independent of the logical test.

```python
from itertools import combinations

pairs = list(combinations(range(n), 2))
two = np.zeros((len(pairs), n), dtype=np.uint8)
for i, pair in enumerate(pairs):
    two[i, list(pair)] = 1
for order in (0, 4):
    dec = qm.BPOSDDecoder(checks, n, error_rate=0.02, osd_order=order)
    residual = two ^ dec.batch_decode(two @ H.T % 2)
    assert not np.any(residual @ H.T % 2)
    wrong = residual[:, code.logical_z].sum(axis=1) % 2
    print("order", order, "pairs", len(pairs), "logical", int(wrong.sum()))
```

```text
order 0 pairs 136 logical 9
order 4 pairs 136 logical 5
```

These rows test the algorithm right at the two-error correction radius of the code. Compare the results with the single-error table. All 17 single errors were recovered at both orders. Among the 136 pairs, nine changed the logical bit at order zero and five at order four. The check assertions still passed on every row. The code can protect against two errors with a suitable recovery, but these settings did not recover every pair. The logical column is the additional check needed to evaluate the recovery. Passing a finite list of inputs at one distance would still leave the next distance to test.

For an independent noise model, each particular pair has probability p squared times one minus p raised to the fifteenth power. Multiplying that quantity by the number of failing pairs would give just the weight-two contribution to the total failure probability. Higher weights need their own counts.

## Limits

The executed test covers one sector, perfect check measurements and all single and double X errors at one distance. It omits Y errors, repeated rounds and circuit noise. It does not test specialized reductions of color codes to several matching problems or establish the best decoder for a larger lattice.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
