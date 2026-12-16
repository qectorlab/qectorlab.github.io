# When one flip touches three checks, try BP-OSD

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [White paper](https://doi.org/10.5281/zenodo.25178874) · [User manual](https://doi.org/10.5281/zenodo.25175013) · [Release test results](https://doi.org/10.5281/zenodo.25176184)

One bit flips and three checks fire together. If you draw an ordinary graph with checks as vertices, where should the edge for that flip end? Giving it only two endpoints loses one of the observations. Treating it as three independent flips changes the probability of the event.

A different drawing helps. Give each bit a vertex of its own and connect it to every check that reads it. The bit can now have three neighbors or thirty. This is a Tanner graph. Belief propagation passes information along those connections, and ordered-statistics decoding can turn an inconclusive set of messages into a solution of the parity equations.

## A sparse matrix can still contain difficult columns

Low-density parity-check means that the check matrix contains relatively few ones. For a family of codes the row and column weights can stay bounded while the block gets longer. The term qLDPC refers to the quantum case. A column with three ones is still sparse in a large matrix, but it cannot represent one ordinary edge in a graph of checks.

We will use one binary sector of the seven-qubit Steane code as a small example. Its three rows contain the three binary digits of the numbers one through seven, written one number per column. Every nonzero three-bit syndrome has a corresponding single-bit error. The last column reaches all three checks. The [Steane walkthrough](/blog/11SteaneWorkedDecode/) explains how this becomes a quantum code.

## What a message says

Suppose a check reads bits A, B and C and reports odd parity. If B and C both look very likely to be zero, the check has evidence that A is one. If B becomes very likely to be one instead, the same odd reading favors A being zero. If B is a fair coin and independent of C, the check tells A nothing.

For a numerical example, let B and C independently flip with probability 0.1. Their parity is odd with probability twice 0.1 times 0.9, or 0.18. It is even with probability 0.82. For an odd reading the likelihood contributed by this check favors A being one by a factor of 0.82 divided by 0.18. A strong prior belief that A is zero can still outweigh that evidence.

The message back to A excludes the information A sent to that check. Otherwise the check could simply return A's own opinion as new evidence. On a tree the separate branches supply independent information under the usual independent noise model. On a graph with loops, information can return by a longer route. Hard decisions made bit by bit may still violate some checks.

## How a ranking becomes a solution

Ordered-statistics decoding, abbreviated OSD, uses reliability information to guide a linear solve. Choose independent columns that can absorb the remaining parity constraints. Once values for the other columns are fixed, elimination over binary arithmetic determines the pivot values. Addition here means XOR.

Our example has particularly easy pivots. The columns numbered 1, 2 and 4 in one-based indexing are unit vectors. For a syndrome of three ones, setting all nonpivot bits to zero selects those three columns. Allowing column 7 instead can explain the entire syndrome with one flip. This illustrates why the choice of columns and candidate assignments matters. The library chooses its own ranking.

Use NumPy and QECTOR Mega 5.0.0. Both orders below need no key. Run the blocks in order.

```python
import numpy as np
import qector_mega as qm

H = np.array([[(i >> j) & 1 for i in range(1, 8)]
              for j in range(3)], dtype=np.uint8)
checks = [np.flatnonzero(row).tolist() for row in H]
for support in ([0, 1, 3], [6]):
    print(support, H[:, support].sum(axis=1) % 2)
print("column weights", H.sum(axis=0))
```

```text
[0, 1, 3] [1 1 1]
[6] [1 1 1]
column weights [1 1 2 1 2 2 3]
```

Now use each possible single flip as an input. The seven rows of an identity matrix place a single one in each possible position. Multiplying by the transpose of the check matrix gives one syndrome per row.

```python
errors = np.eye(7, dtype=np.uint8)
shots = errors @ H.T % 2
for order in (0, 4):
    dec = qm.BPOSDDecoder(checks, 7, error_rate=0.05, osd_order=order)
    answers = dec.batch_decode(shots)
    print("order", order, "valid", np.all(answers @ H.T % 2 == shots),
          "original recovered", np.all(answers == errors, axis=1).sum())
    print("last correction", answers[-1])
```

```text
order 0 valid True original recovered 6
last correction [0 0 1 0 1 1 1]
order 4 valid True original recovered 6
last correction [0 0 1 0 1 1 1]
```

Both orders recover six of the seven original patterns. Look at the seventh row. After cancelling the true flip at position 6, the residual occupies positions 2, 4 and 5 in zero-based indexing. Their column labels 3, 5 and 6 XOR to zero. The residual therefore passes every check. Yet it has odd overlap with the all-qubit logical Z of this Steane code, so it changes the encoded bit. This is a concrete failure on a correctable input. Increasing the order did not fix it in this run.

Recovering the original bit string is a deliberately strict check here. On a larger quantum example two different strings can act identically on the logical state. For that question use the logical operators as in the [color-code example](/blog/35ColorCodeBpOsd/).

## What to vary on a larger problem

An order-zero solve gives a useful starting point. Higher orders explore more candidate assignments. Record the search method as well as the order. A combination sweep and exhaustive enumeration over a selected group of columns have different costs. Keep the input rows fixed while changing these settings. A decoder can also finish during belief propagation, so the output alone cannot tell you how often it reached OSD.

Numerical details matter when messages become strong. In the product form a hyperbolic tangent can saturate at one. The [gross-code analysis](/blog/22QldpcGrossCodeOverflow/) follows that calculation and describes the alternative used in the release. A benefit measured where messages reach that regime should not be assumed for every sparse code.

## Limits

The demonstration uses all seven single-bit inputs on one sector with perfect measurements. It does not test both Pauli components, measure convergence on a large graph or establish the best order for a workload. The hand-selected pivots illustrate binary elimination. They do not expose an internal trace of the library. A consistent solution may still differ from the physical error by a logical operation.

## References

- [White paper](https://doi.org/10.5281/zenodo.25178874)
- [User manual](https://doi.org/10.5281/zenodo.25175013)
- [Release test results](https://doi.org/10.5281/zenodo.25176184)
