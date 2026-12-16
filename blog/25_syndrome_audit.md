# A decoder can satisfy every check and still lose the logical bit

Author: Guillaume Lessard / qector.store  
Release: QECTOR Mega v5.0.0 (build r6, `e409dda`)  
Date: December 2026  
Sources: [Release test results `10.5281/zenodo.25176184`](https://doi.org/10.5281/zenodo.25176184) · [User manual `10.5281/zenodo.25175013`](https://doi.org/10.5281/zenodo.25175013)

Take five data bits in a line. A sensor between each neighboring pair reports whether the two bits disagree. A flip in the middle lights up the two sensors on either side. A second pattern, where every bit except the middle one flips, produces exactly the same four readings. Those four readings are the *syndrome*, and a decoder that sees only the syndrome has to make a choice.

That ambiguity explains why the [QECTOR Mega release report](https://doi.org/10.5281/zenodo.25176184) measures both residual faithfulness and logical errors. The first question has a definite answer for each returned correction. Does it explain the syndrome? A correction that does is called *faithful*. The second asks whether the correction restored the encoded information. In an experiment, answering it requires more information than the syndrome alone.

We can examine both questions exhaustively. The five-bit repetition code has just 32 error patterns. A complete sweep fits in a short Python program, runs on the CPU, and exposes an important limitation of any decoder benchmark that checks only the syndrome. If the vocabulary is new to you, [What a decoder does](/blog/01QecFoundations/) introduces it on the same code.

## Start with one measured syndrome

Number the bits from 0 to 4. The parity-check matrix $H$ has one row per sensor and one column per bit. Each row has two ones, one for each member of a neighboring pair. All arithmetic below is modulo two. Addition is XOR, so two flips on the same bit cancel.

| Physical error | Syndrome | Number of flips |
| --- | --- | --- |
| 00100 | 0110 | 1 |
| 11011 | 0110 | 4 |
| 00000 | 0000 | 0 |
| 11111 | 0000 | 5 |

For the first pair, the middle two sensors see a disagreement. For the second pair, every sensor sees agreement. In both cases you can turn one error into its partner by flipping all five bits. This operation leaves every check unchanged and swaps the two logical states.

Suppose the true error was 11011 and the decoder proposed 00100. The proposed correction reproduces 0110 exactly. Apply it, though, and the combined error becomes 11111. A subsequent round of perfect parity checks reports 0000. Every check passes while the logical bit is wrong.

## Build a complete audit

Use a fresh environment with [QECTOR Mega 5.0.0](/installer/). The script below generates its own inputs. It needs NumPy and `SparseBlossomDecoder`, a minimum-weight matching decoder from the core classes, which need no licence key. No random seed, external circuit file or hardware accelerator enters the calculation. The two code blocks of this article belong to one file.

```python
from itertools import product
import numpy as np
import qector_mega as qm

checks = [[0, 1], [1, 2], [2, 3], [3, 4]]
H = np.zeros((4, 5), dtype=np.uint8)
for row, bits in enumerate(checks):
    H[row, bits] = 1

decoder = qm.SparseBlossomDecoder(checks, 5)
counts = np.zeros((6, 3), dtype=int)

for pattern in product([0, 1], repeat=5):
    error = np.array(pattern, dtype=np.uint8)
    weight = int(error.sum())
    counts[weight, 0] += 1
    syndrome = (H @ error) % 2
    correction = np.asarray(decoder.decode(syndrome), dtype=np.uint8)
    residual = error ^ correction
    if np.any((H @ residual) % 2):
        counts[weight, 1] += 1
    elif residual[0]:
        counts[weight, 2] += 1

print("flips  patterns  failed_checks  logical_flips")
for weight, row in enumerate(counts):
    print(f"{weight:5d}  {row[0]:8d}  {row[1]:13d}  {row[2]:13d}")
```

It prints:

```text
flips  patterns  failed_checks  logical_flips
    0         1              0              0
    1         5              0              0
    2        10              0              0
    3        10              0             10
    4         5              0              5
    5         1              0              1
```

The script calls the combination of the error and the correction the *residual*: it is what remains on the bits once the correction is applied. The first test multiplies the residual by the check matrix. A nonzero entry means that one of the sensors would still report a disagreement after correction. When that test passes, all five residual bits have to agree. Reading the first bit is then enough to distinguish the two possibilities for this particular code.

That shortcut depends on the matrix. In a surface code, many nonzero residuals act trivially on the logical information. A stabilizer, which is a product of checks, can change a correction vector without changing the encoded state, and [the distance-3 surface code](/blog/12RotatedSurfaceD3/) shows two such corrections. For circuit simulations use the predicted observable flips and compare them with the sampled observables, as in the [Stim walkthrough](/getting-started/).

## Read the result by error weight

Each row of the output covers the patterns with a given number of flips, which is the *weight* of the error. With equal costs the minimum-weight decoder picks the lighter member of each pair. Five is odd, so this experiment has no ties. The output is small enough to predict before running the code: an error of up to two flips is the lighter member of its pair and is undone, and an error of three or more flips is the heavier member, so the decoder returns its partner.

Every returned correction is faithful: the `failed_checks` column is zero in all six rows. Half of the enumerated patterns, 16 of 32, lead to a logical flip. The two columns do not contradict each other, because they measure different properties.

A uniform enumeration counts a five-bit error as often as a clean shot. That is a useful stress test. To estimate performance at a physical error probability of one percent, we need to weight each pattern by how likely it is.

## Turn counts into a probability

Assume each bit flips independently with probability $p$. A particular pattern of weight $w$ occurs with probability $p^w(1-p)^{5-w}$. The counts already include every arrangement of those flips. Multiply each count by the probability of one arrangement and sum.

```python
for p in (0.01, 0.05, 0.10):
    failure = sum(
        int(row[2]) * p**w * (1 - p)**(5 - w)
        for w, row in enumerate(counts)
    )
    print(f"{p:.0%} physical -> {failure:.8%} logical")
```

```text
1% physical -> 0.00098506% logical
5% physical -> 0.11581250% logical
10% physical -> 0.85600000% logical
```

At one percent physical noise the logical error probability is 0.00098506 percent. The weight-three contribution dominates. The weight-five error remains a certain logical failure whenever it occurs, but its probability is only one in ten billion under this model.

A correlated source can change the conclusion dramatically. Imagine a controller glitch that flips all five bits together. Every such event produces the same syndrome as a clean shot. Counting more check violations will never expose it. A reference preparation and a final logical measurement can.

## What to keep in a larger experiment

For each shot, keep the input identifier, the syndrome, the decoder outcome and the observable comparison. Record a refusal separately from a returned vector. If a timed run drops a difficult shot, removing it from the denominator changes the experiment. A second decoder evaluated on the original sample would face a different workload.

The release tests decoded 6.5 million shots across 658 combinations of decoder and workload. No returned correction was unfaithful, and the 37 decodes that ended in a typed refusal were counted as failures. Those figures describe the corrections returned in that study. They cannot establish a logical error probability for a different circuit.

In QECTOR Mega a decoder that cannot produce a faithful correction raises a typed exception. Three classes report by a flag instead: `UltraBeamDecoder.decode` returns `(correction, faithful)`, `DenseCudaPredecoder` returns `(corrections, solved)`, and `MultiBlockTick.tick` returns `None` for a block that failed. Read the flag before treating their output as a correction, especially in a mixed batch. The [manual](https://doi.org/10.5281/zenodo.25175013) documents those interfaces, and [the article on the residual gate](/blog/21QectorMegaV5Architecture/) explains the rule behind them.

A useful regression test starts with the four rows in the first table. They exercise both a visible syndrome and a completely silent logical flip. Keep them alongside a sampled circuit test. If a future analysis reports perfect logical recovery on both members of either pair using only the syndrome, inspect the scoring code for leaked information.

## Limits

- The audit assumes that the sensors are read without error and only once. With noisy readings the syndrome itself can be wrong, and the analysis needs several rounds.
- The counts belong to a minimum-weight decoder with equal costs. A decoder that is not minimum weight, or one given unequal weights, can split the pairs differently.
- Reading the first residual bit is a shortcut for the repetition code only. Any other code needs its logical operators, or the observables of a simulated circuit.
- The probabilities assume independent flips with one common probability. A correlated source changes them, as the glitch example shows.
- An exhaustive sweep doubles with every added bit. It suits codes of up to about twenty bits; beyond that, sample.
- The release figures come from one test host, and no outside group has reproduced them yet. They are about faithfulness, not about logical error rates.

## References

- Release test results, 78 pages: [doi:10.5281/zenodo.25176184](https://doi.org/10.5281/zenodo.25176184)
- User manual, 52 pages: [doi:10.5281/zenodo.25175013](https://doi.org/10.5281/zenodo.25175013)
