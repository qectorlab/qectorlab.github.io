# Nine qubits, eight checks: the distance-3 rotated surface code

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper `10.5281/zenodo.25178874`](https://doi.org/10.5281/zenodo.25178874) · [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

The surface code stores one qubit in a square patch of physical qubits and checks it with small local measurements. Its smallest useful member has nine data qubits, the qubits that hold the stored state, and eight checks. Everything that makes the larger ones work is already there: checks shaped like squares, special checks on the boundary, logical operators that run from one edge to the other, and decoding by matching.

This article takes that patch apart. You will get the checks from the library, draw the layout from them, decode every single-qubit X error, and see that two of the nine corrections are not the error that happened and are right anyway. Then you will find a pair of errors that flips the encoded qubit, and count how many pairs do.

It assumes you know what a syndrome is and what $H c = s$ means, as explained in [What a decoder does](/blog/01QecFoundations/). Everything runs on core classes, which need no licence key. The code blocks belong to one file: run them in order.

## 1. Ask the library for the code

A qubit can suffer a bit flip, written X, or a phase flip, written Z. The surface code has two kinds of check for them. A Z-type check detects X errors on the qubits it touches, and an X-type check detects Z errors. `LogicalCode.rotated_surface(3)` returns both lists. It also returns one *logical operator* of each kind: a set of qubits on which X, or Z, acts on the encoded qubit without setting off any check.

```python
import numpy as np
import qector_mega as qm

code = qm.LogicalCode.rotated_surface(3)
code.verify()      # raises if the checks and the logical operators are inconsistent

print("data qubits:", code.n_qubits)
print("X checks   :", code.hx_checks)
print("Z checks   :", code.hz_checks)
print("logical X  :", code.logical_x)
print("logical Z  :", code.logical_z)
print("distance   :", code.distance, "(" + code.distance_kind + ")")
```

It prints:

```text
data qubits: 9
X checks   : [[1, 2, 4, 5], [3, 4, 6, 7], [0, 3], [5, 8]]
Z checks   : [[0, 1, 3, 4], [4, 5, 7, 8], [6, 7], [1, 2]]
logical X  : [0, 1, 2]
logical Z  : [0, 3, 6]
distance   : 3 (exact)
```

There are four checks of each type. Two of each touch four qubits, and two touch only two. Eight checks on nine qubits leave $9 - 8 = 1$ encoded qubit. The word `exact` is the library's label for a distance that is proven, as opposed to an upper bound. Section 6 shows what the distance means.

## 2. Draw the layout from the checks

Do not trust a textbook picture for the numbering: each tool numbers the qubits in its own way. Start from the printed lists. Place the nine qubits on a 3 by 3 grid in reading order, so that qubit $q$ sits in row `q // 3` and column `q % 3`, and look at where each check lands.

```python
for kind, check_list in (("X", code.hx_checks), ("Z", code.hz_checks)):
    for check in check_list:
        print(kind, check, "at (row, column)", [divmod(q, 3) for q in check])
```

```text
X [1, 2, 4, 5] at (row, column) [(0, 1), (0, 2), (1, 1), (1, 2)]
X [3, 4, 6, 7] at (row, column) [(1, 0), (1, 1), (2, 0), (2, 1)]
X [0, 3] at (row, column) [(0, 0), (1, 0)]
X [5, 8] at (row, column) [(1, 2), (2, 2)]
Z [0, 1, 3, 4] at (row, column) [(0, 0), (0, 1), (1, 0), (1, 1)]
Z [4, 5, 7, 8] at (row, column) [(1, 1), (1, 2), (2, 1), (2, 2)]
Z [6, 7] at (row, column) [(2, 0), (2, 1)]
Z [1, 2] at (row, column) [(0, 1), (0, 2)]
```

Every check of four qubits covers the four corners of one small square. Every check of two qubits covers two neighbors on one edge of the grid. That gives the picture:

```text
                     Z [1, 2]
       0 --------- 1 --------- 2
       |           |           |
X      |     Z     |     X     |
[0, 3] | [0,1,3,4] | [1,2,4,5] |
       |           |           |
       3 --------- 4 --------- 5
       |           |           |
       |     X     |     Z     | X
       | [3,4,6,7] | [4,5,7,8] | [5, 8]
       |           |           |
       6 --------- 7 --------- 8
         Z [6, 7]
```

The squares alternate between X and Z like a chessboard. On the boundary a square is cut in half, which leaves a check on two qubits: Z-type on the top and bottom edges, X-type on the left and right edges. The logical operators are lines across the patch:

```text
logical X: X on qubits 0, 1, 2      logical Z: Z on qubits 0, 3, 6

       X --- X --- X                       Z --- . --- .
       |     |     |                       |     |     |
       . --- . --- .                       Z --- . --- .
       |     |     |                       |     |     |
       . --- . --- .                       Z --- . --- .
```

## 3. Check the rules a code must obey

Three rules can be checked with a few matrix products modulo 2.

- An X-type check and a Z-type check must overlap on an even number of qubits, or they could not be measured together.
- A logical operator must not set off any check. So the logical X must be invisible to every Z-type check, and the logical Z to every X-type check.
- The logical X and the logical Z must overlap on an odd number of qubits. That is what makes them the X and the Z of one and the same encoded qubit.

```python
n = code.n_qubits

def matrix(check_list):
    M = np.zeros((len(check_list), n), dtype=np.uint8)
    for row, qubits in enumerate(check_list):
        M[row, qubits] = 1
    return M

def vector(qubits):
    v = np.zeros(n, dtype=np.uint8)
    v[list(qubits)] = 1
    return v

Hx, Hz = matrix(code.hx_checks), matrix(code.hz_checks)
logical_x, logical_z = vector(code.logical_x), vector(code.logical_z)

print("X checks and Z checks overlap evenly:", not ((Hx @ Hz.T) % 2).any())
print("Z checks do not see the logical X   :", not ((Hz @ logical_x) % 2).any())
print("X checks do not see the logical Z   :", not ((Hx @ logical_z) % 2).any())
print("qubits shared by logical X and Z    :", int(logical_x @ logical_z))
```

```text
X checks and Z checks overlap evenly: True
Z checks do not see the logical X   : True
X checks do not see the logical Z   : True
qubits shared by logical X and Z    : 1
```

## 4. X errors and Z checks form a graph

To decode X errors, only the Z-type checks matter. Number them 0 to 3 in the order printed in section 1, and ask which of them each qubit flips.

```python
for q in range(n):
    fired = [i for i, check in enumerate(code.hz_checks) if q in check]
    print("X on qubit", q, "flips Z check(s)", fired)
```

```text
X on qubit 0 flips Z check(s) [0]
X on qubit 1 flips Z check(s) [0, 3]
X on qubit 2 flips Z check(s) [3]
X on qubit 3 flips Z check(s) [0]
X on qubit 4 flips Z check(s) [0, 1]
X on qubit 5 flips Z check(s) [1]
X on qubit 6 flips Z check(s) [2]
X on qubit 7 flips Z check(s) [1, 2]
X on qubit 8 flips Z check(s) [1]
```

No qubit flips more than two checks. A code with this property is called *graph-like*: each qubit is an edge between two checks, or between one check and the boundary of the patch. A matching decoder works on that graph. It looks for the lightest set of edges that touches every fired check an odd number of times and every other check an even number of times. That is $H c = s$ in the language of graphs. `SparseBlossomDecoder` does this and returns a minimum-weight correction.

The list holds three more lessons.

- **The eight checks together are not graph-like.** Qubit 4 sits in two X-type and two Z-type checks. This is why each kind of error is decoded on its own list. The function `py_generate_surface_code_checks(3)` returns both kinds in one list, and the matching and Union-Find decoders refuse it.
- **The boundary checks protect the corners.** The only Z-type check that sees qubit 2 is the half-square `[1, 2]`, and qubit 6 is seen only by `[6, 7]`. Without those two checks, an X error on either corner would flip nothing.
- **Some errors cannot be told apart.** Qubits 0 and 3 flip the same single check, and so do qubits 5 and 8. No decoder can know which of the two was hit.

## 5. Decode every single X error

The next block puts one X error on each qubit in turn. It computes the syndrome on the Z-type checks, asks the decoder for a correction, and tests what is left against the logical Z.

```python
decoder = qm.SparseBlossomDecoder(code.hz_checks, n)

print("X error on  syndrome   decoder flips  residual on  logical flip")
same = flips = 0
for q in range(n):
    error = vector([q])
    syndrome = (Hz @ error) % 2
    correction = decoder.decode(syndrome)
    residual = error ^ correction
    assert not ((Hz @ residual) % 2).any()         # H c = s
    flip = int(residual @ logical_z) % 2
    same += int(not residual.any())
    flips += flip
    print(f"qubit {q}     {syndrome}  {str(np.flatnonzero(correction).tolist()):13}  "
          f"{str(np.flatnonzero(residual).tolist()):11}  {flip}")
print("corrections equal to the error:", same, "of 9")
print("logical flips                 :", flips, "of 9")
```

```text
X error on  syndrome   decoder flips  residual on  logical flip
qubit 0     [1 0 0 0]  [0]            []           0
qubit 1     [1 0 0 1]  [1]            []           0
qubit 2     [0 0 0 1]  [2]            []           0
qubit 3     [1 0 0 0]  [0]            [0, 3]       0
qubit 4     [1 1 0 0]  [4]            []           0
qubit 5     [0 1 0 0]  [5]            []           0
qubit 6     [0 0 1 0]  [6]            []           0
qubit 7     [0 1 1 0]  [7]            []           0
qubit 8     [0 1 0 0]  [5]            [5, 8]       0
corrections equal to the error: 7 of 9
logical flips                 : 0 of 9
```

The *residual* is what remains on the qubits once the correction is applied: the error combined with the correction. In seven rows it is empty, which means the decoder flipped back the very qubit that was hit.

The two other rows are the interesting ones. For an error on qubit 3 the decoder flips qubit 0, and for an error on qubit 8 it flips qubit 5. Those are the pairs that section 4 said cannot be told apart, and the decoder had to pick one of two candidates of equal weight. The residuals are X on `[0, 3]` and X on `[5, 8]`. Look at section 1: both are X-type checks of the code. The encoded states are exactly the states that every check leaves unchanged, so applying a check to one of them does nothing. These two corrections are as good as the other seven.

The last column confirms it. A residual of X errors flips the encoded qubit only if it overlaps the logical Z on an odd number of qubits. None of the nine does. All nine single X errors are corrected, although a test of the form `correction == error` would report two failures. Compare residuals with a logical operator, never corrections with errors.

## 6. Why distance 3 is enough for one error

The result is not luck. The next block goes through all 512 patterns of X errors, keeps those that no Z-type check sees, and sorts them with the same parity test.

```python
from itertools import product

harmless, harmful = [], []
for bits in product([0, 1], repeat=n):
    pattern = np.array(bits, dtype=np.uint8)
    if not ((Hz @ pattern) % 2).any():
        (harmful if int(pattern @ logical_z) % 2 else harmless).append(sum(bits))

print("invisible, no logical flip:", len(harmless), "patterns, weights", sorted(set(harmless)))
print("invisible, logical flip   :", len(harmful), "patterns, weights", sorted(set(harmful)))
```

```text
invisible, no logical flip: 16 patterns, weights [0, 2, 4, 6]
invisible, logical flip   : 16 patterns, weights [3, 5, 7, 9]
```

Sixteen invisible patterns are harmless: they are the products of the four X-type checks. Sixteen flip the encoded qubit, and the lightest of those has weight 3. That number is the *distance* of the code.

Now take one X error. Its syndrome has an explanation of weight 1, namely the error itself, so a minimum-weight decoder returns a correction of weight at most 1. The residual then has weight at most 2, and it is invisible because the correction is faithful. Every invisible pattern lighter than 3 is harmless. So the encoded qubit is safe, whichever candidate the decoder picks.

The same argument holds for Z errors, which are decoded on the X-type checks and tested against the logical X.

```python
z_decoder = qm.SparseBlossomDecoder(code.hx_checks, n)
z_flips = 0
for q in range(n):
    error = vector([q])
    residual = error ^ z_decoder.decode((Hx @ error) % 2)
    z_flips += int(residual @ logical_x) % 2
print("single Z errors that flip the encoded qubit:", z_flips, "of 9")
```

```text
single Z errors that flip the encoded qubit: 0 of 9
```

A Y error is an X error and a Z error on the same qubit, and each part is handled on its own side. So this code corrects any error on a single qubit. In general a code of distance $d$, decoded at minimum weight, corrects every error on up to $\lfloor (d-1)/2 \rfloor$ qubits.

## 7. Two errors that flip the encoded qubit

Put X errors on qubits 0 and 1.

```python
error = vector([0, 1])
syndrome = (Hz @ error) % 2
correction = decoder.decode(syndrome)
residual = error ^ correction

print("syndrome    :", syndrome)
print("correction  :", correction)
print("H c = s     :", np.array_equal((Hz @ correction) % 2, syndrome))
print("residual on :", np.flatnonzero(residual).tolist())
print("logical flip:", int(residual @ logical_z) % 2)
```

```text
syndrome    : [0 0 0 1]
correction  : [0 0 1 0 0 0 0 0 0]
H c = s     : True
residual on : [0, 1, 2]
logical flip: 1
```

The square `[0, 1, 3, 4]` contains both errors, so it stays silent. Only the half-square `[1, 2]` fires. The lightest explanation of that single signal is one flip on qubit 2, and the decoder returns it. The correction is faithful. Together with the error it puts X on qubits 0, 1 and 2, which is the logical X of section 2. Every check is satisfied and the encoded qubit is flipped.

Not every pair is fatal. The last block tries all 36.

```python
from itertools import combinations

failures = 0
for pair in combinations(range(n), 2):
    error = vector(pair)
    residual = error ^ decoder.decode((Hz @ error) % 2)
    failures += int(residual @ logical_z) % 2
print("pairs of X errors that flip the encoded qubit:", failures, "of 36")
```

```text
pairs of X errors that flip the encoded qubit: 18 of 36
```

Half of the pairs end in a logical flip. The others are corrected, for instance when the two errors are far apart or when they form a check. Distance 3 promises nothing beyond one error, and this is what the absence of a promise looks like. The [Steane code](/blog/11SteaneWorkedDecode/), which also has distance 3, loses every pair of X errors.

## 8. Limits

- The checks were assumed to be read without error, with errors on the data qubits only. Real experiments measure the checks repeatedly with noisy circuits, and decoding then works on a larger graph built from a detector error model. The article on [detector error models](/blog/13DemPipeline/) covers that step.
- X and Z errors were decoded separately. A Y error links the two sides, and a separate decode ignores the link.
- All qubits were given the same error probability, so "lightest" and "most likely" coincide.
- The numbering of the qubits, and which edges carry which type of check, are conventions of this library. Other tools make other choices. Always start from the printed checks.
- When two candidates have equal weight, as for qubits 0 and 3, the decoder's choice is a tie-break. Do not build on it.
- Nine qubits say nothing about speed or about large codes. The release tests compare `SparseBlossomDecoder` with PyMatching 2.4.0 on rotated surface codes under circuit-level noise from distance 3 to 99: it fails exactly the shots PyMatching fails at 98 of 98 points. That was measured on one test host, and no outside group has reproduced it yet. [Matching in version 5](/blog/24SparseBlossomSoftOutput/) gives the timings, including where PyMatching is faster.

## References

- H. Bombin and M. A. Martin-Delgado, "Optimal resources for topological two-dimensional stabilizer codes: comparative study", *Physical Review A* 76, 012305 (2007).
- E. Dennis, A. Kitaev, A. Landahl and J. Preskill, "Topological quantum memory", *Journal of Mathematical Physics* 43, 4452 (2002), [arXiv:quant-ph/0110143](https://arxiv.org/abs/quant-ph/0110143).
- O. Higgott and C. Gidney, "Sparse Blossom: correcting a million errors per core second with minimum-weight matching", [arXiv:2303.15933](https://arxiv.org/abs/2303.15933).
- User manual, 52 pages: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
- White paper: [doi:10.5281/zenodo.25178874](https://doi.org/10.5281/zenodo.25178874)
- Release test results, 78 pages: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
