# A decoder can satisfy every check and still lose the logical bit

Take five data bits in a line. A sensor between each neighboring pair reports whether the two bits disagree. A flip in the middle lights up the two sensors on either side. A second pattern, where every bit except the middle one flips, produces exactly the same four readings. A decoder that sees only the readings has to make a choice.

That ambiguity explains why the [QECTOR Mega release report](https://doi.org/10.5281/zenodo.25176184) measures both residual faithfulness and logical errors. The first question has a definite answer for each returned correction. Does it explain the syndrome? The second asks whether the correction restored the encoded information. In an experiment, answering it requires more information than the syndrome alone.

We can examine both questions exhaustively. The five-bit repetition code has just 32 error patterns. A complete sweep fits in a short Python program, runs on the CPU, and exposes an important limitation of any decoder benchmark that checks only the syndrome.

## Start with one measured syndrome

Number the bits from 0 to 4. Each row of the parity-check matrix has two ones, one for each member of a neighboring pair. All arithmetic below is modulo two. Addition is XOR, so two flips on the same bit cancel.

| Physical error | Syndrome | Number of flips |
| --- | --- | --- |
| 00100 | 0110 | 1 |
| 11011 | 0110 | 4 |
| 00000 | 0000 | 0 |
| 11111 | 0000 | 5 |

For the first pair, the middle two sensors see a disagreement. For the second pair, every sensor sees agreement. In both cases you can turn one error into its partner by flipping all five bits. This operation leaves every check unchanged and swaps the two logical states.

Suppose the true error was 11011 and the decoder proposed 00100. The proposed correction reproduces 0110 exactly. Apply it, though, and the combined error becomes 11111. A subsequent round of perfect parity checks reports 0000. Every check passes while the logical bit is wrong.

## Build a complete audit

Use a fresh environment with [QECTOR Mega 5.0.0](/installer/). The script below generates its own inputs. It needs NumPy and the keyless matching decoder. No random seed, external circuit file or hardware accelerator enters the calculation.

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

print("weight  patterns  failed_checks  logical_flips")
for weight, row in enumerate(counts):
    print(weight, *row)
```

```text
weight  patterns  failed_checks  logical_flips
0 1 0 0
1 5 0 0
2 10 0 0
3 10 0 10
4 5 0 5
5 1 0 1
```

The first test multiplies the residual by the check matrix. A nonzero entry means that one of the sensors would still report a disagreement after correction. When that test passes, all five residual bits have to agree. Reading the first bit is then enough to distinguish the two possibilities for this particular code.

That shortcut depends on the matrix. In a surface code, many nonzero residuals act trivially on the logical information. A stabilizer can change a correction vector without changing the encoded state. For circuit simulations use the predicted observable flips and compare them with the sampled observables, as in the [Stim walkthrough](/getting-started/).

## Read the result by error weight

With equal costs the minimum-weight decoder picks the lighter member of each pair. Five is odd, so this experiment has no ties. The table is small enough to predict before running the code.

| Flips | Patterns | Failed checks | Logical flips |
| --- | --- | --- | --- |
| 0 | 1 | 0 | 0 |
| 1 | 5 | 0 | 0 |
| 2 | 10 | 0 | 0 |
| 3 | 10 | 0 | 10 |
| 4 | 5 | 0 | 5 |
| 5 | 1 | 0 | 1 |

Every returned correction is faithful. Half of the enumerated patterns lead to a logical flip. The two results agree perfectly because they measure different properties.

A uniform enumeration gives a five-bit error as much weight as a clean shot. That is a useful stress test. To estimate performance at a physical error probability of one percent, we need to change the weighting.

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

The release report counted 37 typed refusals as failures in the residual study. Its zero unfaithful corrections across 6.5 million shots describes the returned corrections in that study. It cannot establish a logical error probability for a different circuit. Some APIs report status explicitly. Check the flag before treating their output as a correction, especially in a mixed batch. The [manual](https://doi.org/10.5281/zenodo.25175013) documents those interfaces.

A useful regression test starts with the four rows in the first table. They exercise both a visible syndrome and a completely silent logical flip. Keep them alongside a sampled circuit test. If a future analysis reports perfect logical recovery on both members of either pair using only the syndrome, inspect the scoring code for leaked information.
