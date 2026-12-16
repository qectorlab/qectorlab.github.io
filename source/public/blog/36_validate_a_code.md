# How to check a code before blaming the decoder

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [User manual](https://doi.org/10.5281/zenodo.25175013) · [White paper](https://doi.org/10.5281/zenodo.25178874)

A syndrome has the expected length, the decoder returns a correction and every check passes. Can the experiment still be measuring the wrong logical bit? Yes. A mistaken logical operator can make a perfectly ordinary data error look like a logical failure, or hide a failure altogether.

Before debugging the decoder, validate the objects that define the code. We will inspect a distance-three rotated surface code, deliberately damage one check and see which test catches it. All examples use the core classes of QECTOR Mega 5.0.0 and NumPy with no key.

## Put checks in a common coordinate system

A CSS code has separate sets of X and Z checks. Each row lists the data qubits touched by one check. A column must refer to the same physical position in both matrices and in the logical operators. If a layout uses coordinates, save the map from those coordinates to the integer indices before converting the checks.

A list of supports makes it easy to see which qubits participate. A binary matrix makes it easy to compare many pairs of rows. Check each support for duplicates and out-of-range indices before assigning ones. A negative index in NumPy can refer to a perfectly valid position at the end of an array, which can hide a mistake in the source data.

Run the blocks in order. The factory's own validation runs first. Then we repeat selected checks using ordinary arrays so that you can adapt them to your own input.

```python
import numpy as np
import qector_mega as qm

code = qm.LogicalCode.rotated_surface(3)
code.verify()
n = code.n_qubits
def matrix(rows):
    a = np.zeros((len(rows), n), dtype=np.uint8)
    for j, row in enumerate(rows):
        if len(set(row)) != len(row) or any(i < 0 or i >= n for i in row):
            raise ValueError("invalid support")
        a[j, row] = 1
    return a

hx, hz = matrix(code.hx_checks), matrix(code.hz_checks)
print("shapes", hx.shape, hz.shape)
print("odd overlaps", np.count_nonzero(hx @ hz.T % 2))
```

```text
shapes (4, 9) (4, 9)
odd overlaps 0
```

An X operator and a Z operator on the same qubit anticommute. Each shared position contributes one minus sign when the operators are exchanged. Two minus signs cancel. Every X check must therefore overlap every Z check in an even number of positions. The product above tests every cross-pair at once.

## Count independent constraints

A row can be the XOR of several others. Measuring it provides a useful consistency check but adds no independent constraint to the ideal code. Count independent rows using elimination modulo two. A numerical rank routine over real numbers answers a different algebraic question.

The function below chooses a pivot column, moves one row containing a one into position and XORs it into all rows below that still have a one there. A column without a pivot is skipped. Copying the matrix protects the original row order for later decoding.

```python
def binary_rank(a):
    a = a.copy()
    r = 0
    for col in range(a.shape[1]):
        choices = np.flatnonzero(a[r:, col])
        if not len(choices):
            continue
        pivot = r + int(choices[0])
        a[[r, pivot]] = a[[pivot, r]]
        for i in range(r + 1, len(a)):
            if a[i, col]:
                a[i] ^= a[r]
        r += 1
    return r

rx, rz = binary_rank(hx), binary_rank(hz)
print("ranks", rx, rz, "encoded qubits", n - rx - rz)
print("after repeating a row", binary_rank(np.vstack([hx, hx[0]])))
```

```text
ranks 4 4 encoded qubits 1
after repeating a row 4
```

For commuting CSS checks the number of encoded qubits is the number of data qubits minus the sum of the two binary ranks. Repeating a row leaves this unchanged. Dropping a genuinely independent row would change the dimension, even if all remaining checks still commute.

## Test the logical pair

A logical X must commute with every Z check and a logical Z with every X check. The pair for one encoded qubit must anticommute with each other. Otherwise a logical X would leave that logical Z reading unchanged. The next block also checks that adding the proposed logical X increases the rank of the X checks.

```python
lx, lz = matrix([code.logical_x, code.logical_z])
print("X visible to checks", np.any(hz @ lx % 2))
print("Z visible to checks", np.any(hx @ lz % 2))
print("pair overlap modulo two", int(lx @ lz % 2))
print("independent X", binary_rank(np.vstack([hx, lx])) == rx + 1)
print("distance", code.distance_kind, code.proven_distance)
```

```text
X visible to checks False
Z visible to checks False
pair overlap modulo two 1
independent X True
distance exact 3
```

An operator outside the stabilizer with zero syndrome gives an upper bound on distance through its weight. Exhibiting one such operator does not prove that no shorter one exists. The last line reports what the code factory knows about this family. Do not infer an exact distance for a new construction from a single witness.

## Break one entry deliberately

Select a position touched by the first Z check and toggle it in the first X check. The resulting matrix has the same dimensions and binary data type. Exactly one overlap contribution for that particular pair has changed.

```python
damaged = hx.copy()
j = int(np.flatnonzero(hz[0])[0])
damaged[0, j] ^= 1
print("offending check pairs", np.argwhere(damaged @ hz.T % 2).tolist())
```

```text
offending check pairs [[0, 0]]
```

The listed pairs identify rows to inspect before calling a decoder. A different error can evade this test. Permuting columns in both check matrices together keeps every overlap unchanged. If the experiment still labels its measurements using the old mapping, the algebra passes while the physical interpretation is wrong. Test a known single-site error against the expected sensor positions from the [surface-code layout](/blog/12RotatedSurfaceD3/).

## Test a harmless change too

The logical X representative is not unique. Multiply it by an X stabilizer and it acts in the same way on the code space. In binary arithmetic this is the XOR of the two support vectors. The result can touch different qubits even though its logical action stays the same.

```python
alternative = lx ^ hx[0]
print("same support", np.array_equal(alternative, lx))
print("changed checks", np.count_nonzero(hz @ alternative % 2))
print("logical overlap", int(alternative @ lz % 2))
print("difference in row space",
      binary_rank(np.vstack([hx, alternative ^ lx])) == rx)
```

```text
same support False
changed checks 0
logical overlap 1
difference in row space True
```

The final rank test asks whether the difference can already be constructed from the X checks. A positive result explains why a comparison based on exact support alone would reject a legitimate change. This gives a useful companion to the damaged-check test. One edit is supposed to fail and one is supposed to pass.

When comparing two implementations, first translate the indices into the same coordinate system. Then test whether they span the same check spaces. Row order can differ without changing those spaces, but a decoder still needs its syndrome reordered to match the checks it received.

## Limits

These checks cover one CSS code with one logical pair. For several logical qubits, verify the full matrix of overlaps between logical X and Z operators, including different pairs. The script does not certify a measurement circuit or search exhaustively for distance. Once the construction passes, the [syndrome audit](/blog/25SyndromeAudit/) and [logical error guide](/blog/15LogicalErrorRates/) address the separate question of decoder performance.

## References

- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [White paper](https://doi.org/10.5281/zenodo.25178874)
