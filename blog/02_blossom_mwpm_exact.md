# What exact matching promises on a graph of errors

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013)

Four sensors light up along a wire. You can connect the two closest lights first and then connect the remaining pair. That seems reasonable until you draw the positions at 0, 3, 4 and 7. Connecting 3 to 4 leaves a long trip from 0 to 7. The two trips cost eight units. Pairing 0 with 3 and 4 with 7 costs six.

A decoder has to make that choice across the entire graph. A local decision can spend more than it saves. Here we will build an independent check on the answer and use it to distinguish three questions. Is a correction possible? Is it cheapest? Does it recover the information we stored?

## From checks to a matching

A parity check adds bits modulo two. A single flip changes the reading of every check containing that bit. A check that reports an unexpected result is a defect. When each possible flip affects exactly two checks, draw a vertex for each check and an edge for each flip. The observed defects must be the vertices incident to an odd number of selected edges.

A path between two defects works because each interior vertex touches two of its edges. Those two contributions cancel. This makes the endpoints visible even when the path is long. Several paths can overlap. Use exclusive OR, abbreviated XOR, to combine them, since selecting the same flip twice also cancels.

A flip at the end of a repetition code affects just one check. Represent its other endpoint by a boundary where there is no measured parity constraint. A single defect can then have a perfectly good explanation. Without a boundary, an isolated connected component containing an odd number of defects cannot pair them all.

## Why a perfect matching can help

Start with no boundaries and an even number of defects. For each pair find the cost of a shortest path between them. On this smaller graph, a perfect matching uses every defect exactly once. The minimum-weight perfect matching minimizes the sum of the chosen costs. Expand the pairs back into paths and combine the paths by XOR.

Why can we restrict attention to pairs? Any feasible set of edges can be broken into trails joining odd vertices and leftover cycles. With nonnegative costs the cycles cannot lower the price. Replacing each trail by a shortest path between its endpoints can only reduce its cost. Conversely the paths from a matching give a feasible edge set. These two directions connect the optimum on the defect graph to the original problem.

Odd cycles complicate the search for partners. The blossom algorithm can contract an odd cycle into a temporary vertex and later expand it to recover the internal pairs. This is where the flower in the name comes from. The [sparse version](/blog/03SparseBlossomEventDriven/) performs the search on the underlying detector graph.

## An independent answer in sixteen rows

Use a four-bit repetition code with three adjacent comparisons. The middle comparison fires. Give every bit the same cost. The short script below asks every possible correction what syndrome it would produce. It uses NumPy and the core classes of QECTOR Mega 5.0.0, with no key.

```python
from itertools import product
import numpy as np
import qector_mega as qm

checks = [[0, 1], [1, 2], [2, 3]]
s = np.array([0, 1, 0], dtype=np.uint8)
def syndrome(c):
    return c[:-1] ^ c[1:]

valid = []
for bits in product([0, 1], repeat=4):
    c = np.array(bits, dtype=np.uint8)
    if np.array_equal(syndrome(c), s):
        valid.append(c)
        print(c, "cost", int(c.sum()))
```

```text
[0 0 1 1] cost 2
[1 1 0 0] cost 2
```

The left two flips and the right two flips each explain the measurement. You can derive the list without searching. Choose the first bit. The first check determines the second bit, the second check determines the third, and the last check determines the fourth. There are only two choices for the first bit.

## Check a cost instead of a particular bit string

Continue in the same interpreter. The dense decoder exposes an explicit exact path. The white paper describes a nearest-neighbor candidate search in the ordinary dense interface, so we ask for exact search directly. Compare both answers against the enumeration.

```python
dense = qm.BlossomDecoder(checks, n_qubits=4)
sparse = qm.SparseBlossomDecoder(checks, n_qubits=4)
optimum = min(int(c.sum()) for c in valid)
for name, c in [("dense", dense.decode_exact(s)), ("sparse", sparse.decode(s))]:
    print(name, "feasible", np.array_equal(syndrome(c), s),
          "optimal cost", int(c.sum()) == optimum)
```

```text
dense feasible True optimal cost True
sparse feasible True optimal cost True
```

Both tests matter. A vector of zeros would beat the optimum if you compared costs without checking the syndrome. An expensive correction could pass the first check on a different input. A regression test that insists on one hard-coded answer would also reject the equally good alternative here.

## What the tie costs you

Suppose the original word was all zeros and the left two bits flipped. Apply the left correction and the word returns to all zeros. Apply the right correction and all four bits become ones. Every comparison now reports agreement in both cases. The logical bit has opposite values.

This is a useful reason to keep the sampled error or the final logical measurement away from the decoder. It is legitimate to use that information when scoring. Using it to settle a tie during decoding gives the algorithm information absent from the syndrome. The [logical error rate guide](/blog/15LogicalErrorRates/) explains how to specify the scoring rule.

With unequal costs the two explanations can separate. The [weight calculation](/blog/14WeightedDecoding/) shows how to derive those costs from independent error probabilities. Even then the most likely individual pattern and the most likely collection of logically equivalent patterns can differ.

To adapt the check to another small graph, build a table keyed by the syndrome. For each candidate correction store the least cost seen so far for that key. A missing key identifies an unreachable syndrome. This lets the same enumeration check every feasible input and distinguish an impossible request from a decoder that missed an available solution.

## Limits

The example enumerates sixteen candidates on one line with perfect checks. The pairing argument assumes nonnegative costs and faults represented by edges or boundary connections. It does not cover an irreducible fault that triggers three detectors at once. The checks establish an optimum for this input only. They measure neither logical performance on a circuit nor the time needed to solve a large graph.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
