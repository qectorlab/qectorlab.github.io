# The Steane code by hand: seven qubits, three checks, eight syndromes

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

The five-bit repetition code of [the first article](/blog/01QecFoundations/) guards against one kind of error. The Steane code uses seven qubits and guards against both kinds of error a qubit can suffer. It is small enough to decode with pencil and paper.

It is built from one binary matrix with three rows and seven columns, which Richard Hamming published in 1950 for classical bits. The matrix has a property that makes decoding almost mechanical: read the syndrome as a binary number, and it is the position of the flipped qubit.

This article builds that matrix, computes the table of all eight syndromes, shows why the same matrix serves for both kinds of error, and reproduces the table with `LookupTableDecoder`. Then it breaks the code with two errors, to show what "distance 3" means. Everything runs on core classes, which need no licence key. The code blocks belong to one file: run them in order.

## 1. The Hamming matrix

Number the qubits 0 to 6. Write the numbers 1 to 7 in binary, one number per column, with the lowest binary digit in the top row. Column $q$ then holds the digits of $q + 1$. Each row becomes one parity check: it touches the qubits where the row has a 1.

```python
import numpy as np
import qector_mega as qm

n = 7
# Check number `bit` touches qubit q when that binary digit of q + 1 is 1.
checks = [[q for q in range(n) if (q + 1) >> bit & 1] for bit in range(3)]

H = np.zeros((3, n), dtype=np.uint8)
for row, qubits in enumerate(checks):
    H[row, qubits] = 1

print("checks:", checks)
print(H)
```

It prints:

```text
checks: [[0, 2, 4, 6], [1, 2, 5, 6], [3, 4, 5, 6]]
[[1 0 1 0 1 0 1]
 [0 1 1 0 0 1 1]
 [0 0 0 1 1 1 1]]
```

Each check touches four qubits. The seven columns are all different and none is zero. That is the whole design: three binary digits make exactly seven non-zero patterns, and each qubit gets one of them.

## 2. Why the syndrome names the flipped qubit

As in the first article, an error is a vector $e$ with a 1 at every flipped qubit, and the syndrome is $s = H e \pmod 2$: one bit per check, 1 if the check fired.

When $e$ is a single flip on qubit $q$, the product $H e$ is simply column $q$ of $H$. That column holds the binary digits of $q + 1$. So the decoding rule is: read the syndrome as a number, with the first check as the lowest digit, subtract one, and flip that qubit. A syndrome of zero means "flip nothing".

The next block computes the syndrome of "no error" and of each of the seven single flips. It keeps the result in `hand_table`, which later sections reuse.

```python
hand_table = {}
print("syndrome  number  lightest explanation")
for q in [None, *range(n)]:
    error = np.zeros(n, dtype=np.uint8)
    if q is not None:
        error[q] = 1
    s = (H @ error) % 2
    hand_table[tuple(int(b) for b in s)] = error
    number = int(s[0]) + 2 * int(s[1]) + 4 * int(s[2])
    label = "no flip" if q is None else f"flip qubit {q}"
    print(f"{s}   {number}       {error}  {label}")
print("different syndromes:", len(hand_table))
```

```text
syndrome  number  lightest explanation
[0 0 0]   0       [0 0 0 0 0 0 0]  no flip
[1 0 0]   1       [1 0 0 0 0 0 0]  flip qubit 0
[0 1 0]   2       [0 1 0 0 0 0 0]  flip qubit 1
[1 1 0]   3       [0 0 1 0 0 0 0]  flip qubit 2
[0 0 1]   4       [0 0 0 1 0 0 0]  flip qubit 3
[1 0 1]   5       [0 0 0 0 1 0 0]  flip qubit 4
[0 1 1]   6       [0 0 0 0 0 1 0]  flip qubit 5
[1 1 1]   7       [0 0 0 0 0 0 1]  flip qubit 6
different syndromes: 8
```

Eight rows, eight different syndromes. Three checks can report only $2^3 = 8$ syndromes, and all of them are already taken: one by "no error" and seven by the single flips. Keep that in mind for section 5.

## 3. One matrix for both kinds of error

A qubit can suffer a bit flip, written X, a phase flip, written Z, or both at once, written Y. A quantum code cannot read its qubits directly without destroying what they store, so it measures *stabilizers*: joint parities of a few qubits that reveal errors without revealing the stored state. A Z-type stabilizer detects X errors on its qubits. An X-type stabilizer detects Z errors.

The Steane code uses $H$ twice. Every row defines a Z-type check on its four qubits, and also an X-type check on the same four qubits. That gives six checks on seven qubits, which leaves $7 - 6 = 1$ encoded qubit. The usual shorthand is $[[7, 1, 3]]$: seven physical qubits, one encoded qubit, distance 3. Section 6 explains the last number.

An X-type check and a Z-type check can be measured together only if they overlap on an even number of qubits. For this construction the condition reads $H H^{T} = 0 \pmod 2$. Codes built from two binary matrices that satisfy it are called CSS codes, after Calderbank, Shor and Steane.

```python
print((H @ H.T) % 2)

# A Y error on qubit 4 is an X flip and a Z flip on the same qubit.
x_part = np.zeros(n, dtype=np.uint8)
z_part = np.zeros(n, dtype=np.uint8)
x_part[4] = z_part[4] = 1
print("Z-type checks see the X part:", (H @ x_part) % 2)
print("X-type checks see the Z part:", (H @ z_part) % 2)
```

```text
[[0 0 0]
 [0 0 0]
 [0 0 0]]
Z-type checks see the X part: [1 0 1]
X-type checks see the Z part: [1 0 1]
```

The product is zero, so the six checks are compatible. The Y error shows up as the same syndrome on both sides: the number 5, which points at qubit 4 twice. Decoding a CSS code therefore splits into two separate problems, each of the form $H c = s$. For the Steane code they even share one matrix and one table. The rest of this article follows the X errors only; the Z errors behave identically.

## 4. The same table from `LookupTableDecoder`

A lookup-table decoder stores one correction per syndrome and returns it. `LookupTableDecoder` stores a minimum-weight correction, which is the one with the fewest flips. Two details matter with this matrix.

First, the Hamming checks are not *graph-like*. Qubit 6 belongs to three checks, while the matching and Union-Find decoders require every qubit to belong to at most two. The lookup decoder uses Union-Find as its fallback for a syndrome that is missing from its table, and by default it refuses the matrix as Union-Find does. Passing `hyperedge_policy="best_effort_verified"` accepts it. The example prints the line of the refusal that names the qubit.

Second, the table is empty until you ask for it. With an empty table every syndrome goes through the fallback, which returns a faithful correction but not always the lightest one. Check `table_size`.

```python
try:
    qm.LookupTableDecoder(checks, n)
except qm.ConfigError as exc:
    print("default policy:", type(exc).__name__, "-", str(exc).splitlines()[1])

lookup = qm.LookupTableDecoder(checks, n, hyperedge_policy="best_effort_verified")
all_fired = np.array([1, 1, 1], dtype=np.uint8)
print("entries:", lookup.table_size, "| 111 ->", lookup.decode(all_fired))

print("build_table returned:", lookup.build_table(8))
print("entries:", lookup.table_size, "| 111 ->", lookup.decode(all_fired))
```

```text
default policy: ConfigError - Qubit 6 has degree 3 (hyperedge).
entries: 0 | 111 -> [1 1 0 1 0 0 0]
build_table returned: 8
entries: 8 | 111 -> [0 0 0 0 0 0 1]
```

The second line of the output is the trap. With no table, the syndrome `111` gets a correction of three flips. It does satisfy the three checks, so it is faithful, but one flip on qubit 6 does the same job. After `build_table(8)` the decoder returns that single flip. The argument is the largest number of entries to store, and the return value is the number stored. Passing `max_entries=8` to the constructor builds the table at construction.

Now compare the decoder with the table of section 2, on all eight syndromes at once.

```python
syndromes = np.array(list(hand_table), dtype=np.uint8)
corrections = lookup.batch_decode(syndromes)

same = all(np.array_equal(c, hand_table[key]) for key, c in zip(hand_table, corrections))
faithful = np.array_equal((corrections @ H.T) % 2, syndromes)
print("entries equal to the hand table:", same)
print("H c = s on all eight           :", faithful)
```

```text
entries equal to the hand table: True
H c = s on all eight           : True
```

## 5. Two errors: a faithful correction that is wrong

Flip qubits 0 and 1 together. The syndrome is the sum of columns 0 and 1, which reads as the number 3. The table says "flip qubit 2".

```python
error = np.zeros(n, dtype=np.uint8)
error[[0, 1]] = 1
syndrome = (H @ error) % 2
correction = lookup.decode(syndrome)
residual = error ^ correction

print("syndrome  :", syndrome)
print("correction:", correction)
print("H c = s   :", np.array_equal((H @ correction) % 2, syndrome))
print("residual  :", residual)
print("checks on the residual:", (H @ residual) % 2)
```

```text
syndrome  : [1 1 0]
correction: [0 0 1 0 0 0 0]
H c = s   : True
residual  : [1 1 1 0 0 0 0]
checks on the residual: [0 0 0]
```

The correction is faithful: it reproduces the syndrome, and once it is applied every check is silent. But the *residual*, the error combined with the correction, now sits on three qubits, and no check will ever report it.

A residual that no check sees is one of two things. It can be a product of checks, which does nothing to the encoded state. Or it can be a *logical operator*, which changes the encoded qubit. In binary terms a product of checks is a sum of rows of $H$. To tell the two apart, list every pattern the checks cannot see and test whether it is such a sum.

```python
from itertools import product

products_of_checks = set()
for rows in product([0, 1], repeat=3):          # every way to pick rows of H
    products_of_checks.add(tuple(int(b) for b in (np.array(rows) @ H) % 2))

harmless, harmful = [], []
for bits in product([0, 1], repeat=n):
    if not ((H @ np.array(bits)) % 2).any():
        (harmless if bits in products_of_checks else harmful).append(sum(bits))

print("invisible patterns:", len(harmless) + len(harmful))
print("  products of checks, weights:", sorted(harmless))
print("  logical operators, weights :", sorted(harmful))
```

```text
invisible patterns: 16
  products of checks, weights: [0, 4, 4, 4, 4, 4, 4, 4]
  logical operators, weights : [3, 3, 3, 3, 3, 3, 3, 7]
```

Sixteen patterns are invisible. Eight are products of checks, and they have weight 0 or 4. The other eight are logical operators, and they have weight 3 or 7. Our residual has weight 3, so it is a logical operator: the encoded qubit has been flipped. The parity of the weight is enough to decide, which gives a one-line test. The logical Z operator of the Steane code is Z on all seven qubits, and an X-type residual flips the encoded qubit exactly when it overlaps that operator on an odd number of qubits.

The next block applies the test to every error of one flip and of two flips.

```python
from itertools import combinations

logical_z = np.ones(n, dtype=np.uint8)
for weight in (1, 2):
    errors = failures = 0
    for qubits in combinations(range(n), weight):
        error = np.zeros(n, dtype=np.uint8)
        error[list(qubits)] = 1
        residual = error ^ lookup.decode((H @ error) % 2)
        assert not ((H @ residual) % 2).any()      # faithful every time
        errors += 1
        failures += int(residual @ logical_z) % 2
    print(f"{weight} flip(s): {errors} errors, {failures} logical failures")
```

```text
1 flip(s): 7 errors, 0 logical failures
2 flip(s): 21 errors, 21 logical failures
```

Every single flip is corrected. Every pair of flips ends in a logical failure, although every one of those 21 corrections is faithful. Faithful and right are different properties. [A decoder can satisfy every check and still lose the logical bit](/blog/25SyndromeAudit/) makes the same count on the repetition code.

## 6. What distance 3 means

The *distance* of a code is the weight of its lightest logical operator. The list above shows it: the lightest invisible pattern that is not a product of checks has weight 3.

That number explains both results of section 5.

- **One flip is always corrected.** The error has weight 1 and the minimum-weight correction has weight at most 1, so the residual has weight at most 2. It is invisible, and every invisible pattern lighter than 3 is a product of checks. Nothing happened to the encoded qubit.
- **Two flips are not.** The error has weight 2 and the correction weight 1, so the residual can reach weight 3, the weight of a logical operator. For the Steane code it always does. Section 2 showed why: all eight syndromes are used up by "no error" and the seven single flips, so a pair of flips can only look like a single flip somewhere else.

In general a code of distance $d$ corrects every error of up to $\lfloor (d-1)/2 \rfloor$ flips, which is 1 for $d = 3$. Note what the code did achieve with two flips. The syndrome was not zero, so the error was detected. It was just mistaken for a different one.

The smallest rotated surface code also has distance 3, but its checks are graph-like and some of its corrections differ from the error while still being right. That is the subject of [Nine qubits, eight checks](/blog/12RotatedSurfaceD3/).

## 7. Limits

- The checks were assumed to be read without error. On hardware the syndrome bits are noisy too, and the circuit that measures a check can spread errors between qubits. Handling that needs repeated measurement rounds and is outside this article.
- The X and Z errors were decoded separately. A Y error produces linked syndromes on both sides, as section 3 showed, and a separate decode ignores the link.
- Every qubit was assumed equally likely to fail. With unequal probabilities the lightest correction is not always the most likely one.
- A lookup table has up to $2^m$ entries for $m$ checks, so it doubles with every check added. It suits very small codes. A syndrome missing from a partial table goes through the Union-Find fallback, which is faithful but, as section 4 showed, not always minimum weight.
- The Hamming checks are not graph-like, so `SparseBlossomDecoder` and `UnionFindDecoder` refuse them. For a code this small the complete table is the natural decoder, and it is the only one tested here.
- Nothing here measures speed.

## References

- R. W. Hamming, "Error detecting and error correcting codes", *Bell System Technical Journal* 29, 147 (1950).
- A. M. Steane, "Error correcting codes in quantum theory", *Physical Review Letters* 77, 793 (1996).
- A. R. Calderbank and P. W. Shor, "Good quantum error-correcting codes exist", *Physical Review A* 54, 1098 (1996).
- User manual, 52 pages: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- White paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
